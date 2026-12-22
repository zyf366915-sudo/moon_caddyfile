// Learn more about moon.mod configuration:
// https://docs.moonbitlang.com/en/latest/toolchain/moon/module.html
//
// To add a dependency, run this command in your terminal:
//   moon add moonbitlang/x
//
// Or manually declare it in `import`, for example:
// import {
//   "moonbitlang/x@0.4.6",
// }

name = "zyf366915-sudo/moon_caddyfile"

version = "0.2.0"

readme = "README.mbt.md"

repository = "https://github.com/zyf366915-sudo/moon_caddyfile"

license = "Apache-2.0"

keywords = [
  "caddy",
  "caddyfile",
  "parser",
  "formatter",
  "linter",
  "security",
  "audit",
  "devops",
]

preferred_target = "wasm"

description = "Pure MoonBit Caddyfile parser, canonical formatter, snippet expander, request route simulator, and security auditor with JSON/Markdown/SARIF/Mermaid reports."
