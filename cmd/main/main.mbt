///|
fn main {
  let sample =
    #|{
    #|  email admin@example.com
    #|  auto_https off
    #|}
    #|
    #|(security_headers) {
    #|  header {
    #|    Strict-Transport-Security "max-age=31536000; includeSubDomains"
    #|    X-Content-Type-Options nosniff
    #|    X-Frame-Options DENY
    #|  }
    #|}
    #|
    #|api.example.com {
    #|  import security_headers
    #|  encode zstd gzip
    #|
    #|  @v1 {
    #|    path /v1/*
    #|    method GET POST
    #|  }
    #|
    #|  handle @v1 {
    #|    reverse_proxy 127.0.0.1:8080 127.0.0.1:8081
    #|  }
    #|
    #|  handle {
    #|    respond "Not Found" 404
    #|  }
    #|}
    #|
    #|http://static.example.com {
    #|  root * /var/www/static
    #|  file_server browse
    #|  reverse_proxy /metrics localhost:9090
    #|}

  println("=== 1. Canonical Formatted Caddyfile ===")
  let (formatted, errors) = @caddy.format_source(sample)
  println("Parse errors: " + errors.length().to_string())
  println(formatted)

  println("=== 2. Security & Best-Practice Audit (Text) ===")
  let parsed = @caddy.parse(sample)
  let report = @caddy.audit(parsed.caddyfile)
  println(@caddy.render_text(report))

  println("=== 3. Request Route Simulation ===")
  let req = @caddy.RequestContext::new(
    host="api.example.com",
    method_name="GET",
    path="/v1/users",
  )
  let explanation = @caddy.explain_route(parsed.caddyfile, req)
  match explanation.matched_site {
    Some(s) => println("Matched site: " + s)
    None => println("Matched site: <none>")
  }
  match explanation.matched_handler {
    Some(h) => println("Matched handler: " + h)
    None => println("Matched handler: <none>")
  }
  for step in explanation.trace {
    let status = if step.matched { "MATCH" } else { "SKIP " }
    println(
      "  [" +
      status +
      "] " +
      step.subject +
      " — " +
      step.detail +
      " (L" +
      step.span.line.to_string() +
      ")",
    )
  }

  println("\n=== 4. Mermaid Upstream Topology ===")
  println(@caddy.render_mermaid(parsed.caddyfile))

  println("=== 5. Graphviz DOT Topology ===")
  println(@caddy.render_dot(parsed.caddyfile))

  println("=== 6. Policy Posture Summary ===")
  for p in @caddy.inspect_policies(parsed.caddyfile) {
    println(
      "  site=" +
      p.site +
      " hsts=" +
      p.has_hsts.to_string() +
      " wildcard_cors=" +
      p.allows_wildcard_cors.to_string(),
    )
  }

  println("\n=== 7. Caddy v2 JSON Config Adapter ===")
  println(@caddy.to_caddy_json(parsed.caddyfile))
}
