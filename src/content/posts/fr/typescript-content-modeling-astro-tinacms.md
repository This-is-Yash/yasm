---
title: "Modélisation de contenu TypeScript-First avec Astro et TinaCMS"
description: "Aligner Astro Content Collections et les schémas TinaCMS pour que les fichiers Markdown locaux restent fortement typés et prêts pour l'édition visuelle."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "fr"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 min"
featured: true
draft: false
---

Le `Markdown` suivi dans `Git` est l'un des formats les plus pérennes pour conserver des écrits techniques. Associer **Astro Content Collections** et **TinaCMS** permet de garder de simples fichiers `.md` tout en validant chaque champ frontmatter à la compilation.

## Une source de vérité unique dans `src/content/posts`

Plutôt que de dupliquer les pipelines, Astro et TinaCMS pointent directement vers le même dossier (`src/content/posts`) :

- **Astro** charge les entrées via `glob()` dans `src/content.config.ts` et valide le frontmatter avec `astro/zod`.
- **TinaCMS** définit les champs éditoriaux correspondants dans `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`).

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

## Édition visuelle sans React grâce à `@tinacms/astro`

Le package moderne `@tinacms/astro` remplace les anciens wrappers React par un pont léger en JavaScript pur (`@tinacms/astro/integration`). Vos pages en production n'ont donc pas besoin de React pour activer l'édition visuelle plus tard.

## Adoption progressive sans enfermement

Comme chaque article reste du `Markdown` standard avec frontmatter YAML, vous pouvez écrire dès aujourd'hui dans votre éditeur de code et activer TinaCMS quand vous le souhaitez sans perdre en portabilité.
