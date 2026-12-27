#!/usr/bin/env bash
set -euo pipefail
moon build --target js --release
cp _build/js/release/build/cmd/web/web.js web/moon_caddyfile.js
echo "Built web/moon_caddyfile.js successfully."
