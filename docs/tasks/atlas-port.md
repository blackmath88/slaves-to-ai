# Task: port the atlas constellation into the Foldkit app (src/)

You are running in a cloud session against `blackmath88/slaves-to-ai` (branch `main`).
Note: in this sandbox the project `.vibe/` config is not auto-loaded; `AGENTS.md` at the repo root is.

Read first, in this order:
1. `AGENTS.md` and `FOLDKIT.md` (repo root): conventions and guardrails. Never deploy, enable paid services, expose secrets or install remote agents.
2. `.vibe/skills/atlas-to-foldkit/SKILL.md`: the task skill (read it explicitly, then follow it).
3. `src/main.ts`, `src/scene.test.ts`, `src/story.test.ts`: the existing Model/Message/Update/View scaffold.
4. `public/already-a-node/atlas.html`: the static prototype to port (radial map of 10 stations, 6 threads, global depth slider 1-3, per-station L1 hook / L2 rooms / L3 sources, side branches, keyboard nav). Do not modify this file.

Goal: implement the atlas as a proper Foldkit scene in `src/` with a typed content model (stations, threads, layers).

Acceptance criteria:
- Typed content module with all 10 stations and 6 threads, matching the prototype.
- Foldkit Model/Message/Update/View wiring per `FOLDKIT.md`; smallest working slice.
- Tests next to the existing test files asserting station/thread integrity and depth rules.
- `npm run typecheck`, `npm test`, `npm run build` all pass (run them yourself; hooks do not run in this sandbox).
- `docs/HANDOFF.md` updated with what was implemented and verified.

Constraints: no new dependencies; do not touch `alchemy.run.ts`, `scripts/confirm-deploy.mjs`, `tests/deploy-gate.test.mjs` or anything under `public/`.
