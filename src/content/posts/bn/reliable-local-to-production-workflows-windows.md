---
title: "Windows-এ নির্ভরযোগ্য Local-to-Production ওয়ার্কফ্লো তৈরি করা"
description: "কোড প্রোডাকশনে পাঠানোর আগে Node.js LTS সামঞ্জস্য, Git line endings এবং কঠোর build যাচাইয়ের ব্যবহারিক নিয়ম।"
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "bn"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 মিনিট"
featured: false
draft: false
---

অনেক সূক্ষ্ম deployment ত্রুটি স্থানীয় Windows মেশিন এবং Linux CI runner-এর পার্থক্যের কারণে ঘটে। কয়েকটি সচেতন অভ্যাস প্রায় সবকটিই দূর করে।

## 1. জোড়-সংখ্যার Node.js LTS সংস্করণের সাথে মিল রাখুন

Astro-র মতো ফ্রেমওয়ার্ক সক্রিয়ভাবে জোড়-সংখ্যার Node.js রিলিজ (যেমন v22 ও v24/v26) অনুসরণ করে। `package.json`-এ ন্যূনতম engine সীমা লিখলে স্থানীয় ও CI উভয় পরিবেশের প্রত্যাশা স্পষ্ট থাকে:

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. Line Endings অনুমেয় রাখুন

Windows-এ Git সাধারণত `core.autocrlf = true`-তে থাকে। ক্রস-প্ল্যাটফর্ম টিমের জন্য এটি ভালো কাজ করে, তবে Linux CI-এর জন্য shell scripts ও config ফাইল পরিষ্কার LF থাকা উচিত। Staging-এর আগে সর্বদা `git diff` দেখুন।

## 3. স্থানীয়ভাবে Production Build যাচাই করুন

`astro dev` সঠিকভাবে চলা সবসময় পরিষ্কার `astro build`-এর নিশ্চয়তা দেয় না। Static type পরীক্ষা, রুট তৈরি (`getStaticPaths`) এবং adapter bundling কেবল production build-এই সম্পূর্ণ চলে:

1. বড় কাঠামোগত পরিবর্তনের পর `npm run build` চালান।
2. উৎপন্ন আউটপুট রুট ও সতর্কতা পরীক্ষা করুন।
3. রিমোট ব্রাঞ্চে পাঠানোর আগে তৈরি বান্ডেল স্থানীয়ভাবে প্রিভিউ করুন।
