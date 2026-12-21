///|
fn json_escape(s : String) -> String {
  let buf = StringBuilder()
  buf.write_char('"')
  for c in s {
    match c {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\r' => buf.write_string("\\r")
      '\t' => buf.write_string("\\t")
      _ => buf.write_char(c)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
/// Render an `AuditReport` as human-readable plain text.
pub fn render_text(report : AuditReport) -> String {
  let buf = StringBuilder()
  buf.write_string("Caddyfile Audit Summary: ")
  buf.write_string(report.site_count.to_string())
  buf.write_string(" site(s), ")
  buf.write_string(report.snippet_count.to_string())
  buf.write_string(" snippet(s), ")
  buf.write_string(report.upstream_count.to_string())
  buf.write_string(" upstream(s)\n")
  buf.write_string("Findings: ")
  buf.write_string(report.error_count.to_string())
  buf.write_string(" error(s), ")
  buf.write_string(report.warning_count.to_string())
  buf.write_string(" warning(s), ")
  buf.write_string(report.info_count.to_string())
  buf.write_string(" info\n")
  if report.findings.length() == 0 {
    buf.write_string("All checks passed.\n")
    return buf.to_string()
  }
  for f in report.findings {
    buf.write_string("[")
    buf.write_string(f.severity.to_string().to_upper())
    buf.write_string("] ")
    buf.write_string(f.rule_id)
    buf.write_string(" (line ")
    buf.write_string(f.span.line.to_string())
    buf.write_string(":")
    buf.write_string(f.span.col.to_string())
    buf.write_string("): ")
    buf.write_string(f.message)
    buf.write_string("\n  Hint: ")
    buf.write_string(f.hint)
    buf.write_char('\n')
  }
  buf.to_string()
}

///|
/// Render an `AuditReport` as structured JSON.
pub fn render_json(report : AuditReport) -> String {
  let buf = StringBuilder()
  buf.write_string("{\n")
  buf.write_string("  \"summary\": {\n")
  buf.write_string("    \"sites\": " + report.site_count.to_string() + ",\n")
  buf.write_string(
    "    \"snippets\": " + report.snippet_count.to_string() + ",\n",
  )
  buf.write_string(
    "    \"upstreams\": " + report.upstream_count.to_string() + ",\n",
  )
  buf.write_string("    \"errors\": " + report.error_count.to_string() + ",\n")
  buf.write_string(
    "    \"warnings\": " + report.warning_count.to_string() + ",\n",
  )
  buf.write_string("    \"info\": " + report.info_count.to_string() + "\n")
  buf.write_string("  },\n")
  buf.write_string("  \"findings\": [")
  if report.findings.length() > 0 {
    buf.write_char('\n')
  }
  for i = 0; i < report.findings.length(); i = i + 1 {
    let f = report.findings[i]
    buf.write_string("    {\n")
    buf.write_string("      \"ruleId\": " + json_escape(f.rule_id) + ",\n")
    buf.write_string(
      "      \"severity\": " + json_escape(f.severity.to_string()) + ",\n",
    )
    buf.write_string("      \"line\": " + f.span.line.to_string() + ",\n")
    buf.write_string("      \"column\": " + f.span.col.to_string() + ",\n")
    buf.write_string("      \"message\": " + json_escape(f.message) + ",\n")
    buf.write_string("      \"hint\": " + json_escape(f.hint) + "\n")
    buf.write_string("    }")
    if i + 1 < report.findings.length() {
      buf.write_char(',')
    }
    buf.write_char('\n')
  }
  buf.write_string("  ]\n}\n")
  buf.to_string()
}

///|
/// Render an `AuditReport` as a Markdown table.
pub fn render_markdown(report : AuditReport) -> String {
  let buf = StringBuilder()
  buf.write_string("# Caddyfile Audit Report\n\n")
  buf.write_string(
    "- **Sites**: " +
    report.site_count.to_string() +
    " | **Snippets**: " +
    report.snippet_count.to_string() +
    " | **Upstreams**: " +
    report.upstream_count.to_string() +
    "\n",
  )
  buf.write_string(
    "- **Findings**: " +
    report.error_count.to_string() +
    " error(s), " +
    report.warning_count.to_string() +
    " warning(s), " +
    report.info_count.to_string() +
    " info\n\n",
  )
  if report.findings.length() == 0 {
    buf.write_string("All checks passed.\n")
    return buf.to_string()
  }
  buf.write_string("| Rule | Severity | Location | Message | Hint |\n")
  buf.write_string("| :--- | :--- | :--- | :--- | :--- |\n")
  for f in report.findings {
    buf.write_string("| `")
    buf.write_string(f.rule_id)
    buf.write_string("` | ")
    buf.write_string(f.severity.to_string())
    buf.write_string(" | L")
    buf.write_string(f.span.line.to_string())
    buf.write_string(":")
    buf.write_string(f.span.col.to_string())
    buf.write_string(" | ")
    buf.write_string(f.message)
    buf.write_string(" | ")
    buf.write_string(f.hint)
    buf.write_string(" |\n")
  }
  buf.to_string()
}

///|
fn sarif_level(sev : Severity) -> String {
  match sev {
    Error => "error"
    Warning => "warning"
    Info => "note"
  }
}

///|
/// Render an `AuditReport` in SARIF 2.1.0 format for CI / GitHub Code Scanning.
pub fn render_sarif(
  report : AuditReport,
  uri~ : String = "Caddyfile",
) -> String {
  let buf = StringBuilder()
  buf.write_string("{\n")
  buf.write_string("  \"version\": \"2.1.0\",\n")
  buf.write_string(
    "  \"$schema\": \"https://json.schemastore.org/sarif-2.1.0.json\",\n",
  )
  buf.write_string("  \"runs\": [\n")
  buf.write_string("    {\n")
  buf.write_string("      \"tool\": {\n")
  buf.write_string("        \"driver\": {\n")
  buf.write_string("          \"name\": \"moon_caddyfile\",\n")
  buf.write_string("          \"version\": \"0.1.0\"\n")
  buf.write_string("        }\n")
  buf.write_string("      },\n")
  buf.write_string("      \"results\": [")
  if report.findings.length() > 0 {
    buf.write_char('\n')
  }
  for i = 0; i < report.findings.length(); i = i + 1 {
    let f = report.findings[i]
    buf.write_string("        {\n")
    buf.write_string("          \"ruleId\": " + json_escape(f.rule_id) + ",\n")
    buf.write_string(
      "          \"level\": " + json_escape(sarif_level(f.severity)) + ",\n",
    )
    buf.write_string(
      "          \"message\": { \"text\": " +
      json_escape(f.message + " " + f.hint) +
      " },\n",
    )
    buf.write_string("          \"locations\": [{\n")
    buf.write_string("            \"physicalLocation\": {\n")
    buf.write_string(
      "              \"artifactLocation\": { \"uri\": " +
      json_escape(uri) +
      " },\n",
    )
    buf.write_string(
      "              \"region\": { \"startLine\": " +
      f.span.line.to_string() +
      ", \"startColumn\": " +
      f.span.col.to_string() +
      " }\n",
    )
    buf.write_string("            }\n")
    buf.write_string("          }]\n")
    buf.write_string("        }")
    if i + 1 < report.findings.length() {
      buf.write_char(',')
    }
    buf.write_char('\n')
  }
  buf.write_string("      ]\n")
  buf.write_string("    }\n")
  buf.write_string("  ]\n}\n")
  buf.to_string()
}

///|
/// Render a Mermaid `flowchart LR` topology diagram of Sites -> Matchers -> Upstreams.
pub fn render_mermaid(cf : Caddyfile) -> String {
  let upstreams = extract_upstreams(cf)
  let buf = StringBuilder()
  buf.write_string("flowchart LR\n")
  if upstreams.length() == 0 {
    buf.write_string("  empty[\"No reverse_proxy upstreams found\"]\n")
    return buf.to_string()
  }
  for idx = 0; idx < upstreams.length(); idx = idx + 1 {
    let u = upstreams[idx]
    let s_id = "site_" + idx.to_string()
    let u_id = "up_" + idx.to_string()
    buf.write_string("  ")
    buf.write_string(s_id)
    buf.write_string("[\"")
    buf.write_string(u.site)
    buf.write_string("\"] -->|\"")
    buf.write_string(u.matcher)
    buf.write_string("\"| ")
    buf.write_string(u_id)
    buf.write_string("[\"")
    buf.write_string(u.upstream)
    buf.write_string("\"]\n")
  }
  buf.to_string()
}

///|
/// Render a Graphviz DOT directed graph of Sites -> Upstreams.
pub fn render_dot(cf : Caddyfile) -> String {
  let upstreams = extract_upstreams(cf)
  let buf = StringBuilder()
  buf.write_string("digraph caddyfile {\n")
  buf.write_string("  rankdir=LR;\n")
  for idx = 0; idx < upstreams.length(); idx = idx + 1 {
    let u = upstreams[idx]
    buf.write_string("  ")
    buf.write_string(json_escape(u.site))
    buf.write_string(" -> ")
    buf.write_string(json_escape(u.upstream))
    buf.write_string(" [label=")
    buf.write_string(json_escape(u.matcher))
    buf.write_string("];\n")
  }
  buf.write_string("}\n")
  buf.to_string()
}

///|
fn html_escape(s : String) -> String {
  let buf = StringBuilder()
  for c in s {
    match c {
      '&' => buf.write_string("&amp;")
      '<' => buf.write_string("&lt;")
      '>' => buf.write_string("&gt;")
      '"' => buf.write_string("&quot;")
      _ => buf.write_char(c)
    }
  }
  buf.to_string()
}

///|
/// Render a self-contained offline HTML audit dashboard for an `AuditReport`.
pub fn render_html(report : AuditReport) -> String {
  let buf = StringBuilder()
  buf.write_string("<!doctype html>\n<html lang=\"en\">\n<head>\n")
  buf.write_string("<meta charset=\"utf-8\">\n")
  buf.write_string("<title>moon_caddyfile Audit Report</title>\n")
  buf.write_string(
    "<style>body{font-family:system-ui,sans-serif;max-width:960px;margin:2rem auto;padding:0 1rem;color:#1f2937}table{width:100%;border-collapse:collapse}th,td{border:1px solid #e5e7eb;padding:.5rem .75rem;text-align:left}th{background:#f9fafb}.error{color:#b91c1c;font-weight:600}.warning{color:#b45309;font-weight:600}.info{color:#1d4ed8;font-weight:600}</style>\n",
  )
  buf.write_string(
    "</head>\n<body>\n<h1>Caddyfile Audit Report</h1>\n<p>Sites: ",
  )
  buf.write_string(report.site_count.to_string())
  buf.write_string(" | Snippets: ")
  buf.write_string(report.snippet_count.to_string())
  buf.write_string(" | Upstreams: ")
  buf.write_string(report.upstream_count.to_string())
  buf.write_string(
    "</p>\n<table><thead><tr><th>Rule</th><th>Severity</th><th>Line</th><th>Message</th><th>Hint</th></tr></thead><tbody>\n",
  )
  for f in report.findings {
    let sev = f.severity.to_string()
    buf.write_string("<tr><td><code>")
    buf.write_string(html_escape(f.rule_id))
    buf.write_string("</code></td><td class=\"")
    buf.write_string(sev)
    buf.write_string("\">")
    buf.write_string(sev)
    buf.write_string("</td><td>L")
    buf.write_string(f.span.line.to_string())
    buf.write_string(":")
    buf.write_string(f.span.col.to_string())
    buf.write_string("</td><td>")
    buf.write_string(html_escape(f.message))
    buf.write_string("</td><td>")
    buf.write_string(html_escape(f.hint))
    buf.write_string("</td></tr>\n")
  }
  buf.write_string("</tbody></table>\n</body>\n</html>\n")
  buf.to_string()
}
