#!/usr/bin/env bash
# Pull the latest changes for every repo in resources/
set -u
cd "$(dirname "$0")/../resources" || exit 1
for d in */; do
  if [ -d "$d/.git" ]; then
    printf '%-40s ' "$d"
    git -C "$d" pull --ff-only -q && echo "updated" || echo "FAILED"
  fi
done
