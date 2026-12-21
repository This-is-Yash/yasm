---
title: "Windows پر قابلِ اعتماد Local-to-Production Workflows کی تشکیل"
description: "کوڈ کو پروڈکشن میں بھیجنے سے پہلے Node.js LTS مطابقت، Git line endings اور سخت build تصدیق کے عملی اقدامات۔"
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "ur"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 منٹ"
featured: false
draft: false
---

بہت سی باریک deployment غلطیاں مقامی Windows مشین اور Linux CI runner کے فرق کے باعث پیش آتی ہیں۔ چند شعوری عادات ان میں سے تقریباً سب کو ختم کر دیتی ہیں۔

## 1. جفت نمبر والی Node.js LTS ریلیز سے مطابقت رکھیں

Astro جیسے فریم ورکس فعال طور پر جفت نمبر والی Node.js ریلیزز (مثلاً v22 اور v24/v26) کی پیروی کرتے ہیں۔ `package.json` میں کم از کم engine حد درج کرنے سے مقامی اور CI دونوں ماحول میں توقعات واضح رہتی ہیں:

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. Line Endings کو متوقع رکھیں

Windows پر Git عموماً `core.autocrlf = true` پر سیٹ ہوتا ہے۔ کراس پلیٹ فارم ٹیموں کے لیے یہ تب تک ٹھیک رہتا ہے جب تک Linux CI کے لیے shell scripts اور config فائلیں صاف LF میں رہیں۔ Staging سے پہلے ہمیشہ `git diff` دیکھیں۔

## 3. مقامی طور پر Production Build کی تصدیق کریں

کامیاب `astro dev` سیشن ہمیشہ صاف `astro build` کی ضمانت نہیں دیتا۔ Static type جانچ، راستوں کی تیاری (`getStaticPaths`) اور adapter bundling صرف production build کے دوران ہی مکمل چلتے ہیں:

1. بڑی ساختی تبدیلیوں کے بعد `npm run build` چلائیں۔
2. تیار کردہ routes اور انتباہات کا جائزہ لیں۔
3. دور دراز برانچ پر بھیجنے سے پہلے مقامی سطح پر پیش نظارہ کریں۔
