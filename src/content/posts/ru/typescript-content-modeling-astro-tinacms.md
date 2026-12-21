---
title: "TypeScript-First моделирование контента с Astro и TinaCMS"
description: "Согласование Astro Content Collections и схем TinaCMS для строгой типизации локальных файлов Markdown и визуального редактирования."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "ru"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 мин"
featured: true
draft: false
---

Хранение `Markdown` в `Git` — один из самых долговечных способов вести технический блог. Сочетание **Astro Content Collections** и **TinaCMS** позволяет хранить простые `.md`-файлы в репозитории и проверять каждое поле frontmatter на этапе сборки.

## Единый источник истины в `src/content/posts`

Вместо дублирования пайплайнов Astro и TinaCMS указывают на одну и ту же папку (`src/content/posts`):

- **Astro** загружает записи через `glob()` в `src/content.config.ts` и валидирует их через `astro/zod`.
- **TinaCMS** задаёт соответствующие поля в `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`).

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

## Визуальное редактирование без React с `@tinacms/astro`

Современный `@tinacms/astro` заменяет тяжёлые React-обёртки лёгким мостом на чистом JS (`@tinacms/astro/integration`). Поэтому продакшен-страницы не нуждаются в установке React.

## Постепенное внедрение без привязки

Поскольку каждая статья остаётся обычным `Markdown` с YAML frontmatter, вы можете писать в редакторе кода сегодня и подключать TinaCMS тогда, когда это понадобится.
