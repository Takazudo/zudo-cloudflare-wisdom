// Typed Worker config for ZFB 9 adapter packaging (`zfb-adapter-cloudflare package`)
// and `zfb preview`. Production upload still reads wrangler.toml: that file
// owns the custom domain and workers.dev preview aliases the deploy workflows
// apply with `wrangler deploy` / `wrangler versions upload`.
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./dist/_worker.js" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "zudo-cloudflare-wisdom",
    entrypoint,
    compatibilityDate: "2024-12-01",
    compatibilityFlags: ["nodejs_compat"],
    env: { ASSETS: bindings.assets() },
    assets: { notFoundHandling: "404-page", runWorkerFirst: false },
  },
});
