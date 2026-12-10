@AGENTS.md

## Choosing a tool (my measured costs)

| Shape of the work | Tool | My measured cost | Don't use when |
|---|---|---|---|
| One task, no chat, from terminal or CI | Headless script | Opus $0.74, Haiku $0.016 | You need back-and-forth |
| One condition you can check (tests pass) | /goal | 2.4k tokens, 1 turn, 1 min | The condition can't be measured ("feels pleasant") |
| Watch and report, no end state | /loop | 3 ticks × ~73k session ≈ 220k tokens | The task has an end; use /goal |
| Many files, same question | Workflow | 4 agents, ~175k tokens, 24 s | One simple check; use one prompt |
| Several layers at once, parallel lanes | Agent team | haiku ×3: ~5 min, $1.07. Same-size feature in one session: 3m 45s, $0.02 | A small feature one session can do; one question with one clear answer |

Agent team, when it earned its price and when it did not (exercise 10):
- Earned it: exercises 6 and 9. Three layers built in parallel, each teammate in its own lane, nothing overwritten, and I could steer or stop one teammate without stopping the rest.
- Did not: the file extension badge. One session built the same size of feature (lib + test + component) in 3m 45s for $0.02; the team cost $1.07 for ~5 min. In exercise 4 a team of two cost ~2.5× a subagent and found nothing new.
- Models: teammates run on haiku, set in the prompt or the agent file. Work in clear lanes does not need Opus, and every teammate is a full session, so cheap per token matters ×3. Opus stays with the lead or for hard questions.

## Level 8 notes

- Agent teams switch: turn it off (CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=0) for one-shot jobs that only need a result, like a single review. With it on, any named agent becomes a teammate that stays alive and keeps costing until shut down.
- Team on disk: named session-<first 8 chars of lead session id>. ~/.claude/teams/session-<id>/ (config.json + inboxes/<name>.json) is deleted when the session ends; ~/.claude/tasks/session-<id>/ survives (task files go, .highwatermark and .lock stay).
- Inbox entry fields: from, text, summary, timestamp, color, msgV, msg_id, type, read. Inboxes drain to [] once read, so I caught messages with a polling loop. Task assignments also arrive as inbox messages.
- Teammate transcripts: ~/.claude/projects/<project>/<lead-session-id>/subagents/agent-a<name>-*.jsonl.

- Subagent or teammate (same reviewer.md, unchanged): "does every src/lib function handle empty input?". Subagent (teams=0): 28.8k tokens, 21.6 s. Team of two (checker + skeptic): 70.4k tokens by tool (36.0k + 34.4k), ~528k summed from transcripts, 64.4 s. The team found nothing new: all "yes", skeptic refuted nothing. Lesson: a question with one clear answer needs a result, not a conversation, so use a subagent. Tool-reported teammate tokens = last call's context, not the run total.
- Exercise 6, team of three (haiku) built the folder content bar: lib-dev folderStats.ts, test-dev folderStats.test.ts, ui-dev TreeNode.tsx; lead added the CSS vars to styles.css on ui-dev's request. Every file matched its lane. Task 3 waited on task 1, then unblocked. ~5 min, $1.07, waited for me ~0 min (auto mode, approved at once).
- Lesson: a teammate that was shut down wakes up when someone messages it (test-dev thanked lib-dev) and costs again. Tell teammates not to message a finished teammate; shut down only after all messages are sent.

- Exercise 7, collision on purpose (throwaway branch, two haiku teammates, no lanes). Run 1: no collision; dev-a saw the file change and made a small Edit instead of a rewrite. Run 2 (Write only, read once): format.ts was protected ("modified since read"), so dev-a got blocked; format.test.ts was new, so dev-b's Write silently overwrote dev-a's tests. $0.38. Run 3 with lanes (lib-dev + test-dev, tests blocked by lib): nothing lost, check green.
- Exercise 9, steer and stop (haiku team, lead in plan mode, task list on): relative date tooltip in DetailsPane. Each teammate sent its plan; the lead approved all three (not me). I messaged ui-dev directly ("tooltip, not visible text"); it changed its plan, the lead reverted it, then asked me, and I chose tooltip. I stopped test-dev with x before it edited anything; the lead reassigned its test task to lib-dev (allowed format.test.ts for that task only). Ended by asking the lead to shut down all three by name: config.json kept only team-lead, inboxes empty. The lead cannot delete the team; teams/session-<id>/ goes when the session ends. tasks/session-<id>/ keeps only .highwatermark and .lock. A stray key offered "Background this session?" which would stop the team; choose Stay.
- How this project partitions team work: every file has exactly one owner (the agent files in .claude/agents/), the lead keeps the shared files, and a task that needs another lane's file waits on that lane's task instead of editing the file.


