// Downloads the 78 Rider-Waite-Smith card scans (1909, public domain) from Wikimedia Commons
// and converts them to WebP for the app.
//
//   node scripts/fetch-cards.mjs <raw-download-dir>
//
// The raw JPGs go to <raw-download-dir>; the converted files go to public/cards.
import { mkdir, writeFile, readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rawDir = path.resolve(process.argv[2] ?? path.join(root, '.cache', 'rws-raw'));
const outDir = path.join(root, 'public', 'cards');
const thumbDir = path.join(outDir, 'thumb');
const UA = 'TarotArcanaBuild/0.1 (one-time card art fetch)';

const MAJOR = ['Fool', 'Magician', 'High Priestess', 'Empress', 'Emperor', 'Hierophant', 'Lovers', 'Chariot', 'Strength', 'Hermit', 'Wheel of Fortune', 'Justice', 'Hanged Man', 'Death', 'Temperance', 'Devil', 'Tower', 'Star', 'Moon', 'Sun', 'Judgement', 'World'];
const SUIT_FILE = { wands: 'Wands', cups: 'Cups', swords: 'Swords', pentacles: 'Pents' };
// Files on Commons that do not follow the usual naming.
const OVERRIDE = { 'wands-09': 'Tarot Nine of Wands.jpg' };

const pad = (n) => String(n).padStart(2, '0');

const wanted = [];
MAJOR.forEach((name, i) => wanted.push({ id: `major-${pad(i)}`, file: `RWS Tarot ${pad(i)} ${name}.jpg` }));
for (const [suit, prefix] of Object.entries(SUIT_FILE)) {
  for (let n = 1; n <= 14; n++) {
    const id = `${suit}-${pad(n)}`;
    wanted.push({ id, file: OVERRIDE[id] ?? `${prefix}${pad(n)}.jpg` });
  }
}

async function exists(p) {
  try { await access(p); return true; } catch { return false; }
}

async function api(titles) {
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.search = new URLSearchParams({
    action: 'query', format: 'json', prop: 'imageinfo', iiprop: 'url|size', iiurlwidth: '900',
    titles: titles.map((t) => `File:${t}`).join('|'),
  }).toString();
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json();
}

await mkdir(rawDir, { recursive: true });
await mkdir(thumbDir, { recursive: true });

// 1. Resolve download URLs.
const urlByFile = new Map();
for (let i = 0; i < wanted.length; i += 40) {
  const batch = wanted.slice(i, i + 40);
  const json = await api(batch.map((w) => w.file));
  const norm = new Map((json.query.normalized ?? []).map((n) => [n.to, n.from]));
  for (const page of Object.values(json.query.pages)) {
    const from = (norm.get(page.title) ?? page.title).replace(/^File:/, '');
    const info = page.imageinfo?.[0];
    if (info) urlByFile.set(from, info.thumburl ?? info.url);
  }
}

const missing = wanted.filter((w) => !urlByFile.has(w.file));
if (missing.length) {
  console.log('Not found on Commons:', missing.map((m) => `${m.id} (${m.file})`).join(', '));
}

// 2. Download and convert.
let done = 0;
let bytes = 0;
for (const w of wanted) {
  const url = urlByFile.get(w.file);
  if (!url) continue;
  const raw = path.join(rawDir, `${w.id}.jpg`);
  if (!(await exists(raw))) {
    let res;
    for (let attempt = 0; attempt < 4; attempt++) {
      res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.ok) break;
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
    }
    if (!res.ok) { console.log(`FAILED ${w.id}: HTTP ${res.status}`); continue; }
    await writeFile(raw, Buffer.from(await res.arrayBuffer()));
    await new Promise((r) => setTimeout(r, 250));
  }
  const buf = await readFile(raw);
  // Trim the scan's outer border so every card sits edge to edge, then normalise the ratio.
  const full = await sharp(buf).trim({ threshold: 18 }).resize(600, 1030, { fit: 'cover' }).webp({ quality: 70 }).toBuffer();
  const thumb = await sharp(buf).trim({ threshold: 18 }).resize(240, 412, { fit: 'cover' }).webp({ quality: 68 }).toBuffer();
  await writeFile(path.join(outDir, `${w.id}.webp`), full);
  await writeFile(path.join(thumbDir, `${w.id}.webp`), thumb);
  bytes += full.length + thumb.length;
  done++;
}
console.log(`Converted ${done}/${wanted.length} cards, ${(bytes / 1024 / 1024).toFixed(1)} MB in public/cards`);
