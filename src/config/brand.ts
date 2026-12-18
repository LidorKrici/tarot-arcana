import type { L } from '../data/types';

/** The product name lives here only. Change it in one place. */
export const BRAND = {
  name: { he: 'טארוט ארקנה', en: 'Tarot Arcana' } as L,
  /** Reverse-domain id used by the store builds. */
  appId: 'app.tarotarcana',
  site: 'https://tarotarcana.app',
  supportEmail: 'support@tarotarcana.app',
  /** Free personal interpretations before a subscription is needed. */
  freeAiReadings: 3,
};
