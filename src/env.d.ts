// Values the build injects (see scripts/build.mjs). Empty strings when a key is not configured.
interface ImportMetaEnv {
  readonly DEV: boolean;
  readonly BASE_URL: string;
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_REVENUECAT_WEB_KEY: string;
  readonly VITE_REVENUECAT_IOS_KEY: string;
  readonly VITE_REVENUECAT_ANDROID_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module '*.css';
declare module '@fontsource-variable/frank-ruhl-libre';
