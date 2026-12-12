# Orchestrator

How `ready-for-agent` tickets get built, reviewed and merged without a person. [ADR 0026](../adr/0026-autonomous-agent-flow.md) explains why it works this way.

Status: designed, not yet built. Build order is at the end.

## Pieces

| Piece | Where | What it does |
| --- | --- | --- |
| Orchestrator | `.sandcastle/main.mts`, run on the WSL host | Picks tickets, runs executors, writes to GitHub, merges |
| Executor | Claude Code in a `bwrap()` sandbox, one per ticket | Implements, writes the retro and writes the PR text |
| Skills | `.claude/skills/`, copied from `mattpocock-skills@1.3.1` (see `VENDORED.md`) | `implement`, `retro`, `tdd`, `code-review`, `writing-for-agents`, `pr`, `codebase-design` |
| State | GitHub, plus `.sandcastle/` (gitignored) | GitHub holds assignees, PRs and labels. `.sandcastle/` holds session ids and logs |

## Host setup (WSL Ubuntu)

- The repo lives at `~/repos/whystate`, not under `/mnt/c`.
- Tools: `bubblewrap` (apt), Node 24 (fnm), pnpm (corepack), Claude Code (native installer) and `gh`, logged in. The orchestrator needs `gh`. The sandbox does not.
- `/etc/wsl.conf` has `[interop] appendWindowsPath=false`. Check whether a sandboxed process can start a Windows `.exe`. If it can, run the agents in their own WSL distro with interop off.
- `.sandcastle/.env` holds `CLAUDE_CODE_OAUTH_TOKEN`, made with `claude setup-token`, and no `GH_TOKEN`.
- The sandbox mounts the host pnpm store read-write and `~/.cache/ms-playwright` read-only. `onSandboxReady` runs `pnpm install --frozen-lockfile`.

## The loop

The orchestrator checks every 60 s. It stops when no ticket is workable and none is in flight, and prints what merged, what was handed to a person and which retro issues were filed.

**Workable ticket:** open, labelled `ready-for-agent`, with no open native `blocked_by`, no assignee and no sub-issues. The orchestrator claims one by assigning it. At most 3 executors run at once.

**Per ticket**, on branch `agent/issue-<n>`, in one Claude Code session:

1. **Context.** Write `issue.md`, `spec.md` (the parent) and `blockers.md` into `.sandcastle/context/` in the worktree.
2. **Implement.** Prompt: `/implement`, followed by the rules for working unattended (below). Commits get a `Co-Authored-By: Claude` trailer.
3. **Retro.** Continue the session with `/retro`. It outputs `<retro>` JSON, which the orchestrator files as an issue labelled `needs-triage` and `retro`, linking the ticket and any PR or blocked question. This step runs on every outcome, failures included.
4. **PR text.** Continue the session. Using the `pr` skill, it outputs `<pr>{title, body}</pr>`. The orchestrator pushes the branch and opens the PR with `Closes #<n>`, the retro issue link and the `agent` label.
5. **Fixes.** If a PR is failing CI, behind `main` or conflicting, continue the session with the failing log or a request to rebase. It pushes with `--force-with-lease`. CI fixes and rebases share a limit of 2 attempts.
6. **Merge.** Squash-merge when the `ci` check is green and the PR is mergeable. One merge at a time, oldest first. A PR with no checks is never merged.
7. **Retro follow-up.** If step 5 ran, one more turn in the session posts what went wrong after the PR as a comment on the retro issue.

**Rules for working unattended (in the implement prompt):** no person will answer. When something is unclear, make the most reasonable call consistent with the ADRs and `GLOSSARY.md`, and list the assumptions for the PR body. When truly blocked, for example the ticket contradicts an ADR or information is missing, output `<blocked>{question}</blocked>` and stop. `code-review` uses `.sandcastle/context/issue.md` as the spec and `origin/main` as the fixed point.

## When things go wrong

| Event | What the orchestrator does |
| --- | --- |
| `<blocked>` | Comments the question on the ticket, swaps `ready-for-agent` for `needs-info`, unassigns it, opens no PR |
| 2 failed attempts, or a turn over 60 min or idle 15 min | Swaps `ready-for-agent` for `ready-for-human`, comments with the PR link, unassigns it, leaves the PR open |
| Claude usage limit | Starts nothing new until the limit resets, then continues the interrupted sessions. Not counted as an attempt |
| `main` CI red after a merge | Starts no new tickets, lets in-flight tickets finish, files a `needs-triage` issue linking the latest merged PRs |
| Orchestrator restart | Claimed ticket with a PR: watches it again. Without a PR: continues the session if its id is known, otherwise unassigns the ticket and starts over |

## GitHub setup

- Branch protection on `main`: PRs required and the `ci` check required. Branches don't have to be up to date.
- Labels: `retro` and `agent`, alongside the triage labels in `triage-labels.md`.

## Build order

1. Set up the WSL host (above), including the interop check.
2. Copy the skills into `.claude/skills/` and write `VENDORED.md`.
3. `npx @ai-hero/sandcastle init --sandbox bwrap --template blank --agent claude-code`, then write `.sandcastle/main.mts`.
4. First run: #2 alone, at most 1 executor. #2 adds the `ci` workflow. Then turn on branch protection.
