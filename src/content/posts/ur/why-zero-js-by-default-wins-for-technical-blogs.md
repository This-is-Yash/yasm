---
title: "تکنیکی بلاگز کے لیے Zero-JS by Default کیوں جیتتا ہے"
description: "HTML کو ترجیح دینے سے سست نیٹ ورکس اور پرانے آلات پر بھی مطالعہ فوری، قابلِ رسائی اور مضبوط رہتا ہے۔"
pubDate: 2026-12-08
category: "Web Architecture"
lang: "ur"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 منٹ"
featured: true
draft: false
---

جب قارئین کسی غلطی کو درست کرنے یا نیا تصور سیکھنے کے لیے تکنیکی مضمون کھولتے ہیں، تو انہیں واضح ٹائپوگرافی، صاف code blocks اور فوری لوڈنگ چاہیے ہوتی ہے—نہ کہ سینکڑوں کلو بائٹس کا client hydration بنڈل۔

## Default Hydration کی لاگت

بہت سے single-page application فریم ورکس میں ایک سادہ static بلاگ پوسٹ بھی بھیجتی ہے:

1. Virtual DOM کی مطابقت کے لیے پورا framework runtime۔
2. Serialized JSON payloads کے اندر دہرایا گیا مضمون کا متن۔
3. سادہ صفحہ بندی کے لیے client-side routing کوڈ۔

دستاویزات یا انجینئرنگ بلاگ کے لیے یہ JavaScript قاری کے لیے تقریباً کوئی ضروری کام نہیں کرتا۔

## Astro کے ساتھ HTML-First انداز

Astro اس اصول کو الٹ دیتا ہے: components build time (یا server) پر صاف HTML میں render ہوتے ہیں، اور جب تک کوئی component واضح طور پر نہ مانگے، صفر client JavaScript بھیجا جاتا ہے۔

YASM میں صرف چھوٹی progressive enhancements کے لیے مختصر scripts ہیں:

- موبائل نیویگیشن مینو کو کھولنا اور بند کرنا۔
- مضامین کے صفحے پر تلاش اور زمرہ فلٹر چلانا۔

باقی سب—نیویگیشن، تحریر، syntax-highlighted کوڈ اور responsive ڈیزائن—semantic HTML اور CSS کے ساتھ بخوبی کام کرتا ہے۔

## فطری طور پر بہتر Accessibility

معیاری `<a href="...">` لنکس، semantic `<header>`، `<main>`، `<article>`، `<footer>` علامات اور براؤزر کی اصل scroll بحالی screen readers اور کی بورڈ نیویگیشن کے ساتھ معتبر طور پر کام کرتے ہیں۔
