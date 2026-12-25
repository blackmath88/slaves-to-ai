---
name: ship-static
description: Validate and ship changes to the static site in public/already-a-node/ (index.html, atlas.html). Use before committing changes under public/.
---

# ship-static

1. Validate each changed HTML file: balanced tags, inline JS parses, internal links resolve (index.html <-> atlas.html cross-links intact).
2. Keep content consistent between the linear page and the atlas (station/thread naming, figures).
3. Update `public/already-a-node/README.md` if sections changed.
4. Commit with a clear message; never modify `src/`, the Foldkit scaffold, or anything deploy-related from this skill.
