import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export function createPublicSupabaseClient() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabasePublishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabasePublishableKey) {
    throw new Error("Backend public configuration is missing");
  }

  return createClient<Database>(supabaseUrl, supabasePublishableKey, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
  });
}