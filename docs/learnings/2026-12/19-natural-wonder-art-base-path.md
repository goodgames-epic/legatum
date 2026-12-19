# Natural wonder art was missing on a site served from a folder

**Date:** 2026-12-19

`wonderArt()` returned `/wonders/...`, which starts at the domain root. On GitHub Pages the game lives under `/legatum/`, so every painting gave a 404 (map, tile card, guide, city panel) while the "+25%" pill and the discovery film still showed. The map skips an image that failed to load, so nothing reported it.

Public files must be addressed through `import.meta.env.BASE_URL`, as terrain and audio do. `tools/release/check-dist-refs.mjs` does not see URLs built at run time. Guarded by `app/src/wonders.base.test.ts`.
