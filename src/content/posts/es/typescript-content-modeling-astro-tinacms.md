---
title: "Modelado de contenido TypeScript-First con Astro y TinaCMS"
description: "Alinear Astro Content Collections y los esquemas de TinaCMS para que los archivos Markdown locales mantengan tipado estricto y edición visual."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "es"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 min"
featured: true
draft: false
---

El formato `Markdown` respaldado por Git es una de las formas más duraderas de almacenar escritura técnica. Combinar **Astro Content Collections** con **TinaCMS** permite conservar archivos `.md` simples en el repositorio mientras se valida cada campo de frontmatter en tiempo de compilación.

## Una sola fuente de verdad en `src/content/posts`

En lugar de duplicar flujos de contenido, tanto Astro como TinaCMS apuntan directamente a la misma carpeta (`src/content/posts`):

- **Astro** carga las entradas mediante el loader `glob()` en `src/content.config.ts` y valida el frontmatter con `astro/zod`.
- **TinaCMS** define los campos editoriales equivalentes en `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured` y `body`).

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

## Edición visual sin React con `@tinacms/astro`

El paquete moderno `@tinacms/astro` sustituye las integraciones antiguas basadas en React por un puente ligero en JavaScript puro (`@tinacms/astro/integration`). Esto significa que las páginas de tu blog en producción no necesitan React para admitir edición visual más adelante.

## Adopción gradual sin dependencia

Como cada entrada sigue siendo `Markdown` estándar con frontmatter YAML, puedes escribir hoy desde tu editor de código, habilitar la edición local o en la nube con TinaCMS cuando lo desees y conservar siempre tu portabilidad.
