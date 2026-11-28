#!/usr/bin/env bash
# Build index.html (standalone page for GitHub Pages and offline use) from study-desk.html.
# study-desk.html is the source; edit that file, then run this script.
set -eu
root="$(cd "$(dirname "$0")/.." && pwd)"
{
  printf '%s' '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,-apple-system,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style></head><body>'
  cat "$root/study-desk.html"
  printf '%s\n' '</body></html>'
} > "$root/index.html"
echo "built: $root/index.html"
