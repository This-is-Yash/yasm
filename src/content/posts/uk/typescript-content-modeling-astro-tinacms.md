---
title: "TypeScript-First моделювання контенту з Astro та TinaCMS"
description: "Узгодження Astro Content Collections і схем TinaCMS для суворої типізації локальних файлів Markdown та візуального редагування."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "uk"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 хв"
featured: true
draft: false
---

`Markdown` у `Git` — один із найнадійніших способів зберігати технічні тексти. Поєднання **Astro Content Collections** і **TinaCMS** дає змогу тримати прості `.md`-файли в репозиторії та перевіряти кожне поле frontmatter під час компіляції.

## Єдине джерело істини в `src/content/posts`

Замість дублювання конвеєрів контенту Astro та TinaCMS вказують на одну теку (`src/content/posts`):

- **Astro** завантажує записи через `glob()` у `src/content.config.ts` і перевіряє їх за допомогою `astro/zod`.
- **TinaCMS** визначає відповідні поля в `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`).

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

## Візуальне редагування без React із `@tinacms/astro`

Сучасний `@tinacms/astro` замінює важкі React-обгортки легким мостом на чистому JS (`@tinacms/astro/integration`), тому сторінки у продакшені не потребують React.

## Поступове впровадження без прив'язки

Оскільки кожна стаття лишається стандартним `Markdown` із YAML frontmatter, можна писати в редакторі коду вже сьогодні й підключити TinaCMS у будь-який момент.
