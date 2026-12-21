---
title: "Astro અને TinaCMS સાથે TypeScript-First Content Modeling"
description: "Astro Content Collections અને TinaCMS schemas ને સંરેખિત કરવું જેથી સ્થાનિક Markdown ફાઇલો strongly typed અને visual editing માટે તૈયાર રહે."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "gu"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 મિનિટ"
featured: true
draft: false
---

Git-backed `Markdown` ટેકનિકલ લેખન સંગ્રહવાની સૌથી ટકાઉ રીતોમાંની એક છે. **Astro Content Collections** ને **TinaCMS** સાથે જોડવાથી તમે repository માં સાદી `.md` ફાઇલો રાખી શકો છો અને compile time પર દરેક frontmatter ફીલ્ડની ચકાસણી કરી શકો છો.

## `src/content/posts` માં એક જ Source of Truth

Content pipelines બેવડાવવાને બદલે Astro અને TinaCMS બંને એક જ ફોલ્ડર (`src/content/posts`) નો ઉપયોગ કરી શકે છે:

- **Astro** `src/content.config.ts` માં `glob()` loader દ્વારા entries લોડ કરે છે અને `astro/zod` વડે frontmatter ચકાસે છે.
- **TinaCMS** `tina/config.ts` માં સમાન editorial ફીલ્ડ્સ (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, અને `body`) વ્યાખ્યાયિત કરે છે.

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

## `@tinacms/astro` સાથે React-મુક્ત Visual Editing

આધુનિક `@tinacms/astro` જૂના React-આધારિત wrappers ને હળવા vanilla-JS bridge અને Astro integration (`@tinacms/astro/integration`) થી બદલે છે. તેથી production બ્લોગ પેજોને React ની જરૂર રહેતી નથી.

## Lock-In વિના ક્રમિક અપનાવવું

દરેક પોસ્ટ YAML frontmatter સાથે માનક `Markdown` હોવાથી તમે આજે તમારા code editor માં લખી શકો છો અને ઇચ્છો ત્યારે TinaCMS સક્રિય કરી શકો છો.
