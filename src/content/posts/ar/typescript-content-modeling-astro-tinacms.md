---
title: "نمذجة المحتوى بأسلوب TypeScript-First مع Astro وTinaCMS"
description: "مواءمة Astro Content Collections ومخططات TinaCMS بحيث تبقى ملفات Markdown المحلية مضبوطة الأنواع وجاهزة للتحرير المرئي."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "ar"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 دقائق"
featured: true
draft: false
---

يُعد تنسيق `Markdown` المحفوظ في `Git` من أكثر الطرق ديمومة لحفظ الكتابة التقنية. يتيح الجمع بين **Astro Content Collections** و**TinaCMS** الاحتفاظ بملفات `.md` بسيطة في المستودع مع التحقق من كل حقل frontmatter وقت البناء.

## مصدر واحد للحقيقة داخل `src/content/posts`

بدلاً من تكرار مسارات المحتوى، يشير كل من Astro وTinaCMS مباشرة إلى المجلد نفسه (`src/content/posts`):

- يقوم **Astro** بتحميل المقالات عبر `glob()` في `src/content.config.ts` والتحقق منها عبر `astro/zod`.
- يعرّف **TinaCMS** الحقول التحريرية المطابقة في `tina/config.ts` (`title` و`description` و`pubDate` و`category` و`tags` و`featured` و`body`).

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    featured: z.boolean().default(false),
  }),
});
```

## تحرير مرئي بدون React عبر `@tinacms/astro`

يستبدل `@tinacms/astro` الحديث الأغلفة الثقيلة المعتمدة على React بجسر خفيف من JavaScript الخالصة وتكامل Astro (`@tinacms/astro/integration`). وهذا يعني أن صفحات مدونتك الإنتاجية لا تحتاج إلى تثبيت React لدعم التحرير المرئي لاحقاً.

## تبنٍ تدريجي دون احتكار

لأن كل مقالة تبقى بصيغة `Markdown` قياسية مع بيانات YAML، يمكنك الكتابة في محرر الأكواد اليوم وتفعيل TinaCMS محلياً أو سحابياً متى شئت دون فقدان قابلية النقل.
