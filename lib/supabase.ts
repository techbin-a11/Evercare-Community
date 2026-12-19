import { createClient, SupabaseClient } from '@supabase/supabase-js';

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  'https://jkmakfsoizyydkchidum.supabase.co';

// Yahan sirf PUBLISHABLE key (sb_publishable_...) aani chahiye
const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'sb_publishable_t1HH_mZlkLpGlI_j8uVrIQ_eF2Dcx08';

let _client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (!_client) {
    if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
      throw new Error(
        'Missing Supabase environment variables. Check .env.local'
      );
    }

    _client = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  }

  return _client;
}

export const supabase = new Proxy({} as SupabaseClient, {
  get(_, prop: string | symbol) {
    const client = getClient();
    const value = Reflect.get(client, prop, client);

    return typeof value === 'function'
      ? value.bind(client)
      : value;
  },
});

export const createServerClient = () => {
  // Secret key sirf .env.local se aayegi, code mein kabhi nahi likhna
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!SUPABASE_URL || !key) {
    throw new Error('Missing Supabase server environment variables');
  }

  return createClient(SUPABASE_URL, key);
};