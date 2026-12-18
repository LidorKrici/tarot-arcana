import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { ToastProvider } from './components/Toast';
import { AuthProvider, useAuth } from './lib/auth';
import { EntitlementProvider } from './lib/entitlements';
import { SettingsProvider, useSettings } from './lib/settings';
import { syncNow } from './lib/sync';
import { BRAND } from './config/brand';
import { Today } from './pages/Today';
// Every screen but the first is its own chunk, fetched on the way in (and warmed up in idle time).
const pages = {
  Learn: () => import('./pages/Learn').then((m) => ({ default: m.Learn })),
  Cards: () => import('./pages/Cards').then((m) => ({ default: m.Cards })),
  CardDetail: () => import('./pages/CardDetail').then((m) => ({ default: m.CardDetail })),
  LessonPage: () => import('./pages/Lesson').then((m) => ({ default: m.LessonPage })),
  Practice: () => import('./pages/Practice').then((m) => ({ default: m.Practice })),
  Draw: () => import('./pages/Draw').then((m) => ({ default: m.Draw })),
  NewReading: () => import('./pages/NewReading').then((m) => ({ default: m.NewReading })),
  ReadingPage: () => import('./pages/Reading').then((m) => ({ default: m.ReadingPage })),
  Journal: () => import('./pages/Journal').then((m) => ({ default: m.Journal })),
  Maps: () => import('./pages/Maps').then((m) => ({ default: m.Maps })),
  SettingsPage: () => import('./pages/Settings').then((m) => ({ default: m.SettingsPage })),
  Account: () => import('./pages/Account').then((m) => ({ default: m.Account })),
  Subscribe: () => import('./pages/Subscribe').then((m) => ({ default: m.Subscribe })),
  Legal: () => import('./pages/Legal').then((m) => ({ default: m.Legal })),
  Birth: () => import('./pages/Birth').then((m) => ({ default: m.Birth })),
  Calendar: () => import('./pages/Calendar').then((m) => ({ default: m.Calendar })),
  Spreads: () => import('./pages/Spreads').then((m) => ({ default: m.Spreads })),
  SpreadBuilder: () => import('./pages/SpreadBuilder').then((m) => ({ default: m.SpreadBuilder })),
};
const Learn = lazy(pages.Learn);
const Cards = lazy(pages.Cards);
const CardDetail = lazy(pages.CardDetail);
const LessonPage = lazy(pages.LessonPage);
const Practice = lazy(pages.Practice);
const Draw = lazy(pages.Draw);
const NewReading = lazy(pages.NewReading);
const ReadingPage = lazy(pages.ReadingPage);
const Journal = lazy(pages.Journal);
const Maps = lazy(pages.Maps);
const SettingsPage = lazy(pages.SettingsPage);
const Account = lazy(pages.Account);
const Subscribe = lazy(pages.Subscribe);
const Legal = lazy(pages.Legal);
const Birth = lazy(pages.Birth);
const Calendar = lazy(pages.Calendar);
const Spreads = lazy(pages.Spreads);
const SpreadBuilder = lazy(pages.SpreadBuilder);

if (typeof window !== 'undefined') {
  const warm = () => Object.values(pages).forEach((load) => void load());
  window.addEventListener('load', () => ('requestIdleCallback' in window ? requestIdleCallback(warm, { timeout: 4000 }) : setTimeout(warm, 2500)), { once: true });
}

/** Keeps the device and the cloud in step while a user is signed in. */
function SyncManager() {
  const { user } = useAuth();
  useEffect(() => {
    if (!user) return;
    const run = () => {
      if (document.visibilityState === 'visible' && navigator.onLine) syncNow(user.id).catch((e) => console.warn('sync failed', e));
    };
    run();
    const interval = window.setInterval(run, 60_000);
    document.addEventListener('visibilitychange', run);
    window.addEventListener('online', run);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', run);
      window.removeEventListener('online', run);
    };
  }, [user]);
  return null;
}

function Title() {
  const { tl } = useSettings();
  useEffect(() => {
    document.title = tl(BRAND.name);
  }, [tl]);
  return null;
}

export function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <EntitlementProvider>
          <ToastProvider>
            <Title />
            <SyncManager />
            <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
              <Suspense fallback={null}>
                <Routes>
                  <Route element={<AppShell />}>
                    <Route index element={<Today />} />
                    <Route path="learn" element={<Learn />} />
                    <Route path="cards" element={<Cards />} />
                    <Route path="cards/:slug" element={<CardDetail />} />
                    <Route path="lessons/:id" element={<LessonPage />} />
                    <Route path="practice" element={<Practice />} />
                    <Route path="draw" element={<Draw />} />
                    <Route path="reading/new" element={<NewReading />} />
                    <Route path="reading/:id" element={<ReadingPage />} />
                    <Route path="journal" element={<Journal />} />
                    <Route path="maps" element={<Maps />} />
                    <Route path="settings" element={<SettingsPage />} />
                    <Route path="account" element={<Account />} />
                    <Route path="subscribe" element={<Subscribe />} />
                    <Route path="legal/:doc" element={<Legal />} />
                    <Route path="birth" element={<Birth />} />
                    <Route path="calendar" element={<Calendar />} />
                    <Route path="spreads" element={<Spreads />} />
                    <Route path="spreads/:id" element={<SpreadBuilder />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Route>
                </Routes>
              </Suspense>
            </BrowserRouter>
          </ToastProvider>
        </EntitlementProvider>
      </AuthProvider>
    </SettingsProvider>
  );
}
