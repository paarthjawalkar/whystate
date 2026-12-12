# 19. Sidecar: a browser tab served by the daemon, built in Angular

Status: accepted (2026-12-12)

## Decision
- The sidecar is a separate browser tab at `http://localhost:<port>`, served by the daemon.
- It is built with Angular.
- v1 replays state only; current computed values come from the live request (ADR 8).
- Replaying computed values in a shadow store instance is a separate spike.
