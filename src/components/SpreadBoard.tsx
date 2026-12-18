import { useRef } from 'react';
import { findCard } from '../data/cards';
import type { Spread } from '../data/types';
import type { ReadingCard } from '../lib/db';
import { useSettings } from '../lib/settings';
import { gsap, reducedMotion, useGSAP } from '../motion/gsap';
import { CardFace } from './CardFace';

interface Props {
  spread: Spread;
  cards: ReadingCard[];
  /** Positions currently shown face down (digital draw before the reveal). */
  faceDown?: Set<number>;
  active?: number | null;
  onSlot?: (position: number) => void;
  /** Minimum width in px before the board scrolls sideways. Large spreads need room. */
  minWidth?: number;
  numbers?: boolean;
  /** Lay the cards onto the cloth one after another when the board first appears. */
  dealIn?: boolean;
}

/** The cards of a reading laid out in the shape of their spread. */
export function SpreadBoard({ spread, cards, faceDown, active, onSlot, minWidth, numbers = true, dealIn }: Props) {
  const { tl, t } = useSettings();
  const board = useRef<HTMLDivElement>(null);
  const byPos = new Map(cards.map((c) => [c.position, c]));
  const needScroll = minWidth ?? (spread.positions.length >= 7 ? 560 : 0);

  useGSAP(
    () => {
      if (!dealIn || reducedMotion() || !board.current) return;
      const slots = gsap.utils.toArray<HTMLElement>('.board-slot[data-filled="true"]', board.current);
      gsap.from(slots, {
        y: -140,
        z: 420,
        rotationX: 70,
        rotationZ: () => gsap.utils.random(-22, 22),
        opacity: 0,
        duration: 1.05,
        ease: 'power3.out',
        stagger: 0.11,
        delay: 0.25,
        clearProps: 'transform,opacity',
      });
    },
    { scope: board, dependencies: [dealIn, spread.id] },
  );

  const el = (
    <div
      className="board"
      ref={board}
      // Never taller than the screen: the width follows the height available.
      style={{ aspectRatio: String(spread.aspect), minWidth: needScroll || undefined, maxWidth: minWidth === 0 ? undefined : `calc((100svh - 170px) * ${spread.aspect})`, marginInline: 'auto' }}
    >
      {spread.positions.map((p, i) => {
        const rc = byPos.get(i);
        const card = rc ? findCard(rc.cardId) : undefined;
        const label = `${i + 1}. ${tl(p.label)}`;
        const down = faceDown ? faceDown.has(i) : undefined;
        return (
          <div
            key={i}
            className="board-slot"
            data-pos={i}
            data-filled={card ? 'true' : 'false'}
            data-rotated={p.rotate ? 'true' : 'false'}
            data-active={active === i ? 'true' : 'false'}
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${spread.cardWidth}%`, zIndex: p.rotate ? 2 : 1 }}
          >
            {numbers && <span className="board-num">{i + 1}</span>}
            {card && rc ? (
              <CardFace
                card={card}
                reversed={rc.reversed}
                faceDown={down}
                small={spread.positions.length > 3}
                onClick={onSlot ? () => onSlot(i) : undefined}
                label={`${label}: ${down ? t('קלף סגור', 'face down') : tl(card.name)}`}
                eager
              />
            ) : onSlot ? (
              <button type="button" className="board-empty" onClick={() => onSlot(i)} aria-label={`${label}: ${t('בחירת קלף', 'choose a card')}`}>
                +
              </button>
            ) : (
              <span className="board-empty" aria-label={label} />
            )}
          </div>
        );
      })}
    </div>
  );

  return needScroll ? <div className="board-scroll">{el}</div> : el;
}
