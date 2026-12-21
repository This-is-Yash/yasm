---
title: "Astro と TinaCMS による TypeScript ファーストなコンテンツ設計"
description: "Astro Content Collections と TinaCMS スキーマを揃え、ローカルの Markdown ファイルを厳密な型付きかつビジュアル編集可能に保つ方法。"
pubDate: 2026-12-03
category: "Web Architecture"
lang: "ja"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7分"
featured: true
draft: false
---

`Git` で管理された `Markdown` は、技術記事を長く残すうえで最も耐久性の高い形式のひとつです。**Astro Content Collections** と **TinaCMS** を組み合わせることで、リポジトリに素の `.md` ファイルを保ったまま、コンパイル時にすべての frontmatter を検証できます。

## `src/content/posts` に単一の真実の情報源を置く

コンテンツパイプラインを二重化せず、Astro と TinaCMS の両方が同じフォルダ（`src/content/posts`）を参照できます。

- **Astro** は `src/content.config.ts` の `glob()` ローダーで記事を読み込み、`astro/zod` で検証します。
- **TinaCMS** は `tina/config.ts` に対応フィールド（`title`、`description`、`pubDate`、`category`、`tags`、`featured`、`body`）を定義します。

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

## `@tinacms/astro` による React 不要のビジュアル編集

最新の `@tinacms/astro` は従来の重い React ラッパーを軽量なバニラ JS ブリッジと Astro インテグレーション（`@tinacms/astro/integration`）に置き換えました。本番ページに React を導入しなくてもビジュアル編集に対応できます。

## ロックインなしの段階的導入

各記事は YAML frontmatter を持つ標準 `Markdown` のままなので、今はコードエディタで執筆し、必要なときに TinaCMS を有効化しても可搬性を失いません。
