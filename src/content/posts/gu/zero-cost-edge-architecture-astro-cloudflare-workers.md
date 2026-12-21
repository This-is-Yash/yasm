---
title: "શૂન્ય-ખર્ચ Edge Architecture: Cloudflare Workers પર Astro Deploy કરવું"
description: "ઝડપી edge delivery, prerendered HTML અને ₹0 infrastructure ખર્ચ માટે Astro 7 ટેકનિકલ બ્લોગને @astrojs/cloudflare સાથે કેવી રીતે ગોઠવવો."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "gu"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 મિનિટ"
featured: true
draft: false
---

મોટાભાગના વ્યક્તિગત ટેકનિકલ બ્લોગ્સને સતત ચાલતા container કે managed database ની જરૂર હોતી નથી. તેમને ખરેખર ઝડપી વૈશ્વિક TTFB, વિશ્વસનીય builds અને શૂન્ય માસિક ખર્ચની જરૂર હોય છે.

**Astro** ને **Cloudflare Workers** સાથે જોડવાથી તમને static CDN ગતિની સાથે ભવિષ્યમાં dynamic સુવિધાઓ ઉમેરવા માટે વૈકલ્પિક edge runtime પણ મળે છે.

## ડિફોલ્ટ Prerender, જરૂર પડે ત્યારે જ SSR

જ્યારે `@astrojs/cloudflare` `output: 'server'` સાથે ગોઠવાયેલું હોય, ત્યારે પણ દરેક કન્ટેન્ટ પેજ build time પર statically prerender થઈ શકે છે:

```ts
export const prerender = true;
```

આ એક લીટી Astro ને તમારા homepage, category પેજ અને `Markdown` લેખોને સીધા Cloudflare edge cache માંથી સર્વ થતા static assets માં ફેરવવા દે છે—જ્યારે dynamic routes `workerd` માટે તૈયાર રહે છે.

## વધારાના Bindings વિના Image Handling

શૂન્ય-ખર્ચ સરળતા માટે `passthrough` પસંદ કરવાથી વધારાના Cloudflare Images binding ની જરૂર રહેતી નથી:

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

## Repository થી Secrets દૂર રાખવા

ભવિષ્યના analytics IDs અથવા CMS tokens source control ને બદલે environment variables માં રાખવા જોઈએ:

- `.env` અને `.dev.vars` ને `.gitignore` માં રાખો.
- `.env.example` માં ફક્ત બિન-સંવેદનશીલ variable નામો લખો.
- `PUBLIC_*` variables બ્રાઉઝરમાં દેખાય છે તેમ માનીને tokens ને server અથવા CI પૂરતા મર્યાદિત રાખો.

> સારી architecture એ વાતથી શરૂ થાય છે કે તમે શું **નહીં** ઉમેરવાનું પસંદ કરો છો. ઓછા ભાગો એટલે ઝડપી builds, ઓછી latency અને સરળ debugging.
