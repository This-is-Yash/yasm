---
title: "Astro اور TinaCMS کے ساتھ TypeScript-First Content Modeling"
description: "Astro Content Collections اور TinaCMS schemas کو ہم آہنگ کرنا تاکہ مقامی Markdown فائلیں strongly typed اور visual editing کے لیے تیار رہیں۔"
pubDate: 2026-12-03
category: "Web Architecture"
lang: "ur"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 منٹ"
featured: true
draft: false
---

`Git` پر مبنی `Markdown` تکنیکی تحریر محفوظ کرنے کے سب سے پائیدار طریقوں میں سے ایک ہے۔ **Astro Content Collections** کو **TinaCMS** کے ساتھ جوڑنے سے آپ repository میں سادہ `.md` فائلیں رکھ سکتے ہیں اور compile time پر ہر frontmatter فیلڈ کی جانچ کر سکتے ہیں۔

## `src/content/posts` میں واحد Source of Truth

مواد کے pipelines کو دوہرانے کے بجائے Astro اور TinaCMS دونوں ایک ہی فولڈر (`src/content/posts`) کی طرف اشارہ کر سکتے ہیں:

- **Astro** `src/content.config.ts` میں `glob()` loader کے ذریعے اندراجات لوڈ کرتا ہے اور `astro/zod` سے تصدیق کرتا ہے۔
- **TinaCMS** `tina/config.ts` میں ہم آہنگ editorial فیلڈز (`title`، `description`، `pubDate`، `category`، `tags`، `featured` اور `body`) متعین کرتا ہے۔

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

## `@tinacms/astro` کے ساتھ React سے آزاد Visual Editing

جدید `@tinacms/astro` پرانے React wrappers کی جگہ ہلکے vanilla-JS bridge اور Astro integration (`@tinacms/astro/integration`) کو دیتا ہے، اس لیے production بلاگ صفحات کو React کی ضرورت نہیں رہتی۔

## Lock-In کے بغیر بتدریج اختیار

چونکہ ہر مضمون YAML frontmatter کے ساتھ معیاری `Markdown` رہتا ہے، آپ آج اپنے code editor میں لکھ کر جب چاہیں TinaCMS فعال کر سکتے ہیں۔
