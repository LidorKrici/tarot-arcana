import { useMemo, useState } from 'react';
import { MagnifyingGlass } from '@phosphor-icons/react';
import { CARDS, searchCards } from '../data/cards';
import { SUIT_NAME, SUITS } from '../data/cards/base';
import type { Suit } from '../data/types';
import { useSettings } from '../lib/settings';
import { CardFace } from './CardFace';
import { Sheet } from './Sheet';

type Filter = 'all' | 'major' | Suit;

interface Props {
  open: boolean;
  onClose: () => void;
  onPick: (cardId: string) => void;
  /** Cards already used in this reading. A physical deck has one of each. */
  taken?: string[];
  title?: string;
}

export function CardPicker({ open, onClose, onPick, taken = [], title }: Props) {
  const { t, tl, lang } = useSettings();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const list = useMemo(() => {
    const pool = CARDS.filter((c) => (filter === 'all' ? true : filter === 'major' ? c.arcana === 'major' : c.suit === filter));
    return searchCards(query, lang, pool);
  }, [query, filter, lang]);

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: t('הכול', 'All') },
    { id: 'major', label: t('ארקנה גדולה', 'Major') },
    ...SUITS.map((s) => ({ id: s as Filter, label: tl(SUIT_NAME[s]) })),
  ];

  return (
    <Sheet open={open} onClose={onClose} title={title ?? t('בחירת קלף', 'Choose a card')}>
      <div className="stack">
        <div className="search">
          <MagnifyingGlass size={18} />
          <input
            className="input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('חיפוש לפי שם או מילת מפתח', 'Search by name or keyword')}
            aria-label={t('חיפוש קלף', 'Search cards')}
            autoFocus={typeof matchMedia !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches}
          />
        </div>
        <div className="chips chips-scroll" role="tablist" aria-label={t('סינון לפי סדרה', 'Filter by suit')}>
          {filters.map((f) => (
            <button key={f.id} type="button" role="tab" className="chip" aria-selected={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        {list.length === 0 ? (
          <p className="muted">{t('לא נמצא קלף מתאים.', 'No matching card.')}</p>
        ) : (
          <ul className="picker-grid">
            {list.map((c) => {
              const used = taken.includes(c.id);
              return (
                <li key={c.id} className="card-tile" aria-disabled={used}>
                  <CardFace
                    card={c}
                    small
                    onClick={() => {
                      onPick(c.id);
                      setQuery('');
                    }}
                  />
                  <span className="card-tile-name">{tl(c.name)}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Sheet>
  );
}
