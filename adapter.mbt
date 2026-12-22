///|
/// Caddy v2 JSON Config Adapter: compiles a parsed `Caddyfile` AST into
/// Caddy v2's native `apps.http.servers` JSON configuration format.
///
/// Mirrors `caddy adapt --config Caddyfile`:
/// - Expands reusable snippets (`import`)
/// - Groups sites into HTTP servers by listen port (`:443`, `:80`, custom ports)
/// - Orders handlers in ordinary site blocks according to `directive_order(cf)`
///   while preserving literal source order inside `route { ... }` blocks
/// - Translates `reverse_proxy`, `file_server`, `respond`, `redir`, `header`,
///   `encode`, `rewrite`, `uri strip_prefix`, `root`, `handle`, `handle_path`,
///   and `route` into standard Caddy v2 JSON handlers and matcher objects.

///|
fn write_json_indent(buf : StringBuilder, depth : Int32) -> Unit {
  let mut i = 0
  while i < depth {
    buf.write_string("  ")
    i = i + 1
  }
}

///|
fn is_all_digits(s : String) -> Bool {
  if s.length() == 0 {
    return false
  }
  for c in s {
    if c < '0' || c > '9' {
      return false
    }
  }
  true
}

///|
fn render_json_string_array(items : Array[String]) -> String {
  let buf = StringBuilder()
  buf.write_char('[')
  for i = 0; i < items.length(); i = i + 1 {
    if i > 0 {
      buf.write_string(", ")
    }
    buf.write_string(json_escape(items[i]))
  }
  buf.write_char(']')
  buf.to_string()
}

///|
fn render_matcher_json(
  d : Directive,
  all_site_directives : Array[Directive],
) -> String? {
  if d.args.length() == 0 || !is_matcher_arg(d.args[0]) {
    return None
  }
  let m = d.args[0]
  if m == "*" || m == "/*" {
    return None
  }
  if m.has_prefix("/") {
    return Some("{\"path\": [" + json_escape(m) + "]}")
  }
  if m.has_prefix("@") {
    match find_named_matcher(all_site_directives, m) {
      Some(mdef) => {
        let parts : Array[String] = []
        // Inline matcher `@api path /api/*`
        if mdef.args.length() >= 2 {
          let kind = mdef.args[0]
          let vals : Array[String] = []
          for i = 1; i < mdef.args.length(); i = i + 1 {
            vals.push(mdef.args[i])
          }
          if kind == "path" || kind == "method" || kind == "host" {
            parts.push(
              json_escape(kind) + ": " + render_json_string_array(vals),
            )
          } else if kind == "header" && vals.length() >= 1 {
            let hval = if vals.length() >= 2 { vals[1] } else { "*" }
            parts.push(
              "\"header\": {" +
              json_escape(vals[0]) +
              ": [" +
              json_escape(hval) +
              "]}",
            )
          }
        }
        // Block matcher `@api { path ...; method ...; header ...; not ... }`
        for cond in mdef.block {
          if cond.name == "path" || cond.name == "method" || cond.name == "host" {
            parts.push(
              json_escape(cond.name) +
              ": " +
              render_json_string_array(cond.args),
            )
          } else if cond.name == "header" && cond.args.length() >= 1 {
            let hval = if cond.args.length() >= 2 { cond.args[1] } else { "*" }
            parts.push(
              "\"header\": {" +
              json_escape(cond.args[0]) +
              ": [" +
              json_escape(hval) +
              "]}",
            )
          } else if cond.name == "query" && cond.args.length() >= 1 {
            let qparts : Array[String] = []
            for kv in cond.args {
              let chars = chars_of(kv)
              let eq = find_char(chars, '=', 0)
              if eq > 0 {
                let k = slice_to_string(chars, 0, eq)
                let v = slice_to_string(chars, eq + 1, chars.length())
                qparts.push(json_escape(k) + ": [" + json_escape(v) + "]")
              }
            }
            if qparts.length() > 0 {
              let qbuf = StringBuilder()
              qbuf.write_string("\"query\": {")
              for i = 0; i < qparts.length(); i = i + 1 {
                if i > 0 {
                  qbuf.write_string(", ")
                }
                qbuf.write_string(qparts[i])
              }
              qbuf.write_char('}')
              parts.push(qbuf.to_string())
            }
          } else if cond.name == "not" && cond.args.length() >= 2 {
            let inner_vals : Array[String] = []
            for i = 1; i < cond.args.length(); i = i + 1 {
              inner_vals.push(cond.args[i])
            }
            parts.push(
              "\"not\": [{" +
              json_escape(cond.args[0]) +
              ": " +
              render_json_string_array(inner_vals) +
              "}]",
            )
          }
        }
        if parts.length() == 0 {
          return None
        }
        let buf = StringBuilder()
        buf.write_char('{')
        for i = 0; i < parts.length(); i = i + 1 {
          if i > 0 {
            buf.write_string(", ")
          }
          buf.write_string(parts[i])
        }
        buf.write_char('}')
        return Some(buf.to_string())
      }
      None => return None
    }
  }
  None
}

///|
fn directive_args_without_matcher(d : Directive) -> Array[String] {
  let start = if d.args.length() > 0 && is_matcher_arg(d.args[0]) {
    1
  } else {
    0
  }
  let out : Array[String] = []
  for i = start; i < d.args.length(); i = i + 1 {
    out.push(d.args[i])
  }
  out
}

///|
fn render_handler_json(
  d : Directive,
  all_site_directives : Array[Directive],
  order : Array[String],
  handle_group_id : Int32,
) -> String? {
  let args = directive_args_without_matcher(d)

  if d.name == "reverse_proxy" {
    let upstreams : Array[String] = []
    for a in args {
      upstreams.push(a)
    }
    for sub in d.block {
      if sub.name == "to" {
        for a in sub.args {
          upstreams.push(a)
        }
      }
    }
    let buf = StringBuilder()
    buf.write_string("{\"handler\": \"reverse_proxy\", \"upstreams\": [")
    for i = 0; i < upstreams.length(); i = i + 1 {
      if i > 0 {
        buf.write_string(", ")
      }
      buf.write_string("{\"dial\": " + json_escape(upstreams[i]) + "}")
    }
    buf.write_string("]}")
    return Some(buf.to_string())
  }

  if d.name == "file_server" {
    let mut browse = false
    for a in args {
      if a == "browse" {
        browse = true
      }
    }
    for sub in d.block {
      if sub.name == "browse" {
        browse = true
      }
    }
    if browse {
      return Some("{\"handler\": \"file_server\", \"browse\": {}}")
    }
    return Some("{\"handler\": \"file_server\"}")
  }

  if d.name == "respond" {
    let mut body = ""
    let mut status = "200"
    if args.length() == 1 {
      if is_all_digits(args[0]) {
        status = args[0]
      } else {
        body = args[0]
      }
    } else if args.length() >= 2 {
      body = args[0]
      if is_all_digits(args[1]) {
        status = args[1]
      }
    }
    let buf = StringBuilder()
    buf.write_string("{\"handler\": \"static_response\", \"status_code\": ")
    buf.write_string(status)
    if body.length() > 0 {
      buf.write_string(", \"body\": " + json_escape(body))
    }
    buf.write_char('}')
    return Some(buf.to_string())
  }

  if d.name == "redir" && args.length() >= 1 {
    let target = args[0]
    let status = if args.length() >= 2 && is_all_digits(args[1]) {
      args[1]
    } else if args.length() >= 2 && args[1] == "permanent" {
      "301"
    } else {
      "302"
    }
    return Some(
      "{\"handler\": \"static_response\", \"status_code\": " +
      status +
      ", \"headers\": {\"Location\": [" +
      json_escape(target) +
      "]}}",
    )
  }

  if d.name == "header" {
    let pairs : Array[(String, String)] = []
    if args.length() >= 2 {
      pairs.push((args[0], args[1]))
    }
    for sub in d.block {
      if sub.args.length() >= 1 {
        pairs.push((sub.name, sub.args[0]))
      }
    }
    if pairs.length() == 0 {
      return None
    }
    let buf = StringBuilder()
    buf.write_string("{\"handler\": \"headers\", \"response\": {\"set\": {")
    for i = 0; i < pairs.length(); i = i + 1 {
      if i > 0 {
        buf.write_string(", ")
      }
      buf.write_string(
        json_escape(pairs[i].0) + ": [" + json_escape(pairs[i].1) + "]",
      )
    }
    buf.write_string("}}}")
    return Some(buf.to_string())
  }

  if d.name == "encode" && args.length() >= 1 {
    let buf = StringBuilder()
    buf.write_string("{\"handler\": \"encode\", \"encodings\": {")
    for i = 0; i < args.length(); i = i + 1 {
      if i > 0 {
        buf.write_string(", ")
      }
      buf.write_string(json_escape(args[i]) + ": {}")
    }
    buf.write_string("}}")
    return Some(buf.to_string())
  }

  if d.name == "rewrite" && args.length() >= 1 {
    return Some(
      "{\"handler\": \"rewrite\", \"uri\": " + json_escape(args[0]) + "}",
    )
  }

  if d.name == "uri" && args.length() >= 2 && args[0] == "strip_prefix" {
    return Some(
      "{\"handler\": \"rewrite\", \"strip_path_prefix\": " +
      json_escape(args[1]) +
      "}",
    )
  }

  if d.name == "root" && args.length() >= 1 {
    return Some(
      "{\"handler\": \"vars\", \"root\": " + json_escape(args[0]) + "}",
    )
  }

  if d.name == "handle" || d.name == "handle_path" || d.name == "route" {
    let preserve = d.name == "route"
    let inner_routes = render_routes_array_json(
      d.block,
      all_site_directives,
      order,
      preserve,
    )
    let buf = StringBuilder()
    buf.write_string("{\"handler\": \"subroute\"")
    if d.name == "handle" || d.name == "handle_path" {
      buf.write_string(
        ", \"group\": \"group" + handle_group_id.to_string() + "\"",
      )
    }
    buf.write_string(", \"routes\": [")
    let mut wrote = false
    if d.name == "handle_path" &&
      d.args.length() > 0 &&
      d.args[0].has_prefix("/") {
      let mut prefix = d.args[0]
      if prefix.has_suffix("/*") {
        let chars = chars_of(prefix)
        prefix = slice_to_string(chars, 0, chars.length() - 2)
      } else if prefix.has_suffix("*") {
        let chars = chars_of(prefix)
        prefix = slice_to_string(chars, 0, chars.length() - 1)
      }
      if prefix.length() > 0 {
        buf.write_string(
          "{\"handle\": [{\"handler\": \"rewrite\", \"strip_path_prefix\": " +
          json_escape(prefix) +
          "}]}",
        )
        wrote = true
      }
    }
    for r in inner_routes {
      if wrote {
        buf.write_string(", ")
      }
      buf.write_string(r)
      wrote = true
    }
    buf.write_string("]}")
    return Some(buf.to_string())
  }

  None
}

///|
fn render_routes_array_json(
  directives : Array[Directive],
  all_site_directives : Array[Directive],
  order : Array[String],
  preserve_source_order : Bool,
) -> Array[String] {
  let ordered = if preserve_source_order {
    directives
  } else {
    sort_directives_caddy_order(directives, all_site_directives, order)
  }
  let routes : Array[String] = []
  for d in ordered {
    if d.name.has_prefix("@") ||
      d.name == "tls" ||
      d.name == "log" ||
      d.name == "handle_errors" {
      continue
    }
    match render_handler_json(d, all_site_directives, order, 0) {
      Some(handler_json) => {
        let buf = StringBuilder()
        buf.write_char('{')
        match render_matcher_json(d, all_site_directives) {
          Some(m_json) => buf.write_string("\"match\": [" + m_json + "], ")
          None => ()
        }
        buf.write_string("\"handle\": [" + handler_json + "]}")
        routes.push(buf.to_string())
      }
      None => ()
    }
  }
  routes
}

///|
/// Compile a parsed `Caddyfile` into Caddy v2's standard JSON config (`apps.http.servers`).
pub fn to_caddy_json(cf : Caddyfile) -> String {
  let expanded = expand_snippets(cf).caddyfile
  let order = directive_order(expanded)

  let mut admin_disabled = false
  let mut admin_listen = ""
  let mut auto_https_off = false
  let mut global_email = ""

  match expanded.global_options {
    Some(g) =>
      for d in g.directives {
        if d.name == "admin" && d.args.length() >= 1 {
          if d.args[0] == "off" {
            admin_disabled = true
          } else {
            admin_listen = d.args[0]
          }
        } else if d.name == "auto_https" &&
          d.args.length() >= 1 &&
          d.args[0] == "off" {
          auto_https_off = true
        } else if d.name == "email" && d.args.length() >= 1 {
          global_email = d.args[0]
        }
      }
    None => ()
  }

  // Group site routes by effective listen port (e.g. `:443`, `:80`, `:8080`)
  let server_ports : Array[String] = []
  let server_routes : Array[Array[String]] = []

  for site in expanded.sites {
    let hosts : Array[String] = []
    let mut listen_port = "443"
    if site.addresses.length() > 0 {
      let first_addr = parse_site_address(site.addresses[0])
      listen_port = effective_port(first_addr.scheme, first_addr.port)
    }
    for raw in site.addresses {
      let parsed = parse_site_address(raw)
      if parsed.host.length() > 0 && !stack_contains(hosts, parsed.host) {
        hosts.push(parsed.host)
      }
    }

    let inner_routes = render_routes_array_json(
      site.directives,
      site.directives,
      order,
      false,
    )
    let route_buf = StringBuilder()
    route_buf.write_char('{')
    if hosts.length() > 0 {
      route_buf.write_string(
        "\"match\": [{\"host\": " + render_json_string_array(hosts) + "}], ",
      )
    }
    route_buf.write_string(
      "\"handle\": [{\"handler\": \"subroute\", \"routes\": [",
    )
    for i = 0; i < inner_routes.length(); i = i + 1 {
      if i > 0 {
        route_buf.write_string(", ")
      }
      route_buf.write_string(inner_routes[i])
    }
    route_buf.write_string("]}]")
    if hosts.length() > 0 {
      route_buf.write_string(", \"terminal\": true")
    }
    route_buf.write_char('}')
    let site_route_json = route_buf.to_string()

    let listen_key = ":" + listen_port
    let mut found_idx = -1
    for i = 0; i < server_ports.length(); i = i + 1 {
      if server_ports[i] == listen_key {
        found_idx = i
        break
      }
    }
    if found_idx >= 0 {
      server_routes[found_idx].push(site_route_json)
    } else {
      server_ports.push(listen_key)
      server_routes.push([site_route_json])
    }
  }

  let buf = StringBuilder()
  buf.write_string("{\n")
  if admin_disabled {
    write_json_indent(buf, 1)
    buf.write_string("\"admin\": {\"disabled\": true},\n")
  } else if admin_listen.length() > 0 {
    write_json_indent(buf, 1)
    buf.write_string(
      "\"admin\": {\"listen\": " + json_escape(admin_listen) + "},\n",
    )
  }

  write_json_indent(buf, 1)
  buf.write_string("\"apps\": {\n")
  write_json_indent(buf, 2)
  buf.write_string("\"http\": {\n")
  write_json_indent(buf, 3)
  buf.write_string("\"servers\": {\n")

  for s_idx = 0; s_idx < server_ports.length(); s_idx = s_idx + 1 {
    write_json_indent(buf, 4)
    buf.write_string("\"srv" + s_idx.to_string() + "\": {\n")
    write_json_indent(buf, 5)
    buf.write_string(
      "\"listen\": [" + json_escape(server_ports[s_idx]) + "],\n",
    )
    if auto_https_off {
      write_json_indent(buf, 5)
      buf.write_string("\"automatic_https\": {\"disable\": true},\n")
    }
    write_json_indent(buf, 5)
    buf.write_string("\"routes\": [\n")
    let routes = server_routes[s_idx]
    for r_idx = 0; r_idx < routes.length(); r_idx = r_idx + 1 {
      write_json_indent(buf, 6)
      buf.write_string(routes[r_idx])
      if r_idx + 1 < routes.length() {
        buf.write_char(',')
      }
      buf.write_char('\n')
    }
    write_json_indent(buf, 5)
    buf.write_string("]\n")
    write_json_indent(buf, 4)
    buf.write_char('}')
    if s_idx + 1 < server_ports.length() {
      buf.write_char(',')
    }
    buf.write_char('\n')
  }

  write_json_indent(buf, 3)
  buf.write_string("}\n")
  write_json_indent(buf, 2)
  buf.write_char('}')
  if global_email.length() > 0 {
    buf.write_string(",\n")
    write_json_indent(buf, 2)
    buf.write_string(
      "\"tls\": {\"automation\": {\"policies\": [{\"issuers\": [{\"module\": \"acme\", \"email\": " +
      json_escape(global_email) +
      "}]}]}}\n",
    )
  } else {
    buf.write_char('\n')
  }
  write_json_indent(buf, 1)
  buf.write_string("}\n}\n")
  buf.to_string()
}
