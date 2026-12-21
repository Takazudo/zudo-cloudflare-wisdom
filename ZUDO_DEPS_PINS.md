# ZUDO_DEPS_PINS

Provenance for artifacts vendored or generated from first-party (takazudo/zudolab) upstreams.
Updated by /dev-bump-zudo-deps on every sync — keep `pinned:` accurate.

## create-zudo-doc scaffold

- repo: zudolab/zudo-doc
- what: generated doc-site scaffold, selectively customized and drift-gated
- files: pages/docs/[[...slug]].tsx, pages/index.tsx, pages/[locale]/docs/[[...slug]].tsx, public/favicon-16x16.png, public/favicon-32x32.png, public/favicon.ico, public/favicon.svg, scripts/check-links.js, scripts/setup-doc-skill.sh, src/styles/global.css, tsconfig.json
- source: packages/create-zudo-doc/templates/base/ -> repo root; packages/create-zudo-doc/templates/features/i18n/files/ -> repo root
- track: releases
- pinned: b0f0fb050e16a83dac27368819f80029cb735ed2 (v19.1.1; published create-zudo-doc@19.1.1)
- updated: 2026-12-21
- notes: Reconciled host files against published create-zudo-doc 19.1.1 templates without running the initializer. Template bytes under templates/base and templates/features/i18n/files are unchanged from 17.0.1. tsconfig.json, src/styles/global.css, favicons, pages/index.tsx, scripts/check-links.js, and scripts/setup-doc-skill.sh match the template bytes. package.json still passes the explicit cloudflare-wisdom skill-name argument. Both doc route stubs are the 19.1.1 templates plus the generator's docHistory patch (DocHistoryBoundary merged into createChromeLoader hostBindings); those two files are the only allowlisted divergences. Host config keeps the Workers adapter, logo, wide home, and locale navigation. themePack is omitted so this light/dark site resolves to Graphite. claudeResources is now docSources preset claude-code. ZFB 10 writes decoded UTF-8 static paths; this site rebuilt with no host rewrite rules to drop. GitHub Actions deploys with `cf` 1.1.0 and cloudflare.config.ts (workers.dev, preview URLs, and the production custom domain). `zfb preview` packages the same config. Design-token panel is off, so @takazudo/zdtp is not a direct dependency. Node engines are >=26.15.0. Registry gitHead of create-zudo-doc@19.1.1 matches the pinned commit. Non-allowlisted files pass check:template-drift against installed zudo-doc 19.1.1.
