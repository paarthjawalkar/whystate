# 8. The MCP reads the log first and the live app when needed

Status: accepted (2026-12-12)

## Decision
- History questions are answered from the daemon's event log, so the app doesn't need to be open.
- A live request to the app is used for what the log doesn't hold: current computed values and on-demand stack traces.
- The same channel carries the opt-in write tools (ADR 4).
