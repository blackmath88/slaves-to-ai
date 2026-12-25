# .vibe — project-local Vibe configuration

Loaded only when the repo folder is **trusted** in a local Vibe session.
Cloud/sandboxed sessions ignore this directory; `AGENTS.md` at the repo root
is the configuration that travels there.

- `hooks.toml` — lifecycle hooks (deploy guard, src/test gate). See `scripts/vibe-hook-*.mjs`.
- `skills/` — project skills in the open Agent Skills format (`SKILL.md` folders), portable to Codex/Cursor/Copilot.
- `agents/reviewer.toml` — read-only review subagent.
- `prompts/` — reusable slash prompts (add as needed).

Run tasks from `docs/tasks/*.md` (repo docs), e.g. in a Vibe Code Web cloud
session against this repo, or locally with `vibe --prompt-file docs/tasks/<name>.md`.
