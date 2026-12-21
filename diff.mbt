///|
/// Summary of structural and security regressions between two Caddyfile versions.
#derive(Eq, Debug)
pub struct ConfigDiff {
  added_sites : Array[String]
  removed_sites : Array[String]
  added_upstreams : Array[String]
  removed_upstreams : Array[String]
  new_findings : Array[Finding]
  resolved_findings : Array[Finding]
}

///|
fn collect_all_site_addresses(cf : Caddyfile) -> Array[String] {
  let out : Array[String] = []
  for site in cf.sites {
    for addr in site.addresses {
      if !stack_contains(out, addr) {
        out.push(addr)
      }
    }
  }
  out
}

///|
fn collect_upstream_keys(cf : Caddyfile) -> Array[String] {
  let upstreams = extract_upstreams(cf)
  let out : Array[String] = []
  for u in upstreams {
    let key = u.site + " -> " + u.upstream
    if !stack_contains(out, key) {
      out.push(key)
    }
  }
  out
}

///|
fn finding_key(f : Finding) -> String {
  f.rule_id + "|" + f.message
}

///|
fn has_finding_key(findings : Array[Finding], key : String) -> Bool {
  for f in findings {
    if finding_key(f) == key {
      return true
    }
  }
  false
}

///|
/// Compare a baseline Caddyfile against a candidate Caddyfile to detect site,
/// upstream, and security-finding regressions.
pub fn diff_caddyfiles(before : Caddyfile, after : Caddyfile) -> ConfigDiff {
  let before_sites = collect_all_site_addresses(before)
  let after_sites = collect_all_site_addresses(after)
  let added_sites : Array[String] = []
  let removed_sites : Array[String] = []

  for s in after_sites {
    if !stack_contains(before_sites, s) {
      added_sites.push(s)
    }
  }
  for s in before_sites {
    if !stack_contains(after_sites, s) {
      removed_sites.push(s)
    }
  }

  let before_up = collect_upstream_keys(before)
  let after_up = collect_upstream_keys(after)
  let added_upstreams : Array[String] = []
  let removed_upstreams : Array[String] = []

  for u in after_up {
    if !stack_contains(before_up, u) {
      added_upstreams.push(u)
    }
  }
  for u in before_up {
    if !stack_contains(after_up, u) {
      removed_upstreams.push(u)
    }
  }

  let before_audit = audit(before)
  let after_audit = audit(after)
  let new_findings : Array[Finding] = []
  let resolved_findings : Array[Finding] = []

  for f in after_audit.findings {
    if !has_finding_key(before_audit.findings, finding_key(f)) {
      new_findings.push(f)
    }
  }
  for f in before_audit.findings {
    if !has_finding_key(after_audit.findings, finding_key(f)) {
      resolved_findings.push(f)
    }
  }

  {
    added_sites,
    removed_sites,
    added_upstreams,
    removed_upstreams,
    new_findings,
    resolved_findings,
  }
}

///|
/// Render a `ConfigDiff` as a concise Markdown changelog/regression summary.
pub fn render_diff_markdown(diff : ConfigDiff) -> String {
  let buf = StringBuilder()
  buf.write_string("## Caddyfile Diff Summary\n\n")
  buf.write_string(
    "- Sites: +" +
    diff.added_sites.length().to_string() +
    " / -" +
    diff.removed_sites.length().to_string() +
    "\n",
  )
  buf.write_string(
    "- Upstreams: +" +
    diff.added_upstreams.length().to_string() +
    " / -" +
    diff.removed_upstreams.length().to_string() +
    "\n",
  )
  buf.write_string(
    "- Audit findings: +" +
    diff.new_findings.length().to_string() +
    " new / -" +
    diff.resolved_findings.length().to_string() +
    " resolved\n",
  )
  buf.to_string()
}
