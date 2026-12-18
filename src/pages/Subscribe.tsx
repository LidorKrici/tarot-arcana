import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from '@phosphor-icons/react';
import { useToast } from '../components/Toast';
import { BRAND } from '../config/brand';
import { useAuth } from '../lib/auth';
import { cloudEnabled } from '../lib/backend';
import { useEntitlement, type Plan } from '../lib/entitlements';
import { useSettings } from '../lib/settings';

export function Subscribe() {
  const { t } = useSettings();
  const { user } = useAuth();
  const { premium, preview, canPurchase, plans, loadPlans, purchase, restore } = useEntitlement();
  const toast = useToast();
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    if (canPurchase) loadPlans().catch((e) => console.warn('could not load plans', e));
  }, [canPurchase, loadPlans]);

  const paid = [
    t('זיהוי אוטומטי של הקלפים מצילום הפריסה', 'Automatic card identification from a photo of the spread'),
    t('פירוש אישי לכל קריאה, לפי השאלה והמיקומים', 'A personal interpretation of every reading, by question and position'),
    t('שיחת המשך על כל קריאה', 'A follow-up conversation on every reading'),
    t('מפת החפיסה, היסודות לאורך זמן ורשת הקשרים', 'The deck map, elements over time and the network of links'),
    t('שכבת המתקדמים בכל קלף ומסלול השיעורים המתקדם', 'The advanced layer on every card and the advanced lesson path'),
  ];
  const free = [
    t('מדריך מלא ל-78 הקלפים', 'The full guide to all 78 cards'),
    t('מסלול המתחילים, כרטיסיות וחידונים', 'The beginner path, flashcards and quizzes'),
    t('קלף יומי ושליפה דיגיטלית', 'Card of the day and digital draws'),
    t('יומן קריאות עם צילום ופריסה ויזואלית', 'A reading journal with photos and visual spreads'),
    t(`${BRAND.freeAiReadings} קריאות ראשונות עם פירוש אישי`, `Your first ${BRAND.freeAiReadings} readings with a personal interpretation`),
  ];

  async function buy(plan: Plan) {
    setBusy(plan.id);
    const ok = await purchase(plan);
    setBusy(null);
    if (ok) toast(t('המנוי פעיל. תודה!', 'Your subscription is active. Thank you!'));
  }

  const periodName = (p: string) =>
    p.includes('annual') || p.includes('year') ? t('שנתי', 'Yearly') : p.includes('month') ? t('חודשי', 'Monthly') : p;

  return (
    <>
      <header className="page-head">
        <h1>{t('מנוי', 'Subscription')}</h1>
        <p>{t('הלימוד והיומן חינם. המנוי מוסיף את מה שדורש עבודה של בינה מלאכותית, ואת המפות המתקדמות.', 'Learning and the journal are free. The subscription adds what takes AI work, and the advanced maps.')}</p>
      </header>

      {premium && !preview && <p className="callout">{t('המנוי שלך פעיל.', 'Your subscription is active.')}</p>}

      <div className="tiers">
        <section>
          <h3>{t('עם מנוי', 'With a subscription')}</h3>
          <ul className="ticks">
            {paid.map((x) => (
              <li key={x}>
                <Check size={18} weight="bold" /> {x}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3>{t('חינם, תמיד', 'Free, always')}</h3>
          <ul className="ticks ticks-quiet">
            {free.map((x) => (
              <li key={x}>
                <Check size={18} /> {x}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="section">
        {preview ? (
          <div className="panel stack">
            <h3>{t('הרכישה עוד לא מחוברת', 'Purchasing is not connected yet')}</h3>
            <p className="muted">
              {t(
                'בגרסה הזאת עוד לא חוברה חנות, ולכן אי אפשר לרכוש מנוי. כדי לראות איך האפליקציה נראית עם מנוי ובלעדיו, יש מתג "מצב תצוגה מקדימה" בהגדרות.',
                'No store is connected in this build, so a subscription cannot be bought. To see the app with and without a subscription, use the "Preview mode" switch in Settings.',
              )}
            </p>
            <div>
              <Link to="/settings" className="btn btn-ghost">
                {t('להגדרות', 'Open Settings')}
              </Link>
            </div>
          </div>
        ) : !user ? (
          <div className="panel stack">
            <h3>{t('קודם מתחברים', 'Sign in first')}</h3>
            <p className="muted">{t('המנוי שייך לחשבון, כך שהוא פעיל גם בטלפון וגם באתר.', 'The subscription belongs to your account, so it works on your phone and on the website.')}</p>
            <div>
              <Link to="/account" className="btn btn-primary">
                {cloudEnabled ? t('להתחבר', 'Sign in') : t('לחשבון', 'Account')}
              </Link>
            </div>
          </div>
        ) : !premium ? (
          <>
            <h3>{t('בחירת מסלול', 'Choose a plan')}</h3>
            {plans.length === 0 ? (
              <p className="muted">{t('טוען את המסלולים', 'Loading the plans')}</p>
            ) : (
              <ul className="plans">
                {plans.map((p) => (
                  <li key={p.id}>
                    <button type="button" className="plan" onClick={() => buy(p)} disabled={busy !== null}>
                      <span className="grow">
                        <strong>{periodName(p.period)}</strong>
                      </span>
                      <span className="plan-price">{busy === p.id ? <span className="spinner" /> : p.priceText}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => restore().then(() => toast(t('הרכישות נבדקו', 'Purchases checked')))}>
              {t('לשחזר רכישה קיימת', 'Restore a purchase')}
            </button>
          </>
        ) : null}
        <p className="faint small fine-print">
          {t(
            'המנוי מתחדש אוטומטית עד לביטול. מבטלים בכל עת בהגדרות החשבון של החנות שבה נרכש.',
            'The subscription renews automatically until cancelled. Cancel at any time in the account settings of the store where it was bought.',
          )}{' '}
          <Link to="/legal/terms" className="link">
            {t('תנאי שימוש', 'Terms of use')}
          </Link>
          {', '}
          <Link to="/legal/privacy" className="link">
            {t('מדיניות פרטיות', 'Privacy policy')}
          </Link>
        </p>
      </section>
    </>
  );
}
