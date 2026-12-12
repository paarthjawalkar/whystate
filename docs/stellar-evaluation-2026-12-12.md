# Stellar evaluation (2026-12-12)

Source: https://github.com/hypertheory-labs/stellar (MIT, v0.5.0, Angular 22 / NgRx 22). Read through summarized fetches, so fine details are unconfirmed.

## How it works
- **Capture:** `withStellarDevtools(name)` uses `withHooks` and an Angular `effect`. Several patches in one tick become one snapshot. It does not use `watchState` and does not wrap methods.
- **Causes:** guessed from timing. The last click (within 150 ms), the last events-plugin event (within 100 ms) or an HTTP response (within 300 ms) becomes a trigger string. There are no method names, call chains, stack traces or confidence levels.
- **Transport:** the app pushes its whole registry every 16 ms over WebSocket (`ws://localhost:4280/__stellar`) to the MCP server process. That process keeps only the latest copy and accepts one socket, so there are no sessions, no event log and no cap on history.
- **MCP tools:** describe, snapshot, history (last N only), diff (last two snapshots only), HTTP traffic, recording, AI context. All read-only.
- **Replay and time travel:** deliberately deferred by the maintainers.
- **No** type-preserving serialization and **no** dev-mode guards.

## Health
About 1 star, two maintainers, last push 2026-10-15. It has tests (vitest and Playwright).

## Verdict
Our differentiators (exact causes with call chains, confidence levels, a daemon with an event log and sessions, history queries, sidecar replay) would mean replacing Stellar's capture model, transport and storage. That is closer to a fork than a contribution.

Useful to borrow: its sanitize library (MIT), its `fetch` interceptor approach and its causal-graph recording model.

## Note
Stellar's default port is 4280. Ours should differ.
