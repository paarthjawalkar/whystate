# 24. v1 supports SignalStore only

Status: accepted (2026-12-12)

## Decision
- v1 captures NgRx SignalStore only.
- The log format, daemon and MCP tools don't assume stores, so a plain-signals adapter can be added later.

## Why
Exact causes depend on the store's method boundary. Plain signals would mostly give `unknown` causes.

## Future
A plain-signals adapter (`inspectSignal(...)`, plus optional wrapping of service methods) would make Outpost, which uses plain signals in root services, a pilot for v2.
