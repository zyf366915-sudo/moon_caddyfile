# moon_caddyfile

Pure MoonBit **Caddyfile** parser, canonical formatter, snippet expander, request route simulator, and security auditor — zero external dependencies, deterministic, and portable across `wasm`, `wasm-gc`, `js`, and `native`.

纯 MoonBit 实现的 **Caddyfile** 解析器、规范格式化工具、片段展开器、请求路由模拟器与安全审计引擎（零外部依赖，支持多后端编译）。

## Features / 核心功能

- **Full Caddyfile Lexer & Parser (`lex`, `parse`)**:
  - Global options block (`{ ... }`), reusable snippets (`(name) { ... }`), multi-address site blocks, implicit single-site files, nested directive blocks, `#` comments, double-quoted strings, raw backtick strings, heredocs (`<<EOF ... EOF`), and placeholders (`{$ENV}`, `{http.request.uri}`).
  - Multi-error recovery with 1-based `Span(line, col)` diagnostics.
- **Canonical Formatter (`format`, `format_source`)**:
  - Deterministic, idempotent Caddyfile pretty-printer (comparable to `caddy fmt`).
- **Multi-File Virtual-FS Import Loader (`load_with_imports`, `match_file_glob`, `resolve_import_path`)**:
  - Recursively expands top-level (`import sites/*.caddy`) and in-site (`import ./common/sec.caddy`) file imports with relative path normalization (`./`, `../`), deterministic lexicographical glob ordering (`*`, `?`, `**`), circular file import detection, and snippet precedence over file imports — zero host IO dependencies.
- **Snippet Expander & Upstream Extractor (`expand_snippets`, `extract_upstreams`, `parse_site_address`)**:
  - Recursive `import <snippet> [args...]` expansion with `{args[0]}` / `{args.0}` placeholder substitution and circular import detection.
- **Security & Best-Practice Auditor (`audit`, `audit_source`)**:
  - 16 built-in rules (`CF001`–`CF016`) covering undefined/circular snippet imports, duplicate site addresses, `auto_https off`, plain HTTP reverse proxies, `file_server browse`, missing HTTPS security headers, empty `reverse_proxy`, undefined/unused `@matcher` references, hardcoded credentials, wildcard CORS + credentials, `tls_insecure_skip_verify`, shadowed catch-all `handle` blocks, exposed `admin 0.0.0.0`, and unused snippets.
- **Testable CLI Core & CI Exit-Code Gate (`parse_cli_args`, `run_cli_on_source`)**:
  - Typed subcommands (`fmt`, `audit --format ... --fail-on ...`, `adapt`, `topology`, `env`, `explain`, `help`) returning deterministic CI exit codes (`0` = ok, `1` = policy gate failed, `2` = parse error).
- **Deterministic Request Route Simulator (`explain_route`, `directive_order`)**:
  - Follows Caddy v2's standard HTTP directive execution order (`redir` → `rewrite`/`uri` → `handle`/`handle_path` → `route` → `respond` → `reverse_proxy` → `file_server`), matcher specificity sorting, global `order` overrides, `handle_path` prefix stripping, and literal-order preservation inside `route { ... }` blocks, producing a step-by-step evaluation trace.
- **Environment Placeholder Validator (`extract_env_placeholders`, `find_missing_env_vars`, `render_env_example`)**:
  - Scans all `{$VAR}` and `{$VAR:default}` placeholders, detects missing required environment variables before deployment, and generates `.env.example` templates.
- **Snapshot Diff & Regression Gate (`diff_caddyfiles`, `render_diff_markdown`)**:
  - Compares baseline vs. candidate Caddyfiles to report added/removed sites, changed upstreams, and newly introduced or resolved audit findings.
- **TLS & CORS Policy Inspector (`inspect_policies`)**:
  - Summarizes per-site TLS mode (`AutoHttps`, `InternalCa`, `CustomCert`, `Disabled`), security headers, and wildcard CORS exposure.
- **Caddy v2 JSON Config Adapter (`to_caddy_json`)**:
  - Compiles a Caddyfile AST into Caddy v2's standard `apps.http.servers` JSON format (grouping sites by port, enforcing `directive_order`, translating `reverse_proxy`, `file_server`, `respond`, `redir`, `header`, `encode`, `rewrite`, `uri strip_prefix`, `root`, `handle`, `handle_path`, `route`, named matchers, `admin`, `auto_https`, and `tls` email).
- **Multi-Format Exporters**:
  - `render_text` — Human-readable CLI summary
  - `render_json` — Structured JSON report
  - `render_markdown` — Markdown audit table
  - `render_sarif` — SARIF 2.1.0 for GitHub Code Scanning / CI
  - `render_mermaid` — Mermaid `flowchart LR` site-to-upstream topology
  - `render_dot` — Graphviz DOT topology graph
  - `render_html` — Self-contained offline HTML audit dashboard

## Quick Start / 快速上手

### Install from mooncakes.io / 安装依赖

```bash
moon add zyf366915-sudo/moon_caddyfile
```

Published on [mooncakes.io/docs/zyf366915-sudo/moon_caddyfile](https://mooncakes.io/docs/zyf366915-sudo/moon_caddyfile).

### Interactive Web Playground (Compiled from MoonBit to JS) / 交互式网页演示

```bash
moon build --target js --release
cp _build/js/release/build/cmd/web/web.js web/moon_caddyfile.js
# Serve ./web with any static HTTP server, e.g. `python -m http.server -d web 8000`
```

### Run Tests (All 4 Backends: Wasm, Wasm-GC, JS, Native) / 全后端测试

```bash
moon check --deny-warn
moon build --target all
moon test --target all
```

### Example Fixtures / 生产样例集

See the [`examples/`](./examples/) directory for 4 realistic Caddyfile scenarios:
- `examples/production_api.Caddyfile` — Reusable security-header snippet, named matchers, `handle_path` prefix stripping, multi-upstream load balancing
- `examples/spa_and_redirect.Caddyfile` — HTTP→HTTPS redirect, SPA `file_server`, `handle_errors`
- `examples/insecure_audit_demo.Caddyfile` — Deliberate misconfigurations triggering `CF004`/`CF005`/`CF006`/`CF010`
- `examples/heredoc_and_order.Caddyfile` — Heredoc closing-line status codes (`HTML 200`), global `order` override, IPv6 address, and `route` literal-order block

### Run the Interactive Demo / 运行可执行示例

```bash
moon run cmd/main
```

### Library Usage / 库调用示例

```moonbit nocheck
let source =
  #|api.example.com {
  #|  reverse_proxy /v1/* 127.0.0.1:8080
  #|}

let (formatted, parse_errors) = @moon_caddyfile.format_source(source)
let (report, _) = @moon_caddyfile.audit_source(source)
let text = @moon_caddyfile.render_text(report)
let sarif = @moon_caddyfile.render_sarif(report, uri="Caddyfile")

let req = @moon_caddyfile.RequestContext::new(
  host="api.example.com",
  method_name="GET",
  path="/v1/health",
)
let explanation = @moon_caddyfile.explain_route(
  @moon_caddyfile.parse(source).caddyfile,
  req,
)
```

## Audit Rules / 审计规则列表

| Rule ID | Severity | Description |
| :--- | :--- | :--- |
| `CF001` | Error | Undefined snippet referenced by `import` |
| `CF002` | Error | Circular snippet `import` cycle detected |
| `CF003` | Warning | Duplicate site address declared across site blocks |
| `CF004` | Warning | `auto_https off` disables automatic TLS management |
| `CF005` | Warning | Plain `http://` site exposes a `reverse_proxy` without TLS |
| `CF006` | Warning | `file_server browse` exposes public directory listings |
| `CF007` | Info | Public HTTPS site missing recommended security headers (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`) |
| `CF008` | Error | `reverse_proxy` directive has no upstream target |
| `CF009` | Warning | Directive references an undefined named matcher `@name` |
| `CF010` | Warning | Hardcoded secret/hash in `basicauth` or `Authorization` header |
| `CF011` | Warning | Wildcard `Access-Control-Allow-Origin: *` combined with `Access-Control-Allow-Credentials: true` |
| `CF012` | Warning | `tls_insecure_skip_verify` disables upstream TLS certificate verification |
| `CF013` | Warning | Multiple unconditional catch-all `handle` blocks (later block is shadowed) |
| `CF014` | Info | Named matcher `@name` declared but never referenced |
| `CF015` | Warning | Global `admin 0.0.0.0:...` / `admin :...` exposes Caddy Admin API on all interfaces |
| `CF016` | Info | Snippet `(name)` defined but never imported |

## License

Apache-2.0. See [LICENSE](./LICENSE).
