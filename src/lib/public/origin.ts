const configured = import.meta.env["VITE_SITE_URL"]?.trim() ?? "";
export const origin =
  /^https:\/\/(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}\/?$/i.test(
    configured,
  ) &&
  !/\.localhost\/?$/i.test(configured) &&
  URL.canParse(configured)
    ? new URL(configured).origin
    : "";
export const indexable =
  !!origin &&
  import.meta.env.PROD &&
  import.meta.env["VITE_ALLOW_INDEXING"] === "true";
export function productionRequest(request: Request) {
  return indexable && new URL(request.url).origin === origin;
}
