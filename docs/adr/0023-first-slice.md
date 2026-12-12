# 23. First slice

Status: accepted (2026-12-12)

## In scope
- The demo app with two stores: one using `rxMethod` and async work, one using the events plugin.
- `withWhyState` with `watchState`, method wrapping and confidence levels.
- The serializer.
- The daemon with sessions and a capped log.
- MCP tools: `list_sessions`, `list_stores`, `get_state`, `list_changes`, `get_change`.

## Later slices
`path_history`, `find_first`, `diff`, export/import, live computed values, stack-trace mapping, the sidecar.

## Goal
Answer one question: can an agent explain why a value changed?
