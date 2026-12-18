// Deletes the signed-in user's account and everything stored for it.
// Both app stores require that an account can be deleted from inside the app.
import { createClient } from '@supabase/supabase-js';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return new Response('method', { status: 405, headers: cors });

  const url = Deno.env.get('SUPABASE_URL')!;
  const userClient = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
  });
  const { data } = await userClient.auth.getUser();
  const user = data?.user;
  if (!user) return new Response(JSON.stringify({ error: 'signin' }), { status: 401, headers: cors });

  const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

  // Photos are not covered by the foreign-key cascade, so remove them first.
  const bucket = admin.storage.from('reading-photos');
  for (;;) {
    const { data: files, error } = await bucket.list(user.id, { limit: 100 });
    if (error || !files?.length) break;
    await bucket.remove(files.map((f) => `${user.id}/${f.name}`));
  }

  // Rows in profiles, readings, user_state and ai_usage go with the user (on delete cascade).
  const { error } = await admin.auth.admin.deleteUser(user.id);
  if (error) {
    console.error('delete failed', error);
    return new Response(JSON.stringify({ error: 'failed' }), { status: 500, headers: cors });
  }
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { ...cors, 'Content-Type': 'application/json' } });
});
