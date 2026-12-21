import { createBrowserClient } from "@supabase/ssr";
import { supabaseConfig } from "./config";
import type { Database } from "./database.types";

// Public browser queries have a separate storage key. Admin cookies are HTTP-only.
export function browserClient() {
  const { endpoint, publishable } = supabaseConfig();
  return createBrowserClient<Database>(endpoint, publishable, {
    auth: { detectSessionInUrl: false },
    cookieOptions: { name: "studio-public" },
  });
}
