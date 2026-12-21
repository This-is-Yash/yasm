---
title: "معمارية Edge بتكلفة صفرية: نشر Astro على Cloudflare Workers"
description: "كيفية بناء مدونة تقنية بـ Astro 7 مع @astrojs/cloudflare لتوزيع سريع عبر الحافة، وHTML مُولَّد مسبقاً بتكلفة بنية تحتية ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "ar"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 دقائق"
featured: true
draft: false
---

معظم المدونات التقنية الشخصية لا تحتاج إلى حاوية تعمل باستمرار أو قاعدة بيانات مُدارة. ما تحتاجه فعلاً هو استجابة TTFB عالمية سريعة، وبناء مستقر، وانعدام المفاجآت الشهرية في الفواتير.

الجمع بين **Astro** و**Cloudflare Workers** يمنحك سرعة CDN الثابت مع بيئة تشغيل اختيارية على الحافة متى احتجت إلى ميزات ديناميكية لاحقاً.

## التوليد المسبق افتراضياً وSSR عند الحاجة فقط

حتى عند تهيئة `@astrojs/cloudflare` بالوضع `output: 'server'`، يمكن توليد صفحات المحتوى مسبقاً وقت البناء عبر:

```ts
export const prerender = true;
```

هذا السطر الواحد يجعل Astro يحوّل الصفحة الرئيسية والتصنيفات ومقالات `Markdown` إلى ملفات ثابتة تُقدَّم مباشرة من ذاكرة الحافة في Cloudflare، مع بقاء المسارات الديناميكية جاهزة للعمل داخل `workerd`.

## معالجة الصور دون ارتباطات إضافية

للمدونات البسيطة التي تعطي الأولوية للتكلفة الصفرية، يجنّبك خيار `passthrough` إعداد ارتباط إضافي لـ Cloudflare Images:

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

## إبقاء الأسرار خارج المستودع

يجب وضع معرّفات التحليلات أو رموز CMS في متغيرات البيئة وليس في التحكم بالإصدارات:

- أضف `.env` و`.dev.vars` إلى `.gitignore`.
- وثّق أسماء المتغيرات غير الحساسة فقط في `.env.example`.
- تعامل مع متغيرات `PUBLIC_*` كبيانات مرئية في المتصفح واحفظ الرموز الحساسة في الخادم أو CI.

> تبدأ المعمارية الجيدة بما تختار **ألاّ** تنشئه. أجزاء أقل تعني بناءً أسرع، وزمن استجابة أقل، وتصحيح أخطاء أبسط.
