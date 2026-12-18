import { CARDS, thumb } from '../data/cards';

export const ATLAS_COLS = 13;
export const ATLAS_ROWS = 6;
const CELL_W = 240;
const CELL_H = 412;

export interface Atlas {
  canvas: HTMLCanvasElement;
  /** Cell (column, row) of each card id in the atlas. */
  cell: Map<string, [number, number]>;
}

let atlasPromise: Promise<Atlas> | null = null;
const listeners = new Set<(p: number) => void>();
let progress = 0;

/** Progress of the atlas load, 0 to 1. Listeners hear every step. */
export function onAtlasProgress(fn: (p: number) => void): () => void {
  listeners.add(fn);
  fn(progress);
  return () => listeners.delete(fn);
}

/**
 * All 78 cards painted onto one large canvas, so a whole deck can be drawn by the GPU in a single call.
 * Built once and shared by every scene that needs it.
 */
export function loadAtlas(): Promise<Atlas> {
  if (atlasPromise) return atlasPromise;
  atlasPromise = (async () => {
    const canvas = document.createElement('canvas');
    canvas.width = ATLAS_COLS * CELL_W;
    canvas.height = ATLAS_ROWS * CELL_H;
    const ctx = canvas.getContext('2d')!;
    const cell = new Map<string, [number, number]>();
    let done = 0;
    await Promise.all(
      CARDS.map(async (card, i) => {
        const col = i % ATLAS_COLS;
        const row = Math.floor(i / ATLAS_COLS);
        cell.set(card.id, [col, row]);
        const img = new Image();
        img.decoding = 'async';
        img.src = thumb(card);
        try {
          await img.decode();
          ctx.drawImage(img, col * CELL_W, row * CELL_H, CELL_W, CELL_H);
        } catch {
          // A missing image leaves its cell blank; the scene still works.
        }
        done++;
        progress = done / CARDS.length;
        listeners.forEach((fn) => fn(progress));
      }),
    );
    return { canvas, cell };
  })();
  return atlasPromise;
}
