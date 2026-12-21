---
title: "Modelowanie treści TypeScript-First w Astro i TinaCMS"
description: "Dopasowanie Astro Content Collections i schematów TinaCMS, aby lokalne pliki Markdown były silnie typowane i gotowe do edycji wizualnej."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "pl"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 min"
featured: true
draft: false
---

`Markdown` trzymany w `Git` to jeden z najtrwalszych sposobów przechowywania tekstów technicznych. Połączenie **Astro Content Collections** z **TinaCMS** pozwala zachować zwykłe pliki `.md` w repozytorium i walidować każde pole frontmatter w czasie kompilacji.

## Jedno źródło prawdy w `src/content/posts`

Zamiast dublować potoki treści, Astro i TinaCMS wskazują ten sam folder (`src/content/posts`):

- **Astro** wczytuje wpisy loaderem `glob()` w `src/content.config.ts` i waliduje przez `astro/zod`.
- **TinaCMS** definiuje pasujące pola redakcyjne w `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`).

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

## Edycja wizualna bez Reacta dzięki `@tinacms/astro`

Nowoczesne `@tinacms/astro` zastępuje dawne wrappery React lekkim mostkiem vanilla JS i integracją Astro (`@tinacms/astro/integration`), dzięki czemu produkcyjne strony bloga nie wymagają Reacta.

## Stopniowe wdrażanie bez uzależnienia

Ponieważ każdy wpis pozostaje standardowym plikiem `Markdown` z YAML frontmatter, możesz pisać w edytorze kodu już dziś i włączyć TinaCMS później bez utraty przenośności.
