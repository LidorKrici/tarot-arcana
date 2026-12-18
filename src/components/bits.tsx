import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LockSimple } from '@phosphor-icons/react';
import { findCard, thumb } from '../data/cards';
import type { ReadingCard } from '../lib/db';
import { useEntitlement } from '../lib/entitlements';
import { useSettings } from '../lib/settings';

export function Seg<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { id: T; label: string }[]; label: string }) {
  return (
    <div className="seg" role="tablist" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" role="tab" aria-selected={value === o.id} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Wraps a paid feature. Shows the feature to subscribers and an explanation to everyone else. */
export function PremiumGate({ title, children, body }: { title: string; body: string; children: ReactNode }) {
  const { premium } = useEntitlement();
  const { t } = useSettings();
  if (premium) return <>{children}</>;
  return (
    <div className="gate">
      <span className="gate-icon">
        <LockSimple size={20} weight="fill" />
      </span>
      <h3>{title}</h3>
      <p className="muted">{body}</p>
      <Link to="/subscribe" className="btn btn-primary">
        {t('לראות את המנוי', 'See the subscription')}
      </Link>
    </div>
  );
}

/** A row of small card images, for lists of readings. */
export function MiniCards({ cards, max = 10 }: { cards: ReadingCard[]; max?: number }) {
  const { tl } = useSettings();
  const sorted = [...cards].sort((a, b) => a.position - b.position);
  const shown = sorted.slice(0, max);
  return (
    <span className="mini-cards">
      {shown.map((c) => {
        const card = findCard(c.cardId);
        if (!card) return null;
        return <img key={c.position} src={thumb(card)} alt={tl(card.name)} loading="lazy" data-reversed={c.reversed ? 'true' : 'false'} />;
      })}
      {sorted.length > max && <span className="mini-more">+{sorted.length - max}</span>}
    </span>
  );
}

/** Renders AI or lesson text: lines starting with "## " become headings, blank lines split paragraphs. */
export function RichText({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/).flatMap((block) => {
    const lines = block.split('\n');
    const out: { kind: 'h' | 'p'; text: string }[] = [];
    let para: string[] = [];
    for (const line of lines) {
      if (line.startsWith('## ')) {
        if (para.length) out.push({ kind: 'p', text: para.join(' ') });
        para = [];
        out.push({ kind: 'h', text: line.slice(3).trim() });
      } else if (line.trim()) para.push(line.trim());
    }
    if (para.length) out.push({ kind: 'p', text: para.join(' ') });
    return out;
  });
  return (
    <div className="prose rich">
      {blocks.map((b, i) => (b.kind === 'h' ? <h4 key={i}>{b.text}</h4> : <p key={i}>{b.text}</p>))}
    </div>
  );
}

export function formatDate(ts: number, lang: 'he' | 'en', style: 'long' | 'short' | 'day' = 'long'): string {
  const locale = lang === 'he' ? 'he-IL' : 'en-GB';
  const options: Intl.DateTimeFormatOptions =
    style === 'long'
      ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
      : style === 'short'
        ? { day: 'numeric', month: 'short', year: 'numeric' }
        : { weekday: 'short' };
  return new Intl.DateTimeFormat(locale, options).format(ts);
}

export function monthLabel(key: string, lang: 'he' | 'en', short = false): string {
  const [y, m] = key.split('-').map(Number);
  return new Intl.DateTimeFormat(lang === 'he' ? 'he-IL' : 'en-GB', short ? { month: 'short' } : { month: 'long', year: 'numeric' }).format(new Date(y, m - 1, 1));
}
