// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { ConfigEnv } from "vite";

const config = defineConfig({
  nitro: {
    preset: "cloudflare_module",
    cloudflare: {
      deployConfig: true,
      wrangler: { name: "berrydoxies" },
    },
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});

export default async (env: ConfigEnv) => {
  if (env.command === "serve") {
    const localVarsPath = resolve(dirname(fileURLToPath(import.meta.url)), ".dev.vars");
    if (existsSync(localVarsPath)) {
      process.loadEnvFile(localVarsPath);
    }
  }

  return config(env);
};
