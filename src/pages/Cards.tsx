import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MagnifyingGlass } from '@phosphor-icons/react';
import { CardFace } from '../components/CardFace';
import { Divider } from '../components/Ornaments';
import { CARDS, searchCards } from '../data/cards';
import { SUIT_NAME, SUITS } from '../data/cards/base';
import type { L, Suit, TarotCard } from '../data/types';
import { useSettings } from '../lib/settings';

type Filter = 'all' | 'major' | Suit;

const GROUPS: { id: Exclude<Filter, 'all'>; title: L; note: L }[] = [
  { id: 'major', title: { he: 'הארקנה הגדולה', en: 'Major Arcana' }, note: { he: '22 קלפים שמתארים את התחנות הגדולות במסע, מהשוטה ועד העולם.', en: '22 cards for the great stations of the journey, from the Fool to the World.' } },
  { id: 'wands', title: { he: 'מטות', en: 'Wands' }, note: { he: 'אש: רצון, יצירה, דחף ופעולה.', en: 'Fire: will, creation, drive and action.' } },
  { id: 'cups', title: { he: 'גביעים', en: 'Cups' }, note: { he: 'מים: רגש, קשרים, אינטואיציה ודמיון.', en: 'Water: feeling, relationships, intuition and imagination.' } },
  { id: 'swords', title: { he: 'חרבות', en: 'Swords' }, note: { he: 'אוויר: מחשבה, אמת, תקשורת והכרעות.', en: 'Air: thought, truth, communication and decisions.' } },
  { id: 'pentacles', title: { he: 'מטבעות', en: 'Pentacles' }, note: { he: 'אדמה: גוף, עבודה, כסף ובית.', en: 'Earth: body, work, money and home.' } },
];

function inGroup(card: TarotCard, id: Exclude<Filter, 'all'>): boolean {
  return id === 'major' ? card.arcana === 'major' : card.suit === id;
}

function Grid({ cards }: { cards: TarotCard[] }) {
  const { tl } = useSettings();
  const navigate = useNavigate();
  return (
    <ul className="card-grid" data-reveal-cards>
      {cards.map((c) => (
        <li key={c.id} className="card-tile">
          <CardFace card={c} small onClick={() => navigate(`/cards/${c.slug}`)} />
          <span className="card-tile-name">{tl(c.name)}</span>
        </li>
      ))}
    </ul>
  );
}

export function Cards() {
  const { t, tl, lang } = useSettings();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: t('הכול', 'All') },
    { id: 'major', label: t('ארקנה גדולה', 'Major') },
    ...SUITS.map((s) => ({ id: s as Filter, label: tl(SUIT_NAME[s]) })),
  ];

  const results = useMemo(() => (query.trim() ? searchCards(query, lang) : null), [query, lang]);
  const groups = GROUPS.filter((g) => filter === 'all' || g.id === filter);

  return (
    <>
      <header className="page-head">
        <h1 data-enter>{t('הקלפים', 'The cards')}</h1>
        <p data-enter>{t('חפיסת ריידר-וייט מ-1909. לחיצה על קלף פותחת את כל מה שיש לדעת עליו.', 'The Rider-Waite deck of 1909. Tap a card for everything there is to know about it.')}</p>
      </header>

      <div className="stack toolbar" data-enter>
        <div className="search">
          <MagnifyingGlass size={18} />
          <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('חיפוש לפי שם או מילת מפתח', 'Search by name or keyword')} aria-label={t('חיפוש קלף', 'Search cards')} />
        </div>
        {!results && (
          <div className="chips chips-scroll" role="tablist" aria-label={t('סינון לפי סדרה', 'Filter by suit')}>
            {filters.map((f) => (
              <button key={f.id} type="button" role="tab" className="chip" aria-selected={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {results ? (
        results.length ? (
          <section className="section">
            <p className="faint small section-lede">{t(`${results.length} קלפים`, `${results.length} cards`)}</p>
            <Grid cards={results} />
          </section>
        ) : (
          <div className="empty">
            <h3>{t('לא נמצא קלף', 'No card found')}</h3>
            <p>{t('אפשר לחפש לפי שם הקלף בעברית או באנגלית, או לפי מילת מפתח כמו "התחלה".', 'Search by the card name in Hebrew or English, or by a keyword such as "beginning".')}</p>
          </div>
        )
      ) : (
        groups.map((g) => (
          <section key={g.id} className="section">
            <div className="group-head" data-reveal>
              <Divider />
              <h2>{tl(g.title)}</h2>
              <p className="muted">{tl(g.note)}</p>
            </div>
            <Grid cards={CARDS.filter((c) => inGroup(c, g.id))} />
          </section>
        ))
      )}
    </>
  );
}
