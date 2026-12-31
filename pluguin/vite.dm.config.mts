import path from 'node:path';
import { defineConfig } from 'vite';
import { atlasAliases } from './vite/atlasAliases.mts';

const here = import.meta.dirname;

/** The DM's table, published beside the players' page (under `dm/`): the campaign and Connect's hosting in the browser. */
export default defineConfig({
  root: 'dm-client',
  base: './',
  resolve: {
    alias: [
      ...atlasAliases,
      // Outside Obsidian and Vitest: the repo's stand-ins for both.
      { find: /^obsidian$/, replacement: path.join(here, 'tests/mocks/obsidian.ts') },
      { find: /^vitest$/, replacement: path.join(here, 'dm-client/vitestShim.mts') },
    ],
  },
  server: { fs: { allow: [path.join(here, '..')] } },
  build: { outDir: '../dist-page/dm', emptyOutDir: true, assetsInlineLimit: 0, chunkSizeWarningLimit: 1500 },
});
