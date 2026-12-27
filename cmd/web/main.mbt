///|
/// Format a Caddyfile source string into canonical form.
#export_name("fmt_caddyfile")
pub fn fmt_caddyfile(source : String) -> String {
  let (formatted, errors) = @caddy.format_source(source)
  if errors.length() > 0 {
    let buf = StringBuilder()
    buf.write_string("# Parse errors:\n")
    for e in errors {
      buf.write_string(
        "# L" +
        e.span.line.to_string() +
        ":" +
        e.span.col.to_string() +
        " " +
        e.message +
        "\n",
      )
    }
    buf.write_string(formatted)
    buf.to_string()
  } else {
    formatted
  }
}

///|
/// Audit a Caddyfile and render the report in `text`, `json`, `markdown`, `sarif`, or `html`.
#export_name("audit_caddyfile")
pub fn audit_caddyfile(source : String, format : String) -> String {
  let (report, _) = @caddy.audit_source(source)
  match format {
    "json" => @caddy.render_json(report)
    "markdown" | "md" => @caddy.render_markdown(report)
    "sarif" => @caddy.render_sarif(report)
    "html" => @caddy.render_html(report)
    _ => @caddy.render_text(report)
  }
}

///|
/// Compile a Caddyfile into Caddy v2 standard `apps.http.servers` JSON.
#export_name("adapt_caddyfile")
pub fn adapt_caddyfile(source : String) -> String {
  let parsed = @caddy.parse(source)
  @caddy.to_caddy_json(parsed.caddyfile)
}

///|
/// Render upstream topology in `mermaid` or `dot` format.
#export_name("topology_caddyfile")
pub fn topology_caddyfile(source : String, format : String) -> String {
  let parsed = @caddy.parse(source)
  match format {
    "dot" => @caddy.render_dot(parsed.caddyfile)
    _ => @caddy.render_mermaid(parsed.caddyfile)
  }
}

///|
/// Generate a `.env.example` template from all `{$VAR}` placeholders.
#export_name("env_example_caddyfile")
pub fn env_example_caddyfile(source : String) -> String {
  let parsed = @caddy.parse(source)
  @caddy.render_env_example(parsed.caddyfile)
}

///|
/// Explain how a Caddyfile routes a simulated HTTP request.
#export_name("explain_caddyfile")
pub fn explain_caddyfile(
  source : String,
  scheme : String,
  host : String,
  method_name : String,
  path : String,
) -> String {
  let out = @caddy.run_cli_on_source(
    @caddy.CliCommand::Explain(scheme, host, method_name, path),
    source,
  )
  out.stdout
}
