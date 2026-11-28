#!/usr/bin/env bash
# Usage: ./scripts/new-design.sh "payment system"
# Creates designs/YYYY-MM-DD-payment-system.md from the template.
set -eu
if [ $# -eq 0 ]; then echo "usage: $0 <design name>"; exit 1; fi
root="$(cd "$(dirname "$0")/.." && pwd)"
name="$*"
slug="$(echo "$name" | tr '[:upper:]' '[:lower:]' | tr -cs 'a-z0-9' '-' | sed 's/^-//;s/-$//')"
file="$root/designs/$(date +%F)-$slug.md"
if [ -e "$file" ]; then echo "exists: $file"; exit 1; fi
sed -e "s/<NAME>/$name/" -e "s/<DATE>/$(date +%F)/" "$root/designs/_TEMPLATE.md" > "$file"
echo "created: $file"
