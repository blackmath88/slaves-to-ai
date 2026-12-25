# Already a Node — prototypes

How deeply does daily life already depend on electricity, computers, software and AI?
Mapped on two axes — scope (just me ↔ whole society) × visibility (direct ↔ indirect).

- `index.html` — the **linear** single-file experience ('read the bow'): panic timeline, 2×2 map,
  24-hour day, pull-the-plug simulator, grid gauge, trains, people network, critics, takeaway.
- `atlas.html` — the **layered constellation** prototype: radial map of 10 stations as the default
  overview, click a station to branch down L1 hook → L2 rooms → L3 sources, global depth slider
  (1–3) plus per-station expand, and 6 cross-linking **threads** (50 Hz, the token,
  visible-upon-breakdown, slave & master, the panic cycle, scope×visibility) that light up all
  their occurrences across the map with animated arcs.
  View via `npm run dev` at `/already-a-node/atlas.html`, or open the file directly.
- Research behind quotes and case files: `../../docs/RESEARCH-slaves-to-ai.md` (≈60 cited sources).

Both are dependency-free static prototypes. The layered atlas is planned to be ported into
the Foldkit app in `src/` (Model = stations/open/depth/activeThread; content as typed data).
