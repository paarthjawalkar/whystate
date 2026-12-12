# 1. Internal first, dev only, MCP first

Status: accepted (2026-12-12)

## Decision
- Built for our own team's apps first, kept clean enough to open-source later.
- Runs in local development only and is stripped from production builds. Where events are sent is swappable, so staging/QA can be added later.
- The MCP server ships before the sidecar UI.

## Why
Proving the idea on a real app matters more than polish for strangers. MCP-first is cheap (no UI) and tests the hardest part, cause tracking, early: if an agent can't explain why a value changed, the sidecar won't feel good either.
