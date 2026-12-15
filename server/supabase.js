import { createClient } from "@supabase/supabase-js";

let client;
let clientConfig;

export function getServerSupabase() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    const error = new Error("Supabase server credentials are not configured.");
    error.code = "SUPABASE_SERVER_CONFIG_MISSING";
    throw error;
  }

  if (!client || clientConfig?.url !== url || clientConfig?.serviceRoleKey !== serviceRoleKey) {
    client = createClient(url, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        detectSessionInUrl: false,
        persistSession: false,
      },
    });
    clientConfig = { url, serviceRoleKey };
  }

  return client;
}
