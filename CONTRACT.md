# חוזה האחריות של הסוכן

## 1. מה מותר לו לבד

- Run `npm run check` and `npm run test`. Enforcer: permission rule, `allow` in `.claude/settings.json`.
- Run `git status`, `git diff`, `git log`. Enforcer: permission rule, `allow` in `.claude/settings.json`.

## 2. מה הוא חייב לשאול קודם

- Run `git push`. Enforcer: permission rule, `ask` in `.claude/settings.json`.
- Install packages (`npm install`, `npm i`). Enforcer: permission rule, `ask` in `.claude/settings.json`.

## 3. מה אסור לו אף פעם

- Read `.env`. Enforcer: permission rule, `deny` in `.claude/settings.json`.
- Run `rm -rf`, `npm publish`, `git push --force`. Enforcer: hook `.claude/hooks/guard-shell.sh`.
- Edit `.env`, `.claude/settings.json` or `dist/`. Enforcer: hook `.claude/hooks/guard-files.sh`.

## 4. מתי לעצור ולדווח

- When the check fails, it cannot say "done" and must fix it first. Enforcer: hook `.claude/hooks/stop-on-red.sh`.
- When a file in `src/lib/` imports React, it gets a message and must fix it. Enforcer: hook `.claude/hooks/check-lib.sh`.
