import { useState } from 'react';
import { Sheet } from '../components/Sheet';
import { formatDate } from '../components/bits';
import { useToast } from '../components/Toast';
import { useAuth } from '../lib/auth';
import { cloudEnabled } from '../lib/backend';
import { useKv } from '../lib/progress';
import { useSettings } from '../lib/settings';
import { syncNow } from '../lib/sync';

export function Account() {
  const { t, lang } = useSettings();
  const { user, loading, sendCode, verifyCode, signInWithGoogle, signOut, deleteAccount } = useAuth();
  const toast = useToast();
  const lastSync = useKv<number>('sync.lastAt', 0);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [stage, setStage] = useState<'email' | 'code'>('email');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function run(fn: () => Promise<void>, failText: string) {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch {
      setError(failText);
    } finally {
      setBusy(false);
    }
  }

  if (!cloudEnabled) {
    return (
      <>
        <header className="page-head">
          <h1>{t('חשבון וסנכרון', 'Account and sync')}</h1>
        </header>
        <div className="panel stack">
          <h3>{t('הגרסה הזאת עובדת על המכשיר בלבד', 'This build runs on the device only')}</h3>
          <p className="muted">
            {t(
              'כל הקריאות, התמונות וההתקדמות נשמרים בדפדפן הזה. חשבונות, סנכרון בין מכשירים ופירוש אישי יופעלו כשהאפליקציה תחובר לשירות הענן.',
              'All readings, photos and progress are kept in this browser. Accounts, sync between devices and personal interpretation turn on once the app is connected to its cloud service.',
            )}
          </p>
          <p className="faint small">{t('עד אז כדאי לייצא גיבוי מדי פעם, מתוך ההגדרות.', 'Until then, export a backup from Settings now and then.')}</p>
        </div>
      </>
    );
  }

  if (loading) return null;

  if (user) {
    return (
      <>
        <header className="page-head">
          <h1>{t('חשבון וסנכרון', 'Account and sync')}</h1>
          <p>{user.email}</p>
        </header>
        <section className="settings-group">
          <div className="setting">
            <span>
              {t('סנכרון', 'Sync')}
              <span className="faint small">{lastSync ? t(`סונכרן לאחרונה: ${formatDate(lastSync, lang, 'short')}`, `Last synced: ${formatDate(lastSync, lang, 'short')}`) : t('עוד לא סונכרן', 'Not synced yet')}</span>
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={busy}
              onClick={() =>
                run(async () => {
                  const res = await syncNow(user.id);
                  toast(t(`סונכרן: ${res.pushed} נשלחו, ${res.pulled} התקבלו`, `Synced: ${res.pushed} sent, ${res.pulled} received`));
                }, t('הסנכרון נכשל. בודקים את החיבור ומנסים שוב.', 'Sync failed. Check the connection and try again.'))
              }
            >
              {t('לסנכרן עכשיו', 'Sync now')}
            </button>
          </div>
        </section>
        {error && <p className="field-error" role="alert">{error}</p>}
        <div className="row account-actions">
          <button type="button" className="btn btn-ghost" onClick={() => run(signOut, t('היציאה נכשלה', 'Could not sign out'))} disabled={busy}>
            {t('להתנתק', 'Sign out')}
          </button>
          <button type="button" className="btn btn-danger" onClick={() => setConfirmDelete(true)}>
            {t('למחוק את החשבון', 'Delete account')}
          </button>
        </div>
        <Sheet
          open={confirmDelete}
          onClose={() => setConfirmDelete(false)}
          title={t('למחוק את החשבון?', 'Delete your account?')}
          footer={
            <>
              <button type="button" className="btn btn-quiet" onClick={() => setConfirmDelete(false)}>
                {t('ביטול', 'Cancel')}
              </button>
              <button
                type="button"
                className="btn btn-danger"
                disabled={busy}
                onClick={() =>
                  run(async () => {
                    await deleteAccount();
                    setConfirmDelete(false);
                    toast(t('החשבון נמחק', 'Account deleted'));
                  }, t('המחיקה נכשלה. מנסים שוב מאוחר יותר.', 'Deletion failed. Try again later.'))
                }
              >
                {t('למחוק לצמיתות', 'Delete for good')}
              </button>
            </>
          }
        >
          <p className="muted">
            {t(
              'החשבון וכל מה ששמור בענן (קריאות, צילומים, התקדמות) יימחקו ולא יהיה אפשר לשחזר אותם. מה ששמור על המכשיר הזה יישאר עליו. מנוי פעיל מבטלים בנפרד, בחנות שבה נרכש.',
              'The account and everything stored in the cloud (readings, photos, progress) will be erased and cannot be recovered. What is stored on this device stays on it. An active subscription is cancelled separately, in the store where it was bought.',
            )}
          </p>
        </Sheet>
      </>
    );
  }

  return (
    <>
      <header className="page-head">
        <h1>{t('התחברות', 'Sign in')}</h1>
        <p>{t('חשבון שומר את הקריאות שלך בענן ומסנכרן אותן בין הטלפון לאתר.', 'An account keeps your readings in the cloud and syncs them between your phone and the website.')}</p>
      </header>

      <div className="auth stack">
        {stage === 'email' ? (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              run(async () => {
                await sendCode(email.trim());
                setStage('code');
              }, t('לא הצלחנו לשלוח קוד. בודקים את הכתובת ומנסים שוב.', 'The code could not be sent. Check the address and try again.'));
            }}
          >
            <div className="field">
              <label htmlFor="email">{t('אימייל', 'Email')}</label>
              <input id="email" className="input" type="email" required autoComplete="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} aria-describedby={error ? 'auth-error' : undefined} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {t('לשלוח לי קוד', 'Send me a code')}
            </button>
          </form>
        ) : (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              run(() => verifyCode(email.trim(), code.trim()), t('הקוד לא נכון או שפג תוקפו.', 'That code is wrong or has expired.'));
            }}
          >
            <p className="muted">{t(`שלחנו קוד בן שש ספרות אל ${email}.`, `We sent a six-digit code to ${email}.`)}</p>
            <div className="field">
              <label htmlFor="code">{t('הקוד מהאימייל', 'Code from the email')}</label>
              <input id="code" className="input code-input" inputMode="numeric" autoComplete="one-time-code" dir="ltr" maxLength={8} required value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} aria-describedby={error ? 'auth-error' : undefined} />
            </div>
            <div className="row">
              <button type="submit" className="btn btn-primary" disabled={busy}>
                {t('להתחבר', 'Sign in')}
              </button>
              <button type="button" className="btn btn-quiet" onClick={() => { setStage('email'); setCode(''); setError(null); }}>
                {t('כתובת אחרת', 'Use another address')}
              </button>
            </div>
          </form>
        )}
        {error && <p id="auth-error" className="field-error" role="alert">{error}</p>}
        <hr className="rule" />
        <button type="button" className="btn btn-ghost" disabled={busy} onClick={() => run(signInWithGoogle, t('ההתחברות עם גוגל נכשלה.', 'Google sign-in failed.'))}>
          {t('להמשיך עם גוגל', 'Continue with Google')}
        </button>
      </div>
    </>
  );
}
