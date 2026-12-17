# main_service

The REST API: workspaces, pages, notifications, assets and users. Owns the database schema.

| Module | What |
| --- | --- |
| `workspaces`, `pages`, `notifications`, `assets` | One folder per feature: `router`, `controllers`, `service`, `repo`, `dto` |
| `changes` | History of tracked fields, used to find edit conflicts |
| `signals`, `data_changed` | Signals to open tabs through RabbitMQ |
| `webhooks/authentik` | Keeps `users` in step with authentik |
| `shared` | Extractors and cache tags |
| `config` | Every environment variable, with its default |

- `/internal/*` is for other services and takes `INTERNAL_SERVICE_TOKEN`.
- Send signals after the commit, or a client may refetch the old data.
- `DEBUG_NOTIFICATIONS=true` opens `POST /notifications`, which lets any signed-in user notify anyone.

A nullable field of a PATCH is an `Option<Option<T>>`:

| JSON Input       | Rust Value        | Database Action                                                    |
| ---------------- | ----------------- | ------------------------------------------------------------------ |
| {}               | None              | Field is missing. Column is ignored and remains unmodified.        |
| {"field": null}  | Some(None)        | Explicit null provided. Database value is cleared (set to `NULL`). |
| {"field": "val"} | Some(Some("val")) | Non-null value provided. Database value is updated to `val`.       |

```powershell
pnpm nx run main_service:test
pnpm nx run main_service:lint
```

Database tests, migrations and the OpenAPI spec: [Development](../../docs/development.md).
