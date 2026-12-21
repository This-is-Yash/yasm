---
title: "शून्य-खर्च Edge Architecture: Cloudflare Workers वर Astro Deploy करणे"
description: "वेगवान edge delivery, prerendered HTML आणि ₹0 infrastructure खर्चासाठी Astro 7 टेक्निकल ब्लॉग @astrojs/cloudflare सोबत कसा रचावा."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "mr"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 मिनिटे"
featured: true
draft: false
---

बहुतेक वैयक्तिक तांत्रिक ब्लॉगना सतत चालणारा container किंवा managed database लागत नाही. त्यांना खरोखर गरज असते ती वेगवान जागतिक TTFB, विश्वसनीय builds आणि शून्य मासिक खर्चाची.

**Astro** ला **Cloudflare Workers** सोबत जोडल्यास तुम्हाला static CDN वेगासोबतच भविष्यात dynamic वैशिष्ट्ये जोडण्यासाठी पर्यायी edge runtime देखील मिळतो.

## डिफॉल्ट Prerender, आवश्यकतेनुसारच SSR

`@astrojs/cloudflare` जेव्हा `output: 'server'` सह सेट केले जाते, तेव्हाही वैयक्तिक लेख पृष्ठे build time ला statically prerender करता येतात:

```ts
export const prerender = true;
```

या एका ओळीमुळे Astro तुमचे मुख्यपृष्ठ, श्रेणी पृष्ठे आणि `Markdown` लेख थेट Cloudflare च्या edge cache मधून सर्व्ह होणाऱ्या static assets मध्ये रूपांतरित करते—आणि dynamic routes `workerd` साठी तयार राहतात.

## अतिरिक्त Bindings शिवाय Image Handling

शून्य-खर्च साधेपणासाठी `passthrough` पर्याय वापरल्याने अतिरिक्त Cloudflare Images binding लागणार नाही:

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

## Repository पासून Secrets दूर ठेवणे

भविष्यातील analytics IDs किंवा CMS tokens source control मध्ये न ठेवता environment variables मध्ये ठेवा:

- `.env` आणि `.dev.vars` हे `.gitignore` मध्ये ठेवा.
- `.env.example` मध्ये फक्त असंवदेनशील variable नावे नोंदवा.
- `PUBLIC_*` व्हेरिएबल्स ब्राउझरमध्ये दिसतात असे गृहीत धरून tokens नेहमी server किंवा CI पुरतेच मर्यादित ठेवा.

> चांगली architecture तुम्ही काय **न** जोडण्याचे ठरवता यावरून सुरू होते. कमी भाग म्हणजे वेगवान builds, कमी latency आणि सोपे debugging.
