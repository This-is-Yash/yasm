---
title: "शून्य-लागत Edge Architecture: Cloudflare Workers पर Astro Deploy करना"
description: "तेज़ edge delivery, prerendered HTML और ₹0 infrastructure cost के लिए Astro 7 तकनीकी ब्लॉग को @astrojs/cloudflare के साथ कैसे व्यवस्थित करें।"
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "hi"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 मिनट"
featured: true
draft: false
---

अधिकांश व्यक्तिगत तकनीकी ब्लॉग्स को लगातार चलने वाले container या managed database की आवश्यकता नहीं होती। उन्हें वास्तव में तेज़ वैश्विक TTFB, विश्वसनीय builds और शून्य मासिक infrastructure खर्च की आवश्यकता होती है।

**Astro** को **Cloudflare Workers** के साथ जोड़ने से आपको static CDN गति के साथ-साथ भविष्य में dynamic सुविधाएँ जोड़ने के लिए एक वैकल्पिक edge runtime भी मिलता है।

## डिफ़ॉल्ट रूप से Prerender, केवल आवश्यकता पर SSR

जब `@astrojs/cloudflare` को `output: 'server'` के साथ configure किया जाता है, तब भी अलग-अलग content पृष्ठों को build time पर statically prerender किया जा सकता है:

```ts
export const prerender = true;
```

यह एक पंक्ति Astro को आपके homepage, category पृष्ठों और Markdown लेखों को static assets में compile करने देती है, जो सीधे Cloudflare के edge cache से परोसे जाते हैं—जबकि dynamic routes (जैसे CMS preview islands या भविष्य के API endpoints) `workerd` में चलने के लिए तैयार रहते हैं।

## अतिरिक्त Bindings के बिना Image Handling

डिफ़ॉल्ट रूप से, Cloudflare adapter image transformations को Cloudflare Images binding के माध्यम से configure करता है। शून्य-लागत सरलता को प्राथमिकता देने वाले तकनीकी ब्लॉग के लिए `passthrough` का उपयोग करने से अतिरिक्त image bindings की आवश्यकता समाप्त हो जाती है:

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

## Repository से Secrets को दूर रखना

भविष्य की analytics IDs या CMS tokens को source control के बजाय environment variables में रखा जाना चाहिए:

- `.env` और `.dev.vars` को `.gitignore` में रखें।
- `.env.example` में केवल non-sensitive variable नामों का दस्तावेज़ीकरण करें।
- `PUBLIC_*` variables को browser-visible मानें और tokens को पूरी तरह server-side या CI-scoped रखें।

> अच्छी architecture इस बात से शुरू होती है कि आप क्या **नहीं** जोड़ना चुनते हैं। कम हिस्से होने का अर्थ है तेज़ builds, कम latency और सरल debugging।
