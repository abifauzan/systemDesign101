#!/usr/bin/env bash
# Download the reference repos into resources/ (they are not stored in this repo).
set -u
cd "$(dirname "$0")/.." || exit 1
mkdir -p resources && cd resources || exit 1
for r in donnemartin/system-design-primer ByteByteGoHq/system-design-101 \
  ashishps1/awesome-system-design-resources checkcheckzz/system-design-interview \
  binhnguyennus/awesome-scalability kilimchoi/engineering-blogs \
  chiphuyen/machine-learning-systems-design yangshun/tech-interview-handbook \
  jwasham/coding-interview-university yangshun/front-end-interview-handbook; do
  name="${r#*/}"
  if [ -d "$name/.git" ]; then echo "exists  $name"; continue; fi
  git clone --depth 1 -q "https://github.com/$r.git" && echo "cloned  $name" || echo "FAILED  $name"
done
