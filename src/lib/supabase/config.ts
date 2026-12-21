export function supabaseConfig(
  url = import.meta.env["VITE_SUPABASE_URL"],
  key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"],
) {
  const endpoint = url?.trim().replace(/\/$/, "");
  const publishable = key?.trim();
  if (
    !endpoint ||
    !/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(endpoint) ||
    !URL.canParse(endpoint) ||
    !publishable ||
    !/^sb_publishable_[\w-]+$/.test(publishable)
  )
    throw new Error("Supabase is not configured correctly.");
  return { endpoint, publishable };
}
