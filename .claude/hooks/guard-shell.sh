#!/bin/bash
input=$(cat)
if echo "$input" | grep -Eq 'rm -rf|npm publish|git push (--force|-f)'; then
  echo "Blocked: this command is dangerous. Ask the user to run it by hand." >&2
  exit 2
fi
exit 0
