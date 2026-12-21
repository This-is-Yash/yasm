---
title: "शून्य-व्यय Edge वास्तुविन्यासः: Cloudflare Workers उपरि Astro स्थापना"
description: "द्रुत edge वितरणाय, prerendered HTML कृते, ₹0 व्ययेन च Astro 7 तकनीकी-जालस्थलं @astrojs/cloudflare सह कथं स्थापनीयम्।"
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "sa"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 निमेषाः"
featured: true
draft: false
---

अधिकांश-व्यक्तिगत-तकनीकी-लेखनस्थलेभ्यः निरन्तरं चलतः container अथवा managed database न आवश्यकम्। तेभ्यः वस्तुतः द्रुत-वैश्विक-TTFB, विश्वसनीय-निर्माणम्, शून्य-मासिक-व्ययश्च आवश्यकम्।

**Astro** तथा **Cloudflare Workers** संयोजनेन भवद्भ्यः static CDN वेगेन सह भविष्ये गतिशील-लक्षणानि योजयितुं वैकल्पिकं edge runtime अपि लभ्यते।

## स्वभावतः Prerender, आवश्यकते एव SSR

यदा `@astrojs/cloudflare` इत्येतत् `output: 'server'` सह युज्यते, तदापि प्रत्येकं पृष्ठं निर्माणकाले statically prerender कर्तुं शक्यते:

```ts
export const prerender = true;
```

एतया एकया पंक्त्या Astro भवतः मुख्यपृष्ठं, श्रेणीपृष्ठानि, `Markdown` लेखान् च static assets मध्ये संकलयति ये साक्षात् Cloudflare edge cache तः दीयन्ते—तथा गतिशील-मार्गाः `workerd` मध्ये सज्जाः तिष्ठन्ति।

## अतिरिक्त-Bindings विना Image व्यवस्थापनम्

शून्य-व्यय-सरलतायै `passthrough` विकल्पः अतिरिक्त-image bindings विना स्वच्छं कार्यं करोति:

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

## गुप्त-संकेतान् (Secrets) Repository तः बहिः रक्षणम्

भविष्यस्य analytics संकेतकाः अथवा CMS tokens स्रोत-सङ्ग्रहे न, अपितु environment variables मध्ये स्थापनीयाः:

- `.env` तथा `.dev.vars` सञ्चिकाः `.gitignore` मध्ये रक्षन्तु।
- `.env.example` मध्ये केवलम् अगुप्त-नामानि लिखन्तु।
- `PUBLIC_*` चरान् दर्शनीयान् मत्वा गुप्त-कुञ्जिकाः सर्वदा server अथवा CI मध्ये एव गोपयाः रक्षन्तु।

> उत्तमः वास्तुविन्यासः तस्मात् आरभते यत् भवन्तः **न** योजयितुम् इच्छन्ति। न्यूनतराः भागाः द्रुतं निर्माणं सरलं च दोषशोधनं ददति।
