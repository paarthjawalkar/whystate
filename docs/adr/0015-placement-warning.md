# 15. Warn when withWhyState() is misplaced

Status: accepted (2026-12-12)

## Decision
No `signalStore` replacement and no lint rule. In dev mode, warn when a change happens outside any wrapped method, which suggests methods were defined after `withWhyState()`.
