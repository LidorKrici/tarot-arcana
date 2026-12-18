import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/bellefair/400.css';
import '@fontsource-variable/assistant/wght.css';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';
import './styles/experience.css';
import './motion/gsap';
import { App } from './App';
import { initCustomSpreads } from './lib/customSpreads';
import { Capacitor } from '@capacitor/core';

// Offline support for the website. The store apps ship their files inside the app, so they skip it,
// and the dev server skips it so changes are never hidden behind a cache.
if (!import.meta.env.DEV && !Capacitor.isNativePlatform() && import.meta.env.BASE_URL === '/' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

// The user's own spreads are read before the first render, so any reading that uses one can show it.
await initCustomSpreads();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
