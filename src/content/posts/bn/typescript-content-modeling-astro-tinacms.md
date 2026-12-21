---
title: "Astro এবং TinaCMS-এর সাথে TypeScript-First কন্টেন্ট মডেলিং"
description: "Astro Content Collections এবং TinaCMS schemas সমন্বয় করা যাতে স্থানীয় Markdown ফাইলগুলো strongly typed ও visual editing-এর জন্য প্রস্তুত থাকে।"
pubDate: 2026-12-03
category: "Web Architecture"
lang: "bn"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 মিনিট"
featured: true
draft: false
---

Git-backed `Markdown` টেকনিক্যাল লেখা সংরক্ষণের অন্যতম টেকসই উপায়। **Astro Content Collections**-এর সাথে **TinaCMS** যুক্ত করলে আপনি রিপোজিটরিতে সাধারণ `.md` ফাইল রাখতে পারেন এবং compile time-এ প্রতিটি frontmatter ফিল্ড যাচাই করতে পারেন।

## `src/content/posts`-এ একক Source of Truth

কন্টেন্ট পাইপলাইন দ্বিগুণ না করে Astro এবং TinaCMS উভয়ই একই ফোল্ডার (`src/content/posts`) ব্যবহার করতে পারে:

- **Astro** `src/content.config.ts`-এ `glob()` loader দিয়ে এন্ট্রি লোড করে এবং `astro/zod` দিয়ে frontmatter যাচাই করে।
- **TinaCMS** `tina/config.ts`-এ অনুরূপ editorial ফিল্ড (`title`, `description`, `pubDate`, `category`, `tags`, `featured` ও `body`) সংজ্ঞায়িত করে।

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

## `@tinacms/astro`-এর সাথে React-মুক্ত Visual Editing

আধুনিক `@tinacms/astro` পুরনো React-নির্ভর wrapper-গুলোকে হালকা vanilla-JS bridge এবং Astro integration (`@tinacms/astro/integration`) দিয়ে প্রতিস্থাপন করে। ফলে production ব্লগ পেজগুলোতে React ইনস্টল করার দরকার পড়ে না।

## Lock-In ছাড়া ধাপে ধাপে গ্রহণ

প্রতিটি পোস্ট YAML frontmatter-সহ সাধারণ `Markdown` হওয়ায় আজ কোড এডিটরে লিখে প্রয়োজনমতো পরে TinaCMS চালু করা যায় এবং বহনযোগ্যতা কখনোই হারায় না।
