---
title: "Pemodelan Konten TypeScript-First dengan Astro dan TinaCMS"
description: "Menyelaraskan Astro Content Collections dan skema TinaCMS agar berkas Markdown lokal tetap bertipe ketat dan siap untuk penyuntingan visual."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "id"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 mnt"
featured: true
draft: false
---

`Markdown` yang disimpan di `Git` adalah salah satu cara paling tahan lama untuk menyimpan tulisan teknis. Menggabungkan **Astro Content Collections** dengan **TinaCMS** memungkinkan Anda menyimpan file `.md` biasa sekaligus memvalidasi setiap field frontmatter saat kompilasi.

## Satu Sumber Kebenaran di `src/content/posts`

Alih-alih menggandakan alur konten, Astro dan TinaCMS dapat menunjuk langsung ke folder yang sama (`src/content/posts`):

- **Astro** memuat entri lewat `glob()` di `src/content.config.ts` dan memvalidasi frontmatter dengan `astro/zod`.
- **TinaCMS** mendefinisikan field editorial yang sesuai di `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, dan `body`).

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

## Penyuntingan Visual Tanpa React dengan `@tinacms/astro`

`@tinacms/astro` modern menggantikan wrapper React lama dengan bridge vanilla-JS yang ringan (`@tinacms/astro/integration`). Halaman blog produksi Anda tidak perlu memasang React untuk mendukung penyuntingan visual nantinya.

## Adopsi Bertahap Tanpa Lock-In

Karena setiap artikel tetap berupa `Markdown` standar dengan frontmatter YAML, Anda dapat menulis di editor kode hari ini, mengaktifkan TinaCMS kapan pun dibutuhkan, dan tetap mempertahankan portabilitas penuh.
