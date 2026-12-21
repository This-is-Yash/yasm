---
title: "Usanifu wa Edge Bila Gharama: Kuweka Astro Kwenye Cloudflare Workers"
description: "Jinsi ya kupanga blogu ya kiufundi ya Astro 7 na @astrojs/cloudflare kwa usambazaji wa haraka wa edge, HTML iliyotangulia kutayarishwa, na gharama ya ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "sw"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "Dakika 6"
featured: true
draft: false
---

Blogu nyingi za kiufundi za kibinafsi hazihitaji container inayoendesha muda wote au hifadhidata inayotunzwa. Kinachohitajika hasa ni TTFB ya haraka duniani kote, ujenzi unaotabirika, na kutokuwepo kwa gharama za kila mwezi.

Kuchanganya **Astro** na **Cloudflare Workers** hukupa kasi ya CDN tuli pamoja na runtime ya hiari ya edge utakapohitaji vipengele vinavyobadilika baadaye.

## Prerender kwa Chaguomsingi, SSR Pale Tu Inapohitajika

Hata `@astrojs/cloudflare` inapowekwa na `output: 'server'`, kurasa binafsi za maudhui bado zinaweza kutayarishwa tuli wakati wa ujenzi:

```ts
export const prerender = true;
```

Mstari huu mmoja huruhusu Astro kukusanya ukurasa wa mwanzo, makundi, na makala za `Markdown` kuwa faili tuli kutoka kwenye cache ya edge ya Cloudflare—huku njia zinazobadilika zikibaki tayari kwa `workerd`.

## Kushughulikia Picha Bila Viungo vya Ziada

Kwa blogu ndogo inayotoa kipaumbele kwa urahisi wa gharama sifuri, kubadili kwenda `passthrough` huepuka kuandaa binding ya ziada ya Cloudflare Images:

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

## Kuweka Siri Nje ya Hifadhi

Vitambulisho vya uchanganuzi au tokeni za CMS zinapaswa kuishi kwenye environment variables, si kwenye msimbo wa chanzo:

- Weka `.env` na `.dev.vars` kwenye `.gitignore`.
- Andika majina yasiyo ya siri pekee kwenye `.env.example`.
- Chukulia vigezo vya `PUBLIC_*` kuwa vinaonekana kwenye kivinjari na weka tokeni upande wa seva au CI pekee.

> Usanifu mzuri huanza na kile unachochagua **kutokiweka**. Sehemu chache zinamaanisha ujenzi wa haraka, ucheleweshaji mdogo, na utatuzi rahisi.
