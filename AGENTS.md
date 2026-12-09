<!-- bmad:context -->
<!-- Verified 2026-10-25 against 36e0337. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## file-browser

Browser app for browsing a local folder tree and previewing files (File System Access API, read-only). React 19, TypeScript, Vite, Vitest. Planning artifacts live in `_bmad-output/planning-artifacts/`.

## Policy

- Never add a runtime dependency to `package.json` `dependencies`. React is the only exception; use native browser APIs instead. Dev tooling is fine.
- Reply to the user in simple, easy-to-understand Hebrew.

## Where things are

- Framework-free core logic: `src/lib/`. UI: `src/components/`. CSS variables: `src/styles.css`.
- Open design question (video previews and thumbnails): `_bmad-output/planning-artifacts/open-questions.md`

## Running and verifying

- `npm run check` runs typecheck, lint and `vitest run`. Run it before every commit; the `verify-commit` skill does this and commits.
- Tests only match `src/**/*.test.ts`, so a `.test.tsx` file is silently skipped.

## Conventions that differ from defaults

- In `src/components/`: component names are PascalCase.

<!-- /bmad:context -->

## Tools and choices
- code-review-graph: in `.mcp.json` the path to the program is the full path on my computer. On another computer, change it to the right path.
- Course slides: `../RavTech · Agentic Engineering — The 8 Levels.html`. Grep it, never read it whole. Homework is on each level's Wrap-up slide.
- User is a beginner student. Explain simply, one step at a time, and say why each step is needed.
- For every command, say where to type it (chat or terminal).
- For every file or folder, give the exact location (path from `file-browser`), a clickable link, and how to do it in VS Code (which panel, right-click, which menu).
- Homework: the user does it herself. Guide and give hints; do not write the solution code.
- When writing Hebrew, start every line, bullet and heading with a Hebrew word, never with an English word or code (otherwise the line shows reversed).


## Rule / command / skill / plugin / MCP choices

Pick the lightest tool that works: rule → command → skill → plugin → MCP.

- Rules (`.claude/rules/`): short fixed facts that load by path, e.g. styling with CSS variables, lessons from review bugs.
- Command: `weekly-summary`. A task I start myself once a week; no logic needed.
- Skills: `verify-commit` (check + commit), `report-change` (explain changes in Hebrew and wait for approval). Multi-step "how to" that Claude loads by description.
- Plugin: none. Nothing to share across projects yet.
- MCP (only when a tool needs outside data):
  - github: PRs and issues.
  - context7: up-to-date library docs.
  - codebase-memory-mcp + code-review-graph: code graph for reviews.
  - file-browser-server: my own server, practice for the course.

## Level 7 notes

- Background sessions: run `claude agents` to see each session's status. "Completed" means it finished, "Stopped" means I stopped it. Downside: nobody tells me when it ends, so I have to remember to check.
- Goal that cannot be met (contradiction): change formatDuration but do not touch src/lib/. Evaluator: "could not be achieved" — the change requires editing src/lib/, which the condition forbids. 1 turn, 1.4k tokens.
- Goal that cannot be judged ("feels pleasant to every user"): the evaluator stopped it after 5 turns with "could not be achieved". My "stop after 3 turns" did NOT stop it — it is only text the evaluator reads.
- Rewritten goal (npm run check exit code + empty git status --short, printed): achieved in 1 turn, 1.3k tokens, for the right reason. No goal left set.
- /loop, self-paced (no interval): Claude picked 20 min ("only time passes"). Esc while it waited stopped it in the terminal. In the VS Code extension Esc did NOT stop it.
- /loop 1m (fixed): survived Esc. "list my scheduled tasks" showed da7dad97 [session-only]; "cancel that task" removed it; listing again showed "No scheduled jobs".
- Exit ("Exit and stop tasks") + claude --continue: no loop came back. List was empty, no new hello.
- Shortcut `/loop 1m /goal npm run check passes`: each tick arrived as plain text. Claude just ran the check once; no goal was set. A loop cannot start a goal, so the hand-off is mine: when the loop reports red, I type /goal.
- Loop (loop.md, 2m) + goal: loop reported red (broke format.ts), I typed /goal, goal fixed it, next tick was green. While the goal worked the loop did not tick; ticks wait for an idle session, so they take turns.
- Conflict: the stop-on-red.sh hook demanded a fix on the red tick, while loop.md says only report. Claude did not fix; the fix came from /goal.
- First workflow (ultracode, read-only): "is each component name in src/components PascalCase?". Before approving, from the script: 4 agents, 1 phase (Check), no model set, so they inherit Opus 5.5. Run: 4 agents, ~175k tokens, ~24 s; all PascalCase. Change: set model to haiku. A simple name check does not need Opus, and it costs much less per token.
