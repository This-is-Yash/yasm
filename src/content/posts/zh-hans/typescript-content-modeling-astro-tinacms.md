---
title: "使用 Astro 与 TinaCMS 进行 TypeScript 优先的内容建模"
description: "对齐 Astro Content Collections 与 TinaCMS Schema，使本地 Markdown 文件保持严格类型并支持可视化编辑。"
pubDate: 2026-12-03
category: "Web Architecture"
lang: "zh-Hans"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 分钟"
featured: true
draft: false
---

基于 `Git` 的 `Markdown` 是保存技术写作最持久的方式之一。将 **Astro Content Collections** 与 **TinaCMS** 结合，既可以在仓库中保留纯粹的 `.md` 文件，又能在编译期校验每一项 frontmatter 字段。

## 在 `src/content/posts` 中维护单一事实来源

Astro 和 TinaCMS 可以直接指向同一个目录（`src/content/posts`），无需维护两套内容流水线：

- **Astro** 在 `src/content.config.ts` 中通过 `glob()` 加载条目并使用 `astro/zod` 校验 frontmatter。
- **TinaCMS** 在 `tina/config.ts` 中定义对应的编辑字段（`title`、`description`、`pubDate`、`category`、`tags`、`featured` 和 `body`）。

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

## 借助 `@tinacms/astro` 实现无 React 可视化编辑

现代 `@tinacms/astro` 用轻量的纯 JS 桥接器与 Astro 集成（`@tinacms/astro/integration`）取代了早期沉重的 React 包装。这意味着生产环境的博客页面无需引入 React 即可在后续支持可视化编辑。

## 无锁定的渐进式采用

因为每篇文章始终是带有 YAML frontmatter 的标准 `Markdown`，你今天就能在代码编辑器中写作，随时开启 TinaCMS 本地或云端编辑，并且永远不会失去可迁移性。
