---
title: "Astro와 TinaCMS로 하는 TypeScript 우선 콘텐츠 모델링"
description: "로컬 Markdown 파일이 엄격한 타입과 시각적 편집 준비 상태를 유지하도록 Astro Content Collections와 TinaCMS 스키마를 맞추는 방법."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "ko"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7분"
featured: true
draft: false
---

`Git` 기반 `Markdown`은 기술 문서를 보관하는 가장 오래가는 방식 중 하나입니다. **Astro Content Collections**와 **TinaCMS**를 결합하면 저장소에 순수한 `.md` 파일을 유지하면서도 컴파일 시점에 모든 frontmatter 필드를 검증할 수 있습니다.

## `src/content/posts`의 단일 진실 공급원

콘텐츠 파이프라인을 중복하지 않고 Astro와 TinaCMS 모두 같은 폴더(`src/content/posts`)를 가리킬 수 있습니다.

- **Astro**는 `src/content.config.ts`에서 `glob()` 로더로 항목을 불러오고 `astro/zod`로 frontmatter를 검증합니다.
- **TinaCMS**는 `tina/config.ts`에 대응하는 편집 필드(`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`)를 정의합니다.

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

## `@tinacms/astro`로 React 없는 시각적 편집

최신 `@tinacms/astro`는 무거운 React 래퍼 대신 가벼운 바닐라 JS 브리지와 Astro 통합(`@tinacms/astro/integration`)을 제공합니다. 따라서 프로덕션 블로그 페이지에 React를 설치할 필요가 없습니다.

## 종속성 없는 점진적 도입

모든 글은 YAML frontmatter를 갖춘 표준 `Markdown`으로 남기 때문에 오늘 바로 코드 에디터에서 작성하고 원할 때 언제든 TinaCMS를 활성화할 수 있습니다.
