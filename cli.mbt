///|
/// Output format for `audit` CLI subcommand.
#derive(Eq, Debug)
pub(all) enum AuditFormat {
  Text
  Json
  Markdown
  Sarif
  Html
}

///|
/// Output format for `topology` CLI subcommand.
#derive(Eq, Debug)
pub(all) enum TopologyFormat {
  Mermaid
  Dot
}

///|
/// CI gate threshold for `audit --fail-on <level>`.
#derive(Eq, Debug)
pub(all) enum FailOnLevel {
  Never
  OnError
  OnWarning
}

///|
/// Parsed CLI subcommand for `moon_caddyfile`.
#derive(Eq, Debug)
pub(all) enum CliCommand {
  Fmt
  Audit(AuditFormat, FailOnLevel, String)
  Adapt
  Topology(TopologyFormat)
  EnvExample
  Explain(String, String, String, String)
  Help
}

///|
/// Result of executing a `CliCommand` against an in-memory Caddyfile source.
#derive(Eq, Debug)
pub struct CliOutput {
  exit_code : Int32
  stdout : String
}

///|
/// Parse command-line arguments (excluding argv[0]) into a typed `CliCommand`.
pub fn parse_cli_args(args : Array[String]) -> Result[CliCommand, String] {
  if args.length() == 0 {
    return Ok(Help)
  }
  let sub = args[0]
  if sub == "help" || sub == "-h" || sub == "--help" {
    return Ok(Help)
  }
  if sub == "fmt" {
    return Ok(Fmt)
  }
  if sub == "adapt" {
    return Ok(Adapt)
  }
  if sub == "env" {
    return Ok(EnvExample)
  }
  if sub == "audit" {
    let mut fmt = AuditFormat::Text
    let mut fail_on = FailOnLevel::OnError
    let mut uri = "Caddyfile"
    let mut i = 1
    while i < args.length() {
      let flag = args[i]
      if flag == "--format" && i + 1 < args.length() {
        match args[i + 1] {
          "text" => fmt = AuditFormat::Text
          "json" => fmt = AuditFormat::Json
          "markdown" | "md" => fmt = AuditFormat::Markdown
          "sarif" => fmt = AuditFormat::Sarif
          "html" => fmt = AuditFormat::Html
          other => return Err("Unknown audit format: " + other)
        }
        i = i + 2
      } else if flag == "--fail-on" && i + 1 < args.length() {
        match args[i + 1] {
          "never" => fail_on = FailOnLevel::Never
          "error" => fail_on = FailOnLevel::OnError
          "warning" => fail_on = FailOnLevel::OnWarning
          other => return Err("Unknown --fail-on level: " + other)
        }
        i = i + 2
      } else if flag == "--uri" && i + 1 < args.length() {
        uri = args[i + 1]
        i = i + 2
      } else {
        return Err("Unknown option for `audit`: " + flag)
      }
    }
    return Ok(Audit(fmt, fail_on, uri))
  }
  if sub == "topology" {
    let mut fmt = TopologyFormat::Mermaid
    let mut i = 1
    while i < args.length() {
      if args[i] == "--format" && i + 1 < args.length() {
        match args[i + 1] {
          "mermaid" => fmt = TopologyFormat::Mermaid
          "dot" => fmt = TopologyFormat::Dot
          other => return Err("Unknown topology format: " + other)
        }
        i = i + 2
      } else {
        return Err("Unknown option for `topology`: " + args[i])
      }
    }
    return Ok(Topology(fmt))
  }
  if sub == "explain" {
    let mut scheme = "https"
    let mut host = ""
    let mut method_name = "GET"
    let mut path = "/"
    let mut i = 1
    while i < args.length() {
      let flag = args[i]
      if flag == "--scheme" && i + 1 < args.length() {
        scheme = args[i + 1]
        i = i + 2
      } else if flag == "--host" && i + 1 < args.length() {
        host = args[i + 1]
        i = i + 2
      } else if flag == "--method" && i + 1 < args.length() {
        method_name = args[i + 1]
        i = i + 2
      } else if flag == "--path" && i + 1 < args.length() {
        path = args[i + 1]
        i = i + 2
      } else {
        return Err("Unknown option for `explain`: " + flag)
      }
    }
    if host.length() == 0 {
      return Err("`explain` requires --host <hostname>")
    }
    return Ok(Explain(scheme, host, method_name, path))
  }
  Err("Unknown subcommand: " + sub)
}

///|
/// Return usage help text for the `moon_caddyfile` CLI.
pub fn cli_help_text() -> String {
  "moon_caddyfile v" +
  version() +
  " — Caddyfile parser, formatter, adapter, router & security auditor\n\n" +
  "Commands:\n" +
  "  fmt                                               Canonicalize Caddyfile\n" +
  "  audit [--format text|json|md|sarif|html] [--fail-on never|error|warning] [--uri <path>]\n" +
  "  adapt                                             Compile to Caddy v2 JSON\n" +
  "  topology [--format mermaid|dot]                   Render upstream topology\n" +
  "  env                                               Generate .env.example\n" +
  "  explain --host <host> [--scheme https] [--method GET] [--path /]\n" +
  "  help                                              Show this help\n"
}

///|
/// Execute a parsed `CliCommand` against a Caddyfile source string, returning
/// a CI-friendly exit code (`0` = ok, `1` = audit gate failed, `2` = parse error) and output.
pub fn run_cli_on_source(cmd : CliCommand, source : String) -> CliOutput {
  match cmd {
    Help => { exit_code: 0, stdout: cli_help_text(), }
    Fmt => {
      let (formatted, errors) = format_source(source)
      let code = if errors.length() > 0 { 2 } else { 0 }
      { exit_code: code, stdout: formatted, }
    }
    Adapt => {
      let parsed = parse(source)
      let code = if parsed.errors.length() > 0 { 2 } else { 0 }
      { exit_code: code, stdout: to_caddy_json(parsed.caddyfile), }
    }
    Topology(fmt) => {
      let parsed = parse(source)
      let out = match fmt {
        Mermaid => render_mermaid(parsed.caddyfile)
        Dot => render_dot(parsed.caddyfile)
      }
      { exit_code: 0, stdout: out, }
    }
    EnvExample => {
      let parsed = parse(source)
      { exit_code: 0, stdout: render_env_example(parsed.caddyfile), }
    }
    Explain(scheme, host, method_name, path) => {
      let parsed = parse(source)
      let req = RequestContext::new(scheme~, host~, method_name~, path~)
      let exp = explain_route(parsed.caddyfile, req)
      let buf = StringBuilder()
      match exp.matched_site {
        Some(s) => buf.write_string("site: " + s + "\n")
        None => buf.write_string("site: <none>\n")
      }
      match exp.matched_handler {
        Some(h) => buf.write_string("handler: " + h + "\n")
        None => buf.write_string("handler: <none>\n")
      }
      for step in exp.trace {
        let tag = if step.matched { "MATCH" } else { "SKIP " }
        buf.write_string(
          "  [" +
          tag +
          "] " +
          step.subject +
          " — " +
          step.detail +
          " (L" +
          step.span.line.to_string() +
          ")\n",
        )
      }
      let code = if exp.matched_handler is Some(_) { 0 } else { 1 }
      { exit_code: code, stdout: buf.to_string(), }
    }
    Audit(fmt, fail_on, uri) => {
      let (report, parse_errors) = audit_source(source)
      let rendered = match fmt {
        Text => render_text(report)
        Json => render_json(report)
        Markdown => render_markdown(report)
        Sarif => render_sarif(report, uri~)
        Html => render_html(report)
      }
      let exit_code = if parse_errors.length() > 0 {
        2
      } else {
        match fail_on {
          Never => 0
          OnError => if report.error_count > 0 { 1 } else { 0 }
          OnWarning =>
            if report.error_count > 0 || report.warning_count > 0 {
              1
            } else {
              0
            }
        }
      }
      { exit_code, stdout: rendered, }
    }
  }
}
