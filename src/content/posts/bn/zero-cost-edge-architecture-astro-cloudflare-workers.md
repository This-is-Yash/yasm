---
title: "শূন্য-খরচের Edge Architecture: Cloudflare Workers-এ Astro Deploy"
description: "দ্রুত edge delivery, prerendered HTML এবং ₹0 infrastructure খরচের জন্য Astro 7 টেকনিক্যাল ব্লগকে @astrojs/cloudflare-এর সাথে সাজানোর উপায়।"
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "bn"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 মিনিট"
featured: true
draft: false
---

অধিকাংশ ব্যক্তিগত টেকনিক্যাল ব্লগের জন্য সারাক্ষণ চলা container বা managed database-এর প্রয়োজন হয় না। আসল প্রয়োজন হলো দ্রুত গ্লোবাল TTFB, নির্ভরযোগ্য builds এবং শূন্য মাসিক বিল।

**Astro**-কে **Cloudflare Workers**-এর সাথে যুক্ত করলে আপনি static CDN গতির পাশাপাশি ভবিষ্যতে dynamic ফিচার যোগ করার জন্য একটি ঐচ্ছিক edge runtime-ও পান।

## ডিফল্টভাবে Prerender, প্রয়োজনে SSR

`@astrojs/cloudflare` যখন `output: 'server'` দিয়ে কনফিগার করা থাকে, তখনও প্রতিটি কন্টেন্ট পেজ build time-এ statically prerender করা যায়:

```ts
export const prerender = true;
```

এই এক লাইনেই Astro আপনার homepage, category পেজ এবং `Markdown` নিবন্ধগুলোকে Cloudflare-এর edge cache থেকে পরিবেশনযোগ্য static assets-এ রূপান্তর করে—আর dynamic routes `workerd`-এ চলার জন্য প্রস্তুত থাকে।

## অতিরিক্ত Bindings ছাড়া Image Handling

শূন্য-খরচের সরলতার জন্য `passthrough` ব্যবহার করলে আলাদা Cloudflare Images binding-এর প্রয়োজন পড়ে না:

```js
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
});
```

## Repository থেকে Secrets দূরে রাখা

ভবিষ্যতের analytics IDs বা CMS tokens source control-এ নয়, environment variables-এ রাখা উচিত:

- `.env` এবং `.dev.vars` ফাইল `.gitignore`-এ রাখুন।
- `.env.example`-এ শুধু অ-সংবেদনশীল ভ্যারিয়েবল নাম উল্লেখ করুন।
- `PUBLIC_*` ভ্যারিয়েবলগুলো ব্রাউজারে দৃশ্যমান হিসেবে ধরে নিন এবং টোকেনগুলো server বা CI-তে সীমাবদ্ধ রাখুন।

> ভালো architecture শুরু হয় আপনি কী **না** নেওয়ার সিদ্ধান্ত নেন তা দিয়ে। কম অংশ মানেই দ্রুত build, কম latency এবং সহজ debugging।
