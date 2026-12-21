---
title: "Modelagem de Conteúdo TypeScript-First com Astro e TinaCMS"
description: "Alinhar Astro Content Collections e esquemas TinaCMS para manter arquivos Markdown locais fortemente tipados e prontos para edição visual."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "pt"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 min"
featured: true
draft: false
---

`Markdown` versionado em `Git` é uma das formas mais duráveis de guardar escrita técnica. Combinar **Astro Content Collections** com **TinaCMS** permite manter arquivos `.md` simples no repositório enquanto valida cada campo frontmatter em compilação.

## Uma única fonte de verdade em `src/content/posts`

Em vez de duplicar fluxos, Astro e TinaCMS apontam diretamente para a mesma pasta (`src/content/posts`):

- **Astro** carrega entradas via `glob()` em `src/content.config.ts` e valida com `astro/zod`.
- **TinaCMS** define os campos correspondentes em `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`).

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

## Edição visual sem React com `@tinacms/astro`

O `@tinacms/astro` moderno substitui wrappers pesados em React por uma ponte leve em JS puro (`@tinacms/astro/integration`). Suas páginas em produção não precisam de React para suportar edição visual depois.

## Adoção gradual sem aprisionamento

Como cada artigo segue como `Markdown` padrão com YAML frontmatter, você escreve no seu editor hoje e ativa o TinaCMS quando quiser sem perder portabilidade.
