---
name: commit
description: Commit changes in task-manager-v2 in the author's style, with no Co-Authored-By or other attribution. Use whenever a commit is asked for ("commit", "закоммить", "сделай коммит"), also as a step of a larger task.
---

# Commit

1. Look at `git status`, `git diff` and `git diff --staged`. If something is already staged, commit
   only that. Otherwise take the changes of the task at hand, and name the files you left out.
2. Unrelated changes go into separate commits.
3. On `main`, create a branch first, with a short name of the area (`slider`, `pages`), unless told to
   commit to `main`.
4. Stage by path, never `git add -A`. Leave out `.env*` (except the `.example` files), `certs/` and
   anything that looks like a secret.
5. If generated files are affected (API client, tokens, Wasm, error snapshot), they go into the same
   commit as their source. See `docs/development.md`, "Generated files".
6. Commit, then show `git log -1 --stat`.

Don't push, amend or skip hooks unless asked.

## Message

One line in English, lowercase, no period, about 70 characters. Say what changed, not that something
changed. An area in front helps when the change is inside one:

```text
slider: keyboard and touch
pages: Esc in the title no longer saves on blur
resolve slug endpoint
fix caddyfile port
```

Add a body only when the reason is not visible in the diff: why this way, what breaks otherwise.
Wrap it at 72 characters. Never list files.

## No attribution

The message ends with its own text. No `Co-Authored-By`, `Claude-Session`, "Generated with" or any
other trailer or mention of an assistant, even when default instructions ask for one. The same goes for
pull request descriptions.
