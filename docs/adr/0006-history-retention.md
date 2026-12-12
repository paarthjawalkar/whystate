# 6. History is kept in memory, with export/import

Status: accepted (2026-12-12)

## Decision
- The daemon keeps each session's event log in memory, capped (e.g. the last 10k changes).
- A session can be exported to a file and imported again, e.g. to attach to a bug report or for an agent to analyse later.
- Saving history to disk is out of scope for now.
