# 3. Standalone daemon with sessions

Status: accepted (2026-12-12)

## Decision
- A standalone local daemon (`npx <tool>`). Apps connect over WebSocket; the MCP server and sidecar read from it.
- The daemon handles several connected app instances as separate sessions, keyed by tab. MCP tools default to the most recently active session.
- A dev-server plugin that starts the daemon inside `ng serve` may come later as a convenience.

## Why
Works with any build setup, makes the MCP server easy to launch, and keeps history across app reloads. Sessions are cheap now and painful to retrofit.
