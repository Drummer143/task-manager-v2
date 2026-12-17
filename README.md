# Verso

A task manager with workspaces, pages and an inbox. A pet project: the point is to build the
interesting parts by hand (own UI kit, own file storage, realtime), not to ship a product.

| Path | What | Stack |
| --- | --- | --- |
| [`apps/frontend`](docs/frontend.md) | The web app | React 19, React Router, TanStack Query |
| [`apps/frontend-e2e`](apps/frontend-e2e/README.md) | Browser tests against fakes of every service | Playwright |
| [`apps/main_service`](apps/main_service/README.md) | REST API, business rules, migrations | Rust, axum, sqlx |
| [`apps/storage_service`](apps/storage_service/README.md) | File uploads and downloads | Rust, axum, Redis |
| [`apps/socket_service`](apps/socket_service/README.md) | Pushes signals to open tabs | Elixir, Phoenix channels |
| [`packages/frontend/ui-kit`](packages/frontend/ui-kit/README.md) | Design system | React, CSS Modules |
| [`packages/frontend/api`](packages/frontend/api/README.md) | Generated API clients | orval, axios |
| [`packages/frontend/uploader`](packages/frontend/uploader/README.md) | Uploads from a Web Worker | TypeScript, Wasm |
| [`packages/rust/*`](docs/architecture.md#shared-rust-crates) | Crates shared by the Rust services | Rust |

## Docs

- [Architecture](docs/architecture.md): who owns what, and how a request, a signal and an upload travel
- [Development](docs/development.md): setup, running, tests, generated files, CI and deploy
- [Frontend](docs/frontend.md): how the app is laid out
- [Pages backend](docs/pages-backend.md): design of pages and their bodies
- [Blocked work](docs/TODO.md): what waits for something that does not exist yet

## Quick start

```powershell
pnpm install
pnpm nx storybook ui-kit                # the kit alone, http://localhost:6006
pnpm nx run frontend-e2e:e2e            # the app against fakes, no backend needed
```

Running the app with real services needs a backend: see [Development](docs/development.md#running).
