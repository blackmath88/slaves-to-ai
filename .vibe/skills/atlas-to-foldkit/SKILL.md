---
name: atlas-to-foldkit
description: Port the layered constellation prototype (public/already-a-node/atlas.html) into the Foldkit app in src/ as a typed Model/Message/Update/View scene with tests. Use when the task is porting, extending or fixing the atlas in src/.
---

# atlas-to-foldkit

Source of truth for behavior: `public/already-a-node/atlas.html` (static prototype: radial map, 10 stations, 6 threads, depth slider 1-3, per-station L1/L2/L3 layers, side branches, keyboard nav). That file stays untouched as the static fallback.

Steps:
1. Read `FOLDKIT.md`, `src/main.ts`, `src/scene.test.ts`, `src/story.test.ts` to learn the generated conventions.
2. Create a typed content module (e.g. `src/atlas/content.ts`): `Station`, `Thread`, `Layer` types plus the data (10 stations, 6 threads with colors and station memberships).
3. Implement Model / Message / Update / View following the existing scaffold; keep the smallest working slice.
4. Add tests next to the existing ones (e.g. `src/atlas.test.ts`): assert station count, thread integrity (every thread station exists), layer depth rules.
5. Verify: `npm run typecheck && npm test && npm run build` must pass.
6. Record implemented+verified work in `docs/HANDOFF.md`.

Constraints: no new dependencies; never touch `alchemy.run.ts`, deploy scripts or `tests/deploy-gate.test.mjs`; keep `public/` unchanged; respect the AGENTS.md guardrails (no deploy, no paid services, no secrets).
