// Renders the app icons from public/icon.svg. Run: node scripts/make-icons.mjs
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const svg = await readFile(path.join(root, 'public', 'icon.svg'));
const out = (name) => path.join(root, 'public', name);

await sharp(svg, { density: 300 }).resize(192, 192).png().toFile(out('icon-192.png'));
await sharp(svg, { density: 300 }).resize(512, 512).png().toFile(out('icon-512.png'));

// Maskable and store icons: full-bleed square, mark inside the safe zone.
const square = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#0d0f26"/><g fill="none" stroke="#dcbd72" stroke-width="24"><rect x="342" y="342" width="340" height="340"/><rect x="342" y="342" width="340" height="340" transform="rotate(45 512 512)"/><circle cx="512" cy="512" r="98"/></g><circle cx="512" cy="512" r="28" fill="#f3dc9c"/></svg>`,
);
await sharp(square, { density: 300 }).resize(512, 512).png().toFile(out('icon-maskable-512.png'));
await mkdir(path.join(root, 'resources'), { recursive: true });
await sharp(square, { density: 300 }).resize(1024, 1024).png().toFile(path.join(root, 'resources', 'icon.png'));
await sharp({ create: { width: 2732, height: 2732, channels: 4, background: '#0b0c1c' } })
  .composite([{ input: await sharp(svg, { density: 300 }).resize(520, 520).png().toBuffer(), gravity: 'centre' }])
  .png()
  .toFile(path.join(root, 'resources', 'splash.png'));
console.log('icons written');
