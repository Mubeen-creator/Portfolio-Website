import { loadEnv } from "vite";
// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    plugins: [
      {
        name: "studio-private-env",
        apply: "serve",
        configureServer(server) {
          for (const [name, value] of Object.entries(
            loadEnv(server.config.mode, server.config.root, [
              "R2_",
              "ANALYTICS_",
              "CONTACT_",
              "RESEND_API_KEY",
              "SITE_URL",
              "TURNSTILE_SECRET_KEY",
              "INQUIRY_SERVER_KEY",
            ]),
          ))
            process.env[name] ??= value;
        },
      },
    ],
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
