import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PremiumGate, Seg, monthLabel } from '../components/bits';
import { useToast } from '../components/Toast';
import { CARDS, findCard, getCard, thumb } from '../data/cards';
import { ELEMENT_NAME, SUIT_NAME, SUITS } from '../data/cards/base';
import type { Element, TarotCard } from '../data/types';
import type { Reading } from '../lib/db';
import { TOPICS, deleteSampleReadings, useReadings } from '../lib/readings';
import { loadSampleReadings } from '../lib/samples';
import { useSettings } from '../lib/settings';
import { gsap, reducedMotion, useGSAP } from '../motion/gsap';
import { byMonth, cardCounts, coOccurrence, layoutGraph, topCards, topicCards, totals, type CardCount } from '../lib/stats';

type Tab = 'patterns' | 'relations';
const ELEMENTS: Element[] = ['fire', 'water', 'air', 'earth'];
const lookup = (id: string) => findCard(id);

function pct(part: number, whole: number): number {
  return whole ? Math.round((part / whole) * 100) : 0;
}

function Legend() {
  const { tl } = useSettings();
  return (
    <ul className="legend">
      {ELEMENTS.map((e) => (
        <li key={e}>
          <span className="swatch" style={{ background: `var(--el-${e})` }} />
          {tl(ELEMENT_NAME[e])}
        </li>
      ))}
    </ul>
  );
}

/** The whole deck as a grid: one cell per card, darker the more often it has come up. */
function DeckMap({ counts }: { counts: Map<string, CardCount> }) {
  const { t, tl } = useSettings();
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const max = Math.max(1, ...[...counts.values()].map((c) => c.count));
  const step = (n: number) => (n === 0 ? 0 : Math.max(1, Math.ceil((n / max) * 4)));
  const rows: { label: string; cards: TarotCard[] }[] = [
    { label: t('ארקנה גדולה', 'Major'), cards: CARDS.filter((c) => c.arcana === 'major') },
    ...SUITS.map((s) => ({ label: tl(SUIT_NAME[s]), cards: CARDS.filter((c) => c.suit === s) })),
  ];
  const mapRef = useRef<HTMLDivElement>(null);
  // The deck lays itself out cell by cell.
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.deckmap-cell', { opacity: 0, rotationX: -90, y: 10, transformOrigin: '50% 0%', duration: 0.55, stagger: { each: 0.012, from: 'start' }, ease: 'power3.out', clearProps: 'transform,opacity' });
    },
    { scope: mapRef },
  );
  const shownId = hover ?? pinned;
  const shown = shownId ? getCard(shownId) : null;
  const shownCount = shownId ? counts.get(shownId) : undefined;

  return (
    <figure className="chart">
      <div className="deckmap" ref={mapRef}>
        {rows.map((row) => (
          <div key={row.label} className="deckmap-row">
            <span className="deckmap-label">{row.label}</span>
            <div className="deckmap-cells">
              {row.cards.map((c) => {
                const n = counts.get(c.id)?.count ?? 0;
                return (
                  <button
                    key={c.id}
                    type="button"
                    className="deckmap-cell"
                    data-step={step(n)}
                    data-on={shownId === c.id ? 'true' : 'false'}
                    aria-label={`${tl(c.name)}: ${n}`}
                    onMouseEnter={() => setHover(c.id)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(c.id)}
                    onBlur={() => setHover(null)}
                    onClick={() => setPinned(pinned === c.id ? null : c.id)}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="chart-foot">
        <p className="readout" aria-live="polite">
          {shown ? (
            <>
              <strong>{tl(shown.name)}</strong>
              {shownCount
                ? t(`: ${shownCount.count} פעמים, מהן ${shownCount.reversed} הפוך.`, `: ${shownCount.count} times, ${shownCount.reversed} reversed.`)
                : t(': עוד לא הופיע.', ': has not come up yet.')}{' '}
              {shownCount && pinned === shown.id && (
                <Link to={`/journal?card=${shown.id}`} className="link">
                  {t('לראות את הקריאות', 'See the readings')}
                </Link>
              )}
            </>
          ) : (
            <span className="faint">{t('מעבירים את העכבר או לוחצים על משבצת כדי לראות איזה קלף זה.', 'Hover or tap a cell to see which card it is.')}</span>
          )}
        </p>
        <span className="scale" aria-hidden="true">
          {t('פחות', 'Less')}
          {[1, 2, 3, 4].map((s) => (
            <span key={s} className="deckmap-cell" data-step={s} />
          ))}
          {t('יותר', 'More')}
        </span>
      </div>
    </figure>
  );
}

function ElementMonths({ readings }: { readings: Reading[] }) {
  const { t, tl, lang } = useSettings();
  const months = useMemo(() => byMonth(readings, lookup).slice(-12), [readings]);
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(1, ...months.map((m) => m.cards));
  const top = Math.ceil(max / 5) * 5 || 5;
  const row = active !== null ? months[active] : null;
  const plot = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from('.col-stack', { scaleY: 0, duration: 0.9, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' });
    },
    { scope: plot, dependencies: [months.length] },
  );

  return (
    <figure className="chart">
      <Legend />
      <div className="cols" style={{ ['--ticks' as string]: 2 }}>
        <div className="cols-grid" aria-hidden="true">
          <span>{top}</span>
          <span>{top / 2}</span>
          <span>0</span>
        </div>
        <div className="cols-plot" ref={plot}>
          {months.map((m, i) => (
            <button
              key={m.month}
              type="button"
              className="col"
              data-on={active === i ? 'true' : 'false'}
              aria-label={`${monthLabel(m.month, lang)}: ${ELEMENTS.map((e) => `${tl(ELEMENT_NAME[e])} ${m.element[e]}`).join(', ')}`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(i)}
            >
              <span className="col-stack" style={{ height: `${(m.cards / top) * 100}%` }}>
                {ELEMENTS.filter((e) => m.element[e] > 0).map((e) => (
                  <span key={e} className="col-seg" style={{ flexGrow: m.element[e], background: `var(--el-${e})` }} />
                ))}
              </span>
              <span className="col-label">{monthLabel(m.month, lang, true)}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="readout" aria-live="polite">
        {row ? (
          <>
            <strong>{monthLabel(row.month, lang)}</strong>
            {': '}
            {ELEMENTS.map((e) => `${tl(ELEMENT_NAME[e])} ${row.element[e]}`).join(', ')}
            {t(`. ${row.readings} קריאות.`, `. ${row.readings} readings.`)}
          </>
        ) : (
          <span className="faint">{t('מספר הקלפים מכל יסוד, לפי חודש.', 'Number of cards of each element, by month.')}</span>
        )}
      </p>
      <details className="table-view">
        <summary>{t('להציג כטבלה', 'Show as a table')}</summary>
        <table>
          <thead>
            <tr>
              <th>{t('חודש', 'Month')}</th>
              {ELEMENTS.map((e) => (
                <th key={e}>{tl(ELEMENT_NAME[e])}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {months.map((m) => (
              <tr key={m.month}>
                <th>{monthLabel(m.month, lang)}</th>
                {ELEMENTS.map((e) => (
                  <td key={e}>{m.element[e]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

function ShareRow({ label, value, total, color, note }: { label: string; value: number; total: number; color?: string; note?: string }) {
  const p = pct(value, total);
  return (
    <li className="share">
      <span className="share-label">{label}</span>
      <span className="share-bar">
        <span style={{ width: `${Math.max(p, value ? 2 : 0)}%`, background: color ?? 'var(--ink-2)' }} />
        <span className="share-value">{p}%</span>
      </span>
      {note && <span className="faint small share-note">{note}</span>}
    </li>
  );
}

function Patterns({ readings }: { readings: Reading[] }) {
  const { t, tl } = useSettings();
  const counts = useMemo(() => cardCounts(readings), [readings]);
  const tot = useMemo(() => totals(readings, lookup), [readings]);
  const top = useMemo(() => topCards(readings, 6), [readings]);
  const quiet = CARDS.filter((c) => !counts.has(c.id));
  const maxTop = top[0]?.count ?? 1;

  return (
    <>
      <p className="map-summary">
        {t(
          `${tot.readings} קריאות, ${tot.cards} קלפים, ${tot.distinct} קלפים שונים מתוך 78.`,
          `${tot.readings} readings, ${tot.cards} cards, ${tot.distinct} different cards out of 78.`,
        )}
      </p>

      <section className="section">
        <h2>{t('מפת החפיסה', 'The deck map')}</h2>
        <p className="muted section-lede">{t('כל 78 הקלפים במקומם. ככל שמשבצת כהה יותר, הקלף הופיע אצלך יותר.', 'All 78 cards in their places. The darker a cell, the more often that card has come up for you.')}</p>
        <DeckMap counts={counts} />
      </section>

      <section className="section">
        <h2>{t('הקלפים שחוזרים', 'The cards that return')}</h2>
        <ol className="top-cards">
          {top.map((c) => {
            const card = getCard(c.cardId);
            return (
              <li key={c.cardId}>
                <Link to={`/journal?card=${card.id}`} className="top-card">
                  <img src={thumb(card)} alt="" loading="lazy" />
                  <span className="grow">
                    <strong>{tl(card.name)}</strong>
                    <span className="top-bar">
                      <span style={{ width: `${(c.count / maxTop) * 100}%` }} />
                    </span>
                  </span>
                  <span className="top-count">{c.count}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="section">
        <h2>{t('היסודות לאורך זמן', 'The elements over time')}</h2>
        <p className="muted section-lede">{t('אש היא רצון ופעולה, מים הם רגש, אוויר הוא מחשבה, אדמה היא חומר ועבודה. חודש שנשלט ביסוד אחד מספר במה היית עסוק.', 'Fire is will and action, water is feeling, air is thought, earth is matter and work. A month ruled by one element tells what occupied you.')}</p>
        <ElementMonths readings={readings} />
      </section>

      <section className="section">
        <h2>{t('האיזון הכללי', 'The overall balance')}</h2>
        <ul className="shares">
          {ELEMENTS.map((e) => (
            <ShareRow key={e} label={tl(ELEMENT_NAME[e])} value={tot.element[e]} total={tot.cards} color={`var(--el-${e})`} />
          ))}
        </ul>
        <ul className="shares shares-plain">
          <ShareRow label={t('ארקנה גדולה', 'Major Arcana')} value={tot.major} total={tot.cards} note={t('בחפיסה מלאה: 28%', 'In a full deck: 28%')} />
          <ShareRow label={t('קלפים הפוכים', 'Reversed cards')} value={tot.reversed} total={tot.cards} />
        </ul>
      </section>

      {quiet.length > 0 && (
        <section className="section">
          <h2>{t('הקלפים השקטים', 'The quiet cards')}</h2>
          <details className="quiet">
            <summary>{t(`${quiet.length} קלפים עוד לא הופיעו באף קריאה`, `${quiet.length} cards have not appeared in any reading yet`)}</summary>
            <p className="muted">{quiet.map((c) => tl(c.name)).join(', ')}</p>
          </details>
        </section>
      )}
    </>
  );
}

function Relations({ readings }: { readings: Reading[] }) {
  const { t, tl } = useSettings();
  const [selected, setSelected] = useState<string | null>(null);
  const multi = useMemo(() => readings.filter((r) => r.cards.length > 1), [readings]);

  const graph = useMemo(() => {
    const counts = cardCounts(multi);
    const nodes = [...counts.values()].sort((a, b) => b.count - a.count).slice(0, 18);
    const ids = new Set(nodes.map((n) => n.cardId));
    const all = coOccurrence(multi).filter((e) => ids.has(e.a) && ids.has(e.b));
    const strong = all.filter((e) => e.weight >= 2);
    const edges = (strong.length >= 6 ? strong : all).slice(0, 60);
    const linked = new Set(edges.flatMap((e) => [e.a, e.b]));
    const kept = nodes.filter((n) => linked.has(n.cardId));
    const layout = layoutGraph(kept.map((n) => ({ id: n.cardId, weight: n.count })), edges);
    return { nodes: layout, edges, pairs: coOccurrence(multi).slice(0, 12) };
  }, [multi]);

  const byTopic = useMemo(() => topicCards(readings), [readings]);
  const maxNode = Math.max(1, ...graph.nodes.map((n) => n.weight));
  const maxEdge = Math.max(1, ...graph.edges.map((e) => e.weight));
  const pos = new Map(graph.nodes.map((n) => [n.id, n]));
  const W = 640;
  const H = 540;
  const PAD = 56;
  const px = (x: number) => PAD + x * (W - PAD * 2);
  const py = (y: number) => PAD + y * (H - PAD * 2);
  const radius = (w: number) => 9 + 13 * Math.sqrt(w / maxNode);
  const labelled = new Set([...graph.nodes].sort((a, b) => b.weight - a.weight).slice(0, 4).map((n) => n.id));
  const partners = selected
    ? graph.edges
        .filter((e) => e.a === selected || e.b === selected)
        .map((e) => ({ id: e.a === selected ? e.b : e.a, weight: e.weight }))
        .sort((a, b) => b.weight - a.weight)
    : [];
  const partnerIds = new Set(partners.map((p) => p.id));
  const net = useRef<HTMLDivElement>(null);
  // The constellation draws itself: stars first, then the lines between them.
  useGSAP(
    () => {
      if (reducedMotion() || !net.current) return;
      gsap.from('.net-node', { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.8, stagger: 0.04, ease: 'back.out(2)' });
      gsap.from('.net-edge', { strokeDashoffset: 1, duration: 1.3, stagger: 0.02, delay: 0.5, ease: 'power2.out' });
      gsap.from('.net-label', { opacity: 0, y: 6, duration: 0.6, stagger: 0.05, delay: 1.1 });
      gsap.to('.net-halo', { opacity: 0.5, duration: () => gsap.utils.random(1.4, 3), repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: { each: 0.18, from: 'random' } });
    },
    { scope: net, dependencies: [graph.nodes.length] },
  );

  return (
    <>
      <section className="section">
        <h2>{t('קלפים שמופיעים יחד', 'Cards that appear together')}</h2>
        <p className="muted section-lede">{t('כל עיגול הוא קלף, וגודלו לפי מספר ההופעות. קו מחבר שני קלפים שיצאו באותה קריאה, ועבה יותר ככל שזה קרה יותר.', 'Each circle is a card, sized by how often it came up. A line joins two cards drawn in the same reading, thicker the more often that happened.')}</p>
        {graph.nodes.length < 3 ? (
          <p className="callout">{t('עוד אין מספיק קריאות עם כמה קלפים כדי לצייר קשרים. אחרי כמה פריסות של שלושה קלפים ומעלה המפה תתמלא.', 'There are not enough multi-card readings yet to draw links. After a few spreads of three cards or more, the map fills in.')}</p>
        ) : (
          <figure className="chart">
            <Legend />
            <div className="net" ref={net}>
              <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label={t('רשת קשרים בין קלפים', 'Network of links between cards')}>
                {graph.edges.map((e) => {
                  const a = pos.get(e.a);
                  const b = pos.get(e.b);
                  if (!a || !b) return null;
                  const on = selected ? e.a === selected || e.b === selected : true;
                  return (
                    <line
                      key={`${e.a}-${e.b}`}
                      x1={px(a.x)}
                      y1={py(a.y)}
                      x2={px(b.x)}
                      y2={py(b.y)}
                      className="net-edge"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeWidth={0.8 + (e.weight / maxEdge) * 2.2}
                      opacity={on ? 0.28 + 0.5 * (e.weight / maxEdge) : 0.05}
                    />
                  );
                })}
                {graph.nodes.map((n) => {
                  const card = getCard(n.id);
                  const dim = selected !== null && selected !== n.id && !partnerIds.has(n.id);
                  return (
                    <g
                      key={n.id}
                      className="net-node"
                      role="button"
                      tabIndex={0}
                      aria-label={`${tl(card.name)}: ${n.weight}`}
                      aria-pressed={selected === n.id}
                      opacity={dim ? 0.3 : 1}
                      onClick={() => setSelected(selected === n.id ? null : n.id)}
                      onKeyDown={(ev) => {
                        if (ev.key === 'Enter' || ev.key === ' ') {
                          ev.preventDefault();
                          setSelected(selected === n.id ? null : n.id);
                        }
                      }}
                    >
                      <circle cx={px(n.x)} cy={py(n.y)} r={radius(n.weight) + 10} fill="transparent" />
                      <circle cx={px(n.x)} cy={py(n.y)} r={radius(n.weight) * 2.1} fill={`var(--el-${card.element})`} className="net-halo" />
                      <circle cx={px(n.x)} cy={py(n.y)} r={radius(n.weight)} fill={`var(--el-${card.element})`} className="net-dot" data-on={selected === n.id ? 'true' : 'false'} />
                    </g>
                  );
                })}
              </svg>
              {graph.nodes
                .filter((n) => labelled.has(n.id) || n.id === selected || partnerIds.has(n.id))
                .map((n) => (
                  <span key={n.id} className="net-label" style={{ left: `${(px(n.x) / W) * 100}%`, top: `${((py(n.y) + radius(n.weight)) / H) * 100}%` }}>
                    {tl(getCard(n.id).name)}
                  </span>
                ))}
            </div>
            <div className="readout" aria-live="polite">
              {selected ? (
                <>
                  <p>
                    <strong>{tl(getCard(selected).name)}</strong> {t('הופיע יחד עם:', 'appeared together with:')}
                  </p>
                  <ul className="partners">
                    {partners.map((p) => (
                      <li key={p.id}>
                        <Link to={`/cards/${getCard(p.id).slug}`} className="link">
                          {tl(getCard(p.id).name)}
                        </Link>{' '}
                        <span className="faint">{t(`${p.weight} פעמים`, `${p.weight} times`)}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <span className="faint">{t('לוחצים על קלף כדי לראות עם אילו קלפים הוא נוטה להופיע.', 'Tap a card to see which cards it tends to appear with.')}</span>
              )}
            </div>
            <details className="table-view">
              <summary>{t('להציג כטבלה', 'Show as a table')}</summary>
              <table>
                <thead>
                  <tr>
                    <th>{t('צמד קלפים', 'Pair')}</th>
                    <th>{t('קריאות משותפות', 'Shared readings')}</th>
                  </tr>
                </thead>
                <tbody>
                  {graph.pairs.map((e) => (
                    <tr key={`${e.a}-${e.b}`}>
                      <th>
                        {tl(getCard(e.a).name)}, {tl(getCard(e.b).name)}
                      </th>
                      <td>{e.weight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          </figure>
        )}
      </section>

      <section className="section">
        <h2>{t('קלפים לפי נושא השאלה', 'Cards by the topic of the question')}</h2>
        <p className="muted section-lede">{t('אילו קלפים עולים הכי הרבה בכל תחום שעליו שאלת.', 'Which cards come up most in each area you asked about.')}</p>
        {byTopic.size === 0 ? (
          <p className="callout">{t('כדי למלא את החלק הזה, מסמנים נושא כששומרים קריאה.', 'To fill this part in, pick a topic when you save a reading.')}</p>
        ) : (
          <ul className="topic-rows">
            {TOPICS.filter((tp) => byTopic.has(tp.id)).map((tp) => {
              const cards = [...byTopic.get(tp.id)!.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
              return (
                <li key={tp.id} className="topic-row">
                  <h4>{tl(tp.name)}</h4>
                  <ul className="topic-cards">
                    {cards.map(([id, n]) => {
                      const card = getCard(id);
                      return (
                        <li key={id}>
                          <Link to={`/cards/${card.slug}`} className="topic-card">
                            <img src={thumb(card)} alt="" loading="lazy" />
                            <span>
                              {tl(card.name)}
                              <span className="faint small">{t(`${n} פעמים`, `${n} times`)}</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}

export function Maps() {
  const { t, lang } = useSettings();
  const toast = useToast();
  const readings = useReadings();
  const [tab, setTab] = useState<Tab>('patterns');
  const [loading, setLoading] = useState(false);

  if (readings === undefined) return null;
  const hasSamples = readings.some((r) => r.sample);

  async function addSamples() {
    setLoading(true);
    const n = await loadSampleReadings(lang);
    setLoading(false);
    toast(t(`נוספו ${n} קריאות לדוגמה`, `${n} sample readings added`));
  }

  return (
    <>
      <header className="page-head">
        <h1 data-enter>{t('מפות', 'Maps')}</h1>
        <p>{t('מה שהקריאות שלך מספרות כשמסתכלים על כולן יחד.', 'What your readings say when you look at all of them together.')}</p>
      </header>

      {readings.length < 3 ? (
        <div className="empty">
          <h3>{t('המפות מתמלאות מהיומן', 'The maps fill in from your journal')}</h3>
          <p>{t('צריך לפחות שלוש קריאות שמורות כדי שיהיה מה לראות. אפשר גם לטעון קריאות לדוגמה כדי להתרשם, ולהסיר אותן אחר כך.', 'At least three saved readings are needed before there is something to see. You can also load sample readings to get a feel, and remove them later.')}</p>
          <div className="row">
            <Link to="/reading/new" className="btn btn-primary">
              {t('לתעד קריאה', 'Record a reading')}
            </Link>
            <button type="button" className="btn btn-ghost" onClick={addSamples} disabled={loading}>
              {t('לטעון קריאות לדוגמה', 'Load sample readings')}
            </button>
          </div>
        </div>
      ) : (
        <PremiumGate
          title={t('המפות המתקדמות פתוחות למנויים', 'The advanced maps are open to subscribers')}
          body={t('מפת החפיסה, היסודות לאורך זמן, ורשת הקשרים בין הקלפים. היומן והפריסה הוויזואלית של כל קריאה נשארים חינם.', 'The deck map, the elements over time, and the network of links between cards. The journal and the visual spread of every reading stay free.')}
        >
          {hasSamples && (
            <p className="callout">
              {t('חלק מהקריאות כאן הן קריאות לדוגמה.', 'Some of the readings here are samples.')}{' '}
              <button
                type="button"
                className="link"
                onClick={async () => {
                  await deleteSampleReadings();
                  toast(t('קריאות הדוגמה הוסרו', 'Sample readings removed'));
                }}
              >
                {t('להסיר אותן', 'Remove them')}
              </button>
            </p>
          )}
          <Seg
            value={tab}
            onChange={setTab}
            label={t('סוג המפה', 'Map type')}
            options={[
              { id: 'patterns', label: t('דפוסים', 'Patterns') },
              { id: 'relations', label: t('קשרים', 'Links') },
            ]}
          />
          {tab === 'patterns' ? <Patterns readings={readings} /> : <Relations readings={readings} />}
        </PremiumGate>
      )}
    </>
  );
}
