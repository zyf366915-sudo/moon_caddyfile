///|
/// Return Caddy v2's standard HTTP directive execution order, with any global
/// `order <dir> first|last|before <target>|after <target>` overrides applied.
pub fn directive_order(cf : Caddyfile) -> Array[String] {
  let order : Array[String] = [
    "tracing", "map", "vars", "fs", "root", "log_append", "log_skip", "log_name",
    "header", "copy_response_headers", "request_body", "redir", "method", "rewrite",
    "uri", "try_files", "basic_auth", "basicauth", "forward_auth", "request_header",
    "encode", "push", "intercept", "templates", "invoke", "handle", "route", "abort",
    "error", "copy_response", "respond", "metrics", "reverse_proxy", "php_fastcgi",
    "file_server", "acme_server",
  ]
  match cf.global_options {
    Some(g) =>
      for d in g.directives {
        if d.name == "order" && d.args.length() >= 2 {
          let target = d.args[0]
          let pos_kind = d.args[1]
          // Remove existing occurrence if present
          let filtered : Array[String] = []
          for item in order {
            if item != target {
              filtered.push(item)
            }
          }
          order.clear()
          if pos_kind == "first" {
            order.push(target)
            for item in filtered {
              order.push(item)
            }
          } else if pos_kind == "last" {
            for item in filtered {
              order.push(item)
            }
            order.push(target)
          } else if (pos_kind == "before" || pos_kind == "after") &&
            d.args.length() >= 3 {
            let anchor = d.args[2]
            let mut inserted = false
            for item in filtered {
              if pos_kind == "before" && item == anchor {
                order.push(target)
                inserted = true
              }
              order.push(item)
              if pos_kind == "after" && item == anchor {
                order.push(target)
                inserted = true
              }
            }
            if !inserted {
              order.push(target)
            }
          } else {
            for item in filtered {
              order.push(item)
            }
            order.push(target)
          }
        }
      }
    None => ()
  }
  order
}

///|
fn directive_rank(order : Array[String], name : String) -> Int32 {
  // In Caddy v2, `handle_path` shares the exact same directive order slot as `handle`.
  let lookup = if name == "handle_path" { "handle" } else { name }
  for i = 0; i < order.length(); i = i + 1 {
    if order[i] == lookup {
      return i
    }
  }
  order.length()
}

///|
fn path_specificity_priority(pattern : String) -> Int32 {
  if pattern == "*" || pattern == "/*" {
    return 0
  }
  let has_wild = pattern.has_suffix("*")
  let len = pattern.length()
  // More negative = higher priority (evaluated earlier).
  // Exact paths slightly outrank wildcard prefixes of the same length.
  -(len * 2 + (if has_wild { 0 } else { 1 }))
}

///|
fn directive_matcher_priority(
  d : Directive,
  all_site_directives : Array[Directive],
) -> Int32 {
  if d.args.length() == 0 {
    return 0
  }
  let first = d.args[0]
  if first.has_prefix("/") {
    return path_specificity_priority(first)
  }
  if first == "*" {
    return 0
  }
  if first.has_prefix("@") {
    match find_named_matcher(all_site_directives, first) {
      Some(mdef) => {
        // Check if named matcher has a single path matcher to rank by length
        if mdef.args.length() == 2 && mdef.args[0] == "path" {
          return path_specificity_priority(mdef.args[1])
        }
        if mdef.block.length() == 1 &&
          mdef.block[0].name == "path" &&
          mdef.block[0].args.length() == 1 {
          return path_specificity_priority(mdef.block[0].args[0])
        }
        // General named matcher runs before catch-all (priority 0)
        return -1
      }
      None => return -1
    }
  }
  0
}

///|
fn sort_directives_caddy_order(
  directives : Array[Directive],
  all_site_directives : Array[Directive],
  order : Array[String],
) -> Array[Directive] {
  let indexed : Array[(Directive, Int32, Int32, Int32)] = []
  for i = 0; i < directives.length(); i = i + 1 {
    let d = directives[i]
    let rank = directive_rank(order, d.name)
    let prio = directive_matcher_priority(d, all_site_directives)
    indexed.push((d, rank, prio, i))
  }
  // Insertion sort for guaranteed stability
  let n = indexed.length()
  let mut i = 1
  while i < n {
    let cur = indexed[i]
    let mut j = i - 1
    while j >= 0 {
      let prev = indexed[j]
      let should_swap = if prev.1 != cur.1 {
        prev.1 > cur.1
      } else if prev.2 != cur.2 {
        prev.2 > cur.2
      } else {
        prev.3 > cur.3
      }
      if should_swap {
        indexed[j + 1] = prev
        j = j - 1
      } else {
        break
      }
    }
    indexed[j + 1] = cur
    i = i + 1
  }
  let out : Array[Directive] = []
  for item in indexed {
    out.push(item.0)
  }
  out
}

///|
fn path_without_query(raw_path : String) -> String {
  let chars = chars_of(raw_path)
  let q = find_char(chars, '?', 0)
  if q >= 0 {
    slice_to_string(chars, 0, q)
  } else {
    raw_path
  }
}

///|
fn match_glob_path(pattern : String, path : String) -> Bool {
  let clean_path = path_without_query(path)
  if pattern == "*" || pattern == "/*" {
    return true
  }
  if pattern.has_suffix("*") {
    let chars = chars_of(pattern)
    let prefix = slice_to_string(chars, 0, chars.length() - 1)
    return clean_path.has_prefix(prefix)
  }
  pattern == clean_path
}

///|
fn strip_handle_path_prefix(pattern : String, path : String) -> String {
  let mut prefix = pattern
  if prefix.has_suffix("/*") {
    let chars = chars_of(prefix)
    prefix = slice_to_string(chars, 0, chars.length() - 2)
  } else if prefix.has_suffix("*") {
    let chars = chars_of(prefix)
    prefix = slice_to_string(chars, 0, chars.length() - 1)
  }
  if prefix.length() == 0 || prefix == "/" {
    return path
  }
  if path.has_prefix(prefix) {
    let pc = chars_of(path)
    let plen = chars_of(prefix).length()
    let rest = slice_to_string(pc, plen, pc.length())
    if rest.length() == 0 {
      "/"
    } else if rest.has_prefix("/") {
      rest
    } else {
      "/" + rest
    }
  } else {
    path
  }
}

///|
fn effective_port(scheme : String, port : String) -> String {
  if port.length() > 0 {
    return port
  }
  if scheme.to_lower() == "http" {
    "80"
  } else {
    "443"
  }
}

///|
fn match_site_address(addr : SiteAddress, req : RequestContext) -> Bool {
  // Check effective scheme & port (e.g. `http://example.com` vs `https://example.com`, or `:8080`)
  let addr_port = effective_port(addr.scheme, addr.port)
  let req_port = effective_port(req.scheme, req.port)
  if addr_port != req_port {
    return false
  }
  if addr.path.length() > 0 && !match_glob_path(addr.path, req.path) {
    return false
  }
  if addr.host == "" {
    return true
  }
  let req_host = req.host.to_lower()
  let site_host = addr.host.to_lower()
  if site_host == req_host {
    return true
  }
  if site_host.has_prefix("*.") {
    let chars = chars_of(site_host)
    let suffix = slice_to_string(chars, 1, chars.length())
    return req_host.has_suffix(suffix) && req_host.length() > suffix.length()
  }
  false
}

///|
fn find_named_matcher(
  directives : Array[Directive],
  name : String,
) -> Directive? {
  for d in directives {
    if d.name == name {
      return Some(d)
    }
  }
  None
}

///|
fn request_header_matches(
  headers : Array[(String, String)],
  key : String,
  expected : String,
) -> Bool {
  let k_low = key.to_lower()
  for pair in headers {
    let (hk, hv) = pair
    if hk.to_lower() == k_low {
      if expected == "" || match_glob_path(expected, hv) {
        return true
      }
    }
  }
  false
}

///|
fn eval_matcher_condition(
  kind : String,
  args : Array[String],
  req : RequestContext,
) -> Bool {
  if kind == "path" {
    for p in args {
      if match_glob_path(p, req.path) {
        return true
      }
    }
    return false
  }
  if kind == "method" {
    for m in args {
      if m.to_lower() == req.method_name.to_lower() {
        return true
      }
    }
    return false
  }
  if kind == "host" {
    for h in args {
      if h.to_lower() == req.host.to_lower() {
        return true
      }
    }
    return false
  }
  if kind == "header" && args.length() >= 1 {
    let key = args[0]
    let val = if args.length() >= 2 { args[1] } else { "" }
    return request_header_matches(req.headers, key, val)
  }
  if kind == "query" && args.length() >= 1 {
    let chars = chars_of(req.path)
    let q = find_char(chars, '?', 0)
    if q < 0 {
      return false
    }
    let query_str = slice_to_string(chars, q + 1, chars.length())
    for expected in args {
      if !query_str.contains(expected) {
        return false
      }
    }
    return true
  }
  true
}

///|
fn eval_named_matcher(matcher_def : Directive, req : RequestContext) -> Bool {
  // Inline matcher like `@api path /api/*` or `@not_api not path /api/*`
  if matcher_def.args.length() >= 2 {
    let first = matcher_def.args[0]
    if first == "not" && matcher_def.args.length() >= 3 {
      let inner_args : Array[String] = []
      for i = 2; i < matcher_def.args.length(); i = i + 1 {
        inner_args.push(matcher_def.args[i])
      }
      if eval_matcher_condition(matcher_def.args[1], inner_args, req) {
        return false
      }
    } else {
      let cond_args : Array[String] = []
      for i = 1; i < matcher_def.args.length(); i = i + 1 {
        cond_args.push(matcher_def.args[i])
      }
      if !eval_matcher_condition(first, cond_args, req) {
        return false
      }
    }
  }

  // Block matcher `@api { path ...; method ...; header ...; not path ... }`
  for cond in matcher_def.block {
    if cond.name == "not" {
      if cond.args.length() >= 2 {
        let inner_args : Array[String] = []
        for i = 1; i < cond.args.length(); i = i + 1 {
          inner_args.push(cond.args[i])
        }
        if eval_matcher_condition(cond.args[0], inner_args, req) {
          return false
        }
      }
      if cond.block.length() > 0 {
        let mut all_inner = true
        for sub in cond.block {
          if !eval_matcher_condition(sub.name, sub.args, req) {
            all_inner = false
          }
        }
        if all_inner {
          return false
        }
      }
    } else if !eval_matcher_condition(cond.name, cond.args, req) {
      return false
    }
  }
  true
}

///|
fn is_terminal_handler(name : String) -> Bool {
  name == "reverse_proxy" ||
  name == "file_server" ||
  name == "respond" ||
  name == "redir" ||
  name == "abort" ||
  name == "error" ||
  name == "php_fastcgi"
}

///|
fn eval_directive_matcher(
  d : Directive,
  all_site_directives : Array[Directive],
  req : RequestContext,
) -> (Bool, String, Array[String]) {
  if d.args.length() > 0 && is_matcher_arg(d.args[0]) {
    let m = d.args[0]
    let rest : Array[String] = []
    for i = 1; i < d.args.length(); i = i + 1 {
      rest.push(d.args[i])
    }
    if m.has_prefix("@") {
      match find_named_matcher(all_site_directives, m) {
        Some(mdef) =>
          (eval_named_matcher(mdef, req), "named matcher " + m, rest)
        None => (false, "undefined named matcher " + m, rest)
      }
    } else {
      (match_glob_path(m, req.path), "inline path matcher " + m, rest)
    }
  } else {
    (true, "matches all requests", d.args)
  }
}

///|
fn eval_directives_for_route(
  directives : Array[Directive],
  all_site_directives : Array[Directive],
  order : Array[String],
  preserve_source_order : Bool,
  req : RequestContext,
  trace : Array[RouteTraceStep],
) -> (String?, Array[String]) {
  let ordered = if preserve_source_order {
    directives
  } else {
    sort_directives_caddy_order(directives, all_site_directives, order)
  }

  let mut cur_req = req
  let mut handle_group_matched = false

  for d in ordered {
    if d.name.has_prefix("@") ||
      d.name == "header" ||
      d.name == "encode" ||
      d.name == "log" ||
      d.name == "tls" ||
      d.name == "root" ||
      d.name == "handle_errors" {
      continue
    }

    // `rewrite [matcher] <to>` mutates request path and continues
    if d.name == "rewrite" {
      let (matched, detail, rest) = eval_directive_matcher(
        d, all_site_directives, cur_req,
      )
      trace.push({ subject: "rewrite", matched, detail, span: d.span, })
      if matched && rest.length() >= 1 {
        cur_req = { ..cur_req, path: rest[0], }
      }
      continue
    }

    // `uri [matcher] strip_prefix <prefix>` mutates request path and continues
    if d.name == "uri" {
      let (matched, detail, rest) = eval_directive_matcher(
        d, all_site_directives, cur_req,
      )
      trace.push({ subject: "uri", matched, detail, span: d.span, })
      if matched && rest.length() >= 2 && rest[0] == "strip_prefix" {
        cur_req = {
          ..cur_req,
          path: strip_handle_path_prefix(rest[1], cur_req.path),
        }
      }
      continue
    }

    // Mutually exclusive `handle` / `handle_path` blocks
    if d.name == "handle" || d.name == "handle_path" {
      if handle_group_matched {
        continue
      }
      let (matched, detail, _) = eval_directive_matcher(
        d, all_site_directives, cur_req,
      )
      trace.push({ subject: d.name, matched, detail, span: d.span, })
      if matched {
        handle_group_matched = true
        let inner_req = if d.name == "handle_path" &&
          d.args.length() > 0 &&
          d.args[0].has_prefix("/") {
          {
            ..cur_req,
            path: strip_handle_path_prefix(d.args[0], cur_req.path),
          }
        } else {
          cur_req
        }
        let (h, h_args) = eval_directives_for_route(
          d.block,
          all_site_directives,
          order,
          false,
          inner_req,
          trace,
        )
        match h {
          Some(_) => return (h, h_args)
          None => return (Some(d.name), d.args)
        }
      }
      continue
    }

    // `route` preserves literal source order of inner directives!
    if d.name == "route" {
      let (matched, detail, _) = eval_directive_matcher(
        d, all_site_directives, cur_req,
      )
      trace.push({ subject: "route", matched, detail, span: d.span, })
      if matched {
        let (h, h_args) = eval_directives_for_route(
          d.block,
          all_site_directives,
          order,
          true,
          cur_req,
          trace,
        )
        match h {
          Some(_) => return (h, h_args)
          None => ()
        }
      }
      continue
    }

    if is_terminal_handler(d.name) {
      let (matched, detail, effective_args) = eval_directive_matcher(
        d, all_site_directives, cur_req,
      )
      trace.push({ subject: d.name, matched, detail, span: d.span, })
      if matched {
        return (Some(d.name), effective_args)
      }
    }
  }
  (None, [])
}

///|
/// Simulate and explain how a Caddyfile routes a given HTTP request,
/// following Caddy v2's standard directive ordering, matcher specificity,
/// `route` literal-order blocks, `handle_path` prefix stripping, and global `order` overrides.
pub fn explain_route(cf : Caddyfile, req : RequestContext) -> RouteExplanation {
  let expanded = expand_snippets(cf).caddyfile
  let order = directive_order(expanded)
  let trace : Array[RouteTraceStep] = []

  // First pass: exact host match; second pass: wildcard/catch-all
  let mut selected_site : SiteBlock? = None
  let mut selected_addr = ""

  for site in expanded.sites {
    for raw_addr in site.addresses {
      let parsed = parse_site_address(raw_addr)
      if !parsed.is_wildcard && match_site_address(parsed, req) {
        selected_site = Some(site)
        selected_addr = raw_addr
        trace.push({
          subject: "site " + raw_addr,
          matched: true,
          detail: "exact host match for " + req.host,
          span: site.span,
        })
        break
      }
    }
    if selected_site is Some(_) {
      break
    }
  }

  if selected_site is None {
    for site in expanded.sites {
      for raw_addr in site.addresses {
        let parsed = parse_site_address(raw_addr)
        if parsed.is_wildcard && match_site_address(parsed, req) {
          selected_site = Some(site)
          selected_addr = raw_addr
          trace.push({
            subject: "site " + raw_addr,
            matched: true,
            detail: "wildcard/catch-all match for " + req.host,
            span: site.span,
          })
          break
        }
      }
      if selected_site is Some(_) {
        break
      }
    }
  }

  match selected_site {
    None => {
      trace.push({
        subject: "site lookup",
        matched: false,
        detail: "no site block matched host " + req.host,
        span: Span::new(1, 1),
      })
      { matched_site: None, matched_handler: None, matched_args: [], trace, }
    }
    Some(site) => {
      let (handler, args) = eval_directives_for_route(
        site.directives,
        site.directives,
        order,
        false,
        req,
        trace,
      )
      {
        matched_site: Some(selected_addr),
        matched_handler: handler,
        matched_args: args,
        trace,
      }
    }
  }
}
