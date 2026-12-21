---
title: "Astro तथा TinaCMS सह TypeScript-First सामग्री-संरचना"
description: "Astro Content Collections तथा TinaCMS schemas इत्येतयोः समन्वयः येन स्थानीयाः Markdown सञ्चिकाः दृढ-प्रकारयुक्ताः (strongly typed) दृश्य-सम्पादनाय च सज्जाः तिष्ठन्ति।"
pubDate: 2026-12-03
category: "Web Architecture"
lang: "sa"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 निमेषाः"
featured: true
draft: false
---

`Git`-आधारितं `Markdown` तकनीकी-लेखनं रक्षितुम् अत्यन्तं टिकाऊ मार्गः अस्ति। **Astro Content Collections** तथा **TinaCMS** संयोगात् भवन्तः सङ्ग्रहे सरलाः `.md` सञ्चिकाः स्थापयितुं शक्नुवन्ति तथा संकलन-समये प्रत्येकं frontmatter क्षेत्रं परीक्षितुं शक्नुवन्ति।

## `src/content/posts` मध्ये एकम् एव सत्य-स्रोतम्

सामग्री-प्रवाहं द्विगुणीकृत्य विना, Astro तथा TinaCMS उभौ एकं एव कोष्ठकं (`src/content/posts`) निर्देष्टुं शक्नुतः:

- **Astro** `src/content.config.ts` मध्ये `glob()` द्वारा लेखाः आनयति `astro/zod` द्वारा च परीक्षणं करोति।
- **TinaCMS** `tina/config.ts` मध्ये अनुरूप-क्षेत्राणि (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`) निरूपयति।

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

## `@tinacms/astro` सह React-रहितं दृश्य-सम्पादनम्

आधुनिकः `@tinacms/astro` पुरातन-React-आवरणानि लघु-vanilla-JS सेतुना तथा Astro संयोजनेन (`@tinacms/astro/integration`) परिवर्तयति। अतः उत्पादन-पृष्ठेषु React संस्थापनं न आवश्यकम्।

## बन्धनं विना क्रमिकं ग्रहणम्

यतो हि प्रत्येकः लेखः YAML frontmatter सह मानक-`Markdown` रूपे तिष्ठति, अद्य एव स्व-कोड-सम्पादके लेखित्वा भविष्ये यदा इच्छन्ति तदा TinaCMS योजयितुं शक्नुवन्ति।
