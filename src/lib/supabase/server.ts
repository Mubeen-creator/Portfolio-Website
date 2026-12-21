import "@tanstack/react-start/server-only";
import { createServerClient } from "@supabase/ssr";
import {
  getCookies,
  getRequest,
  setCookie,
  setResponseHeader,
} from "@tanstack/react-start/server";
import { supabaseConfig } from "./config";
import type { Database } from "./database.types";

const authName = "studio-admin-auth";
const preference = "studio-remember";
const belongs = (name: string) =>
  name === authName || name.startsWith(authName + ".");
function cookieOptions() {
  return {
    path: "/",
    sameSite: "lax" as const,
    httpOnly: true,
    secure:
      import.meta.env.PROD || new URL(getRequest().url).protocol === "https:",
  };
}
export function hasSessionCookie() {
  return Object.keys(getCookies()).some(belongs);
}
export function clearSession() {
  for (const name of Object.keys(getCookies()))
    if (belongs(name) || name === preference)
      setCookie(name, "", { ...cookieOptions(), maxAge: 0 });
}

// Request-scoped. Hold login cookies until the administrator check has passed.
export function serverClient(login?: { remember: boolean }) {
  const { endpoint, publishable } = supabaseConfig(
    process.env["VITE_SUPABASE_URL"],
    process.env["VITE_SUPABASE_PUBLISHABLE_KEY"],
  );
  const incoming = login ? {} : getCookies();
  const remember = login?.remember ?? getCookies()[preference] === "1";
  const pending = new Map<string, () => void>();
  const client = createServerClient<Database>(endpoint, publishable, {
    cookieOptions: { name: authName, ...cookieOptions() },
    cookies: {
      getAll: () =>
        Object.entries(incoming).map(([name, value]) => ({
          name,
          value: String(value),
        })),
      setAll(cookies, headers) {
        for (const { name, value, options } of cookies) {
          const opts = { ...options, ...cookieOptions() };
          if (!remember && value) {
            delete opts.maxAge;
            delete opts.expires;
          }
          const write = () => setCookie(name, value, opts);
          if (login) pending.set(name, write);
          else write();
        }
        for (const [name, value] of Object.entries(headers))
          setResponseHeader(name, value);
      },
    },
  });
  function commit() {
    if (!login) return;
    for (const name of Object.keys(getCookies()))
      if (belongs(name) && !pending.has(name))
        setCookie(name, "", { ...cookieOptions(), maxAge: 0 });
    setCookie(preference, remember ? "1" : "", {
      ...cookieOptions(),
      maxAge: remember ? 31536000 : 0,
    });
    pending.forEach((write) => write());
  }
  return { client, commit };
}

type Client = ReturnType<typeof serverClient>["client"];
// Use this guard inside every future private server function, before any data access.
export async function requireAdministrator(
  client: Client = serverClient().client,
) {
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  if (error || !user) throw new Error("Authentication required");
  const profile = await client
    .from("admin_profiles")
    .select("user_id")
    .eq("user_id", user.id)
    .eq("active", true)
    .eq("role", "admin")
    .maybeSingle();
  if (profile.error) throw new Error("Administrator verification unavailable");
  if (!profile.data || profile.data.user_id !== user.id)
    throw new Error("Administrator access required");
  return { client, userId: user.id };
}
