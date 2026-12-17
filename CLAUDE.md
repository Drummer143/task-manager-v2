# Verso (task-manager-v2)

A pet project for growing the author's skills, not for shipping. Advise by what is worth learning.

Map and docs: [README.md](README.md), [architecture](docs/architecture.md),
[development](docs/development.md), [frontend](docs/frontend.md). Each service and package has its own
README. Read the one you work in; update it when a change makes it wrong.

## How we work

The author writes the interesting code. Claude does the routine, the reviews and the tests.

1. **Split first.** For a feature, propose 3-6 pieces marked as the author's or Claude's, agree on
   them, and write the split into the area's `TODO.md`. The author's: anything with a problem to
   solve. Claude's: anything with a known answer.
2. **Claude's routine goes first**, so the interesting part is what remains.
3. **"Finish this" about the author's piece is not a request for code.** Say what is interesting in
   what is left, ask where they are stuck, then go one step at a time: question, hint, plan in words,
   code. "Do it anyway" («всё равно делай») skips the steps.
4. **Stopping halfway is fine.** Note in the TODO where it stopped and the next small step.
5. **Tests are Claude's.** Cover behavior that would hurt to break, not every attribute. When a test
   finds a bug in the author's code, hand over the failing test instead of a fix.

Don't write product code in `apps/` and `packages/` outside Claude's agreed pieces, by any tool. In the
main checkout a local hook enforces it for Edit and Write; the agreed paths are in
`.claude/claude-owned.local`. Reviews are short: the one or two things that matter, hints over solutions.

## Rules

- Everything in the repo is in English: code, comments, docs, commits.
- Run tasks through Nx with pnpm: `pnpm nx run <project>:<target>`. Never guess a flag, check `--help`.
- Generated files are not edited by hand; [this table](docs/development.md#generated-files) says what
  to run.
- Migrations live only in `apps/main_service/migrations`. Checks of values go in Rust, not `CHECK`.
- Local services talk to the production databases through the tunnel. Never run migrations, cleanups
  or database tests against it.
- storage_service is not formatted with rustfmt: no `cargo fmt` on the whole crate.
- Components are `const Name: React.FC<Props>`. Colors and sizes come from tokens. Product UI stays in
  the app, generic UI in the kit. The rest is in
  [repo-conventions](.claude/skills/review/references/repo-conventions.md).
- Build a kit piece when something in the app calls it, not ahead.

## Skills

- `commit` for every commit. No `Co-Authored-By` or other attribution, in commits and pull requests.
- `review` for reviewing frontend code.
- `nx-workspace` for exploring projects and targets, `nx-generate` before scaffolding anything.
