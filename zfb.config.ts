import { defineConfig } from "zfb/config";
import { zudoDoc } from "@takazudo/zudo-doc/config";

// zudo-doc v17 single-entry config. `zudoDoc()` shallow-merges these fields over
// the package defaults and returns a complete ZfbConfig (framework, Wind,
// collections, plugins, markdown, package-owned routes are all supplied
// internally — the host sets only what differs from the defaults). Fields left
// at their documented @default are intentionally omitted:
//   - colorScheme "Default Dark" + colorMode { defaultMode: "dark", lightScheme:
//     "Default Light", darkScheme: "Default Dark", respectPrefersColorScheme:
//     true } — the package default IS dark-default, matching this site's
//     dark-first brand, so no colorMode override is needed.
//   - themePack. On a light/dark site, omission resolves to Graphite, the
//     current default look. create-zudo-doc writes `themePack` only when the
//     chosen pack differs from that omission (Classic is `themePack:
//     "classic"`). Do not set the `"default"` alias, and do not list both
//     `"default"` and `"graphite"` in `themePacks` — that pair fails the build.
//   - directives (the canonical seven, incl. caution/details), buildDocsSchema,
//     translations (en/ja/de), colorSchemes (Default Light/Dark) — this site
//     uses the package defaults verbatim.
//   - base "/", mermaid true, trailingSlash false, port 4321, packageOwnedRoutes
//     true, docsDir, defaultLocale "en", tocMin/MaxDepth, reserveTocSpace.
// ZFB 9 always bundles with Rolldown. Leave ZFB_BUNDLER, ZFB_ROLLDOWN_PROTOTYPE,
// and ZFB_ESBUILD_BIN unset. Adapter preview no longer runs `wrangler dev`:
// `pnpm preview` packages `.cloudflare/output/v1/` and serves it with Workerd.
// Production and preview deploys read cloudflare.config.ts (`cf deploy` /
// `cf workers versions create`).
export default defineConfig(
  zudoDoc({
    siteName: "zudo-cloudflare-wisdom",
    siteDescription: "Takazudo's Cloudflare dev notes for me and AI agents",
    githubUrl: "https://github.com/Takazudo/zudo-cloudflare-wisdom",
    siteUrl: "https://zudo-cloudflare-wisdom.takazudomodular.com",
    // Deploy target: Cloudflare Workers static assets. REQUIRED — the default
    // is a pure static build that emits no _worker.js, which would break
    // `cf deploy`.
    adapter: "@takazudo/zfb-adapter-cloudflare",
    // Home-hero brand mark, rendered as a theme-adaptive CSS mask. REQUIRED —
    // zudo-doc 4.4.0 added this setting with a default of "auto", which renders
    // a generated placeholder SVG seeded by `siteName` in place of the host's
    // own artwork. Leaving it unset silently discards this site's logo.
    logo: "/img/logo.svg",
    // Widens the home content band from `max-width: 80rem` to
    // `clamp(50rem, 92.5vw, 120rem)` so the category grid fills the viewport.
    // Replaces the host-reconstructed pages/index.tsx + pages/[locale]/index.tsx,
    // which existed only because zudo-doc 4.2.1 had no toggle (zudo-doc#2959);
    // 4.4.x added `home.wide`, so the package-owned routes are used again.
    home: { wide: true },
    locales: {
      ja: { label: "JA", dir: "src/content/docs-ja" },
    },
    metaTags: {
      description: true,
      keywords: "",
      ogImage: "/img/ogp.png",
      ogSiteName: true,
      twitterCard: "summary_large_image",
      twitterCreator: "@Takazudo",
    },
    llmsTxt: true,
    cjkFriendly: true,
    chromeBindingsModule: "./src/chrome-bindings.ts",
    sidebarResizer: true,
    sidebarToggle: true,
    imageEnlarge: true,
    docHistory: true,
    bodyFootUtilArea: {
      docHistory: true,
      viewSourceLink: false,
    },
    // 14.0 removed claudeResources. The claude-code preset publishes CLAUDE.md
    // and .claude/ under /docs/claude/{instructions,commands,skills,agents}/.
    docSources: [
      { id: "claude", preset: "claude-code", root: ".claude" },
    ],
    defaultLocaleOnlyPrefixes: [
      "/docs/claude/instructions/",
      "/docs/claude/commands/",
      "/docs/claude/skills/",
      "/docs/claude/agents/",
    ],
    footer: {
      links: [],
      copyright: `Copyright © ${new Date().getFullYear()} <a href="https://x.com/Takazudo">Takazudo</a>. Built with <a href="https://zudo-doc.takazudomodular.com/">zudo-doc</a>. Enjoy synth on <a href="https://takazudomodular.com/">Takazudo Modular</a>.`,
    },
    headerNav: [
      { label: "Overview", path: "/docs/getting-started", categoryMatch: "getting-started" },
      { label: "Pages", path: "/docs/pages", categoryMatch: "pages" },
      { label: "Workers", path: "/docs/workers", categoryMatch: "workers" },
      { label: "AI", path: "/docs/ai", categoryMatch: "ai" },
      { label: "Storage", path: "/docs/storage", categoryMatch: "storage" },
      { label: "CI/CD", path: "/docs/cicd", categoryMatch: "cicd" },
      { label: "Recipes", path: "/docs/recipes", categoryMatch: "recipes" },
      { label: "Claude", path: "/docs/claude", categoryMatch: "claude" },
    ],
    headerRightItems: [
      { type: "component", component: "github-link" },
      { type: "component", component: "theme-toggle" },
      { type: "component", component: "search" },
      { type: "component", component: "language-switcher" },
    ],
  }),
);
