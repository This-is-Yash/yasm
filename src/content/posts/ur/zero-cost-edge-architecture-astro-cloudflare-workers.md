---
title: "صفر لاگت Edge Architecture: Cloudflare Workers پر Astro کی تنصیب"
description: "تیز edge delivery، prerendered HTML اور ₹0 بنیادی لاگت کے لیے Astro 7 تکنیکی بلاگ کو @astrojs/cloudflare کے ساتھ ترتیب دینے کا طریقہ۔"
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "ur"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 منٹ"
featured: true
draft: false
---

زیادہ تر ذاتی تکنیکی بلاگز کو مسلسل چلنے والے container یا managed database کی ضرورت نہیں ہوتی۔ انہیں درحقیقت تیز عالمی TTFB، قابلِ اعتماد builds اور صفر ماہانہ بل کی ضرورت ہوتی ہے۔

**Astro** کو **Cloudflare Workers** کے ساتھ جوڑنے سے آپ کو static CDN کی رفتار کے ساتھ مستقبل میں dynamic فیچرز شامل کرنے کے لیے اختیاری edge runtime بھی ملتا ہے۔

## بطورِ ڈیفالٹ Prerender، ضرورت پر SSR

جب `@astrojs/cloudflare` کو `output: 'server'` کے ساتھ سیٹ کیا جائے تب بھی مواد کے صفحات کو build time پر statically prerender کیا جا سکتا ہے:

```ts
export const prerender = true;
```

یہ ایک سطر Astro کو آپ کے صفحۂ اول، زمرہ جات اور `Markdown` مضامین کو Cloudflare کے edge cache سے فراہم ہونے والے static assets میں تبدیل کرنے دیتی ہے—جبکہ dynamic routes `workerd` کے لیے تیار رہتے ہیں۔

## اضافی Bindings کے بغیر Image Handling

صفر لاگت سادگی کے لیے `passthrough` منتخب کرنے سے اضافی Cloudflare Images binding کی ضرورت ختم ہو جاتی ہے:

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

## Repository سے Secrets کو دور رکھنا

مستقبل کی analytics IDs یا CMS tokens کو source control کے بجائے environment variables میں رکھنا چاہیے:

- `.env` اور `.dev.vars` کو `.gitignore` میں شامل رکھیں۔
- `.env.example` میں صرف غیر حساس variable نام درج کریں۔
- `PUBLIC_*` variables کو براؤزر میں مرئی سمجھیں اور tokens کو صرف server یا CI تک محدود رکھیں۔

> اچھی architecture اس بات سے شروع ہوتی ہے کہ آپ کیا **نہیں** شامل کرنے کا فیصلہ کرتے ہیں۔ کم پرزے تیز builds، کم latency اور آسان debugging دیتے ہیں۔
