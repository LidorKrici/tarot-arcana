import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/**
 * The cloud backend. `null` until the project's .env has the Supabase keys:
 * the app then runs fully on the device, with no accounts, sync or AI.
 */
export const supabase: SupabaseClient | null =
  url && anonKey
    ? createClient(url, anonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
      })
    : null;

export const cloudEnabled = supabase !== null;

export const revenueCatKeys = {
  web: import.meta.env.VITE_REVENUECAT_WEB_KEY as string | undefined,
  ios: import.meta.env.VITE_REVENUECAT_IOS_KEY as string | undefined,
  android: import.meta.env.VITE_REVENUECAT_ANDROID_KEY as string | undefined,
};

/** The RevenueCat entitlement that unlocks the paid features. */
export const ENTITLEMENT_ID = 'premium';
