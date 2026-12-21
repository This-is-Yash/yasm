---
title: "TypeScript-First Contentmodellering met Astro en TinaCMS"
description: "Astro Content Collections en TinaCMS-schema's op elkaar afstemmen zodat lokale Markdown-bestanden strikt getypeerd en visueel bewerkbaar blijven."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "nl"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 min"
featured: true
draft: false
---

`Markdown` beheerd in `Git` is een van de duurzaamste manieren om technische teksten op te slaan. Door **Astro Content Collections** te combineren met **TinaCMS** bewaar je gewone `.md`-bestanden in je repository terwijl elk frontmatter-veld bij compilatie wordt gevalideerd.

## Eén bron van waarheid in `src/content/posts`

In plaats van inhoudspijplijnen te verdubbelen verwijzen zowel Astro als TinaCMS naar dezelfde map (`src/content/posts`):

- **Astro** laadt items via `glob()` in `src/content.config.ts` en valideert frontmatter met `astro/zod`.
- **TinaCMS** definieert de bijbehorende velden in `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`).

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

## React-vrij visueel bewerken met `@tinacms/astro`

Het moderne `@tinacms/astro` vervangt oude React-wrappers door een lichte vanilla-JS bridge en Astro-integratie (`@tinacms/astro/integration`). Je productiepagina's hebben dus geen React nodig om later visueel bewerken te ondersteunen.

## Geleidelijke adoptie zonder lock-in

Omdat elk bericht standaard `Markdown` met YAML-frontmatter blijft, kun je vandaag in je code-editor schrijven en later naar wens TinaCMS inschakelen zonder ooit portabiliteit te verliezen.
