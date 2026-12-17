# Architecture

```text
                       authentik (sign-in, users)
                        │ OIDC         │ user sync webhook
                        ▼              ▼
 browser ── REST ──► main_service ──► Postgres ◄── storage_service ◄── uploads, files ── browser
    ▲                   │    ▲                        │      │
    │                   │    └── /internal/assets/* ──┘      └── Redis (upload transactions)
    │                   ▼
    └── WebSocket ── socket_service ◄── RabbitMQ (`notifications` exchange)
```

In production Caddy gives each service its own host (`docker/Caddyfile`): the app on `DOMAIN`, then
`api.`, `storage.`, `socket.` and `auth.`. `/internal/*` and `/webhooks/*` answer 404 from outside.

## Who owns what

- **main_service** owns the business rules and the database schema. Its migrations are the only
  ones; it decides who may see or change anything.
- **storage_service** owns bytes: upload transactions (Redis), files on disk and the `blobs` table.
  It never decides who may read a file, it asks main.
- **socket_service** owns connections. It reads main's tables to check workspace membership and
  writes nothing.
- **authentik** owns users and passwords. main keeps a copy of users, fed by the webhook.

The services share one database. A column has one writer; others may read. The rules for page bodies,
including the planned `collab_service`, are in [pages-backend.md](pages-backend.md).

## Sign-in

The frontend signs in through authentik with `oidc-client-ts`. Every service checks the access token
itself against authentik's published keys (`AUTHENTIK_JWKS_URL`) and audience. Calls between services
carry `INTERNAL_SERVICE_TOKEN` instead; a user token never opens an internal endpoint.

## A change, from click to other tabs

1. The frontend calls main with a generated function from `@task-manager-v2/api`. The request
   carries the tab's id in `X-Client-Id`.
2. main commits the change, then publishes `data.changed` to RabbitMQ with `tags` naming what became
   stale, and `origin`, the id of that tab.
3. socket_service broadcasts it to the topic: `user:{id}` or `workspace:{id}`.
4. Each tab refetches the queries whose `meta.tags` match. The tab that made the change skips its
   own signal, because it has the new data already.

Signals carry no data, only what to fetch again. They are best effort: a lost one does not fail the
request, and a tab refetches the workspace's queries when its channel rejoins. Tags are built in two places that
must agree: `apps/main_service/src/shared/tags.rs` and `apps/frontend/src/shared/realtime/tags.ts`.

## An upload

1. The client asks main for an asset (`POST /assets`). main checks the rights, creates a pending
   asset and returns an upload token signed with `JWT_SECRET`.
2. The uploader hashes the file with BLAKE3 in a worker and starts a transaction in storage. If
   storage already has the content, the client proves it holds the file by sending a few ranges;
   otherwise it sends the file whole or in chunks.
3. storage calls main's `/internal/assets/complete` with the token and the blob, and the asset is ready.

Files are stored once per content, but every asset has its own owner and access rules. Downloads go
through signed links (private assets) or a stable public address.

## Errors

Every Rust service answers with `application/problem+json`: a stable `code` and typed `params`, no
human text. The client turns the code into words. The response's `X-Request-Id` is also in the
error body and in the logs. The list of codes lives in `packages/rust/error_handlers`.

## Shared Rust crates

| Crate | Nx project | What |
| --- | --- | --- |
| [`error_handlers`](../packages/rust/error_handlers/README.md) | `error_handlers` | Errors, extractors, request ids |
| [`sql_models`](../packages/rust/sql_models/README.md) | `sql` | Table models |
| [`utils`](../packages/rust/utils/README.md) | `backend-utils` | Auth guards, service-to-service contracts |
| [`blake3_wasm`](../packages/rust/blake3_wasm/README.md) | `blake3-wasm` | The browser's file hasher |
