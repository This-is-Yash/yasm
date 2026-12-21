---
title: "Astro மற்றும் TinaCMS உடன் TypeScript-First Content Modeling"
description: "உள்ளூர் Markdown கோப்புகள் வலுவான வகைப்படுத்தலுடனும் visual editing-க்குத் தயாராகவும் இருக்க Astro Content Collections மற்றும் TinaCMS schemas-ஐ ஒருங்கிணைத்தல்."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "ta"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 நிமிடம்"
featured: true
draft: false
---

`Git`-இல் சேமிக்கப்படும் `Markdown` தொழில்நுட்ப எழுத்துகளைப் பாதுகாப்பதற்கான மிக நிலையான வழிகளில் ஒன்றாகும். **Astro Content Collections** மற்றும் **TinaCMS**-ஐ இணைப்பதால் சாதாரண `.md` கோப்புகளை வைத்திருந்தபடியே compile time-இல் ஒவ்வொரு frontmatter புலத்தையும் சரிபார்க்கலாம்.

## `src/content/posts`-இல் ஒரே Source of Truth

உள்ளடக்கப் பாதைகளை இரட்டிப்பாக்காமல், Astro மற்றும் TinaCMS இரண்டும் ஒரே கோப்புறையை (`src/content/posts`) சுட்டிக்காட்டலாம்:

- **Astro** `src/content.config.ts`-இல் `glob()` மூலம் பதிவுகளை ஏற்றி `astro/zod` கொண்டு சரிபார்க்கிறது.
- **TinaCMS** `tina/config.ts`-இல் பொருந்தும் புலங்களை (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`) வரையறுக்கிறது.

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

## `@tinacms/astro` உடன் React இல்லாத Visual Editing

நவீன `@tinacms/astro` பழைய React wrappers-க்குப் பதிலாக எளிய vanilla-JS பாலத்தையும் Astro integration-ஐயும் (`@tinacms/astro/integration`) வழங்குகிறது. இதனால் production பக்கங்களுக்கு React தேவையில்லை.

## கட்டுப்பாடில்லாத படிப்படியான பயன்பாடு

ஒவ்வொரு கட்டுரையும் YAML frontmatter கொண்ட சாதாரண `Markdown` என்பதால் இன்று உங்கள் code editor-இல் எழுதி எப்போது வேண்டுமானாலும் TinaCMS-ஐ இயக்கலாம்.
