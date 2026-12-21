---
title: "مدل‌سازی محتوای TypeScript-First با Astro و TinaCMS"
description: "هماهنگ‌سازی Astro Content Collections و اسکیماهای TinaCMS تا فایل‌های Markdown محلی دارای تایپ قوی و آماده ویرایش دیداری باشند."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "fa"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "۷ دقیقه"
featured: true
draft: false
---

نگهداری `Markdown` در `Git` یکی از بادوام‌ترین راه‌ها برای ذخیره نوشته‌های فنی است. ترکیب **Astro Content Collections** با **TinaCMS** امکان نگهداری فایل‌های ساده `.md` را در مخزن و اعتبارسنجی هر فیلد frontmatter در زمان کامپایل فراهم می‌کند.

## یک منبع حقیقت در `src/content/posts`

به‌جای تکرار مسیرهای محتوا، هر دو ابزار Astro و TinaCMS به یک پوشه واحد (`src/content/posts`) اشاره می‌کنند:

- **Astro** ورودی‌ها را با `glob()` در `src/content.config.ts` بارگذاری و با `astro/zod` اعتبارسنجی می‌کند.
- **TinaCMS** فیلدهای متناظر را در `tina/config.ts` تعریف می‌کند (`title`، `description`، `pubDate`، `category`، `tags`، `featured` و `body`).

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

## ویرایش دیداری بدون React با `@tinacms/astro`

بسته جدید `@tinacms/astro` پوشش‌های سنگین React را با یک پل سبک JavaScript خالص و یکپارچه‌سازی Astro (`@tinacms/astro/integration`) جایگزین می‌کند؛ بنابراین صفحات تولیدی نیازی به نصب React ندارند.

## پذیرش تدریجی بدون وابستگی

از آنجا که هر نوشته همچنان `Markdown` استاندارد با frontmatter YAML است، امروز در ویرایشگر خود بنویسید و هر زمان خواستید TinaCMS را فعال کنید.
