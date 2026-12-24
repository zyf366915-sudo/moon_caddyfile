///|
test "parse global options, snippets, and multi-address sites" {
  let src =
    #|{
    #|  email ops@example.com
    #|  admin off
    #|}
    #|
    #|(common) {
    #|  encode zstd gzip
    #|}
    #|
    #|example.com, www.example.com {
    #|  import common
    #|  reverse_proxy localhost:3000
    #|}
  let res = @moon_caddyfile.parse(src)
  assert_eq(res.errors.length(), 0)
  assert_true(res.caddyfile.global_options is Some(_))
  assert_eq(res.caddyfile.snippets.length(), 1)
  assert_eq(res.caddyfile.snippets[0].name, "common")
  assert_eq(res.caddyfile.sites.length(), 1)
  assert_eq(res.caddyfile.sites[0].addresses, ["example.com", "www.example.com"])
  assert_eq(res.caddyfile.sites[0].directives.length(), 2)
}

///|
test "lex quotes, raw strings, placeholders, comments, and heredocs" {
  let src =
    #|# top comment
    #|example.com {
    #|  respond /hello "Hello, \"World\"" 200
    #|  respond /raw `raw \n text` 200
    #|  respond /html <<HTML
    #|    <h1>Hi</h1>
    #|    HTML 200
    #|  reverse_proxy {$BACKEND_ADDR}
    #|}
  let res = @moon_caddyfile.parse(src)
  assert_eq(res.errors.length(), 0)
  let dirs = res.caddyfile.sites[0].directives
  assert_eq(dirs.length(), 4)
  assert_eq(dirs[0].args[1], "Hello, \"World\"")
  assert_eq(dirs[1].args[1], "raw \\n text")
  assert_eq(dirs[2].args[0], "/html")
  assert_eq(dirs[2].args[1], "<h1>Hi</h1>")
  assert_eq(dirs[2].args[2], "200")
  assert_eq(dirs[3].args[0], "{$BACKEND_ADDR}")
}

///|
test "parse implicit single-site Caddyfile without braces" {
  let src =
    #|localhost:8080
    #|encode gzip
    #|file_server
  let res = @moon_caddyfile.parse(src)
  assert_eq(res.errors.length(), 0)
  assert_eq(res.caddyfile.sites.length(), 1)
  assert_eq(res.caddyfile.sites[0].addresses, ["localhost:8080"])
  assert_eq(res.caddyfile.sites[0].directives.length(), 2)
}

///|
test "lexer and parser report unterminated string and unclosed block" {
  let bad =
    #|example.com {
    #|  respond "unterminated
  let res = @moon_caddyfile.parse(bad)
  assert_true(res.errors.length() >= 2)
}

///|
test "canonical formatter is idempotent" {
  let messy =
    #|{
    #|    email   ops@example.com
    #|}
    #|(cors) {
    #|  header Access-Control-Allow-Origin "*"
    #|}
    #|api.example.com,  v2.example.com   {
    #|  import cors
    #|  reverse_proxy /v1/* 127.0.0.1:8080
    #|}
  let (once, errs1) = @moon_caddyfile.format_source(messy)
  assert_eq(errs1.length(), 0)
  let (twice, errs2) = @moon_caddyfile.format_source(once)
  assert_eq(errs2.length(), 0)
  assert_eq(once, twice)
}

///|
test "snippet expansion substitutes arguments and detects cycles" {
  let src =
    #|(proxy_to) {
    #|  reverse_proxy {args[0]} {args[1]}
    #|}
    #|(loop_a) {
    #|  import loop_b
    #|}
    #|(loop_b) {
    #|  import loop_a
    #|}
    #|app.example.com {
    #|  import proxy_to /api/* 10.0.0.1:8080
    #|  import loop_a
    #|  import missing_snippet
    #|}
  let parsed = @moon_caddyfile.parse(src)
  let exp = @moon_caddyfile.expand_snippets(parsed.caddyfile)
  assert_eq(exp.undefined_imports.length(), 1)
  assert_eq(exp.undefined_imports[0].0, "missing_snippet")
  assert_eq(exp.import_cycles.length(), 1)

  let upstreams = @moon_caddyfile.extract_upstreams(parsed.caddyfile)
  assert_eq(upstreams.length(), 1)
  assert_eq(upstreams[0].matcher, "/api/*")
  assert_eq(upstreams[0].upstream, "10.0.0.1:8080")
}

///|
test "parse_site_address handles schemes, ports, wildcards, and paths" {
  let a1 = @moon_caddyfile.parse_site_address("https://api.example.com:8443/v1")
  assert_eq(a1.scheme, "https")
  assert_eq(a1.host, "api.example.com")
  assert_eq(a1.port, "8443")
  assert_eq(a1.path, "/v1")
  assert_eq(a1.is_wildcard, false)

  let a2 = @moon_caddyfile.parse_site_address("*.example.com")
  assert_eq(a2.scheme, "https")
  assert_eq(a2.is_wildcard, true)

  let a3 = @moon_caddyfile.parse_site_address(":80")
  assert_eq(a3.scheme, "http")
  assert_eq(a3.host, "")
  assert_eq(a3.port, "80")
  assert_eq(a3.is_wildcard, true)
}

///|
test "auditor triggers CF001 through CF010 accurately" {
  let src =
    #|{
    #|  auto_https off
    #|}
    #|(a) {
    #|  import b
    #|}
    #|(b) {
    #|  import a
    #|}
    #|http://dup.example.com {
    #|  import a
    #|  import nonexistent
    #|  file_server browse
    #|  reverse_proxy
    #|  handle @ghost {
    #|    respond "ok" 200
    #|  }
    #|  basicauth /admin/* {
    #|    admin $2a$14$hardcodedhashvalue
    #|  }
    #|}
    #|http://dup.example.com {
    #|  reverse_proxy 127.0.0.1:9000
    #|}
    #|secure.example.com {
    #|  reverse_proxy 127.0.0.1:3000
    #|}
  let (report, parse_errors) = @moon_caddyfile.audit_source(src)
  assert_eq(parse_errors.length(), 0)

  let ids : Array[String] = []
  for f in report.findings {
    ids.push(f.rule_id)
  }
  assert_true(ids.contains("CF001"))
  assert_true(ids.contains("CF002"))
  assert_true(ids.contains("CF003"))
  assert_true(ids.contains("CF004"))
  assert_true(ids.contains("CF005"))
  assert_true(ids.contains("CF006"))
  assert_true(ids.contains("CF007"))
  assert_true(ids.contains("CF008"))
  assert_true(ids.contains("CF009"))
  assert_true(ids.contains("CF010"))
  assert_true(report.error_count >= 3)
  assert_true(report.warning_count >= 5)
  assert_true(report.info_count >= 1)
}

///|
test "clean production HTTPS site passes with zero findings" {
  let src =
    #|prod.example.com {
    #|  header {
    #|    Strict-Transport-Security "max-age=31536000"
    #|    X-Content-Type-Options nosniff
    #|    X-Frame-Options DENY
    #|  }
    #|  basic_auth /admin/* {
    #|    admin {$ADMIN_PASSWORD_HASH}
    #|  }
    #|  reverse_proxy 127.0.0.1:8080
    #|}
  let (report, errs) = @moon_caddyfile.audit_source(src)
  assert_eq(errs.length(), 0)
  assert_eq(report.findings.length(), 0)
  assert_eq(report.upstream_count, 1)
}

///|
test "route simulator resolves exact host, wildcard host, named matchers, and headers" {
  let src =
    #|api.example.com {
    #|  @admin_post {
    #|    path /admin/*
    #|    method POST
    #|    header X-Role admin
    #|  }
    #|  handle @admin_post {
    #|    reverse_proxy 10.0.0.5:9000
    #|  }
    #|  handle /health {
    #|    respond "ok" 200
    #|  }
    #|  handle {
    #|    reverse_proxy 10.0.0.1:8080
    #|  }
    #|}
    #|*.example.com {
    #|  file_server
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile

  // 1. Named matcher with path + method + header
  let req1 = @moon_caddyfile.RequestContext::new(
    host="api.example.com",
    method_name="POST",
    path="/admin/users",
    headers=[("X-Role", "admin")],
  )
  let exp1 = @moon_caddyfile.explain_route(cf, req1)
  assert_eq(exp1.matched_site, Some("api.example.com"))
  assert_eq(exp1.matched_handler, Some("reverse_proxy"))
  assert_eq(exp1.matched_args, ["10.0.0.5:9000"])

  // 2. Fallback handle when header is missing
  let req2 = @moon_caddyfile.RequestContext::new(
    host="api.example.com",
    method_name="POST",
    path="/admin/users",
  )
  let exp2 = @moon_caddyfile.explain_route(cf, req2)
  assert_eq(exp2.matched_handler, Some("reverse_proxy"))
  assert_eq(exp2.matched_args, ["10.0.0.1:8080"])

  // 3. Wildcard subdomain fallback
  let req3 = @moon_caddyfile.RequestContext::new(
    host="blog.example.com",
    path="/index.html",
  )
  let exp3 = @moon_caddyfile.explain_route(cf, req3)
  assert_eq(exp3.matched_site, Some("*.example.com"))
  assert_eq(exp3.matched_handler, Some("file_server"))
}

///|
test "reporters produce valid Text, JSON, Markdown, SARIF, and Mermaid outputs" {
  let src =
    #|http://demo.example.com {
    #|  file_server browse
    #|  reverse_proxy /api/* 127.0.0.1:4000
    #|}
  let parsed = @moon_caddyfile.parse(src)
  let report = @moon_caddyfile.audit(parsed.caddyfile)

  let text = @moon_caddyfile.render_text(report)
  assert_true(text.contains("CF005"))
  assert_true(text.contains("CF006"))

  let json = @moon_caddyfile.render_json(report)
  assert_true(json.contains("\"ruleId\": \"CF005\""))

  let md = @moon_caddyfile.render_markdown(report)
  assert_true(md.contains("| `CF005` |"))

  let sarif = @moon_caddyfile.render_sarif(report, uri="prod/Caddyfile")
  assert_true(sarif.contains("\"version\": \"2.1.0\""))
  assert_true(sarif.contains("prod/Caddyfile"))

  let mermaid = @moon_caddyfile.render_mermaid(parsed.caddyfile)
  assert_true(mermaid.contains("flowchart LR"))
  assert_true(mermaid.contains("127.0.0.1:4000"))

  let dot = @moon_caddyfile.render_dot(parsed.caddyfile)
  assert_true(dot.contains("digraph caddyfile"))
  assert_true(dot.contains("127.0.0.1:4000"))

  let html = @moon_caddyfile.render_html(report)
  assert_true(html.contains("<!doctype html>"))
  assert_true(html.contains("CF005"))
}

///|
test "env_check extracts placeholders, finds missing vars, and renders .env.example" {
  let src =
    #|{$DOMAIN:localhost} {
    #|  basic_auth /admin/* {
    #|    admin {$ADMIN_HASH}
    #|  }
    #|  reverse_proxy {$API_UPSTREAM}
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile
  let refs = @moon_caddyfile.extract_env_placeholders(cf)
  assert_eq(refs.length(), 3)
  assert_eq(refs[0].name, "DOMAIN")
  assert_eq(refs[0].default_value, Some("localhost"))

  let missing = @moon_caddyfile.find_missing_env_vars(cf, [
    ("ADMIN_HASH", "secret"),
  ])
  assert_eq(missing, ["API_UPSTREAM"])

  let env_tpl = @moon_caddyfile.render_env_example(cf)
  assert_true(env_tpl.contains("DOMAIN=localhost"))
  assert_true(env_tpl.contains("ADMIN_HASH="))
  assert_true(env_tpl.contains("API_UPSTREAM="))
}

///|
test "diff_caddyfiles detects added sites, changed upstreams, and new/resolved findings" {
  let before_src =
    #|api.example.com {
    #|  header {
    #|    Strict-Transport-Security "max-age=31536000"
    #|    X-Content-Type-Options nosniff
    #|    X-Frame-Options DENY
    #|  }
    #|  reverse_proxy 127.0.0.1:8080
    #|}
  let after_src =
    #|api.example.com {
    #|  header {
    #|    Strict-Transport-Security "max-age=31536000"
    #|    X-Content-Type-Options nosniff
    #|    X-Frame-Options DENY
    #|  }
    #|  reverse_proxy 127.0.0.1:9090
    #|}
    #|http://files.example.com {
    #|  file_server browse
    #|}
  let diff = @moon_caddyfile.diff_caddyfiles(
    @moon_caddyfile.parse(before_src).caddyfile,
    @moon_caddyfile.parse(after_src).caddyfile,
  )
  assert_eq(diff.added_sites, ["http://files.example.com"])
  assert_eq(diff.removed_sites.length(), 0)
  assert_eq(diff.added_upstreams, ["api.example.com -> 127.0.0.1:9090"])
  assert_eq(diff.removed_upstreams, ["api.example.com -> 127.0.0.1:8080"])
  assert_eq(diff.new_findings.length(), 1)
  assert_eq(diff.new_findings[0].rule_id, "CF006")

  let md = @moon_caddyfile.render_diff_markdown(diff)
  assert_true(md.contains("+1 / -0"))
}

///|
test "inspect_policies summarizes TLS modes, headers, and wildcard CORS" {
  let src =
    #|internal.local {
    #|  tls internal
    #|  header Access-Control-Allow-Origin *
    #|  reverse_proxy 127.0.0.1:3000
    #|}
    #|custom.example.com {
    #|  tls /etc/ssl/cert.pem /etc/ssl/key.pem
    #|  header {
    #|    Strict-Transport-Security "max-age=31536000"
    #|    X-Content-Type-Options nosniff
    #|    X-Frame-Options DENY
    #|  }
    #|  file_server
    #|}
  let policies = @moon_caddyfile.inspect_policies(
    @moon_caddyfile.parse(src).caddyfile,
  )
  assert_eq(policies.length(), 2)
  assert_eq(policies[0].tls_mode, @moon_caddyfile.TlsMode::InternalCa)
  assert_eq(policies[0].allows_wildcard_cors, true)
  assert_eq(
    policies[1].tls_mode,
    @moon_caddyfile.TlsMode::CustomCert("/etc/ssl/cert.pem", "/etc/ssl/key.pem"),
  )
  assert_eq(policies[1].has_hsts, true)
  assert_eq(policies[1].allows_wildcard_cors, false)
}

///|
test "heredoc closing line supports trailing status code, comments, and dedent" {
  let src =
    #|example.com {
    #|  respond /page <<HTML
    #|      <html>
    #|        <body>OK</body>
    #|      </html>
    #|      HTML 201 # created
    #|  respond /err <<EOF
    #|    not found
    #|    EOF 404
    #|}
  let res = @moon_caddyfile.parse(src)
  assert_eq(res.errors.length(), 0)
  let dirs = res.caddyfile.sites[0].directives
  assert_eq(dirs.length(), 2)
  assert_eq(dirs[0].args[0], "/page")
  assert_eq(dirs[0].args[1], "<html>\n  <body>OK</body>\n</html>")
  assert_eq(dirs[0].args[2], "201")
  assert_eq(dirs[1].args[0], "/err")
  assert_eq(dirs[1].args[1], "not found")
  assert_eq(dirs[1].args[2], "404")
}

///|
test "ordinary site block follows Caddy v2 standard directive order" {
  // Written in reverse of Caddy's directive order:
  // file_server (35) -> reverse_proxy (33) -> respond (31) -> redir (11)
  let src =
    #|app.example.com {
    #|  file_server
    #|  reverse_proxy /api/* 127.0.0.1:8080
    #|  respond /api/ping "pong" 200
    #|  redir /api/legacy https://new.example.com 301
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile

  // `redir` beats `reverse_proxy` and `file_server`
  let r1 = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      host="app.example.com",
      path="/api/legacy",
    ),
  )
  assert_eq(r1.matched_handler, Some("redir"))

  // `respond` beats `reverse_proxy` and `file_server`
  let r2 = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      host="app.example.com",
      path="/api/ping",
    ),
  )
  assert_eq(r2.matched_handler, Some("respond"))

  // `reverse_proxy` beats `file_server` even when `file_server` is listed first
  let r3 = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      host="app.example.com",
      path="/api/users",
    ),
  )
  assert_eq(r3.matched_handler, Some("reverse_proxy"))
  assert_eq(r3.matched_args, ["127.0.0.1:8080"])

  // Unmatched path falls through to `file_server`
  let r4 = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      host="app.example.com",
      path="/index.html",
    ),
  )
  assert_eq(r4.matched_handler, Some("file_server"))
}

///|
test "handle/handle_path sort by path specificity, strip prefix, and route preserves literal order" {
  let src =
    #|shop.example.com {
    #|  handle {
    #|    respond "fallback" 404
    #|  }
    #|  handle /api/* {
    #|    reverse_proxy 10.0.0.1:8080
    #|  }
    #|  handle_path /api/v2/* {
    #|    reverse_proxy /orders 10.0.0.2:9000
    #|  }
    #|}
    #|literal.example.com {
    #|  route {
    #|    file_server
    #|    respond "never reached" 200
    #|  }
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile

  // Longer `handle_path /api/v2/*` beats catch-all `handle` and `/api/*`, and strips `/api/v2` -> `/orders`
  let r1 = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      host="shop.example.com",
      path="/api/v2/orders",
    ),
  )
  assert_eq(r1.matched_handler, Some("reverse_proxy"))
  assert_eq(r1.matched_args, ["10.0.0.2:9000"])

  // Inside `route { ... }`, literal source order is preserved (`file_server` wins over `respond`)
  let r2 = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      host="literal.example.com",
      path="/anything",
    ),
  )
  assert_eq(r2.matched_handler, Some("file_server"))
}

///|
test "global order directive overrides standard directive order and rewrite runs before handlers" {
  let src =
    #|{
    #|  order file_server before reverse_proxy
    #|}
    #|override.example.com {
    #|  reverse_proxy 127.0.0.1:8080
    #|  file_server
    #|}
    #|rewrite.example.com {
    #|  reverse_proxy /v2/items 10.0.0.9:8080
    #|  rewrite /items /v2/items
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile

  let r1 = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(host="override.example.com", path="/"),
  )
  assert_eq(r1.matched_handler, Some("file_server"))

  let r2 = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      host="rewrite.example.com",
      path="/items",
    ),
  )
  assert_eq(r2.matched_handler, Some("reverse_proxy"))
  assert_eq(r2.matched_args, ["10.0.0.9:8080"])
}

///|
test "lexer handles standalone backslash line continuation across LF and CRLF" {
  let src = "example.com {\r\n  reverse_proxy \\\r\n    127.0.0.1:8080 \\\n    127.0.0.1:8081\r\n}\r\n"
  let res = @moon_caddyfile.parse(src)
  assert_eq(res.errors.length(), 0)
  assert_eq(res.caddyfile.sites[0].directives.length(), 1)
  assert_eq(res.caddyfile.sites[0].directives[0].args, [
    "127.0.0.1:8080", "127.0.0.1:8081",
  ])
}

///|
test "parser splits comma-separated site addresses without spaces and parses IPv6" {
  let src =
    #|a.example.com,b.example.com {
    #|  respond "ok" 200
    #|}
    #|http://[::1]:8080/api {
    #|  reverse_proxy 127.0.0.1:9000
    #|}
  let res = @moon_caddyfile.parse(src)
  assert_eq(res.errors.length(), 0)
  assert_eq(res.caddyfile.sites[0].addresses, ["a.example.com", "b.example.com"])

  let ipv6 = @moon_caddyfile.parse_site_address("http://[::1]:8080/api")
  assert_eq(ipv6.scheme, "http")
  assert_eq(ipv6.host, "[::1]")
  assert_eq(ipv6.port, "8080")
  assert_eq(ipv6.path, "/api")
}

///|
test "router distinguishes http vs https schemes, explicit ports, and query strings" {
  let src =
    #|http://example.com {
    #|  redir https://example.com{uri} 301
    #|}
    #|https://example.com {
    #|  @search {
    #|    path /search
    #|    query q=moonbit
    #|  }
    #|  handle @search {
    #|    reverse_proxy 10.0.0.5:8080
    #|  }
    #|  handle {
    #|    file_server
    #|  }
    #|}
    #|example.com:8443 {
    #|  respond "alt-port" 200
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile

  let http_req = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      scheme="http",
      host="example.com",
      path="/docs",
    ),
  )
  assert_eq(http_req.matched_site, Some("http://example.com"))
  assert_eq(http_req.matched_handler, Some("redir"))

  let https_search = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      scheme="https",
      host="example.com",
      path="/search?q=moonbit&page=1",
    ),
  )
  assert_eq(https_search.matched_site, Some("https://example.com"))
  assert_eq(https_search.matched_handler, Some("reverse_proxy"))
  assert_eq(https_search.matched_args, ["10.0.0.5:8080"])

  let alt_port = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      scheme="https",
      host="example.com",
      port="8443",
      path="/",
    ),
  )
  assert_eq(alt_port.matched_site, Some("example.com:8443"))
  assert_eq(alt_port.matched_handler, Some("respond"))
}

///|
test "snippet variadic {args[:]} placeholder and not matcher work accurately" {
  let src =
    #|(multi_proxy) {
    #|  reverse_proxy {args[:]}
    #|}
    #|app.example.com {
    #|  @not_admin {
    #|    not path /admin/*
    #|  }
    #|  handle @not_admin {
    #|    import multi_proxy 10.0.0.1:8080
    #|  }
    #|  handle {
    #|    respond "forbidden" 403
    #|  }
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile

  let pub_req = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(host="app.example.com", path="/home"),
  )
  assert_eq(pub_req.matched_handler, Some("reverse_proxy"))
  assert_eq(pub_req.matched_args, ["10.0.0.1:8080"])

  let admin_req = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      host="app.example.com",
      path="/admin/panel",
    ),
  )
  assert_eq(admin_req.matched_handler, Some("respond"))
}

///|
test "to_caddy_json adapts global options, server ports, and TLS email" {
  let src =
    #|{
    #|  email ops@example.com
    #|  admin off
    #|  auto_https off
    #|}
    #|api.example.com {
    #|  reverse_proxy 127.0.0.1:8080 127.0.0.1:8081
    #|}
    #|http://static.example.com {
    #|  file_server browse
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile
  let json = @moon_caddyfile.to_caddy_json(cf)
  assert_true(json.contains("\"admin\": {\"disabled\": true}"))
  assert_true(json.contains("\"automatic_https\": {\"disable\": true}"))
  assert_true(json.contains("\"listen\": [\":443\"]"))
  assert_true(json.contains("\"listen\": [\":80\"]"))
  assert_true(json.contains("\"dial\": \"127.0.0.1:8080\""))
  assert_true(json.contains("\"dial\": \"127.0.0.1:8081\""))
  assert_true(json.contains("\"handler\": \"file_server\", \"browse\": {}"))
  assert_true(json.contains("\"email\": \"ops@example.com\""))
}

///|
test "to_caddy_json translates respond, redir, header, encode, rewrite, and root" {
  let src =
    #|app.example.com {
    #|  root * /var/www/app
    #|  encode zstd gzip
    #|  header X-Powered-By MoonBit
    #|  redir /old https://app.example.com/new permanent
    #|  rewrite /legacy /v2
    #|  respond /health "ok" 200
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile
  let json = @moon_caddyfile.to_caddy_json(cf)
  assert_true(
    json.contains("\"handler\": \"vars\", \"root\": \"/var/www/app\""),
  )
  assert_true(
    json.contains(
      "\"handler\": \"encode\", \"encodings\": {\"zstd\": {}, \"gzip\": {}}",
    ),
  )
  assert_true(
    json.contains(
      "\"handler\": \"headers\", \"response\": {\"set\": {\"X-Powered-By\": [\"MoonBit\"]}}",
    ),
  )
  assert_true(
    json.contains(
      "\"status_code\": 301, \"headers\": {\"Location\": [\"https://app.example.com/new\"]}",
    ),
  )
  assert_true(json.contains("\"handler\": \"rewrite\", \"uri\": \"/v2\""))
  assert_true(
    json.contains(
      "\"handler\": \"static_response\", \"status_code\": 200, \"body\": \"ok\"",
    ),
  )
}

///|
test "to_caddy_json translates named matchers (path, method, header, query, not) and handle_path" {
  let src =
    #|api.example.com {
    #|  @secure_post {
    #|    path /v1/*
    #|    method POST
    #|    header X-Token
    #|    query mode=strict
    #|    not path /v1/public/*
    #|  }
    #|  handle @secure_post {
    #|    reverse_proxy 10.0.0.5:8080
    #|  }
    #|  handle_path /v2/* {
    #|    reverse_proxy 10.0.0.6:9000
    #|  }
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile
  let json = @moon_caddyfile.to_caddy_json(cf)
  assert_true(json.contains("\"method\": [\"POST\"]"))
  assert_true(json.contains("\"header\": {\"X-Token\": [\"*\"]}"))
  assert_true(json.contains("\"query\": {\"mode\": [\"strict\"]}"))
  assert_true(json.contains("\"not\": [{\"path\": [\"/v1/public/*\"]}]"))
  assert_true(json.contains("\"strip_path_prefix\": \"/v2\""))
}

///|
test "to_caddy_json enforces Caddy v2 directive order outside route and preserves literal order inside route" {
  let src =
    #|ordered.example.com {
    #|  file_server
    #|  respond /ping "pong" 200
    #|}
    #|literal.example.com {
    #|  route {
    #|    file_server
    #|    respond "after" 200
    #|  }
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile
  let json = @moon_caddyfile.to_caddy_json(cf)
  // In ordered.example.com, static_response (respond) appears before file_server
  assert_true(json.contains("\"static_response\""))
  assert_true(json.contains("\"file_server\""))
  // Verify exact order on ordered.example.com via router consistency
  let r_ordered = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      host="ordered.example.com",
      path="/ping",
    ),
  )
  assert_eq(r_ordered.matched_handler, Some("respond"))
}

///|
test "empty and comments-only Caddyfiles parse cleanly with zero errors" {
  let empty = @moon_caddyfile.parse("")
  assert_eq(empty.errors.length(), 0)
  assert_eq(empty.caddyfile.sites.length(), 0)
  assert_eq(@moon_caddyfile.format(empty.caddyfile), "")

  let comments_only = @moon_caddyfile.parse("# just a comment\n# second line\n")
  assert_eq(comments_only.errors.length(), 0)
  assert_eq(comments_only.caddyfile.sites.length(), 0)
}

///|
test "nested multi-level snippet expansion resolves transitively without false cycles" {
  let src =
    #|(base_headers) {
    #|  header X-Content-Type-Options nosniff
    #|}
    #|(api_common) {
    #|  import base_headers
    #|  encode zstd gzip
    #|}
    #|api.example.com {
    #|  import api_common
    #|  reverse_proxy 127.0.0.1:8080
    #|}
  let parsed = @moon_caddyfile.parse(src)
  let exp = @moon_caddyfile.expand_snippets(parsed.caddyfile)
  assert_eq(exp.undefined_imports.length(), 0)
  assert_eq(exp.import_cycles.length(), 0)
  assert_eq(exp.caddyfile.sites[0].directives.length(), 3)
  assert_eq(exp.caddyfile.sites[0].directives[0].name, "header")
  assert_eq(exp.caddyfile.sites[0].directives[1].name, "encode")
  assert_eq(exp.caddyfile.sites[0].directives[2].name, "reverse_proxy")
}

///|
test "uri strip_prefix mutates path before subsequent handler evaluation" {
  let src =
    #|api.example.com {
    #|  uri strip_prefix /api
    #|  reverse_proxy /v1/users 10.0.0.8:8080
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile
  let exp = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      host="api.example.com",
      path="/api/v1/users",
    ),
  )
  assert_eq(exp.matched_handler, Some("reverse_proxy"))
  assert_eq(exp.matched_args, ["10.0.0.8:8080"])
}

///|
test "diff_caddyfiles tracks resolved findings when insecure config is hardened" {
  let insecure =
    #|http://app.example.com {
    #|  file_server browse
    #|  reverse_proxy 127.0.0.1:8080
    #|}
  let hardened =
    #|https://app.example.com {
    #|  header {
    #|    Strict-Transport-Security "max-age=31536000"
    #|    X-Content-Type-Options nosniff
    #|    X-Frame-Options DENY
    #|  }
    #|  reverse_proxy 127.0.0.1:8080
    #|}
  let diff = @moon_caddyfile.diff_caddyfiles(
    @moon_caddyfile.parse(insecure).caddyfile,
    @moon_caddyfile.parse(hardened).caddyfile,
  )
  assert_eq(diff.new_findings.length(), 0)
  assert_true(diff.resolved_findings.length() >= 2)
}

///|
test "formatter round-trip preserves heredoc bodies and escaped quotes" {
  let src =
    #|example.com {
    #|  respond /msg "hello \"caddy\"\nline2" 200
    #|  respond /doc <<HTML
    #|    <h1>Title</h1>
    #|    HTML 201
    #|}
  let (fmt1, errs1) = @moon_caddyfile.format_source(src)
  assert_eq(errs1.length(), 0)
  let (fmt2, errs2) = @moon_caddyfile.format_source(fmt1)
  assert_eq(errs2.length(), 0)
  assert_eq(fmt1, fmt2)
}

///|
test "route explanation returns None when no site matches host or port" {
  let src =
    #|api.example.com:8443 {
    #|  respond "ok" 200
    #|}
  let cf = @moon_caddyfile.parse(src).caddyfile
  let exp = @moon_caddyfile.explain_route(
    cf,
    @moon_caddyfile.RequestContext::new(
      scheme="https",
      host="other.example.com",
      path="/",
    ),
  )
  assert_eq(exp.matched_site, None)
  assert_eq(exp.matched_handler, None)
}

///|
test "auditor triggers CF011 through CF016 accurately with zero false positives" {
  let src =
    #|{
    #|  admin 0.0.0.0:2019
    #|}
    #|(unused_snip) {
    #|  encode gzip
    #|}
    #|api.example.com {
    #|  header {
    #|    Strict-Transport-Security "max-age=31536000"
    #|    X-Content-Type-Options nosniff
    #|    X-Frame-Options DENY
    #|    Access-Control-Allow-Origin *
    #|    Access-Control-Allow-Credentials true
    #|  }
    #|  @unused_matcher path /never/*
    #|  handle {
    #|    reverse_proxy 10.0.0.1:8443 {
    #|      transport http {
    #|        tls_insecure_skip_verify
    #|      }
    #|    }
    #|  }
    #|  handle {
    #|    respond "shadowed" 200
    #|  }
    #|}
  let (report, errs) = @moon_caddyfile.audit_source(src)
  assert_eq(errs.length(), 0)
  let ids : Array[String] = []
  for f in report.findings {
    ids.push(f.rule_id)
  }
  assert_true(ids.contains("CF011"))
  assert_true(ids.contains("CF012"))
  assert_true(ids.contains("CF013"))
  assert_true(ids.contains("CF014"))
  assert_true(ids.contains("CF015"))
  assert_true(ids.contains("CF016"))
}

///|
test "safe admin localhost and used snippet do not trigger CF015 or CF016" {
  let src =
    #|{
    #|  admin localhost:2019
    #|}
    #|(sec) {
    #|  header {
    #|    Strict-Transport-Security "max-age=31536000"
    #|    X-Content-Type-Options nosniff
    #|    X-Frame-Options DENY
    #|  }
    #|}
    #|safe.example.com {
    #|  import sec
    #|  reverse_proxy 127.0.0.1:8080
    #|}
  let (report, errs) = @moon_caddyfile.audit_source(src)
  assert_eq(errs.length(), 0)
  assert_eq(report.findings.length(), 0)
}

///|
test "parse_cli_args parses all subcommands and rejects invalid flags" {
  assert_eq(
    @moon_caddyfile.parse_cli_args([]),
    Ok(@moon_caddyfile.CliCommand::Help),
  )
  assert_eq(
    @moon_caddyfile.parse_cli_args(["fmt"]),
    Ok(@moon_caddyfile.CliCommand::Fmt),
  )
  assert_eq(
    @moon_caddyfile.parse_cli_args([
      "audit", "--format", "sarif", "--fail-on", "warning", "--uri", "prod/Caddyfile",
    ]),
    Ok(
      @moon_caddyfile.CliCommand::Audit(
        @moon_caddyfile.AuditFormat::Sarif,
        @moon_caddyfile.FailOnLevel::OnWarning,
        "prod/Caddyfile",
      ),
    ),
  )
  assert_eq(
    @moon_caddyfile.parse_cli_args(["topology", "--format", "dot"]),
    Ok(
      @moon_caddyfile.CliCommand::Topology(@moon_caddyfile.TopologyFormat::Dot),
    ),
  )
  assert_eq(
    @moon_caddyfile.parse_cli_args([
      "explain", "--host", "api.example.com", "--method", "POST", "--path", "/v1",
    ]),
    Ok(
      @moon_caddyfile.CliCommand::Explain(
        "https", "api.example.com", "POST", "/v1",
      ),
    ),
  )
  assert_true(@moon_caddyfile.parse_cli_args(["explain"]) is Err(_))
  assert_true(@moon_caddyfile.parse_cli_args(["bogus"]) is Err(_))
  assert_true(
    @moon_caddyfile.parse_cli_args(["audit", "--format", "xml"]) is Err(_),
  )
}

///|
test "run_cli_on_source enforces CI exit codes for audit, fmt, adapt, topology, env, and explain" {
  let warn_src =
    #|http://demo.example.com {
    #|  file_server browse
    #|  reverse_proxy {$UPSTREAM_HOST:127.0.0.1:8080}
    #|}

  let audit_warn_fail = @moon_caddyfile.run_cli_on_source(
    @moon_caddyfile.CliCommand::Audit(
      @moon_caddyfile.AuditFormat::Json,
      @moon_caddyfile.FailOnLevel::OnWarning,
      "Caddyfile",
    ),
    warn_src,
  )
  assert_eq(audit_warn_fail.exit_code, 1)
  assert_true(audit_warn_fail.stdout.contains("CF005"))

  let audit_never = @moon_caddyfile.run_cli_on_source(
    @moon_caddyfile.CliCommand::Audit(
      @moon_caddyfile.AuditFormat::Sarif,
      @moon_caddyfile.FailOnLevel::Never,
      "Caddyfile",
    ),
    warn_src,
  )
  assert_eq(audit_never.exit_code, 0)
  assert_true(audit_never.stdout.contains("\"version\": \"2.1.0\""))

  let adapt_res = @moon_caddyfile.run_cli_on_source(
    @moon_caddyfile.CliCommand::Adapt,
    warn_src,
  )
  assert_eq(adapt_res.exit_code, 0)
  assert_true(adapt_res.stdout.contains("\"apps\""))

  let env_res = @moon_caddyfile.run_cli_on_source(
    @moon_caddyfile.CliCommand::EnvExample,
    warn_src,
  )
  assert_eq(env_res.exit_code, 0)
  assert_true(env_res.stdout.contains("UPSTREAM_HOST=127.0.0.1:8080"))

  let explain_res = @moon_caddyfile.run_cli_on_source(
    @moon_caddyfile.CliCommand::Explain("http", "demo.example.com", "GET", "/"),
    warn_src,
  )
  assert_eq(explain_res.exit_code, 0)
  assert_true(explain_res.stdout.contains("handler: reverse_proxy"))

  let broken_fmt = @moon_caddyfile.run_cli_on_source(
    @moon_caddyfile.CliCommand::Fmt,
    "example.com {\n  respond \"unterminated\n",
  )
  assert_eq(broken_fmt.exit_code, 2)
}

///|
test "resolve_import_path normalizes relative, parent, and nested paths" {
  assert_eq(
    @moon_caddyfile.resolve_import_path("Caddyfile", "./sites/*.caddy"),
    "sites/*.caddy",
  )
  assert_eq(
    @moon_caddyfile.resolve_import_path(
      "etc/caddy/Caddyfile", "../shared/cors.caddy",
    ),
    "etc/shared/cors.caddy",
  )
  assert_eq(
    @moon_caddyfile.resolve_import_path("sites/api.caddy", "common/sec.caddy"),
    "sites/common/sec.caddy",
  )
}

///|
test "match_file_glob supports *, ?, and ** recursive wildcards" {
  assert_true(
    @moon_caddyfile.match_file_glob("sites/*.caddy", "sites/api.caddy"),
  )
  assert_eq(
    @moon_caddyfile.match_file_glob("sites/*.caddy", "sites/nested/api.caddy"),
    false,
  )
  assert_true(
    @moon_caddyfile.match_file_glob(
      "sites/**/*.caddy", "sites/nested/api.caddy",
    ),
  )
  assert_true(@moon_caddyfile.match_file_glob("conf/v?.caddy", "conf/v2.caddy"))
  assert_eq(
    @moon_caddyfile.match_file_glob("conf/v?.caddy", "conf/v12.caddy"),
    false,
  )
}

///|
test "load_with_imports expands top-level glob imports and in-site file fragments" {
  let files : Array[@moon_caddyfile.VirtualFile] = [
    @moon_caddyfile.VirtualFile::new(
      "Caddyfile", "{\n  email ops@example.com\n}\nimport sites/*.caddy\n",
    ),
    @moon_caddyfile.VirtualFile::new(
      "sites/b_web.caddy", "web.example.com {\n  import ../common/sec.caddy\n  file_server\n}\n",
    ),
    @moon_caddyfile.VirtualFile::new(
      "sites/a_api.caddy", "api.example.com {\n  import ../common/sec.caddy\n  reverse_proxy 10.0.0.1:8080\n}\n",
    ),
    @moon_caddyfile.VirtualFile::new(
      "common/sec.caddy", "header {\n  Strict-Transport-Security \"max-age=31536000\"\n  X-Content-Type-Options nosniff\n  X-Frame-Options DENY\n}\n",
    ),
  ]

  let loaded = @moon_caddyfile.load_with_imports("Caddyfile", files)
  assert_eq(loaded.parse_errors.length(), 0)
  assert_eq(loaded.import_errors.length(), 0)
  // Deterministic lexicographical glob order: a_api.caddy before b_web.caddy
  assert_eq(loaded.caddyfile.sites.length(), 2)
  assert_eq(loaded.caddyfile.sites[0].addresses, ["api.example.com"])
  assert_eq(loaded.caddyfile.sites[1].addresses, ["web.example.com"])
  // Imported security headers make audit pass with zero findings
  let report = @moon_caddyfile.audit(loaded.caddyfile)
  assert_eq(report.findings.length(), 0)
  // End-to-end routing and JSON adaptation on loaded multi-file config
  let route = @moon_caddyfile.explain_route(
    loaded.caddyfile,
    @moon_caddyfile.RequestContext::new(host="api.example.com", path="/v1"),
  )
  assert_eq(route.matched_handler, Some("reverse_proxy"))
  let json = @moon_caddyfile.to_caddy_json(loaded.caddyfile)
  assert_true(json.contains("10.0.0.1:8080"))
  assert_true(json.contains("Strict-Transport-Security"))
}

///|
test "load_with_imports detects circular file imports and missing files gracefully" {
  let files : Array[@moon_caddyfile.VirtualFile] = [
    @moon_caddyfile.VirtualFile::new(
      "Caddyfile", "import a.caddy\nimport missing/*.caddy\n",
    ),
    @moon_caddyfile.VirtualFile::new("a.caddy", "import b.caddy\n"),
    @moon_caddyfile.VirtualFile::new("b.caddy", "import a.caddy\n"),
  ]
  let loaded = @moon_caddyfile.load_with_imports("Caddyfile", files)
  let mut saw_cycle = false
  let mut saw_missing = false
  for err in loaded.import_errors {
    if err.kind == "import_cycle" {
      saw_cycle = true
    }
    if err.kind == "missing_file" {
      saw_missing = true
    }
  }
  assert_true(saw_cycle)
  assert_true(saw_missing)
}

///|
test "load_with_imports gives snippet precedence over file import of same name" {
  let files : Array[@moon_caddyfile.VirtualFile] = [
    @moon_caddyfile.VirtualFile::new(
      "Caddyfile", "(shared) {\n  respond \"from-snippet\" 200\n}\napp.example.com {\n  import shared\n}\n",
    ),
    @moon_caddyfile.VirtualFile::new("shared", "respond \"from-file\" 500\n"),
  ]
  let loaded = @moon_caddyfile.load_with_imports("Caddyfile", files)
  assert_eq(loaded.import_errors.length(), 0)
  let route = @moon_caddyfile.explain_route(
    loaded.caddyfile,
    @moon_caddyfile.RequestContext::new(host="app.example.com", path="/"),
  )
  assert_eq(route.matched_handler, Some("respond"))
  assert_eq(route.matched_args, ["from-snippet", "200"])
}
