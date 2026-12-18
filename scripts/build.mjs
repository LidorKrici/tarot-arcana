// Builds the web app into dist/ with esbuild.
//   node scripts/build.mjs          production build
// scripts/dev.mjs reuses the pieces below for the watching dev server.
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const dist = path.join(root, 'dist');
/** Where the site lives on its host, with slashes on both ends: '/' locally, '/tarot-arcana/' on GitHub Pages. */
export const base = ('/' + (process.env.BASE_PATH ?? '').replace(/^\/+|\/+$/g, '') + '/').replace('//', '/');

/** The public settings the app reads through import.meta.env. Anything else stays out of the bundle. */
const ENV_KEYS = ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY', 'VITE_REVENUECAT_WEB_KEY', 'VITE_REVENUECAT_IOS_KEY', 'VITE_REVENUECAT_ANDROID_KEY'];

function readEnvFiles() {
  const out = {};
  for (const name of ['.env', '.env.local']) {
    const file = path.join(root, name);
    if (!existsSync(file)) continue;
    for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
      const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
      if (m && !line.trim().startsWith('#')) out[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  }
  return out;
}

export function buildOptions(mode) {
  const prod = mode === 'production';
  const env = { ...readEnvFiles(), ...process.env };
  const define = {
    'process.env.NODE_ENV': JSON.stringify(mode),
    'import.meta.env.DEV': String(!prod),
    'import.meta.env.BASE_URL': JSON.stringify(base),
  };
  for (const key of ENV_KEYS) define[`import.meta.env.${key}`] = JSON.stringify(env[key] ?? '');

  return {
    absWorkingDir: root,
    entryPoints: { main: 'src/main.tsx' },
    bundle: true,
    format: 'esm',
    splitting: true,
    outdir: path.join(dist, 'assets'),
    publicPath: base + 'assets',
    entryNames: prod ? '[name]-[hash]' : '[name]',
    chunkNames: prod ? 'chunk-[hash]' : 'chunk-[name]-[hash]',
    assetNames: '[name]-[hash]',
    loader: { '.woff2': 'file', '.woff': 'file' },
    jsx: 'automatic',
    target: 'es2022',
    minify: prod,
    sourcemap: !prod,
    metafile: true,
    define,
    logLevel: 'info',
  };
}

/** Write dist/index.html, pointing at the files esbuild produced. */
export async function writeIndex(metafile, { liveReload = false } = {}) {
  const outputs = Object.entries(metafile.outputs);
  const entry = outputs.find(([, o]) => o.entryPoint === 'src/main.tsx');
  if (!entry) throw new Error('The build produced no entry file');
  const url = (file) => base + path.relative(dist, path.resolve(root, file)).split(path.sep).join('/');
  const js = url(entry[0]);
  const css = entry[1].cssBundle ? url(entry[1].cssBundle) : null;
  let html = await readFile(path.join(root, 'index.html'), 'utf8');
  const tags = [
    css ? `<link rel="stylesheet" href="${css}" />` : '',
    `<script type="module" src="${js}"></script>`,
    liveReload ? `<script>new EventSource('/esbuild').addEventListener('change', () => location.reload());</script>` : '',
  ]
    .filter(Boolean)
    .join('\n    ');
  html = html.replaceAll('href="/', `href="${base}`).replace('<script type="module" src="/src/main.tsx"></script>', tags);
  await writeFile(path.join(dist, 'index.html'), html);
}

export async function prepareDist() {
  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });
  await cp(path.join(root, 'public'), dist, { recursive: true });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await prepareDist();
  const result = await esbuild.build(buildOptions('production'));
  await writeIndex(result.metafile);
  const bytes = Object.entries(result.metafile.outputs)
    .filter(([f]) => f.endsWith('.js') || f.endsWith('.css'))
    .reduce((n, [, o]) => n + o.bytes, 0);
  console.log(`Built dist/ (${(bytes / 1024).toFixed(0)} kB of scripts and styles)`);
}
