import { useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowsClockwise, Trash } from '@phosphor-icons/react';
import { Seg } from '../components/bits';
import { useToast } from '../components/Toast';
import { CARD_RATIO } from '../data/spreads';
import type { Spread, SpreadPosition } from '../data/types';
import { customSpreads, MAX_POSITIONS, newSpreadId, saveCustomSpread, validateSpread } from '../lib/customSpreads';
import { useSettings } from '../lib/settings';
import { Draggable, gsap, useGSAP } from '../motion/gsap';

type Shape = 'wide' | 'square' | 'tall';
const ASPECT: Record<Shape, number> = { wide: 1.6, square: 1.1, tall: 0.78 };

function shapeOf(aspect: number): Shape {
  return aspect >= 1.35 ? 'wide' : aspect >= 0.95 ? 'square' : 'tall';
}

const round = (v: number, step: number) => Math.round(v / step) * step;

/**
 * Build a spread of your own: tap the cloth to add a place for a card, drag places around,
 * name each one and say what it means. Saved spreads appear wherever a spread is chosen.
 */
export function SpreadBuilder() {
  const { id } = useParams();
  const { t, lang } = useSettings();
  const toast = useToast();
  const navigate = useNavigate();
  const existing = useMemo(() => (id && id !== 'new' ? customSpreads().find((s) => s.id === id) : undefined), [id]);

  const [name, setName] = useState(existing?.name.he || existing?.name.en || '');
  const [description, setDescription] = useState(existing?.description.he || existing?.description.en || '');
  const [shape, setShape] = useState<Shape>(existing ? shapeOf(existing.aspect) : 'wide');
  const [cardWidth, setCardWidth] = useState(existing?.cardWidth ?? 16);
  const [snap, setSnap] = useState(true);
  const [positions, setPositions] = useState<SpreadPosition[]>(
    existing?.positions ?? [
      // Numbered in reading order: from the right in Hebrew.
      { x: lang === 'he' ? 75 : 25, y: 50, label: { he: 'מקום 1', en: 'Place 1' }, meaning: { he: '', en: '' } },
      { x: 50, y: 50, label: { he: 'מקום 2', en: 'Place 2' }, meaning: { he: '', en: '' } },
      { x: lang === 'he' ? 25 : 75, y: 50, label: { he: 'מקום 3', en: 'Place 3' }, meaning: { he: '', en: '' } },
    ],
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const board = useRef<HTMLDivElement>(null);
  const aspect = ASPECT[shape];
  const cardHeightPct = cardWidth / CARD_RATIO * aspect;

  // Every place on the cloth can be dragged; it snaps to a fine grid and stays inside the cloth.
  useGSAP(
    () => {
      const el = board.current;
      if (!el) return;
      const slots = gsap.utils.toArray<HTMLElement>('.builder-slot', el);
      const instances = slots.map((slot, i) =>
        Draggable.create(slot, {
          type: 'x,y',
          bounds: el,
          zIndexBoost: true,
          onPress() {
            setSelected(i);
          },
          onDragStart() {
            gsap.to(slot, { scale: 1.08, duration: 0.2 });
          },
          onDragEnd() {
            const b = el.getBoundingClientRect();
            const r = slot.getBoundingClientRect();
            let x = ((r.left + r.width / 2 - b.left) / b.width) * 100;
            let y = ((r.top + r.height / 2 - b.top) / b.height) * 100;
            if (snap) {
              x = round(x, 2.5);
              y = round(y, 2.5);
            }
            x = gsap.utils.clamp(2, 98, x);
            y = gsap.utils.clamp(2, 98, y);
            gsap.set(slot, { x: 0, y: 0, scale: 1 });
            setPositions((list) => list.map((p, j) => (j === i ? { ...p, x, y } : p)));
          },
        })[0],
      );
      return () => instances.forEach((d) => d.kill());
    },
    { scope: board, dependencies: [positions, shape, cardWidth, snap], revertOnUpdate: true },
  );

  function addAt(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target !== board.current) return;
    if (positions.length >= MAX_POSITIONS) {
      toast(t(`אפשר עד ${MAX_POSITIONS} מקומות בפריסה`, `A spread can hold up to ${MAX_POSITIONS} places`));
      return;
    }
    const r = board.current!.getBoundingClientRect();
    let x = ((e.clientX - r.left) / r.width) * 100;
    let y = ((e.clientY - r.top) / r.height) * 100;
    if (snap) {
      x = round(x, 2.5);
      y = round(y, 2.5);
    }
    const n = positions.length + 1;
    setPositions([...positions, { x, y, label: { he: `מקום ${n}`, en: `Place ${n}` }, meaning: { he: '', en: '' } }]);
    setSelected(positions.length);
  }

  function update(i: number, patch: Partial<SpreadPosition>) {
    setPositions((list) => list.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  }

  function remove(i: number) {
    setPositions((list) => list.filter((_, j) => j !== i));
    setSelected(null);
  }

  async function save() {
    const spread: Spread = {
      id: existing?.id ?? newSpreadId(),
      name: { he: name.trim(), en: name.trim() },
      description: { he: description.trim(), en: description.trim() },
      level: 'intermediate',
      aspect,
      cardWidth,
      positions: positions.map((p) => ({ ...p, meaning: { he: p.meaning.he || p.label.he, en: p.meaning.en || p.label.en } })),
    };
    const problems = validateSpread(spread);
    if (problems.includes('name')) return setError(t('צריך לתת לפריסה שם.', 'Give the spread a name.'));
    if (problems.includes('empty')) return setError(t('צריך לפחות מקום אחד לקלף.', 'Add at least one place for a card.'));
    setError(null);
    await saveCustomSpread(spread);
    toast(t('הפריסה נשמרה', 'Spread saved'));
    navigate('/spreads', { replace: true });
  }

  const sel = selected !== null ? positions[selected] : null;

  return (
    <div className="builder">
      <header className="page-head">
        <span className="kicker" data-enter>
          {t('בונה פריסות', 'Spread builder')}
        </span>
        <h1>{existing ? t('עריכת פריסה', 'Edit spread') : t('פריסה חדשה', 'New spread')}</h1>
        <p data-enter>{t('לוחצים על הבד כדי להוסיף מקום לקלף, וגוררים כדי לסדר.', 'Tap the cloth to add a place for a card, drag to arrange.')}</p>
      </header>

      <div className="builder-layout">
        <div className="builder-main">
          <div className="builder-tools row">
            <Seg<Shape>
              value={shape}
              onChange={setShape}
              label={t('צורת הבד', 'Cloth shape')}
              options={[
                { id: 'wide', label: t('רחב', 'Wide') },
                { id: 'square', label: t('מרובע', 'Square') },
                { id: 'tall', label: t('גבוה', 'Tall') },
              ]}
            />
            <label className="row small builder-range">
              {t('גודל הקלפים', 'Card size')}
              <input type="range" min={8} max={26} step={1} value={cardWidth} onChange={(e) => setCardWidth(Number(e.target.value))} />
            </label>
            <label className="row small">
              {t('הצמדה לרשת', 'Snap to grid')}
              <input type="checkbox" className="switch" checked={snap} onChange={(e) => setSnap(e.target.checked)} />
            </label>
          </div>

          <div className="board builder-board" ref={board} style={{ aspectRatio: String(aspect), maxWidth: `calc((100svh - 220px) * ${aspect})` }} onClick={addAt} data-snap={snap ? 'true' : 'false'}>
            {positions.map((p, i) => (
              <div
                key={`${i}-${p.x}-${p.y}`}
                className="builder-slot"
                data-selected={selected === i ? 'true' : 'false'}
                data-rotated={p.rotate ? 'true' : 'false'}
                style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${cardWidth}%` }}
                aria-label={`${i + 1}. ${p.label.he || p.label.en}`}
              >
                <span className="board-num">{i + 1}</span>
                <span className="builder-slot-label" dir="auto">{p.label.he || p.label.en}</span>
              </div>
            ))}
            {positions.length === 0 && <span className="builder-empty">{t('לוחצים כאן כדי להוסיף מקום', 'Tap here to add a place')}</span>}
          </div>
          <p className="faint small">
            {t(`${positions.length} מתוך ${MAX_POSITIONS} מקומות.`, `${positions.length} of ${MAX_POSITIONS} places.`)} {cardHeightPct > 60 && t('הקלפים גדולים מאוד לבד הזה.', 'The cards are very large for this cloth.')}
          </p>
        </div>

        <aside className="builder-side">
          <div className="field">
            <label htmlFor="sp-name">{t('שם הפריסה', 'Spread name')}</label>
            <input id="sp-name" className="input" value={name} maxLength={50} onChange={(e) => setName(e.target.value)} placeholder={t('למשל: פריסת ירח חדש', 'For example: New moon spread')} />
          </div>
          <div className="field">
            <label htmlFor="sp-desc">{t('תיאור (לא חובה)', 'Description (optional)')}</label>
            <input id="sp-desc" className="input" value={description} maxLength={140} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div className="builder-pos">
            {sel && selected !== null ? (
              <>
                <h3>{t(`מקום ${selected + 1}`, `Place ${selected + 1}`)}</h3>
                <div className="field">
                  <label htmlFor="pos-label">{t('שם המקום', 'Name of the place')}</label>
                  <input id="pos-label" className="input" value={sel.label.he} maxLength={40} onChange={(e) => update(selected, { label: { he: e.target.value, en: e.target.value } })} />
                </div>
                <div className="field">
                  <label htmlFor="pos-meaning">{t('מה המקום הזה שואל', 'What this place asks')}</label>
                  <textarea id="pos-meaning" className="textarea" value={sel.meaning.he} maxLength={160} onChange={(e) => update(selected, { meaning: { he: e.target.value, en: e.target.value } })} placeholder={t('למשל: מה מחזק אותי עכשיו', 'For example: what strengthens me now')} />
                </div>
                <div className="row">
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => update(selected, { rotate: sel.rotate ? undefined : 90 })}>
                    <ArrowsClockwise size={16} /> {sel.rotate ? t('ליישר', 'Stand upright') : t('להניח לרוחב', 'Lay across')}
                  </button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => remove(selected)}>
                    <Trash size={16} /> {t('להסיר', 'Remove')}
                  </button>
                </div>
              </>
            ) : (
              <p className="muted">{t('בוחרים מקום על הבד כדי לתת לו שם ומשמעות.', 'Pick a place on the cloth to give it a name and meaning.')}</p>
            )}
          </div>

          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
          <button type="button" className="btn btn-primary btn-block" onClick={save}>
            {t('לשמור את הפריסה', 'Save the spread')}
          </button>
        </aside>
      </div>
    </div>
  );
}
