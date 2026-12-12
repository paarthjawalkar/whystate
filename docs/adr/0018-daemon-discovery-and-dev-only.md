# 18. Finding the daemon; dev only through ngDevMode

Status: accepted (2026-12-12)

## Decision
- The app connects to a fixed default localhost port (not 4280, which Stellar uses). `provideWhyState({ url })` overrides it.
- Everything is a no-op outside dev mode, behind `ngDevMode` checks, so production builds strip it. No build config is needed.
