# 2. Standalone capture, not built on Redux DevTools

Status: accepted (2026-12-12)

## Decision
Our own capture layer and protocol. It does not depend on `@angular-architects/ngrx-toolkit`'s `withDevtools` or Redux DevTools, but must work alongside them when both are enabled.

## Why
The Redux DevTools model (named actions, time travel that writes back into the app) doesn't fit cause tracking or sidecar-only replay.
