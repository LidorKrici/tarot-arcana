import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, GearSix, MoonStars, Notebook, Plus, Sparkle } from '@phosphor-icons/react';
import { BRAND } from '../config/brand';
import { useSettings } from '../lib/settings';
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '../motion/gsap';
import { useScreenMotion } from '../motion/hooks';
import { scrollToTop, startSmoothScroll } from '../motion/smooth';
import { cosmos } from '../three/bus';

import { Interactions } from './Interactions';
import { Intro, shouldPlayIntro } from './Intro';

// The WebGL sky arrives a moment after the page; until then the CSS sky behind it shows.
const Cosmos = lazy(() => import('../three/Cosmos').then((m) => ({ default: m.Cosmos })));
const LiquidHover = lazy(() => import('../three/LiquidHover').then((m) => ({ default: m.LiquidHover })));

/** Screens that are one focused task: they hide the dock and show a back button. */
const FLOW = [/^\/reading\//, /^\/draw/, /^\/lessons\//, /^\/practice/, /^\/cards\/.+/, /^\/settings/, /^\/account/, /^\/subscribe/, /^\/legal\//, /^\/birth/, /^\/calendar/, /^\/spreads/];

export function Mark() {
  return (
    <svg className="wordmark-mark" viewBox="0 0 48 48" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="11" y="11" width="26" height="26" />
        <rect x="11" y="11" width="26" height="26" transform="rotate(45 24 24)" />
        <circle cx="24" cy="24" r="7" />
      </g>
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function Wordmark() {
  const { tl } = useSettings();
  return (
    <Link to="/" className="wordmark" aria-label={tl(BRAND.name)}>
      <Mark />
      <span className="wordmark-text">{tl(BRAND.name)}</span>
    </Link>
  );
}

// Where the last click happened, so the next screen can open from that point.
const origin = { x: 50, y: 30 };
if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointerdown',
    (e) => {
      origin.x = (e.clientX / window.innerWidth) * 100;
      origin.y = (e.clientY / window.innerHeight) * 100;
    },
    { capture: true, passive: true },
  );
}

export function AppShell() {
  const { t } = useSettings();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const flow = FLOW.some((re) => re.test(pathname));
  const [stuck, setStuck] = useState(false);
  const [intro, setIntro] = useState(shouldPlayIntro);
  // The screen's own entrance plays once the curtain has opened.
  const page = useScreenMotion<HTMLDivElement>();
  const first = useRef(true);

  useEffect(() => startSmoothScroll(), []);

  // Each new screen opens like an iris from the point that was clicked, while the sky rushes forward.
  useGSAP(
    () => {
      scrollToTop();
      ScrollTrigger.refresh();
      if (first.current) {
        first.current = false;
        return;
      }
      if (reducedMotion() || !page.current) return;
      cosmos.emit('warp');
      gsap.fromTo(
        page.current,
        { clipPath: `circle(0% at ${origin.x}% ${origin.y}%)` },
        { clipPath: `circle(150% at ${origin.x}% ${origin.y}%)`, duration: 0.8, ease: 'expo', clearProps: 'clipPath' },
      );
    },
    { dependencies: [pathname] },
  );

  // The top bar turns to frosted glass once the page has scrolled under it.
  useGSAP(() => {
    const st = ScrollTrigger.create({ start: 12, end: 9_999_999, onToggle: (self) => setStuck(self.isActive) });
    return () => st.kill();
  });

  const items = [
    { to: '/', label: t('היום', 'Today'), icon: Sparkle, match: /^\/$/ },
    { to: '/learn', label: t('לימוד', 'Learn'), icon: BookOpen, match: /^\/(learn|cards|lessons|practice|draw|birth|calendar|spreads)/ },
    { to: '/journal', label: t('יומן', 'Journal'), icon: Notebook, match: /^\/journal/ },
    { to: '/maps', label: t('מפות', 'Maps'), icon: MoonStars, match: /^\/maps/ },
  ];
  const current = (item: (typeof items)[number]) => item.match.test(pathname);

  return (
    <div className={`shell${flow ? ' is-flow' : ''}`}>
      <div className="cosmos cosmos-base" aria-hidden="true" />
      <Suspense fallback={null}>
        <Cosmos />
        <LiquidHover />
      </Suspense>
      <Interactions />
      <div className="scroll-progress" aria-hidden="true" />
      {intro && <Intro onDone={() => setIntro(false)} />}
      <header className="topbar" data-stuck={stuck ? 'true' : 'false'}>
        {flow ? (
          <button type="button" className="icon-btn topbar-back" onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))} aria-label={t('חזרה', 'Back')}>
            <ArrowLeft size={22} className="flip-rtl" />
          </button>
        ) : (
          <Wordmark />
        )}
        <nav className="topbar-nav" aria-label={t('ניווט ראשי', 'Main')}>
          {items.map((item) => (
            <Link key={item.to} to={item.to} aria-current={current(item) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="topbar-end">
          <Link to="/reading/new" className="btn btn-primary btn-sm topbar-cta">
            <Plus size={16} weight="bold" />
            {t('קריאה חדשה', 'New reading')}
          </Link>
          <Link to="/settings" className="icon-btn" aria-label={t('הגדרות', 'Settings')}>
            <GearSix size={22} />
          </Link>
        </div>
      </header>

      <main className="shell-main">
        <div className="page" ref={page} key={pathname}>
          <Outlet />
        </div>
      </main>

      {!flow && (
        <nav className="dock" aria-label={t('ניווט ראשי', 'Main')}>
          {items.slice(0, 2).map((item) => (
            <Link key={item.to} to={item.to} className="dock-link" aria-current={current(item) ? 'page' : undefined}>
              <item.icon size={24} weight={current(item) ? 'fill' : 'light'} />
              {item.label}
            </Link>
          ))}
          <Link to="/reading/new" className="dock-new" aria-label={t('קריאה חדשה', 'New reading')}>
            <Plus size={26} weight="bold" />
          </Link>
          {items.slice(2).map((item) => (
            <Link key={item.to} to={item.to} className="dock-link" aria-current={current(item) ? 'page' : undefined}>
              <item.icon size={24} weight={current(item) ? 'fill' : 'light'} />
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
