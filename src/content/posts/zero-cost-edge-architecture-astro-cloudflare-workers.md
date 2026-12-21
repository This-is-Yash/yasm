---
title: "Zero-Cost Edge Architecture: Deploying Astro on Cloudflare Workers"
description: "How to structure an Astro 7 technical blog with @astrojs/cloudflare for fast edge delivery, prerendered HTML, and ₹0 infrastructure cost."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "en"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 min read"
featured: true
draft: false
---

Most personal technical blogs do not need a continuously running container or a managed database. What they actually need is fast global TTFB, predictable builds, and zero monthly infrastructure surprises.

Pairing **Astro** with **Cloudflare Workers** gives you both static CDN speed and an optional edge runtime whenever you add dynamic features later.

## Prerender by Default, Opt Into SSR Selectively

When `@astrojs/cloudflare` is configured with `output: 'server'`, individual content pages can still be statically prerendered at build time by exporting:

```ts
export const prerender = true;
```

That single line lets Astro compile your homepage, category views, and Markdown articles into static assets served straight from Cloudflare's edge cache—while keeping dynamic routes (like CMS preview islands or future API endpoints) ready to run in `workerd`.

## Image Handling Without Extra Bindings

By default, the Cloudflare adapter configures image transformations through a Cloudflare Images binding. For a clean minimal technical blog that prioritizes zero-cost simplicity, switching to `passthrough` avoids provisioning extra image bindings:

```js
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
});
```

## Keeping Secrets Out of the Repository

Any future analytics IDs or CMS tokens belong in environment variables rather than source control:

- Keep `.env` and `.dev.vars` ignored in `.gitignore`.
- Document only non-sensitive variable names in `.env.example`.
- Treat `PUBLIC_*` variables as browser-visible and keep tokens strictly server-side or CI-scoped.

> Good architecture starts with what you choose **not** to provision. Fewer moving parts mean faster builds, lower latency, and simpler debugging.
