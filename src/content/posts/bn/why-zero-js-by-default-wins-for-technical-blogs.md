---
title: "টেকনিক্যাল ব্লগের জন্য Zero-JS by Default কেন জিতে যায়"
description: "HTML-first পরিবেশন পড়ার অভিজ্ঞতাকে তাৎক্ষণিক, সহজলভ্য এবং নির্ভরযোগ্য রাখে—ধীর নেটওয়ার্ক ও পুরনো ডিভাইসেও।"
pubDate: 2026-12-08
category: "Web Architecture"
lang: "bn"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 মিনিট"
featured: true
draft: false
---

যখন পাঠকরা কোনো ত্রুটি debug করতে বা নতুন ধারণা শিখতে টেকনিক্যাল নিবন্ধ খোলেন, তখন তারা স্পষ্ট typography, পরিষ্কার code blocks এবং তাৎক্ষণিক পেজ লোড চান—কয়েকশো কিলোবাইটের client hydration bundle নয়।

## Default Hydration-এর খরচ

অনেক single-page application framework-এ একটি সাধারণ static ব্লগ পোস্টও পাঠায়:

1. Virtual DOM সমন্বয়ের জন্য পুরো framework runtime।
2. Serialized JSON payloads-এর ভেতরে পুনরাবৃত্ত নিবন্ধের লেখা।
3. সাধারণ ডকুমেন্ট নেভিগেশনের জন্য client-side routing কোড।

ডকুমেন্টেশন বা ইঞ্জিনিয়ারিং ব্লগের জন্য এই JavaScript ব্যবহারকারীর তেমন কোনো কাজে লাগে না।

## Astro-র সাথে HTML-First পদ্ধতি

Astro ডিফল্টটি উল্টে দেয়: components build time-এ (অথবা server-এ) পরিষ্কার HTML হিসেবে রেন্ডার হয়, এবং কোনো component স্পষ্টভাবে না চাইলে শূন্য client JavaScript পাঠানো হয়।

YASM-এ শুধু ছোট progressive enhancements-এর জন্য ন্যূনতম স্ক্রিপ্ট রয়েছে:

- মোবাইল নেভিগেশন মেনু খোলা ও বন্ধ করা।
- নিবন্ধের তালিকায় অনুসন্ধান ও বিভাগ ফিল্টার চালানো।

বাকি সব—নেভিগেশন, লেখা, syntax-highlighted কোড এবং responsive লেআউট—semantic HTML ও CSS-এ নির্বিঘ্নে চলে।

## স্বাভাবিক ফল হিসেবে উন্নত Accessibility

সাধারণ `<a href="...">` লিংক, semantic `<header>`, `<main>`, `<article>`, `<footer>` ল্যান্ডমার্ক এবং ব্রাউজারের native scroll restoration স্ক্রিন রিডার ও কীবোর্ড নেভিগেশনের সাথে নির্ভরযোগ্যভাবে কাজ করে।
