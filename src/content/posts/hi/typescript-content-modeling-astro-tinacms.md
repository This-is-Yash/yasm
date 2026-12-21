---
title: "Astro और TinaCMS के साथ TypeScript-First Content Modeling"
description: "Astro Content Collections और TinaCMS schemas को संरेखित करना ताकि स्थानीय Markdown फ़ाइलें strongly typed और visual editing के लिए तैयार रहें।"
pubDate: 2026-12-03
category: "Web Architecture"
lang: "hi"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 मिनट"
featured: true
draft: false
---

Git-backed `Markdown` तकनीकी लेखन को सहेजने के सबसे टिकाऊ तरीकों में से एक है। **Astro Content Collections** को **TinaCMS** के साथ जोड़ने से आप repository में सादी `.md` फ़ाइलें रख सकते हैं और compile time पर प्रत्येक frontmatter फ़ील्ड को सत्यापित कर सकते हैं।

## `src/content/posts` में एक ही Source of Truth

Content pipelines को दोहराने के बजाय, Astro और TinaCMS दोनों एक ही फ़ोल्डर (`src/content/posts`) को संदर्भित कर सकते हैं:

- **Astro** `src/content.config.ts` में `glob()` loader के माध्यम से प्रविष्टियाँ लोड करता है और `astro/zod` से frontmatter की जाँच करता है।
- **TinaCMS** `tina/config.ts` में अनुरूप editorial फ़ील्ड (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, और `body`) परिभाषित करता है।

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

## `@tinacms/astro` के साथ React-Free Visual Editing

आधुनिक `@tinacms/astro` पुराने React-आधारित wrappers को एक हल्के vanilla-JS bridge और Astro integration (`@tinacms/astro/integration`) से बदल देता है। इसका अर्थ है कि आपके production ब्लॉग पृष्ठों को भविष्य में CMS visual editing के लिए React की आवश्यकता नहीं पड़ती।

## Lock-In के बिना क्रमिक अपनाना

चूँकि प्रत्येक पोस्ट YAML frontmatter के साथ मानक `Markdown` में रहती है, आप आज अपने code editor में लिख सकते हैं, जब चाहें TinaCMS स्थानीय या cloud editing सक्रिय कर सकते हैं, और कभी भी portability नहीं खोते।
