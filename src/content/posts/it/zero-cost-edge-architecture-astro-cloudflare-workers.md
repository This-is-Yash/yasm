---
title: "Architettura Edge a Costo Zero: Pubblicare Astro su Cloudflare Workers"
description: "Come strutturare un blog tecnico Astro 7 con @astrojs/cloudflare per distribuzione edge veloce, HTML prerenderizzato e costo di infrastruttura ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "it"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 min"
featured: true
draft: false
---

La maggior parte dei blog tecnici personali non ha bisogno di un container sempre attivo né di un database gestito. Ciò che serve davvero è un TTFB globale rapido, build prevedibili e nessuna sorpresa mensile sui costi.

Abbinare **Astro** a **Cloudflare Workers** offre velocità CDN statica insieme a un runtime edge opzionale quando vorrai aggiungere funzioni dinamiche in futuro.

## Prerender predefinito, SSR solo su richiesta

Anche configurando `@astrojs/cloudflare` con `output: 'server'`, le singole pagine possono essere prerenderizzate staticamente in build esportando:

```ts
export const prerender = true;
```

Quella sola riga permette ad Astro di compilare homepage, categorie e articoli `Markdown` come asset statici serviti dalla cache edge di Cloudflare, mantenendo le rotte dinamiche pronte per `workerd`.

## Gestione immagini senza binding extra

Per un blog minimale a costo zero, impostare `imageService` su `passthrough` evita di configurare un binding Cloudflare Images aggiuntivo:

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

## Tenere i segreti fuori dal repository

Eventuali ID di analisi o token CMS devono stare nelle variabili d'ambiente e mai nel codice sorgente:

- Mantieni `.env` e `.dev.vars` in `.gitignore`.
- Documenta solo nomi non sensibili in `.env.example`.
- Considera le variabili `PUBLIC_*` visibili nel browser e limita i token a server o CI.

> Una buona architettura inizia da ciò che scegli di **non** attivare. Meno parti mobili significano build più veloci, latenza inferiore e debug più semplice.
