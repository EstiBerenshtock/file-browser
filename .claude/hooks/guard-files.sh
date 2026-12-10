#!/bin/bash
input=$(cat)
if echo "$input" | grep -Eq '\.env|\.claude[/\\]+settings\.json|[/\\]dist[/\\]'; then
  echo '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"This file is protected by a guard hook. You cannot edit it."}}'
  exit 0
fi
exit 0
