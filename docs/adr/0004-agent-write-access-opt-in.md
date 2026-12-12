# 4. Agents are read-only by default

Status: accepted (2026-12-12)

## Decision
MCP tools are read-only by default. Write tools (patch state, call a store method) exist behind an explicit flag.

## Why
Letting an agent put the app into a state to reproduce a bug is valuable, but changing a running app should be a deliberate choice.
