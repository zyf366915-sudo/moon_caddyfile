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
