#!/bin/bash
input=$(cat)

if echo "$input" | grep -q '"stop_hook_active": *true'; then
  exit 0
fi
cd "$PWD"

output=$(npm run check 2>&1)
if [ $? -ne 0 ]; then
  echo "the test fails, fix the bugs before you finish" >&2
  echo "$output" | tail -30 >&2
  exit 2
fi
exit 0
