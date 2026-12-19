// @vitest-environment node
// The site may live in a folder (GitHub Pages: /legatum/), so art URLs must follow the build's base, not the domain root.
// Vitest fixes import.meta.env.BASE_URL to '/', so this checks the module as the real build compiles it.
import { build } from 'vite';
import { expect, it } from 'vitest';

it('natural wonder art loads from the folder the game is served in', async () => {
  const out = await build({
    configFile: false, base: './', publicDir: false, logLevel: 'silent',
    build: { write: false, lib: { entry: new URL('./wonders.ts', import.meta.url).pathname, formats: ['es'], fileName: 'wonders' } },
  });
  const chunk = (Array.isArray(out) ? out[0] : out) as { output: { code?: string }[] };
  const mod = await import(/* @vite-ignore */ `data:text/javascript,${encodeURIComponent(chunk.output[0].code!)}`) as typeof import('./wonders');
  for (const wonder of mod.WONDERS) for (const url of [mod.wonderArt(wonder, 'a'), mod.wonderArt(wonder, 'b'), mod.wonderArt(wonder, 'b', 128)]) {
    expect(new URL(url, 'https://example.github.io/legatum/').pathname).toMatch(/^\/legatum\/wonders\//);
  }
});
