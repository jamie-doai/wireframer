# ProtoKit — Claude Code Config

All project rules are in `AGENTS.md`. This file contains Claude Code-specific config only.

---

## Skills

When the user invokes a skill (e.g. "run new-prototype"), read the corresponding file in `skills/` before proceeding.

---

## Commit Format

`type(scope): description`
Types: `feat`, `fix`, `refactor`, `docs`, `chore`, `test`

Never auto-commit. Only commit when explicitly asked.

---

## Tool Behavior

- Read existing code before suggesting changes
- Never skip pre-commit hooks (`--no-verify`)
- Confirm before: `git reset --hard`, `rm -rf`, dropping DB tables, deleting files or branches
- If blocked, diagnose before retrying

---

## Stack Defaults

- React 18 + Vite + TypeScript
- Tailwind CSS
- npm
