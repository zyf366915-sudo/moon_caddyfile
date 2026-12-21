///|
/// TLS mode inferred for a site block.
#derive(Eq, Debug)
pub(all) enum TlsMode {
  AutoHttps
  InternalCa
  CustomCert(String, String)
  Disabled
}

///|
/// Security posture summary for a single site block.
#derive(Eq, Debug)
pub struct SitePolicySummary {
  site : String
  tls_mode : TlsMode
  has_hsts : Bool
  has_nosniff : Bool
  has_frame_options : Bool
  allows_wildcard_cors : Bool
}

///|
fn detect_tls_mode(site : SiteBlock, global_auto_https_off : Bool) -> TlsMode {
  for d in site.directives {
    if d.name == "tls" {
      if d.args.length() >= 1 && d.args[0] == "internal" {
        return InternalCa
      }
      if d.args.length() >= 2 {
        return CustomCert(d.args[0], d.args[1])
      }
    }
  }
  if global_auto_https_off {
    return Disabled
  }
  for addr in site.addresses {
    if parse_site_address(addr).scheme == "http" {
      return Disabled
    }
  }
  AutoHttps
}

///|
fn has_wildcard_cors(directives : Array[Directive]) -> Bool {
  for d in directives {
    if d.name == "header" {
      if d.args.length() >= 2 &&
        str_contains_ci(d.args[0], "access-control-allow-origin") &&
        d.args[1] == "*" {
        return true
      }
      for sub in d.block {
        if str_contains_ci(sub.name, "access-control-allow-origin") &&
          sub.args.length() >= 1 &&
          sub.args[0] == "*" {
          return true
        }
      }
    }
    if d.block.length() > 0 && has_wildcard_cors(d.block) {
      return true
    }
  }
  false
}

///|
/// Inspect TLS, security headers, and CORS posture for every site block in a Caddyfile.
pub fn inspect_policies(cf : Caddyfile) -> Array[SitePolicySummary] {
  let expanded = expand_snippets(cf).caddyfile
  let mut global_auto_https_off = false
  match expanded.global_options {
    Some(g) =>
      for d in g.directives {
        if d.name == "auto_https" && d.args.length() > 0 && d.args[0] == "off" {
          global_auto_https_off = true
        }
      }
    None => ()
  }
  let out : Array[SitePolicySummary] = []
  for site in expanded.sites {
    let label = if site.addresses.length() > 0 {
      site.addresses[0]
    } else {
      "(unnamed)"
    }
    out.push({
      site: label,
      tls_mode: detect_tls_mode(site, global_auto_https_off),
      has_hsts: has_header_name(site.directives, "Strict-Transport-Security"),
      has_nosniff: has_header_name(site.directives, "X-Content-Type-Options"),
      has_frame_options: has_header_name(site.directives, "X-Frame-Options"),
      allows_wildcard_cors: has_wildcard_cors(site.directives),
    })
  }
  out
}
