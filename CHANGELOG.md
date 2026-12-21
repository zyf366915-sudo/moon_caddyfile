# Changelog

All notable changes to `moon_caddyfile` are documented in this file.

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
