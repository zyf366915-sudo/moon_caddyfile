///|
/// Source location span (1-based line and column).
#derive(Eq, Debug)
pub struct Span {
  line : Int32
  col : Int32
}

///|
pub fn Span::new(line : Int32, col : Int32) -> Span {
  { line, col, }
}

///|
/// Token kinds produced by the Caddyfile lexer.
#derive(Eq, Debug)
pub enum TokenKind {
  Word(String)
  Quoted(String)
  RawString(String)
  Heredoc(String, String)
  LBrace
  RBrace
  Newline
  Comment(String)
  Eof
}

///|
/// A lexical token with its source span.
#derive(Eq, Debug)
pub struct Token {
  kind : TokenKind
  span : Span
}

///|
/// A Caddyfile directive (e.g. `reverse_proxy /api/* localhost:8080 { ... }`).
#derive(Eq, Debug)
pub struct Directive {
  name : String
  args : Array[String]
  block : Array[Directive]
  span : Span
}

///|
/// Global options block `{ ... }` appearing at the top of a Caddyfile.
#derive(Eq, Debug)
pub struct GlobalOptions {
  directives : Array[Directive]
  span : Span
}

///|
/// Reusable snippet block `(name) { ... }`.
#derive(Eq, Debug)
pub struct Snippet {
  name : String
  directives : Array[Directive]
  span : Span
}

///|
/// A site block with one or more site addresses and nested directives.
#derive(Eq, Debug)
pub struct SiteBlock {
  addresses : Array[String]
  directives : Array[Directive]
  span : Span
}

///|
/// Parsed representation of a full Caddyfile document.
#derive(Eq, Debug)
pub struct Caddyfile {
  global_options : GlobalOptions?
  snippets : Array[Snippet]
  sites : Array[SiteBlock]
}

///|
/// Lexer or parser error with source location.
#derive(Eq, Debug)
pub struct ParseError {
  message : String
  span : Span
}

///|
/// Result of parsing a Caddyfile source string.
#derive(Eq, Debug)
pub struct ParseResult {
  caddyfile : Caddyfile
  errors : Array[ParseError]
}

///|
/// Normalized site address components.
#derive(Eq, Debug)
pub struct SiteAddress {
  raw : String
  scheme : String
  host : String
  port : String
  path : String
  is_wildcard : Bool
}

///|
/// Upstream target extracted from a `reverse_proxy` directive.
#derive(Eq, Debug)
pub struct UpstreamTarget {
  site : String
  matcher : String
  upstream : String
  span : Span
}

///|
/// Audit finding severity.
#derive(Eq, Debug)
pub enum Severity {
  Error
  Warning
  Info
}

///|
pub fn Severity::to_string(self : Severity) -> String {
  match self {
    Error => "error"
    Warning => "warning"
    Info => "info"
  }
}

///|
/// A single security or best-practice audit finding.
#derive(Eq, Debug)
pub struct Finding {
  rule_id : String
  severity : Severity
  message : String
  hint : String
  span : Span
}

///|
/// Aggregated audit report for a Caddyfile.
#derive(Eq, Debug)
pub struct AuditReport {
  findings : Array[Finding]
  error_count : Int32
  warning_count : Int32
  info_count : Int32
  site_count : Int32
  snippet_count : Int32
  upstream_count : Int32
}

///|
/// Simulated incoming HTTP request for route explanation.
#derive(Eq, Debug)
pub struct RequestContext {
  scheme : String
  host : String
  port : String
  method_name : String
  path : String
  headers : Array[(String, String)]
}

///|
pub fn RequestContext::new(
  scheme~ : String = "https",
  host~ : String,
  port~ : String = "",
  method_name~ : String = "GET",
  path~ : String,
  headers~ : Array[(String, String)] = [],
) -> RequestContext {
  { scheme, host, port, method_name, path, headers, }
}

///|
/// Single step recorded while explaining how a request is routed.
#derive(Eq, Debug)
pub struct RouteTraceStep {
  subject : String
  matched : Bool
  detail : String
  span : Span
}

///|
/// Final explanation of how a Caddyfile handles a simulated request.
#derive(Eq, Debug)
pub struct RouteExplanation {
  matched_site : String?
  matched_handler : String?
  matched_args : Array[String]
  trace : Array[RouteTraceStep]
}
