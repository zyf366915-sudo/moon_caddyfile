///|
fn needs_quoting(s : String) -> Bool {
  if s.length() == 0 {
    return true
  }
  for c in s {
    if c == ' ' || c == '\t' || c == '\n' || c == '\r' || c == '"' || c == '#' {
      return true
    }
  }
  false
}

///|
fn format_token_value(s : String) -> String {
  if !needs_quoting(s) {
    return s
  }
  let buf = StringBuilder()
  buf.write_char('"')
  for c in s {
    match c {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\t' => buf.write_string("\\t")
      '\r' => buf.write_string("\\r")
      _ => buf.write_char(c)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
fn write_indent(buf : StringBuilder, depth : Int32) -> Unit {
  let mut i = 0
  while i < depth {
    buf.write_char('\t')
    i = i + 1
  }
}

///|
fn format_directive(buf : StringBuilder, d : Directive, depth : Int32) -> Unit {
  write_indent(buf, depth)
  buf.write_string(format_token_value(d.name))
  for arg in d.args {
    buf.write_char(' ')
    buf.write_string(format_token_value(arg))
  }
  if d.block.length() > 0 {
    buf.write_string(" {\n")
    for child in d.block {
      format_directive(buf, child, depth + 1)
    }
    write_indent(buf, depth)
    buf.write_string("}\n")
  } else {
    buf.write_char('\n')
  }
}

///|
/// Format a parsed Caddyfile AST into canonical Caddyfile text (equivalent to `caddy fmt`).
pub fn format(cf : Caddyfile) -> String {
  let buf = StringBuilder()
  let mut wrote_section = false

  match cf.global_options {
    Some(g) => {
      buf.write_string("{\n")
      for d in g.directives {
        format_directive(buf, d, 1)
      }
      buf.write_string("}\n")
      wrote_section = true
    }
    None => ()
  }

  for sn in cf.snippets {
    if wrote_section {
      buf.write_char('\n')
    }
    buf.write_char('(')
    buf.write_string(sn.name)
    buf.write_string(") {\n")
    for d in sn.directives {
      format_directive(buf, d, 1)
    }
    buf.write_string("}\n")
    wrote_section = true
  }

  for site in cf.sites {
    if wrote_section {
      buf.write_char('\n')
    }
    for idx = 0; idx < site.addresses.length(); idx = idx + 1 {
      if idx > 0 {
        buf.write_string(", ")
      }
      buf.write_string(site.addresses[idx])
    }
    buf.write_string(" {\n")
    for d in site.directives {
      format_directive(buf, d, 1)
    }
    buf.write_string("}\n")
    wrote_section = true
  }

  buf.to_string()
}

///|
/// Parse and canonically format a Caddyfile source string.
pub fn format_source(source : String) -> (String, Array[ParseError]) {
  let res = parse(source)
  (format(res.caddyfile), res.errors)
}
