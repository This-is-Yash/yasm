---
title: "Modellazione dei contenuti TypeScript-First con Astro e TinaCMS"
description: "Allineare Astro Content Collections e gli schemi TinaCMS affinché i file Markdown locali restino tipizzati e pronti per l'editing visuale."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "it"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 min"
featured: true
draft: false
---

Il `Markdown` tracciato in `Git` è uno dei modi più duraturi per conservare la scrittura tecnica. Unire **Astro Content Collections** e **TinaCMS** consente di mantenere semplici file `.md` nel repository validando ogni campo frontmatter in compilazione.

## Un'unica fonte di verità in `src/content/posts`

Invece di duplicare le pipeline, Astro e TinaCMS puntano direttamente alla stessa cartella (`src/content/posts`):

- **Astro** carica i contenuti tramite `glob()` in `src/content.config.ts` e valida il frontmatter con `astro/zod`.
- **TinaCMS** definisce i campi corrispondenti in `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`).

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

## Editing visuale senza React con `@tinacms/astro`

Il moderno `@tinacms/astro` sostituisce i vecchi wrapper React con un bridge leggero in vanilla JS (`@tinacms/astro/integration`). Le pagine di produzione non hanno bisogno di React per supportare l'editing visuale.

## Adozione graduale senza lock-in

Poiché ogni articolo resta `Markdown` standard con frontmatter YAML, puoi scrivere oggi nel tuo editor e attivare TinaCMS in seguito senza perdere portabilità.
