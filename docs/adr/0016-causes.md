# 16. Causes: full chains, confidence levels, events, stack traces

Status: accepted (2026-12-12)

## Decision
- A cause is the full chain of method calls, across stores (e.g. `checkout > clearCart`).
- Every change has a confidence level:
  - `exact`: synchronous, inside a wrapped method.
  - `likely`: exactly one async method on the store is still running.
  - `ambiguous`: several are running; the candidates are listed.
  - `unknown`: no candidate.
- Promises and `rxMethod` calls are tracked until they finish.
- When the NgRx events plugin is used, every event is tapped with `inject(Events).on()` and logged as its own entry. Changes made by `withReducer` take the event as an `exact` cause.
- Every change captures a stack trace. The daemon maps it back to source files only on request, using the dev server's source maps.

## Why
Agents take reported causes at face value, so we report how sure we are rather than guessing.
