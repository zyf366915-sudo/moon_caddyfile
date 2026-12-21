///|
fn match_glob_path(pattern : String, path : String) -> Bool {
  if pattern == "*" || pattern == "/*" {
    return true
  }
  if pattern.has_suffix("*") {
    let chars = chars_of(pattern)
    let prefix = slice_to_string(chars, 0, chars.length() - 1)
    return path.has_prefix(prefix)
  }
  pattern == path
}

///|
fn match_site_address(addr : SiteAddress, req : RequestContext) -> Bool {
  if addr.port.length() > 0 && req.port.length() > 0 && addr.port != req.port {
    return false
  }
  if addr.path.length() > 0 && !match_glob_path(addr.path, req.path) {
    return false
  }
  if addr.host == "" {
    // Catch-all like `:80` or `:8080`
    return true
  }
  let req_host = req.host.to_lower()
  let site_host = addr.host.to_lower()
  if site_host == req_host {
    return true
  }
  if site_host.has_prefix("*.") {
    let chars = chars_of(site_host)
    let suffix = slice_to_string(chars, 1, chars.length()) // `.example.com`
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
fn eval_named_matcher(matcher_def : Directive, req : RequestContext) -> Bool {
  // Inline matcher like `@api path /api/*`
  if matcher_def.args.length() >= 2 {
    let kind = matcher_def.args[0]
    if kind == "path" {
      let mut any_path = false
      for i = 1; i < matcher_def.args.length(); i = i + 1 {
        if match_glob_path(matcher_def.args[i], req.path) {
          any_path = true
        }
      }
      if !any_path {
        return false
      }
    } else if kind == "method" {
      let mut any_m = false
      for i = 1; i < matcher_def.args.length(); i = i + 1 {
        if matcher_def.args[i].to_lower() == req.method_name.to_lower() {
          any_m = true
        }
      }
      if !any_m {
        return false
      }
    }
  }

  // Block matcher `@api { path ...; method ...; header ... }`
  for cond in matcher_def.block {
    if cond.name == "path" {
      let mut any_path = false
      for p in cond.args {
        if match_glob_path(p, req.path) {
          any_path = true
        }
      }
      if !any_path {
        return false
      }
    } else if cond.name == "method" {
      let mut any_m = false
      for m in cond.args {
        if m.to_lower() == req.method_name.to_lower() {
          any_m = true
        }
      }
      if !any_m {
        return false
      }
    } else if cond.name == "header" && cond.args.length() >= 1 {
      let key = cond.args[0]
      let val = if cond.args.length() >= 2 { cond.args[1] } else { "" }
      if !request_header_matches(req.headers, key, val) {
        return false
      }
    }
  }
  true
}

///|
fn is_terminal_handler(name : String) -> Bool {
  name == "reverse_proxy" ||
  name == "file_server" ||
  name == "respond" ||
  name == "redir"
}

///|
fn eval_directives_for_route(
  directives : Array[Directive],
  all_site_directives : Array[Directive],
  req : RequestContext,
  trace : Array[RouteTraceStep],
) -> (String?, Array[String]) {
  for d in directives {
    if d.name.has_prefix("@") ||
      d.name == "header" ||
      d.name == "encode" ||
      d.name == "log" ||
      d.name == "tls" ||
      d.name == "root" {
      continue
    }

    if d.name == "handle" || d.name == "handle_path" || d.name == "route" {
      let mut matched = true
      let mut detail = "unconditional " + d.name
      if d.args.length() > 0 {
        let first = d.args[0]
        if first.has_prefix("@") {
          match find_named_matcher(all_site_directives, first) {
            Some(mdef) => {
              matched = eval_named_matcher(mdef, req)
              detail = "named matcher " + first
            }
            None => {
              matched = false
              detail = "undefined named matcher " + first
            }
          }
        } else if first.has_prefix("/") || first == "*" {
          matched = match_glob_path(first, req.path)
          detail = "path matcher " + first
        }
      }
      trace.push({ subject: d.name, matched, detail, span: d.span, })
      if matched {
        let (h, h_args) = eval_directives_for_route(
          d.block,
          all_site_directives,
          req,
          trace,
        )
        match h {
          Some(_) => return (h, h_args)
          None => return (Some(d.name), d.args)
        }
      }
      continue
    }

    if is_terminal_handler(d.name) {
      let mut matched = true
      let mut detail = "matches all requests"
      let mut effective_args = d.args
      if d.args.length() > 0 && is_matcher_arg(d.args[0]) {
        let m = d.args[0]
        if m.has_prefix("@") {
          match find_named_matcher(all_site_directives, m) {
            Some(mdef) => {
              matched = eval_named_matcher(mdef, req)
              detail = "named matcher " + m
            }
            None => {
              matched = false
              detail = "undefined named matcher " + m
            }
          }
        } else {
          matched = match_glob_path(m, req.path)
          detail = "inline path matcher " + m
        }
        let rest : Array[String] = []
        for i = 1; i < d.args.length(); i = i + 1 {
          rest.push(d.args[i])
        }
        effective_args = rest
      }
      trace.push({ subject: d.name, matched, detail, span: d.span, })
      if matched {
        return (Some(d.name), effective_args)
      }
    }
  }
  (None, [])
}

///|
/// Simulate and explain how a Caddyfile routes a given HTTP request.
pub fn explain_route(cf : Caddyfile, req : RequestContext) -> RouteExplanation {
  let expanded = expand_snippets(cf).caddyfile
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
