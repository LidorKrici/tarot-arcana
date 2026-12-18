// Runs the tests: bundles every *.test.ts with esbuild, then hands the result to Node's test runner.
import { readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import * as esbuild from 'esbuild';
import { root } from './build.mjs';

async function findFiles(dir, suffix) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await findFiles(full, suffix)));
    else if (entry.name.endsWith(suffix)) out.push(full);
  }
  return out;
}

const outdir = path.join(root, '.cache', 'tests');
await rm(outdir, { recursive: true, force: true });
const tests = await findFiles(path.join(root, 'src'), '.test.ts');
await esbuild.build({
  absWorkingDir: root,
  entryPoints: tests,
  bundle: true,
  platform: 'node',
  format: 'esm',
  outdir,
  outExtension: { '.js': '.mjs' },
  logLevel: 'warning',
});
const files = await findFiles(outdir, '.mjs');
const run = spawnSync(process.execPath, ['--test', ...files], { stdio: 'inherit' });
process.exit(run.status ?? 1);
