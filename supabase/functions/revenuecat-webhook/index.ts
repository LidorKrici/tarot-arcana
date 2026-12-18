// Receives subscription events from RevenueCat and updates profiles.is_premium.
// RevenueCat is configured to send the Authorization header set in REVENUECAT_WEBHOOK_SECRET.
// The app logs users in to RevenueCat with their Supabase user id, so app_user_id is the profile id.
import { createClient } from '@supabase/supabase-js';

const ACTIVE = new Set(['INITIAL_PURCHASE', 'RENEWAL', 'UNCANCELLATION', 'PRODUCT_CHANGE', 'NON_RENEWING_PURCHASE', 'SUBSCRIPTION_EXTENDED', 'TEMPORARY_ENTITLEMENT_GRANT']);
const ENDED = new Set(['EXPIRATION']);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

Deno.serve(async (req: Request) => {
  const secret = Deno.env.get('REVENUECAT_WEBHOOK_SECRET');
  if (!secret || req.headers.get('Authorization') !== `Bearer ${secret}`) {
    return new Response('unauthorized', { status: 401 });
  }

  let event: { type?: string; app_user_id?: string; original_app_user_id?: string; aliases?: string[]; expiration_at_ms?: number | null };
  try {
    event = (await req.json()).event ?? {};
  } catch {
    return new Response('bad request', { status: 400 });
  }

  const ids = [event.app_user_id, event.original_app_user_id, ...(event.aliases ?? [])].filter((id): id is string => Boolean(id) && UUID.test(id!));
  const type = event.type ?? '';
  if (!ids.length || (!ACTIVE.has(type) && !ENDED.has(type))) {
    // Cancellations keep access until the period ends; the EXPIRATION event removes it.
    return new Response('ignored', { status: 200 });
  }

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const patch = ACTIVE.has(type)
    ? { is_premium: true, premium_until: event.expiration_at_ms ? new Date(event.expiration_at_ms).toISOString() : null }
    : { is_premium: false, premium_until: null };

  const { error } = await admin.from('profiles').update(patch).in('id', ids);
  if (error) {
    console.error('profile update failed', error);
    return new Response('error', { status: 500 });
  }
  return new Response('ok', { status: 200 });
});
