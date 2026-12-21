---
title: "Astro आणि TinaCMS सोबत TypeScript-First Content Modeling"
description: "स्थानिक Markdown फाइल्स strongly typed आणि visual editing साठी तयार राहण्यासाठी Astro Content Collections आणि TinaCMS schemas ची सांगड."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "mr"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 मिनिटे"
featured: true
draft: false
---

`Git` वर आधारित `Markdown` तांत्रिक लेखन जतन करण्याचा सर्वात टिकाऊ मार्ग आहे. **Astro Content Collections** आणि **TinaCMS** एकत्र वापरल्याने तुम्ही repository मध्ये साध्या `.md` फाइल्स ठेवू शकता आणि compile time ला प्रत्येक frontmatter फील्ड तपासू शकता.

## `src/content/posts` मध्ये एकच Source of Truth

Content pipelines दुप्पट न करता Astro आणि TinaCMS दोन्ही एकाच फोल्डरकडे (`src/content/posts`) निर्देश करू शकतात:

- **Astro** `src/content.config.ts` मधील `glob()` loader द्वारे लेख लोड करते आणि `astro/zod` ने तपासणी करते.
- **TinaCMS** `tina/config.ts` मध्ये सुसंगत editorial फील्ड्स (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`) ठरवते.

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

## `@tinacms/astro` सोबत React-मुक्त Visual Editing

आधुनिक `@tinacms/astro` जुन्या React-आधारित wrappers ऐवजी हलका vanilla-JS bridge आणि Astro integration (`@tinacms/astro/integration`) देते. त्यामुळे तुमच्या production ब्लॉग पृष्ठांना React लागत नाही.

## Lock-In शिवाय टप्प्याटप्प्याने वापर

प्रत्येक लेख YAML frontmatter सह मानक `Markdown` राहत असल्याने तुम्ही आज code editor मध्ये लिहू शकता आणि हवे तेव्हा TinaCMS सुरू करू शकता.
