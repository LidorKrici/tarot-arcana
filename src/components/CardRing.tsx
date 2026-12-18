import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCard, thumb } from '../data/cards';
import { useSettings } from '../lib/settings';
import { gsap, Observer, reducedMotion, useGSAP } from '../motion/gsap';
import { CardBackArt } from './Ornaments';

/**
 * A ring of cards turning slowly in space. Drag or swipe to spin it, tap a card to open it.
 */
export function CardRing({ ids }: { ids: string[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const push = useRef<HTMLDivElement>(null);
  const dragged = useRef(0);
  const navigate = useNavigate();
  const { tl } = useSettings();
  const n = ids.length;

  useGSAP(
    () => {
      const ringEl = ring.current;
      const pushEl = push.current;
      const stageEl = stage.current;
      if (!ringEl || !pushEl || !stageEl) return;

      const place = () => {
        const width = ringEl.offsetWidth;
        const radius = Math.round(((width / 2) / Math.tan(Math.PI / n)) * 1.16);
        pushEl.style.transform = `translateZ(${-radius}px)`;
        Array.from(ringEl.children).forEach((child, i) => {
          (child as HTMLElement).style.transform = `rotateY(${(i * 360) / n}deg) translateZ(${radius}px)`;
        });
      };
      place();
      window.addEventListener('resize', place);

      const still = reducedMotion();
      const cruise = still ? 0 : -7; // degrees per second
      let velocity = cruise;
      let rotation = 0;
      const tick = (_time: number, delta: number) => {
        velocity += (cruise - velocity) * 0.025;
        rotation += (velocity * delta) / 1000;
        gsap.set(ringEl, { rotationY: rotation });
      };
      gsap.ticker.add(tick);

      const observer = Observer.create({
        target: stageEl,
        type: 'pointer,touch',
        dragMinimum: 4,
        onPress: () => {
          dragged.current = 0;
        },
        onDrag: (self) => {
          dragged.current += Math.abs(self.deltaX);
          rotation += self.deltaX * 0.32;
          velocity = self.velocityX * 0.32;
        },
      });

      if (!still) gsap.from(stageEl, { opacity: 0, scale: 0.86, rotationX: 22, transformPerspective: 1200, duration: 1.4, ease: 'power3.out' });

      return () => {
        window.removeEventListener('resize', place);
        gsap.ticker.remove(tick);
        observer.kill();
      };
    },
    { dependencies: [n] },
  );

  return (
    <div className="ring-stage" ref={stage}>
      <div className="ring-push" ref={push}>
        <div className="ring" ref={ring}>
          {ids.map((id) => {
            const card = getCard(id);
            return (
              <button
                key={id}
                type="button"
                className="ring-card"
                aria-label={tl(card.name)}
                onClick={() => {
                  if (dragged.current < 8) navigate(`/cards/${card.slug}`);
                }}
              >
                <img src={thumb(card)} alt="" draggable={false} />
                <span className="ring-back">
                  <CardBackArt />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
