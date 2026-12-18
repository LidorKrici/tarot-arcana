import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, PencilSimple, Plus, Shuffle, Trash } from '@phosphor-icons/react';
import { Sheet } from '../components/Sheet';
import { SpreadMini } from '../components/SpreadChooser';
import { useToast } from '../components/Toast';
import { SPREADS } from '../data/spreads';
import type { Spread } from '../data/types';
import { deleteCustomSpread, useCustomSpreads } from '../lib/customSpreads';
import { useSettings } from '../lib/settings';

function SpreadTile({ spread, own, onDelete }: { spread: Spread; own?: boolean; onDelete?: () => void }) {
  const { t, tl } = useSettings();
  return (
    <article className="spread-tile bento-tile">
      <span className="bento-glare" aria-hidden="true" />
      <div className="spread-tile-art">
        <SpreadMini spread={spread} />
      </div>
      <h3>{tl(spread.name)}</h3>
      <p className="muted small">{tl(spread.description) || t(`${spread.positions.length} קלפים`, `${spread.positions.length} cards`)}</p>
      <div className="row spread-tile-actions">
        <Link to={`/draw?spread=${spread.id}`} className="btn btn-primary btn-sm">
          <Shuffle size={16} /> {t('לשלוף', 'Draw')}
        </Link>
        <Link to={`/reading/new?spread=${spread.id}`} className="btn btn-ghost btn-sm">
          <Camera size={16} /> {t('לתעד', 'Record')}
        </Link>
        {own && (
          <>
            <Link to={`/spreads/${spread.id}`} className="icon-btn" aria-label={t('עריכה', 'Edit')}>
              <PencilSimple size={18} />
            </Link>
            <button type="button" className="icon-btn" onClick={onDelete} aria-label={t('מחיקה', 'Delete')}>
              <Trash size={18} />
            </button>
          </>
        )}
      </div>
    </article>
  );
}

/** All spreads in one place: your own ones first, then the ones that come with the app. */
export function Spreads() {
  const { t, tl } = useSettings();
  const toast = useToast();
  const own = useCustomSpreads();
  const [doomed, setDoomed] = useState<Spread | null>(null);

  return (
    <div className="spreads-page">
      <header className="page-head">
        <span className="kicker" data-enter>
          {t('בונה פריסות', 'Spread builder')}
        </span>
        <h1>{t('הפריסות שלי', 'My spreads')}</h1>
        <p data-enter>{t('פריסות שבנית בעצמך, לצד הפריסות הקלאסיות.', 'Spreads you built yourself, beside the classic ones.')}</p>
        <div data-enter>
          <Link to="/spreads/new" className="btn btn-primary">
            <Plus size={18} weight="bold" /> {t('פריסה חדשה', 'New spread')}
          </Link>
        </div>
      </header>

      {own.length === 0 ? (
        <div className="empty" data-reveal>
          <h3>{t('עוד אין פריסות משלך', 'No spreads of your own yet')}</h3>
          <p>{t('מעצבים פריסה לשאלה שחוזרת אצלך: מוסיפים מקומות לבד, נותנים לכל אחד שם, ומשתמשים בה בשליפה ובתיעוד.', 'Design a spread for a question you keep asking: add places, name each one, and use it to draw or record.')}</p>
        </div>
      ) : (
        <section className="spread-grid" data-reveal-cards>
          {own.map((s) => (
            <SpreadTile key={s.id} spread={s} own onDelete={() => setDoomed(s)} />
          ))}
        </section>
      )}

      <section className="section">
        <div className="section-head">
          <h3>{t('הפריסות הקלאסיות', 'Classic spreads')}</h3>
        </div>
        <div className="spread-grid" data-reveal-cards>
          {SPREADS.map((s) => (
            <SpreadTile key={s.id} spread={s} />
          ))}
        </div>
      </section>

      <Sheet
        open={doomed !== null}
        onClose={() => setDoomed(null)}
        title={t('למחוק את הפריסה?', 'Delete this spread?')}
        footer={
          <>
            <button type="button" className="btn btn-quiet" onClick={() => setDoomed(null)}>
              {t('להשאיר', 'Keep it')}
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={async () => {
                if (!doomed) return;
                await deleteCustomSpread(doomed.id);
                setDoomed(null);
                toast(t('הפריסה נמחקה', 'Spread deleted'));
              }}
            >
              {t('למחוק', 'Delete')}
            </button>
          </>
        }
      >
        <p className="muted">
          {doomed && t(`הפריסה "${tl(doomed.name)}" תימחק. קריאות שכבר נשמרו בה יישארו ביומן, אבל יוצגו כפריסה חופשית באותו מספר קלפים.`, `"${tl(doomed.name)}" will be deleted. Readings already saved with it stay in the journal, shown as a free layout.`)}
        </p>
      </Sheet>
    </div>
  );
}
