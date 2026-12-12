# 10. The app buffers while the daemon is down

Status: accepted (2026-12-12)

## Decision
- The app keeps a small buffer, reconnects silently and sends the buffer once connected.
- It warns once in the console.
- Startup order of app and daemon doesn't matter.
