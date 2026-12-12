# 7. Type-preserving serialization

Status: accepted (2026-12-12)

## Decision
- A custom serializer tags non-JSON types (`{$type:'Date', ...}`, Map, Set) and keeps class names.
- Functions and circular references are replaced by markers.
- A per-store option skips paths (large caches, blobs).
