import type { CapacitorConfig } from '@capacitor/cli';

// Keep appId and appName in step with src/config/brand.ts.
const config: CapacitorConfig = {
  appId: 'app.tarotarcana',
  appName: 'Tarot Arcana',
  webDir: 'dist',
  backgroundColor: '#0b0c1c',
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 600,
      backgroundColor: '#0b0c1c',
      showSpinner: false,
    },
  },
};

export default config;
