# storage_service

Stores files by content: BLAKE3 hash, deduplicated, resumable uploads. Its Nx project is `storage`.

| Routes | What |
| --- | --- |
| `/actions/upload/*` | Uploads: init, whole file or chunks, verify, complete, status, cancel |
| `/files/links`, `/files/{asset_id}` | Signed links to private files |
| `/public/files/{asset_id}` | Public files |
| `/internal/*` | For other services, with `INTERNAL_SERVICE_TOKEN` |

- Upload transactions are in Redis, bytes in `STATIC_FOLDER_PATH`, the `blobs` table in the shared
  Postgres. main_service migrates that table.
- Access is always main's answer (`main_client.rs`). "Is it public" is cached for a minute, so
  un-publishing a file can take that long.
- Two cleanup workers remove abandoned transactions and unused blobs. `RUN_BACKGROUND_WORKERS=false`
  turns them off; do that whenever the databases are shared.
- Environment variables are read in `app.rs`. `AUTHENTIK_JWKS_URL` must answer at startup.
- The code is not formatted with rustfmt. Format only files you add.

The client side is [`uploader`](../../packages/frontend/uploader/README.md).
