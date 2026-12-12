# 5. Store identity

Status: accepted (2026-12-12)

## Decision
- Every store passes a required name: `withWhyState('cart')`.
- Each instance gets an id (`cart#2`).
- For stores scoped to a component, the providing component's name is recorded too.
- Instance creation and destruction are recorded in the log.

## Why
Inferred names don't survive minification. Component-scoped stores can have many instances at once.
