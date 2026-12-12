# whystate

A dev tool for Angular NgRx SignalStore. It records every state change together with its cause, and answers the question "why is the state like this?" in two ways:

- **MCP server**: agents can look at state and investigate changes ("when and why did `cart.total` become NaN?").
- **Sidecar**: a separate browser tab that shows every state and every change, and replays history, animated, without touching the app.

Status: design only. No code yet.

- Packages: `ngx-whystate` (the Angular library: `withWhyState('cart')`, `provideWhyState()`) and `whystate` (CLI: `npx whystate`, `npx whystate mcp`).
- Terms: [GLOSSARY.md](GLOSSARY.md)
- Decisions: [docs/adr/](docs/adr/)
- First slice: [ADR 23](docs/adr/0023-first-slice.md)
