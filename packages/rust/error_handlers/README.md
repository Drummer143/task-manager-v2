# error_handlers

The one error type of the Rust services. Handlers return `ApiError` through `?`; the client gets a
stable `code` with typed `params`, and the cause goes to the log only.

- `code.rs`: `ErrorCode`, every error the API can return
- `extract.rs`: `ApiJson` and friends; use them instead of axum's, so bad requests answer the same way
- `trace.rs`: the request id in responses, error bodies and logs
- `guard.rs`, `fallback.rs`: panics, timeouts, unknown routes
- `openapi.rs`: error responses for the specs

Features: `axum`, `sqlx`, `openapi`. After adding or changing a code, update the snapshot and
regenerate the [API client](../../frontend/api/README.md):

```powershell
pnpm nx run error_handlers:update-snapshot
```
