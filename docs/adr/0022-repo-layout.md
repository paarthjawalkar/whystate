# 22. Repo layout

Status: accepted (2026-12-12)

## Decision
One repo, pnpm workspace, using the Angular CLI for the Angular parts (no Nx). Packages:
- the Angular library (`withWhyState`, `provideWhyState`);
- a shared protocol package: event types and the serializer;
- a CLI package with the daemon and the MCP server;
- the sidecar app;
- the demo app.
