# 20. Pilot apps and testing

Status: accepted (2026-12-12)

## Decision
- **Pilots:** a small demo app in the repo for automated tests, plus one real app to judge usefulness (which app is still open).
- **Tests:**
  - Vitest unit tests for capture, causes and serialization.
  - MCP tool contract tests against recorded session files.
  - One Playwright test driving the demo app through the daemon.
