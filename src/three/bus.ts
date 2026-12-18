type Event = 'pulse' | 'warp';

const listeners = new Map<Event, Set<() => void>>();

/** A tiny message bus, so any screen can make the background react without a reference to it. */
export const cosmos = {
  on(event: Event, fn: () => void): () => void {
    if (!listeners.has(event)) listeners.set(event, new Set());
    listeners.get(event)!.add(fn);
    return () => listeners.get(event)?.delete(fn);
  },
  emit(event: Event): void {
    listeners.get(event)?.forEach((fn) => fn());
  },
};
