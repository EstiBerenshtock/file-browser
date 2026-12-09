@AGENTS.md

## Choosing a tool (my measured costs)

| Shape of the work | Tool | My measured cost | Don't use when |
|---|---|---|---|
| One task, no chat, from terminal or CI | Headless script | Opus $0.74, Haiku $0.016 | You need back-and-forth |
| One condition you can check (tests pass) | /goal | 2.4k tokens, 1 turn, 1 min | The condition can't be measured ("feels pleasant") |
| Watch and report, no end state | /loop | 3 ticks × ~73k session ≈ 220k tokens | The task has an end; use /goal |
| Many files, same question | Workflow | 4 agents, ~175k tokens, 24 s | One simple check; use one prompt |
