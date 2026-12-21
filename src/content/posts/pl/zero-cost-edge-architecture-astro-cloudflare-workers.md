---
title: "Architektura Edge bez kosztów: Wdrażanie Astro na Cloudflare Workers"
description: "Jak skonfigurować techniczny blog Astro 7 z @astrojs/cloudflare dla szybkiej dystrybucji edge, prerenderowanego HTML i kosztów ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "pl"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 min"
featured: true
draft: false
---

Większość osobistych blogów technicznych nie potrzebuje stale działającego kontenera ani zarządzanej bazy danych. Potrzebują szybkiego globalnego TTFB, przewidywalnych buildów i braku niespodzianek kosztowych.

Połączenie **Astro** z **Cloudflare Workers** daje zarówno szybkość statycznego CDN, jak i opcjonalne środowisko uruchomieniowe edge na przyszłe funkcje dynamiczne.

## Domyślny prerender, SSR tylko tam, gdzie trzeba

Gdy `@astrojs/cloudflare` działa z `output: 'server'`, pojedyncze strony treści nadal mogą być statycznie prerenderowane podczas budowania:

```ts
export const prerender = true;
```

Ta jedna linijka pozwala Astro skompilować stronę główną, kategorie i artykuły `Markdown` do statycznych zasobów w cache edge Cloudflare—podczas gdy trasy dynamiczne czekają gotowe w `workerd`.

## Obsługa obrazów bez dodatkowych wiązań

W minimalistycznym blogu stawiającym na prostotę zerowego kosztu przełączenie na `passthrough` pozwala uniknąć dodatkowego wiązania Cloudflare Images:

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

## Trzymanie sekretów poza repozytorium

Przyszłe identyfikatory analityki lub tokeny CMS należą do zmiennych środowiskowych, a nie do repozytorium:

- Trzymaj `.env` i `.dev.vars` w `.gitignore`.
- W `.env.example` dokumentuj wyłącznie niewrażliwe nazwy zmiennych.
- Zmienne `PUBLIC_*` traktuj jako widoczne w przeglądarce, a tokeny ogranicz do serwera lub CI.

> Dobra architektura zaczyna się od tego, czego **nie** uruchamiasz. Mniej ruchomych elementów to szybsze buildy, niższe opóźnienia i prostsze debugowanie.
