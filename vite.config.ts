import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";

export default defineConfig(({ command }) => ({
  server: { host: "localhost", port: 8080, strictPort: true },
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    tsconfigPaths: true,
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
    ],
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
    }),
    ...(command === "build" ? [nitro({ preset: "cloudflare-module" })] : []),
    react(),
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
}));
