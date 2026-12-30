import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

let client = null;

// One browser client, made on first use. Null when the keys aren't set, so the
// rest of the site still builds and runs without them.
export function getSupabase() {
  if (!client && url && key) client = createClient(url, key);
  return client;
}
