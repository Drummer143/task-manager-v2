# Development

## Setup

- Node 22 and pnpm 10: `pnpm install`
- Rust: rustup reads the version from `rust-toolchain.toml`
- Elixir 1.18 on OTP 27: `pnpm nx run socket_service:deps`
- `.\scripts\generate-certs.ps1` once. authentik returns only to `https://localhost:1346`, so the
  dev server needs a certificate; with `mkcert` installed the browser trusts it.

## Running

There is no local database stack. Services run on this machine against the VPS through an SSH tunnel.

**Those are the production databases: whatever a local service writes is real.** Keep
`RUN_MIGRATIONS=false` and `RUN_BACKGROUND_WORKERS=false` in `.env.tunnel`, or a local branch
migrates the real schema and cleans up real files.

1. Copy `.env.tunnel.example` to `.env.tunnel` and fill it in.
2. `.\scripts\tunnel.ps1` in one terminal.
3. `.\scripts\dev-tunnel.ps1 main` (or `storage`, `socket`, `frontend`) in another, one per service.

| Service | Local port |
| --- | --- |
| frontend | 1346 |
| main_service | 8080, Swagger UI at `/api` |
| storage_service | 8082, Swagger UI at `/api` |
| socket_service | 8079 |
| ui-kit Storybook / frontend Storybook | 6006 / 6007 |

The frontend reads `VITE_AUTHORITY`, `VITE_CLIENT_ID`, `VITE_API_URL` and `VITE_SOCKET_URL`
(described in `apps/frontend/src/vite-env.d.ts`) from `.env.tunnel` or `apps/frontend/.env.local`.

## Tasks

Run everything through Nx: `pnpm nx run <project>:<target>`, or several at once with
`pnpm nx run-many -t test typecheck lint -p frontend ui-kit`. Project names differ from folders in
places: `storage`, `sql`, `backend-utils`, `blake3-wasm`.

`pnpm run check:ds` checks the design system: tokens in sync, no literal colors or sizes, UI copy.

### Database tests

Rust tests that need Postgres are `#[ignore]`d, so a plain test run passes without a database. CI
runs them all. To run them locally, point `DATABASE_URL` at a throwaway Postgres 18:

```powershell
$env:DATABASE_URL = "postgres://test:test@localhost:5432/postgres"
cargo test -p main_service -p sql_models -- --include-ignored
```

The tunnel uses the same port 5432. Close it first, or the tests run on the production server.

## Generated files

Committed, checked in CI, never edited by hand.

| After changing | Run | Updates |
| --- | --- | --- |
| Routes or DTOs of a Rust service | `pnpm nx run api:generate-local` | OpenAPI specs and the API client |
| `tokens.css` | `pnpm nx run ui-kit:generate-tokens` | `tokens.generated.ts`, `.scss` |
| `packages/rust/blake3_wasm` | `pnpm nx run blake3-wasm:build-wasm` | The uploader's Wasm module |
| Error codes | `pnpm nx run error_handlers:update-snapshot` | `error-codes.snapshot.json` |

## Migrations

Only in `apps/main_service/migrations`; main applies them at startup. Once a migration has reached
production, add a new one instead of editing it: main refuses to start when an applied file changed.
Values are checked in Rust. The schema holds foreign keys, unique indexes and `NOT NULL`, no `CHECK`.

## CI and deploy

Pull requests run `test.yml` (all tests, lint, stale generated files, e2e), `tests.yml` (coverage)
and `design-system.yml`.

A push to `main` builds the images whose paths changed (`.github/images.json`) and deploys them to
the VPS. To roll back, run the Deploy workflow by hand with a commit sha as `image_tag` and the
image's name; a sha tag exists only for images built at that commit. Production settings are
described in `.env.prod.example`.
