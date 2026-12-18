import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react';
import { HeroCard3D } from '../three/HeroCard3D';
import { PremiumGate, Seg } from '../components/bits';
import { CARDS, findCard, getCardBySlug, thumb } from '../data/cards';
import { ELEMENT_NAME, SUIT_NAME } from '../data/cards/base';
import { useReadings } from '../lib/readings';
import { useSettings } from '../lib/settings';

type Side = 'upright' | 'reversed';

export function CardDetail() {
  const { slug } = useParams();
  const { t, tl, lang } = useSettings();
  const [side, setSide] = useState<Side>('upright');
  const readings = useReadings();
  const card = slug ? getCardBySlug(slug) : undefined;
  if (!card) return <Navigate to="/cards" replace />;

  const index = CARDS.indexOf(card);
  const prev = CARDS[(index + CARDS.length - 1) % CARDS.length];
  const next = CARDS[(index + 1) % CARDS.length];
  const appearances = readings?.filter((r) => r.cards.some((c) => c.cardId === card.id)).length ?? 0;
  const element = tl(ELEMENT_NAME[card.element]);
  const meta =
    card.arcana === 'major'
      ? t(`ארקנה גדולה, קלף ${card.number}`, `Major Arcana, card ${card.number}`)
      : t(`סדרת ה${tl(SUIT_NAME[card.suit!])}, יסוד ה${element}`, `Suit of ${tl(SUIT_NAME[card.suit!])}, element of ${element}`);
  const yesNo = { yes: t('נוטה לכן', 'Leans yes'), no: t('נוטה ללא', 'Leans no'), maybe: t('תלוי בהקשר', 'Depends on context') }[card.yesNo];

  return (
    <article className="card-page" key={card.id}>
      <div className="card-page-art" data-enter>
        <div className="card3d-stage">
          <HeroCard3D card={card} faceDown={false} reversed={side === 'reversed'} label={tl(card.name)} orbits={false} />
        </div>
        <Seg
          value={side}
          onChange={setSide}
          label={t('כיוון הקלף', 'Card orientation')}
          options={[
            { id: 'upright', label: t('ישר', 'Upright') },
            { id: 'reversed', label: t('הפוך', 'Reversed') },
          ]}
        />
      </div>

      <div className="card-page-body">
        <header className="page-head">
          <span className="kicker" data-enter>{meta}</span>
          <h1 data-enter>{tl(card.name)}</h1>
          {lang === 'he' && <span className="card-latin" lang="en" dir="ltr">{card.name.en}</span>}
          <p data-enter>{tl(card.summary)}</p>
        </header>

        <section>
          <span className="label">{side === 'upright' ? t('מילות מפתח, ישר', 'Keywords, upright') : t('מילות מפתח, הפוך', 'Keywords, reversed')}</span>
          <ul className="kw kw-lg">{card.keywords[side][lang].map((k) => <li key={k}>{k}</li>)}</ul>
        </section>

        <section className="card-sec" data-reveal>
          <h3>{t('מה רואים בקלף', 'What the card shows')}</h3>
          <p className="prose">{tl(card.description)}</p>
        </section>

        <section className="card-sec" data-reveal>
          <h3>{side === 'upright' ? t('המשמעות כשהקלף ישר', 'Meaning, upright') : t('המשמעות כשהקלף הפוך', 'Meaning, reversed')}</h3>
          <p className="prose">{tl(card[side])}</p>
        </section>

        <section className="card-sec" data-reveal>
          <dl className="areas">
            <div>
              <dt>{t('אהבה וזוגיות', 'Love')}</dt>
              <dd>{tl(card.love[side])}</dd>
            </div>
            <div>
              <dt>{t('עבודה וקריירה', 'Work')}</dt>
              <dd>{tl(card.career[side])}</dd>
            </div>
            <div>
              <dt>{t('צמיחה אישית', 'Inner growth')}</dt>
              <dd>{tl(card.growth)}</dd>
            </div>
          </dl>
        </section>

        <section className="card-sec" data-reveal>
          <h3>{t('סמלים בציור', 'Symbols in the picture')}</h3>
          <dl className="symbols">
            {card.symbols.map((s) => (
              <div key={s.name.en}>
                <dt>{tl(s.name)}</dt>
                <dd>{tl(s.meaning)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="card-sec advice" data-reveal>
          <div>
            <span className="label">{t('עצה', 'Advice')}</span>
            <p>{tl(card.advice)}</p>
          </div>
          <div>
            <span className="label">{t('שאלה ליומן', 'A question for the journal')}</span>
            <p>{tl(card.question)}</p>
          </div>
        </section>

        <section className="card-sec" data-reveal>
          <h3>{t('שכבת המתקדמים', 'The advanced layer')}</h3>
          <PremiumGate
            title={t('התאמות ועומק למתקדמים', 'Correspondences and depth')}
            body={t('אסטרולוגיה, נומרולוגיה, קבלה, נטיית כן או לא, הערות לקוראים מנוסים וצירופים עם קלפים אחרים.', 'Astrology, numerology, Kabbalah, the yes or no lean, notes for experienced readers, and pairings with other cards.')}
          >
            <dl className="facts">
              <div>
                <dt>{t('יסוד', 'Element')}</dt>
                <dd>{element}</dd>
              </div>
              <div>
                <dt>{t('אסטרולוגיה', 'Astrology')}</dt>
                <dd>{tl(card.astrology)}</dd>
              </div>
              <div>
                <dt>{t('כן או לא', 'Yes or no')}</dt>
                <dd>{yesNo}</dd>
              </div>
              {card.hebrewLetter && (
                <div>
                  <dt>{t('אות עברית', 'Hebrew letter')}</dt>
                  <dd>
                    <span className="letter">{card.hebrewLetter.char}</span> {tl(card.hebrewLetter.name)}
                  </dd>
                </div>
              )}
            </dl>
            <dl className="symbols">
              <div>
                <dt>{t('נומרולוגיה', 'Numerology')}</dt>
                <dd>{tl(card.numerology)}</dd>
              </div>
              <div>
                <dt>{t('קבלה', 'Kabbalah')}</dt>
                <dd>{tl(card.kabbalah)}</dd>
              </div>
            </dl>
            <p className="prose deeper">{tl(card.deeper)}</p>
            {card.combos.length > 0 && (
              <>
                <h4 className="combo-title">{t('צירופים', 'Pairings')}</h4>
                <ul className="combos">
                  {card.combos.map((combo) => {
                    const other = findCard(combo.with);
                    if (!other) return null;
                    return (
                      <li key={combo.with}>
                        <Link to={`/cards/${other.slug}`} className="combo">
                          <img src={thumb(other)} alt="" loading="lazy" />
                          <span>
                            <strong>{t(`עם ${tl(other.name)}`, `With ${tl(other.name)}`)}</strong>
                            <span className="muted">{tl(combo.meaning)}</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </PremiumGate>
        </section>

        {appearances > 0 && (
          <p className="callout">
            {t(`הקלף הזה הופיע ב-${appearances} קריאות שלך.`, `This card has appeared in ${appearances} of your readings.`)}{' '}
            <Link to={`/journal?card=${card.id}`} className="link">
              {t('לראות אותן', 'See them')}
            </Link>
          </p>
        )}

        <nav className="pager" aria-label={t('קלפים סמוכים', 'Neighbouring cards')}>
          <Link to={`/cards/${prev.slug}`} className="pager-link">
            <ArrowLeft size={18} className="flip-rtl" />
            <span>
              <span className="faint small">{t('הקודם', 'Previous')}</span>
              <span>{tl(prev.name)}</span>
            </span>
          </Link>
          <Link to={`/cards/${next.slug}`} className="pager-link pager-next">
            <span>
              <span className="faint small">{t('הבא', 'Next')}</span>
              <span>{tl(next.name)}</span>
            </span>
            <ArrowRight size={18} className="flip-rtl" />
          </Link>
        </nav>
      </div>
    </article>
  );
}
