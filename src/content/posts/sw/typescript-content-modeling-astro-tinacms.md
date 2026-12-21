---
title: "Muundo wa Maudhui wa TypeScript-First na Astro na TinaCMS"
description: "Kulinganisha Astro Content Collections na miundo ya TinaCMS ili faili za Markdown za ndani zibaki na aina thabiti na tayari kwa uhariri wa kuona."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "sw"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "Dakika 7"
featured: true
draft: false
---

`Markdown` inayohifadhiwa kwenye `Git` ni mojawapo ya njia imara zaidi za kutunza maandishi ya kiufundi. Kuunganisha **Astro Content Collections** na **TinaCMS** hukuruhusu kutunza faili rahisi za `.md` huku ukithibitisha kila sehemu ya frontmatter wakati wa ujenzi.

## Chanzo Kimoja cha Ukweli Katika `src/content/posts`

Badala ya kurudia mifumo ya maudhui, Astro na TinaCMS zote zinaelekeza kwenye folda moja (`src/content/posts`):

- **Astro** hupakia makala kupitia `glob()` katika `src/content.config.ts` na kuthibitisha kwa `astro/zod`.
- **TinaCMS** huweka sehemu zinazolingana katika `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, na `body`).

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

## Uhariri wa Kuona Bila React na `@tinacms/astro`

`@tinacms/astro` ya kisasa hubadilisha mifumo mizito ya React kwa daraja jepesi la vanilla JS (`@tinacms/astro/integration`). Kurasa zako za uzalishaji hazihitaji React ili kusaidia uhariri wa kuona baadaye.

## Kukubalika Hatua Kwa Hatua Bila Kifungo

Kwa kuwa kila makala inabaki kuwa `Markdown` ya kawaida yenye YAML frontmatter, unaweza kuandika kwenye kihariri chako leo na kuwasha TinaCMS wakati wowote unapopenda.
