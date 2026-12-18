import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { Seg } from '../components/bits';
import { useToast } from '../components/Toast';
import { BRAND } from '../config/brand';
import { useAuth } from '../lib/auth';
import { cloudEnabled } from '../lib/backend';
import { db } from '../lib/db';
import { useEntitlement } from '../lib/entitlements';
import { isNative } from '../lib/platform';
import { deleteSampleReadings, useReadings } from '../lib/readings';
import { loadSampleReadings } from '../lib/samples';
import { useSettings, type ThemeChoice } from '../lib/settings';
import type { Lang } from '../data/types';

async function setReminder(on: boolean, title: string, body: string): Promise<boolean> {
  const { LocalNotifications } = await import('@capacitor/local-notifications');
  if (!on) {
    await LocalNotifications.cancel({ notifications: [{ id: 1 }] });
    return true;
  }
  const perm = await LocalNotifications.requestPermissions();
  if (perm.display !== 'granted') return false;
  await LocalNotifications.schedule({
    notifications: [{ id: 1, title, body, schedule: { on: { hour: 8, minute: 30 }, allowWhileIdle: true } }],
  });
  return true;
}

export function SettingsPage() {
  const { settings, update, t, tl, lang } = useSettings();
  const { user } = useAuth();
  const { premium, preview } = useEntitlement();
  const toast = useToast();
  const readings = useReadings();
  const [busy, setBusy] = useState(false);
  const hasSamples = readings?.some((r) => r.sample) ?? false;

  async function exportData() {
    const all = (await db.readings.toArray()).filter((r) => !r.deleted && !r.sample).map(({ dirty: _d, ...r }) => r);
    const kv = await db.kv.toArray();
    const blob = new Blob([JSON.stringify({ app: BRAND.name.en, exportedAt: new Date().toISOString(), readings: all, progress: kv }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tarot-arcana-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  return (
    <>
      <header className="page-head">
        <h1>{t('הגדרות', 'Settings')}</h1>
      </header>

      <section className="settings-group">
        <h3>{t('תצוגה', 'Display')}</h3>
        <div className="setting">
          <span>{t('שפה', 'Language')}</span>
          <Seg<Lang>
            value={lang}
            onChange={(v) => update({ lang: v })}
            label={t('שפה', 'Language')}
            options={[
              { id: 'he', label: 'עברית' },
              { id: 'en', label: 'English' },
            ]}
          />
        </div>
        <div className="setting">
          <span>{t('מראה', 'Appearance')}</span>
          <Seg<ThemeChoice>
            value={settings.theme}
            onChange={(v) => update({ theme: v })}
            label={t('מראה', 'Appearance')}
            options={[
              { id: 'system', label: t('לפי המכשיר', 'System') },
              { id: 'light', label: t('בהיר', 'Light') },
              { id: 'dark', label: t('כהה', 'Dark') },
            ]}
          />
        </div>
      </section>

      <section className="settings-group">
        <h3>{t('קריאות', 'Readings')}</h3>
        <label className="setting">
          <span>
            {t('קלפים הפוכים בשליפה דיגיטלית', 'Reversed cards in digital draws')}
            <span className="faint small">{t('בערך קלף אחד מארבעה יוצא הפוך', 'About one card in four comes out reversed')}</span>
          </span>
          <input type="checkbox" className="switch" checked={settings.reversals} onChange={(e) => update({ reversals: e.target.checked })} />
        </label>
        {isNative && (
          <label className="setting">
            <span>
              {t('תזכורת יומית לקלף היומי', 'Daily reminder for the card of the day')}
              <span className="faint small">{t('כל בוקר ב-8:30', 'Every morning at 8:30')}</span>
            </span>
            <input
              type="checkbox"
              className="switch"
              checked={settings.dailyReminder}
              onChange={async (e) => {
                const want = e.target.checked;
                const ok = await setReminder(want, tl(BRAND.name), t('הקלף של היום מחכה', 'Your card of the day is waiting'));
                update({ dailyReminder: want && ok });
                if (want && !ok) toast(t('צריך לאשר התראות בהגדרות המכשיר', 'Allow notifications in the device settings first'));
              }}
            />
          </label>
        )}
      </section>

      <section className="settings-group">
        <h3>{t('חשבון ומנוי', 'Account and subscription')}</h3>
        <Link to="/account" className="setting setting-link">
          <span>
            {t('חשבון וסנכרון', 'Account and sync')}
            <span className="faint small">
              {!cloudEnabled ? t('הגרסה הזאת שומרת הכול על המכשיר', 'This build keeps everything on the device') : user ? user.email ?? t('מחובר', 'Signed in') : t('לא מחובר', 'Not signed in')}
            </span>
          </span>
          <ArrowRight size={18} className="faint flip-rtl" />
        </Link>
        <Link to="/subscribe" className="setting setting-link">
          <span>
            {t('מנוי', 'Subscription')}
            <span className="faint small">{premium ? t('פעיל', 'Active') : t('לא פעיל', 'Not active')}</span>
          </span>
          <ArrowRight size={18} className="faint flip-rtl" />
        </Link>
        {preview && (
          <label className="setting">
            <span>
              {t('מצב תצוגה מקדימה: הכול פתוח', 'Preview mode: everything unlocked')}
              <span className="faint small">{t('מופיע רק כל עוד לא חוברה חנות. כבוי מראה את האפליקציה כמו למשתמש חינמי.', 'Shown only until a store is connected. Off shows the app as a free user sees it.')}</span>
            </span>
            <input type="checkbox" className="switch" checked={settings.previewUnlock} onChange={(e) => update({ previewUnlock: e.target.checked })} />
          </label>
        )}
      </section>

      <section className="settings-group">
        <h3>{t('הנתונים שלי', 'My data')}</h3>
        <button type="button" className="setting setting-link" onClick={exportData}>
          <span>
            {t('לייצא את כל הקריאות', 'Export all readings')}
            <span className="faint small">{t('קובץ JSON עם הקריאות וההתקדמות', 'A JSON file with your readings and progress')}</span>
          </span>
          <ArrowRight size={18} className="faint flip-rtl" />
        </button>
        <button
          type="button"
          className="setting setting-link"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            if (hasSamples) {
              await deleteSampleReadings();
              toast(t('קריאות הדוגמה הוסרו', 'Sample readings removed'));
            } else {
              const n = await loadSampleReadings(lang);
              toast(t(`נוספו ${n} קריאות לדוגמה`, `${n} sample readings added`));
            }
            setBusy(false);
          }}
        >
          <span>
            {hasSamples ? t('להסיר את קריאות הדוגמה', 'Remove the sample readings') : t('לטעון קריאות לדוגמה', 'Load sample readings')}
            <span className="faint small">{t('קריאות מומצאות, כדי לראות איך היומן והמפות נראים כשהם מלאים', 'Made-up readings, to see how the journal and maps look when full')}</span>
          </span>
          <ArrowRight size={18} className="faint flip-rtl" />
        </button>
      </section>

      <section className="settings-group">
        <h3>{t('על האפליקציה', 'About')}</h3>
        <Link to="/legal/privacy" className="setting setting-link">
          <span>{t('מדיניות פרטיות', 'Privacy policy')}</span>
          <ArrowRight size={18} className="faint flip-rtl" />
        </Link>
        <Link to="/legal/terms" className="setting setting-link">
          <span>{t('תנאי שימוש', 'Terms of use')}</span>
          <ArrowRight size={18} className="faint flip-rtl" />
        </Link>
        <p className="faint small about">
          {t(
            'הטארוט כאן הוא כלי להתבוננות ולמידה. הוא לא מנבא את העתיד ואינו תחליף לייעוץ רפואי, נפשי, משפטי או כלכלי. ציורי הקלפים הם של פמלה קולמן סמית, 1909, נחלת הכלל.',
            'Tarot here is a tool for reflection and learning. It does not predict the future and is no substitute for medical, mental health, legal or financial advice. The card art is by Pamela Colman Smith, 1909, in the public domain.',
          )}
        </p>
      </section>
    </>
  );
}
