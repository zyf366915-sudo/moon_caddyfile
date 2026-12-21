///|
fn str_contains_ci(haystack : String, needle : String) -> Bool {
  haystack.to_lower().contains(needle.to_lower())
}

///|
fn collect_named_matchers(
  directives : Array[Directive],
  defined : Array[String],
) -> Unit {
  for d in directives {
    if d.name.has_prefix("@") {
      defined.push(d.name)
    }
    if d.block.length() > 0 {
      collect_named_matchers(d.block, defined)
    }
  }
}

///|
fn has_header_name(directives : Array[Directive], target : String) -> Bool {
  for d in directives {
    if d.name == "header" {
      if d.args.length() >= 1 {
        for a in d.args {
          if str_contains_ci(a, target) {
            return true
          }
        }
      }
      for sub in d.block {
        if str_contains_ci(sub.name, target) {
          return true
        }
        for a in sub.args {
          if str_contains_ci(a, target) {
            return true
          }
        }
      }
    }
    if d.block.length() > 0 && has_header_name(d.block, target) {
      return true
    }
  }
  false
}

///|
fn has_reverse_proxy(directives : Array[Directive]) -> Bool {
  for d in directives {
    if d.name == "reverse_proxy" {
      return true
    }
    if d.block.length() > 0 && has_reverse_proxy(d.block) {
      return true
    }
  }
  false
}

///|
fn audit_directives_recursive(
  directives : Array[Directive],
  defined_matchers : Array[String],
  findings : Array[Finding],
) -> Unit {
  for d in directives {
    // CF006: `file_server browse` exposes directory listings
    if d.name == "file_server" {
      let mut has_browse = false
      for a in d.args {
        if a == "browse" {
          has_browse = true
        }
      }
      for sub in d.block {
        if sub.name == "browse" {
          has_browse = true
        }
      }
      if has_browse {
        findings.push({
          rule_id: "CF006",
          severity: Warning,
          message: "`file_server browse` exposes directory listings publicly",
          hint: "Remove `browse` unless public directory indexing is intentionally required.",
          span: d.span,
        })
      }
    }

    // CF008: Empty `reverse_proxy` with no upstream targets
    if d.name == "reverse_proxy" {
      let mut has_target = false
      let start_idx = if d.args.length() > 0 && is_matcher_arg(d.args[0]) {
        1
      } else {
        0
      }
      if d.args.length() > start_idx {
        has_target = true
      }
      for sub in d.block {
        if sub.name == "to" && sub.args.length() > 0 {
          has_target = true
        }
      }
      if !has_target {
        findings.push({
          rule_id: "CF008",
          severity: Error,
          message: "`reverse_proxy` directive has no upstream target configured",
          hint: "Specify at least one upstream address (e.g. `reverse_proxy localhost:8080`) or a `to` subdirective.",
          span: d.span,
        })
      }
    }

    // CF009: Undefined named matcher `@name` referenced as first arg
    if !d.name.has_prefix("@") &&
      d.args.length() > 0 &&
      d.args[0].has_prefix("@") {
      let matcher_ref = d.args[0]
      if !stack_contains(defined_matchers, matcher_ref) {
        findings.push({
          rule_id: "CF009",
          severity: Warning,
          message: "Directive `" +
          d.name +
          "` references undefined named matcher `" +
          matcher_ref +
          "`",
          hint: "Define `" +
          matcher_ref +
          " { ... }` in the same site block before referencing it.",
          span: d.span,
        })
      }
    }

    // CF010: Potential hardcoded secret in `basicauth`/`basic_auth` or `Authorization` header
    if d.name == "basicauth" || d.name == "basic_auth" {
      for sub in d.block {
        if sub.args.length() >= 1 {
          let val = sub.args[0]
          if !val.has_prefix("{$") {
            findings.push({
              rule_id: "CF010",
              severity: Warning,
              message: "Hardcoded credential hash in `" +
              d.name +
              "` for user `" +
              sub.name +
              "`",
              hint: "Use an environment placeholder such as `{$BASIC_AUTH_HASH}` instead of committing credentials.",
              span: sub.span,
            })
          }
        }
      }
    }
    if d.name == "header" || d.name == "header_up" {
      if d.args.length() >= 2 &&
        str_contains_ci(d.args[0], "authorization") &&
        !d.args[1].contains("{$") {
        findings.push({
          rule_id: "CF010",
          severity: Warning,
          message: "Potential hardcoded secret in `Authorization` header",
          hint: "Inject tokens from environment variables via `{$API_TOKEN}`.",
          span: d.span,
        })
      }
    }

    if d.block.length() > 0 {
      audit_directives_recursive(d.block, defined_matchers, findings)
    }
  }
}

///|
/// Run all security and best-practice audit rules (`CF001`–`CF010`) on a parsed Caddyfile.
pub fn audit(cf : Caddyfile) -> AuditReport {
  let findings : Array[Finding] = []
  let expansion = expand_snippets(cf)
  let expanded_cf = expansion.caddyfile

  // CF001: Undefined snippet imports
  for item in expansion.undefined_imports {
    let (name, span) = item
    findings.push({
      rule_id: "CF001",
      severity: Error,
      message: "Undefined snippet `" + name + "` referenced by `import`",
      hint: "Define `(" +
      name +
      ") { ... }` before importing it or verify the snippet name.",
      span,
    })
  }

  // CF002: Circular snippet imports
  for item in expansion.import_cycles {
    let (cycle, span) = item
    let buf = StringBuilder()
    for i = 0; i < cycle.length(); i = i + 1 {
      if i > 0 {
        buf.write_string(" -> ")
      }
      buf.write_string(cycle[i])
    }
    findings.push({
      rule_id: "CF002",
      severity: Error,
      message: "Circular snippet import detected: " + buf.to_string(),
      hint: "Break the recursive `import` chain between snippets.",
      span,
    })
  }

  // CF004: `auto_https off` in global options
  match expanded_cf.global_options {
    Some(g) =>
      for d in g.directives {
        if d.name == "auto_https" && d.args.length() > 0 && d.args[0] == "off" {
          findings.push({
            rule_id: "CF004",
            severity: Warning,
            message: "`auto_https off` disables automatic TLS certificate management",
            hint: "Only disable `auto_https` when TLS is terminated by an upstream load balancer.",
            span: d.span,
          })
        }
      }
    None => ()
  }

  // CF003: Duplicate site addresses across site blocks
  let seen_addresses : Array[String] = []
  for site in expanded_cf.sites {
    for addr in site.addresses {
      if stack_contains(seen_addresses, addr) {
        findings.push({
          rule_id: "CF003",
          severity: Warning,
          message: "Duplicate site address `" +
          addr +
          "` declared multiple times",
          hint: "Merge duplicate site blocks into a single block to avoid ambiguous routing.",
          span: site.span,
        })
      } else {
        seen_addresses.push(addr)
      }
    }

    // CF005: Plain HTTP site with `reverse_proxy`
    let mut is_plain_http = false
    let mut is_https_site = false
    for addr in site.addresses {
      let parsed = parse_site_address(addr)
      if parsed.scheme == "http" {
        is_plain_http = true
      } else if parsed.scheme == "https" &&
        parsed.host != "localhost" &&
        parsed.host != "127.0.0.1" {
        is_https_site = true
      }
    }
    if is_plain_http && has_reverse_proxy(site.directives) {
      findings.push({
        rule_id: "CF005",
        severity: Warning,
        message: "Plain `http://` site exposes a `reverse_proxy` without TLS encryption",
        hint: "Serve over HTTPS (remove `http://` or terminate TLS) for production traffic.",
        span: site.span,
      })
    }

    // CF007: Missing recommended security headers on public HTTPS sites
    if is_https_site {
      let missing : Array[String] = []
      if !has_header_name(site.directives, "Strict-Transport-Security") {
        missing.push("Strict-Transport-Security")
      }
      if !has_header_name(site.directives, "X-Content-Type-Options") {
        missing.push("X-Content-Type-Options")
      }
      if !has_header_name(site.directives, "X-Frame-Options") {
        missing.push("X-Frame-Options")
      }
      if missing.length() > 0 {
        let mbuf = StringBuilder()
        for i = 0; i < missing.length(); i = i + 1 {
          if i > 0 {
            mbuf.write_string(", ")
          }
          mbuf.write_string(missing[i])
        }
        findings.push({
          rule_id: "CF007",
          severity: Info,
          message: "HTTPS site is missing recommended security headers: " +
          mbuf.to_string(),
          hint: "Add a `header` block setting HSTS, `X-Content-Type-Options nosniff`, and `X-Frame-Options DENY`.",
          span: site.span,
        })
      }
    }

    let defined_matchers : Array[String] = []
    collect_named_matchers(site.directives, defined_matchers)
    audit_directives_recursive(site.directives, defined_matchers, findings)
  }

  let mut error_count = 0
  let mut warning_count = 0
  let mut info_count = 0
  for f in findings {
    match f.severity {
      Error => error_count = error_count + 1
      Warning => warning_count = warning_count + 1
      Info => info_count = info_count + 1
    }
  }

  let upstreams = extract_upstreams(cf)
  {
    findings,
    error_count,
    warning_count,
    info_count,
    site_count: cf.sites.length(),
    snippet_count: cf.snippets.length(),
    upstream_count: upstreams.length(),
  }
}

///|
/// Parse and audit a Caddyfile source string in one call.
pub fn audit_source(source : String) -> (AuditReport, Array[ParseError]) {
  let parsed = parse(source)
  (audit(parsed.caddyfile), parsed.errors)
}
