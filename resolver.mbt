///|
/// Result of expanding `import` directives across a Caddyfile.
#derive(Eq, Debug)
pub struct ExpansionResult {
  caddyfile : Caddyfile
  undefined_imports : Array[(String, Span)]
  import_cycles : Array[(Array[String], Span)]
}

///|
fn find_snippet(snippets : Array[Snippet], name : String) -> Snippet? {
  for sn in snippets {
    if sn.name == name {
      return Some(sn)
    }
  }
  None
}

///|
fn replace_all(text : String, pattern : String, replacement : String) -> String {
  if pattern.length() == 0 {
    return text
  }
  let t = chars_of(text)
  let p = chars_of(pattern)
  let tn = t.length()
  let pn = p.length()
  if pn > tn {
    return text
  }
  let buf = StringBuilder()
  let mut i = 0
  while i < tn {
    let mut matched = false
    if i + pn <= tn {
      matched = true
      let mut j = 0
      while j < pn {
        if t[i + j] != p[j] {
          matched = false
          break
        }
        j = j + 1
      }
    }
    if matched {
      buf.write_string(replacement)
      i = i + pn
    } else {
      buf.write_char(t[i])
      i = i + 1
    }
  }
  buf.to_string()
}

///|
fn substitute_args(text : String, args : Array[String]) -> String {
  let mut out = text
  // Support Caddy v2 variadic `{args[:]}` placeholder
  let all_buf = StringBuilder()
  for idx = 0; idx < args.length(); idx = idx + 1 {
    if idx > 0 {
      all_buf.write_char(' ')
    }
    all_buf.write_string(args[idx])
  }
  out = replace_all(out, "{args[:]}", all_buf.to_string())
  for idx = 0; idx < args.length(); idx = idx + 1 {
    let k = idx.to_string()
    out = replace_all(out, "{args[" + k + "]}", args[idx])
    out = replace_all(out, "{args." + k + "}", args[idx])
  }
  out
}

///|
fn substitute_directive(d : Directive, args : Array[String]) -> Directive {
  let new_args : Array[String] = []
  for a in d.args {
    new_args.push(substitute_args(a, args))
  }
  let new_block : Array[Directive] = []
  for child in d.block {
    new_block.push(substitute_directive(child, args))
  }
  {
    name: substitute_args(d.name, args),
    args: new_args,
    block: new_block,
    span: d.span,
  }
}

///|
fn stack_contains(stack : Array[String], name : String) -> Bool {
  for s in stack {
    if s == name {
      return true
    }
  }
  false
}

///|
fn expand_directives(
  directives : Array[Directive],
  snippets : Array[Snippet],
  stack : Array[String],
  undefined_imports : Array[(String, Span)],
  import_cycles : Array[(Array[String], Span)],
) -> Array[Directive] {
  let out : Array[Directive] = []
  for d in directives {
    if d.name == "import" && d.args.length() >= 1 {
      let target = d.args[0]
      let import_args : Array[String] = []
      for i = 1; i < d.args.length(); i = i + 1 {
        import_args.push(d.args[i])
      }
      if stack_contains(stack, target) {
        let cycle : Array[String] = []
        for s in stack {
          cycle.push(s)
        }
        cycle.push(target)
        import_cycles.push((cycle, d.span))
        continue
      }
      match find_snippet(snippets, target) {
        Some(sn) => {
          stack.push(target)
          let substituted : Array[Directive] = []
          for sd in sn.directives {
            substituted.push(substitute_directive(sd, import_args))
          }
          let expanded = expand_directives(
            substituted, snippets, stack, undefined_imports, import_cycles,
          )
          ignore(stack.pop())
          for ed in expanded {
            out.push(ed)
          }
        }
        None => {
          // Only report as undefined snippet if it doesn't look like a file path glob
          if !target.contains("/") &&
            !target.contains("*") &&
            !target.contains(".") {
            undefined_imports.push((target, d.span))
          }
          out.push(d)
        }
      }
    } else {
      let expanded_block = expand_directives(
        d.block,
        snippets,
        stack,
        undefined_imports,
        import_cycles,
      )
      out.push({
        name: d.name,
        args: d.args,
        block: expanded_block,
        span: d.span,
      })
    }
  }
  out
}

///|
/// Expand all `import <snippet>` directives across site blocks with cycle detection.
pub fn expand_snippets(cf : Caddyfile) -> ExpansionResult {
  let undefined_imports : Array[(String, Span)] = []
  let import_cycles : Array[(Array[String], Span)] = []
  let new_sites : Array[SiteBlock] = []
  for site in cf.sites {
    let stack : Array[String] = []
    let expanded = expand_directives(
      site.directives,
      cf.snippets,
      stack,
      undefined_imports,
      import_cycles,
    )
    new_sites.push({
      addresses: site.addresses,
      directives: expanded,
      span: site.span,
    })
  }
  {
    caddyfile: {
      global_options: cf.global_options,
      snippets: cf.snippets,
      sites: new_sites,
    },
    undefined_imports,
    import_cycles,
  }
}

///|
fn find_char(chars : Array[Char], target : Char, start : Int32) -> Int32 {
  let mut i = start
  while i < chars.length() {
    if chars[i] == target {
      return i
    }
    i = i + 1
  }
  -1
}

///|
/// Parse a Caddyfile site address (e.g. `https://api.example.com:8443/v1`, `:80`, `*.example.com`).
pub fn parse_site_address(raw : String) -> SiteAddress {
  let mut rest = raw
  let mut scheme = ""
  if rest.has_prefix("https://") {
    scheme = "https"
    let c = chars_of(rest)
    rest = slice_to_string(c, 8, c.length())
  } else if rest.has_prefix("http://") {
    scheme = "http"
    let c = chars_of(rest)
    rest = slice_to_string(c, 7, c.length())
  }

  let chars = chars_of(rest)
  let slash_idx = find_char(chars, '/', 0)
  let (host_port, path) = if slash_idx >= 0 {
    (
      slice_to_string(chars, 0, slash_idx),
      slice_to_string(chars, slash_idx, chars.length()),
    )
  } else {
    (rest, "")
  }

  let hp_chars = chars_of(host_port)
  let (host, port) = if hp_chars.length() > 0 && hp_chars[0] == '[' {
    // Bracketed IPv6 literal, e.g. `[::1]:8080` or `[::1]`
    let close_idx = find_char(hp_chars, ']', 1)
    if close_idx >= 0 {
      let ipv6_host = slice_to_string(hp_chars, 0, close_idx + 1)
      if close_idx + 1 < hp_chars.length() && hp_chars[close_idx + 1] == ':' {
        (ipv6_host, slice_to_string(hp_chars, close_idx + 2, hp_chars.length()))
      } else {
        (ipv6_host, "")
      }
    } else {
      (host_port, "")
    }
  } else {
    let colon_idx = find_char(hp_chars, ':', 0)
    if colon_idx >= 0 {
      (
        slice_to_string(hp_chars, 0, colon_idx),
        slice_to_string(hp_chars, colon_idx + 1, hp_chars.length()),
      )
    } else {
      (host_port, "")
    }
  }

  let effective_scheme = if scheme.length() > 0 {
    scheme
  } else if port == "80" {
    "http"
  } else {
    "https"
  }

  let is_wildcard = host.has_prefix("*.") || host == ""
  { raw, scheme: effective_scheme, host, port, path, is_wildcard, }
}

///|
fn is_matcher_arg(arg : String) -> Bool {
  arg.has_prefix("@") || arg.has_prefix("/") || arg == "*"
}

///|
fn collect_upstreams_in_directives(
  site_label : String,
  directives : Array[Directive],
  out : Array[UpstreamTarget],
) -> Unit {
  for d in directives {
    if d.name == "reverse_proxy" {
      let mut matcher = "*"
      let mut start_idx = 0
      if d.args.length() > 0 && is_matcher_arg(d.args[0]) {
        matcher = d.args[0]
        start_idx = 1
      }
      let mut found_inline = false
      for i = start_idx; i < d.args.length(); i = i + 1 {
        found_inline = true
        out.push({
          site: site_label,
          matcher,
          upstream: d.args[i],
          span: d.span,
        })
      }
      for sub in d.block {
        if sub.name == "to" {
          for target in sub.args {
            found_inline = true
            out.push({
              site: site_label,
              matcher,
              upstream: target,
              span: sub.span,
            })
          }
        }
      }
      ignore(found_inline)
    }
    if d.block.length() > 0 {
      collect_upstreams_in_directives(site_label, d.block, out)
    }
  }
}

///|
/// Extract all `reverse_proxy` upstream targets from a Caddyfile (after snippet expansion).
pub fn extract_upstreams(cf : Caddyfile) -> Array[UpstreamTarget] {
  let expanded = expand_snippets(cf).caddyfile
  let out : Array[UpstreamTarget] = []
  for site in expanded.sites {
    let label = if site.addresses.length() > 0 {
      site.addresses[0]
    } else {
      "(unnamed)"
    }
    collect_upstreams_in_directives(label, site.directives, out)
  }
  out
}
