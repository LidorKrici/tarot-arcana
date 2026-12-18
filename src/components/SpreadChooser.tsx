import { Link } from 'react-router-dom';
import { Minus, Plus, PencilSimpleLine } from '@phosphor-icons/react';
import { useCustomSpreads } from '../lib/customSpreads';
import { SPREADS, freeSpread } from '../data/spreads';
import type { Spread } from '../data/types';
import { useSettings } from '../lib/settings';

interface Props {
  value: string;
  onChange: (spreadId: string) => void;
  /** Offer the free layout (any number of cards). Used when recording a physical spread. */
  allowFree?: boolean;
}

/** A thumbnail of a spread: one small rectangle per card, in the shape of the layout. */
export function SpreadMini({ spread }: { spread: Spread }) {
  return (
    <span className="spread-mini" aria-hidden="true">
      {spread.positions.map((p, i) => (
        <i key={i} style={{ left: `${p.x}%`, top: `${p.y}%`, rotate: p.rotate ? `${p.rotate}deg` : undefined }} />
      ))}
    </span>
  );
}

export function SpreadChooser({ value, onChange, allowFree }: Props) {
  const { t, tl } = useSettings();
  const isFree = value.startsWith('free-');
  const freeCount = isFree ? Number(value.slice(5)) : 4;
  const own = useCustomSpreads();

  return (
    <ul className="spread-list">
      {[...own, ...SPREADS].map((s) => (
        <li key={s.id}>
          <button type="button" className="spread-option" aria-pressed={value === s.id} onClick={() => onChange(s.id)}>
            <SpreadMini spread={s} />
            <span className="grow">
              <strong>{tl(s.name)}</strong>
              <span className="muted small">{tl(s.description) || t(`${s.positions.length} קלפים, פריסה שלך`, `${s.positions.length} cards, your own spread`)}</span>
            </span>
          </button>
        </li>
      ))}
      {allowFree && (
        <li>
          <div className="spread-option spread-free" data-pressed={isFree ? 'true' : 'false'}>
            <button type="button" className="spread-free-main" aria-pressed={isFree} onClick={() => onChange(`free-${freeCount}`)}>
              <SpreadMini spread={freeSpread(freeCount)} />
              <span className="grow">
                <strong>{t(`פריסה חופשית, ${freeCount} קלפים`, `Free layout, ${freeCount} cards`)}</strong>
                <span className="muted small">{t('כל מספר קלפים, בלי מיקומים קבועים.', 'Any number of cards, with no fixed positions.')}</span>
              </span>
            </button>
            <span className="stepper">
              <button type="button" className="icon-btn" onClick={() => onChange(`free-${Math.max(1, freeCount - 1)}`)} aria-label={t('פחות קלפים', 'Fewer cards')} disabled={freeCount <= 1}>
                <Minus size={16} />
              </button>
              <button type="button" className="icon-btn" onClick={() => onChange(`free-${Math.min(12, freeCount + 1)}`)} aria-label={t('יותר קלפים', 'More cards')} disabled={freeCount >= 12}>
                <Plus size={16} />
              </button>
            </span>
          </div>
        </li>
      )}
      <li>
        <Link to="/spreads/new" className="spread-option spread-new">
          <PencilSimpleLine size={26} />
          <span className="grow">
            <strong>{t('לבנות פריסה משלך', 'Build your own spread')}</strong>
            <span className="muted small">{t('מקומות, שמות ומשמעויות לפי השאלה שלך.', 'Places, names and meanings for your own question.')}</span>
          </span>
        </Link>
      </li>
    </ul>
  );
}
