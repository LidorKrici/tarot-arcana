// Development server: rebuilds on every change and reloads the page.
//   node scripts/dev.mjs            http://127.0.0.1:5173
//   PORT=5180 node scripts/dev.mjs
import * as esbuild from 'esbuild';
import path from 'node:path';
import { buildOptions, dist, prepareDist, writeIndex } from './build.mjs';

const port = Number(process.env.PORT ?? 5173);

await prepareDist();
const ctx = await esbuild.context({
  ...buildOptions('development'),
  plugins: [
    {
      name: 'write-index',
      setup(build) {
        build.onEnd(async (result) => {
          if (result.metafile) await writeIndex(result.metafile, { liveReload: true });
        });
      },
    },
  ],
});

await ctx.watch();
// Every unknown path falls back to index.html, so client-side routes survive a refresh.
const server = await ctx.serve({ host: '127.0.0.1', port, servedir: dist, fallback: path.join(dist, 'index.html') });
console.log(`Tarot Arcana dev server: http://127.0.0.1:${server.port}`);
