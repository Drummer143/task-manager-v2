# @task-manager-v2/ui-kit

The design system: components, tokens and behavior. It knows nothing about tasks or workspaces.

| Folder | What |
| --- | --- |
| `src/components/<Name>` | A component with its styles, stories and tests |
| `src/interaction` | Behavior without styles: hotkeys, the Esc ladder, layers, list cursor, drag and drop, undo |
| `src/tokens` | `tokens.css`, the single source of theme values, and the files generated from it |
| `src/messages` | The kit's own UI strings |
| `src/router` | The adapter through which the app gives the kit its router |

The app wraps itself in `KitRoot` and imports `@task-manager-v2/ui-kit/tokens.css` first. Icons come
from `@task-manager-v2/ui-kit/icons`.

```powershell
pnpm nx storybook ui-kit
pnpm nx test ui-kit
pnpm nx run ui-kit:generate-tokens    # after editing tokens.css
pnpm run check:ds
```

Conventions: [repo-conventions.md](../../../.claude/skills/review/references/repo-conventions.md).
Deferred work: [TODO.md](TODO.md). Build a piece when the app first needs it, not ahead.
