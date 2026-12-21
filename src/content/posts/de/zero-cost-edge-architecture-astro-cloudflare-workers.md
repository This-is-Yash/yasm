---
title: "Zero-Cost Edge-Architektur: Astro auf Cloudflare Workers deployen"
description: "Wie man ein Astro-7-Technikblog mit @astrojs/cloudflare für schnelle Edge-Auslieferung, vorgerendertes HTML und ₹0 Infrastrukturkosten aufbaut."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "de"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 Min."
featured: true
draft: false
---

Die meisten persönlichen Technik-Blogs brauchen weder einen dauerhaft laufenden Container noch eine verwaltete Datenbank. Was sie wirklich brauchen, sind schnelles globales TTFB, verlässliche Builds und null monatliche Überraschungskosten.

Die Kombination aus **Astro** und **Cloudflare Workers** liefert statische CDN-Geschwindigkeit zusammen mit einer optionalen Edge-Laufzeit für spätere dynamische Routen.

## Standardmäßig Prerendering, SSR nur bei Bedarf

Auch wenn `@astrojs/cloudflare` mit `output: 'server'` konfiguriert ist, lassen sich einzelne Inhaltsseiten beim Build statisch vorrendern:

```ts
export const prerender = true;
```

Diese eine Zeile lässt Astro Startseite, Kategorien und `Markdown`-Artikel als statische Assets für den Cloudflare-Edge-Cache erzeugen—während dynamische Routen in `workerd` lauffähig bleiben.

## Bildverarbeitung ohne zusätzliche Bindings

Für ein minimalistisches Blog ohne Zusatzkosten vermeidet `passthrough` die Einrichtung eines separaten Cloudflare-Images-Bindings:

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

## Geheimnisse aus dem Repository fernhalten

Künftige Analytics-IDs oder CMS-Tokens gehören in Umgebungsvariablen statt in die Versionskontrolle:

- `.env` und `.dev.vars` in `.gitignore` ausschließen.
- In `.env.example` nur nicht-sensitive Variablennamen dokumentieren.
- `PUBLIC_*`-Variablen als browser-sichtbar betrachten und Tokens strikt server- oder CI-seitig halten.

> Gute Architektur beginnt bei dem, was man bewusst **nicht** bereitstellt. Weniger bewegliche Teile bedeuten schnellere Builds, geringere Latenz und einfacheres Debugging.
