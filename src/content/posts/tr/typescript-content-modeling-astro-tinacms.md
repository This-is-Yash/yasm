---
title: "Astro ve TinaCMS ile TypeScript Odaklı İçerik Modelleme"
description: "Yerel Markdown dosyalarının katı tipli kalması ve görsel düzenlemeye hazır olması için Astro Content Collections ile TinaCMS şemalarını hizalamak."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "tr"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 dk"
featured: true
draft: false
---

`Git` tabanlı `Markdown`, teknik yazıları saklamanın en dayanıklı yollarından biridir. **Astro Content Collections** ile **TinaCMS**'i birleştirmek, depoda sade `.md` dosyalarını korurken derleme sırasında her frontmatter alanını doğrulamanızı sağlar.

## `src/content/posts` İçinde Tek Doğruluk Kaynağı

İçerik hatlarını çoğaltmak yerine hem Astro hem TinaCMS aynı klasörü (`src/content/posts`) hedefleyebilir:

- **Astro**, `src/content.config.ts` içinde `glob()` yükleyicisiyle kayıtları alır ve `astro/zod` ile doğrular.
- **TinaCMS**, `tina/config.ts` içinde eşleşen alanları (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`) tanımlar.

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

## `@tinacms/astro` ile React Olmadan Görsel Düzenleme

Modern `@tinacms/astro`, eski React sarmalayıcılarını hafif bir vanilla-JS köprüsü ve Astro entegrasyonu (`@tinacms/astro/integration`) ile değiştirir. Böylece üretim blog sayfalarınızın React'a ihtiyacı olmaz.

## Bağımlılık Olmadan Aşamalı Geçiş

Her yazı YAML frontmatter içeren standart `Markdown` olarak kaldığından bugün kod düzenleyicinizde yazabilir, istediğiniz zaman TinaCMS'i etkinleştirebilirsiniz.
