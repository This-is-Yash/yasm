---
title: "TypeScript-First Content-Modellierung mit Astro und TinaCMS"
description: "Astro Content Collections und TinaCMS-Schemas abgleichen, damit lokale Markdown-Dateien streng typisiert und für visuelles Bearbeiten bereit bleiben."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "de"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 Min."
featured: true
draft: false
---

`Markdown` in `Git` gehört zu den langlebigsten Formen für technisches Schreiben. Die Kombination aus **Astro Content Collections** und **TinaCMS** erlaubt schlichte `.md`-Dateien im Repository bei gleichzeitiger Validierung jedes Frontmatter-Felds zur Build-Zeit.

## Eine Single Source of Truth in `src/content/posts`

Statt Inhaltspipelines doppelt zu pflegen, zeigen Astro und TinaCMS direkt auf denselben Ordner (`src/content/posts`):

- **Astro** lädt Einträge über `glob()` in `src/content.config.ts` und prüft Frontmatter mit `astro/zod`.
- **TinaCMS** definiert die passenden Felder in `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`).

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

## React-freies visuelles Bearbeiten mit `@tinacms/astro`

Das moderne `@tinacms/astro` ersetzt ältere React-Wrapper durch eine schlanke Vanilla-JS-Bridge und Astro-Integration (`@tinacms/astro/integration`). Produktionsseiten brauchen somit kein React für spätere visuelle Bearbeitung.

## Schrittweise Einführung ohne Lock-In

Da jeder Beitrag Standard-`Markdown` mit YAML-Frontmatter bleibt, lässt sich heute direkt im Editor schreiben und später jederzeit TinaCMS aktivieren, ohne Portabilität aufzugeben.
