---
title: "TypeScript-First Content Modeling with Astro and TinaCMS"
description: "Aligning Astro Content Collections and TinaCMS schemas so local Markdown files stay strongly typed and ready for visual editing."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "en"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 min read"
featured: true
draft: false
---

Git-backed Markdown is one of the most durable ways to store technical writing. Combining **Astro Content Collections** with **TinaCMS** lets you keep plain `.md` files in your repository while validating every frontmatter field at compile time.

## One Source of Truth in `src/content/posts`

Instead of duplicating content pipelines, both Astro and TinaCMS can point directly to the same folder (`src/content/posts`):

- **Astro** loads entries via the `glob()` loader in `src/content.config.ts` and validates frontmatter with `astro/zod`.
- **TinaCMS** defines the matching editorial fields in `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, and `body`).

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

## React-Free Visual Editing with `@tinacms/astro`

Modern `@tinacms/astro` replaces older React-heavy wrappers with a lightweight vanilla-JS bridge and an Astro integration (`@tinacms/astro/integration`). That means your production blog pages do not need React installed in the page tree just to support visual editing in the CMS later.

## Gradual Adoption Without Lock-In

Because every post remains standard Markdown with YAML frontmatter, you can author posts in your code editor today, enable TinaCMS local or cloud editing whenever you want, and never lose portability.
