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
    #|  respond /html <<HTML 200
    #|    <h1>Hi</h1>
    #|  HTML
    #|  reverse_proxy {$BACKEND_ADDR}
    #|}
  let res = @moon_caddyfile.parse(src)
  assert_eq(res.errors.length(), 0)
  let dirs = res.caddyfile.sites[0].directives
  assert_eq(dirs.length(), 4)
  assert_eq(dirs[0].args[1], "Hello, \"World\"")
  assert_eq(dirs[1].args[1], "raw \\n text")
  assert_true(dirs[2].args[1].contains("<h1>Hi</h1>"))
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
}
