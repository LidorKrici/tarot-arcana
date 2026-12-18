import { renderToStaticMarkup } from 'react-dom/server';
import * as THREE from 'three';
import { CardBackArt } from '../components/Ornaments';

let backPromise: Promise<HTMLCanvasElement> | null = null;

/** The card back, drawn once from the same SVG the rest of the app uses, as a canvas. */
export function backCanvas(): Promise<HTMLCanvasElement> {
  if (backPromise) return backPromise;
  backPromise = (async () => {
    const svg = renderToStaticMarkup(<CardBackArt idPrefix="ta-back" />);
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = 900;
      canvas.height = 1545;
      canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas;
    } finally {
      URL.revokeObjectURL(url);
    }
  })();
  return backPromise;
}

/** A texture of the card back. Each renderer needs its own texture object. */
export async function backTexture(): Promise<THREE.Texture> {
  const tex = new THREE.CanvasTexture(await backCanvas());
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** A soft round glow, for halos and light sources. */
export function glowTexture(rgb = '255, 214, 140'): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, `rgba(${rgb}, 0.55)`);
  g.addColorStop(0.35, `rgba(${rgb}, 0.18)`);
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
