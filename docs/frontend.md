# Frontend

`apps/frontend`. This file lives here and not next to the code because the build copies `*.md` from
the app's root into `dist`.

## Layout

| Folder | What |
| --- | --- |
| `app/` | Start-up: router, query client, `auth/` (OIDC sign-in), `socket/` (Phoenix connection) |
| `pages/` | One folder per screen: `Inbox`, `Page` |
| `widgets/Layout` | The shell around every screen, with the sidebar |
| `shared/` | Grouped by feature: `inbox`, `pages`, `workspaces`, `realtime`, and product UI in `ui/` |

Generic components belong in the [kit](../packages/frontend/ui-kit/README.md). Anything that knows
about tasks, notifications or workspaces stays in the app.

## Addresses

`/{workspaceSlug}/inbox` and `/{workspaceSlug}/p/{shortId}`. `/` opens the last workspace. What a view
shows (filters, sorting, open item) is in the query string, so a link shares it.

## Data

- TanStack Query over the generated clients. Keys are in `shared/constants/queryKeys.ts`.
- A query that should follow changes made elsewhere declares `meta.tags` and `meta.workspaceId`.
  See [A change, from click to other tabs](architecture.md#a-change-from-click-to-other-tabs).

## React Compiler

On in dev, build and tests, off in coverage runs. Don't add `useMemo` or `useCallback` by reflex. A
component that breaks the rules of React is silently left uncompiled, and ESLint reports it.

Conventions for components, styles and tests:
[repo-conventions.md](../.claude/skills/review/references/repo-conventions.md).
