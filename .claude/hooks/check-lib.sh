#!/bin/bash
input=$(cat)
file=$(echo "$input" | grep -o '"file_path": *"[^"]*"' | head -1 | cut -d'"' -f4 | tr -s '\134' '/')
case "$file" in
  *src/lib/*) ;;
  *) exit 0 ;;
esac

if grep -Eq "from ['\"]react" "$file"; then
  echo "files in src/lib cant import react. code that need react must be in src/components" >&2
  exit 2
fi
exit 0

