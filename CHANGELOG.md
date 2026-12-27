# Changelog

All notable changes to `moon_caddyfile` are documented in this file.

## [0.5.0] - 2026-12-27

### Added
- **Interactive Web Playground (`cmd/web` + `web/index.html`)**: Added MoonBit JS foreign-library exports (`#export_name`) for live browser Caddyfile formatting, 16-rule security auditing (Text & SARIF), Caddy v2 JSON adaptation, request route simulation, Mermaid topology, and `.env.example` generation.
- **Toolchain & CI Hardening**: Upgraded to `moonc v1.0.0-rc3`, verified 41/41 tests passing across all 4 MoonBit backends (`wasm`, `wasm-gc`, `js`, `native`) with `moon check --deny-warn`, added explicit `moon build --target all` to `.github/workflows/stable_check.yml`, and refreshed `.mbti` formatting for clean CI `format diff`.

## [0.4.0] - 2026-12-24

### Added
- **Multi-File Virtual-FS Import Loader (`loader.mbt`)**: Added `VirtualFile`, `FileImportError`, `LoadResult`, `resolve_import_path`, `match_file_glob` (`*`, `?`, `**`), and `load_with_imports` for deterministic expansion of top-level and in-site file `import` directives with cycle detection and snippet precedence.
- **Tests**: Expanded blackbox test suite to **41 tests**, 100% passing on both `wasm` and `js` targets with 0 compiler warnings.

## [0.3.0] - 2026-12-23

### Added
- **Expanded Security & Hygiene Auditor (`CF011`–`CF016`)**: Added detection for wildcard CORS + credentials (`CF011`), `tls_insecure_skip_verify` (`CF012`), shadowed catch-all `handle` blocks (`CF013`), unused named matchers (`CF014`), exposed `admin` interface (`CF015`), and unused snippets (`CF016`).
- **Typed CLI Core & CI Exit-Code Runner (`cli.mbt`)**: Added `parse_cli_args`, `cli_help_text`, and `run_cli_on_source` with `--fail-on never|error|warning` CI gate semantics.
- **Tests & Packaging**: Expanded test suite to **36 blackbox tests** (100% passing on both `wasm` and `js` targets) and verified `moon package` readiness for `mooncakes.io`.

## [0.2.0] - 2026-12-22

### Added
- **Caddy v2 JSON Config Adapter (`adapter.mbt` — `to_caddy_json`)**: Compiles parsed Caddyfiles into Caddy v2's standard `apps.http.servers` JSON format with port-based server grouping, directive ordering, named matcher translation (`path`, `method`, `host`, `header`, `query`, `not`), `handle_path` `strip_path_prefix`, `admin`/`auto_https`/`tls` global options.
- **Production Example Fixtures (`examples/`)**: Added 4 realistic Caddyfile fixtures (`production_api.Caddyfile`, `spa_and_redirect.Caddyfile`, `insecure_audit_demo.Caddyfile`, `heredoc_and_order.Caddyfile`).
- **Expanded Multi-Backend Test Suite**: Expanded from 22 to **32 blackbox tests**, verified passing on both `wasm` and `js` targets with 0 compiler warnings.

## [0.1.1] - 2026-12-21

### Fixed & Improved
- **Heredoc Lexing (`lexer.mbt`)**: Fixed Caddy v2 heredoc closing-marker handling so trailing tokens (such as HTTP status codes like `HTML 200` or inline comments) on the closing marker line are parsed as arguments of the same directive, with standard Caddy v2 leading-indentation dedenting.
- **Caddy v2 Directive Ordering (`router.mbt`)**: Implemented full Caddy v2 standard HTTP directive ordering (`directive_order`), matcher specificity sorting (longest path / named matcher before catch-all), `handle_path` prefix stripping, `rewrite` / `uri strip_prefix` path mutation, literal-order preservation inside `route { ... }`, and global `order <dir> first|last|before|after` overrides.
- **Tests**: Expanded blackbox test suite from 14 to 18 tests with dedicated regression tests for Heredoc closing-line status codes and Caddy v2 directive ordering.

## [0.1.0] - 2026-12-21

### Added
- Complete Caddyfile lexer (`lex`) supporting comments, double-quoted strings, raw backtick strings, heredocs, placeholders, and line/column spans.
- Recursive-descent Caddyfile parser (`parse`) for global options, reusable snippets, multi-address site blocks, implicit single-site files, and nested directives with error recovery.
- Idempotent canonical Caddyfile formatter (`format`, `format_source`).
- Snippet expander (`expand_snippets`) with `{args[N]}` / `{args.N}` substitution and cycle detection, plus site address parser (`parse_site_address`) and upstream extractor (`extract_upstreams`).
- Security and best-practice auditor (`audit`, `audit_source`) implementing rules `CF001`–`CF010`.
- Deterministic HTTP request route simulator (`explain_route`) with step-by-step evaluation trace.
- Multi-format report exporters (`render_text`, `render_json`, `render_markdown`, `render_sarif`, `render_mermaid`, `render_dot`, `render_html`).
- Environment variable placeholder extractor, missing-var validator, and `.env.example` generator (`env_check.mbt`).
- Snapshot configuration diff and security regression detector (`diff.mbt`).
- Per-site TLS, security-header, and CORS policy posture inspector (`policy.mbt`).
- Executable CLI demo (`cmd/main`) and 14-case blackbox test suite (`moon_caddyfile_test.mbt`).
