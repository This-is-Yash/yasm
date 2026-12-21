---
title: "জটিলতা যোগ করার আগে Architecture Trade-Offs মূল্যায়ন"
description: "একটি ব্যক্তিগত প্ল্যাটফর্মের কখন সত্যিই database, external API বা অতিরিক্ত runtime dependency প্রয়োজন তা নির্ধারণের সহজ checklist।"
pubDate: 2026-11-18
category: "Engineering Notes"
lang: "bn"
translationKey: "reading-architecture-tradeoffs-before-adding-complexity"
tags: ["architecture", "simplicity", "engineering"]
author: "Yash Pathak"
readingTime: "4 মিনিট"
featured: false
draft: false
---

যখনই আপনি কোনো প্রজেক্টে নতুন dependency বা managed service যোগ করেন, তখনই তার সাথে একটি চলমান খরচ যুক্ত হয়: version upgrades, authentication flows, failure modes এবং মানসিক চাপ।

কোনো stack-এ নতুন স্তর যোগ করার আগে নিজেকে তিনটি প্রশ্ন করুন:

## 1. `Git` কি ইতিমধ্যেই Storage-এর সমাধান করছে?

সুগঠিত দীর্ঘ লেখার জন্য—নিবন্ধ, ডকুমেন্টেশন, changelog—`Git`-এ সংরক্ষিত `Markdown` ফাইল আপনাকে বিনামূল্যে branching, diffs, pull request reviews এবং তাৎক্ষণিক backup দেয়। Database তখনই প্রয়োজন হয় যখন পাঠকরা ঘন ঘন পরিবর্তনশীল তথ্য জমা দেন।

## 2. এটি কি Build Time-এ চলতে পারে?

Build-এর সময় category তালিকা তৈরি করা, নিবন্ধ সাজানো এবং code highlight করা প্রতিটি পাঠকের জন্য latency দূর করে। Edge বা server compute কেবল সেই কাজের জন্য রাখুন যা সত্যিই প্রতি-অনুরোধের (per-request) ওপর নির্ভরশীল।

## 3. এই সীমা (Boundary) কি পরিবর্তনযোগ্য?

ভালো abstractions সহজে পরিবর্তন করা যায়। বিষয়বস্তুকে সাধারণ `Markdown`-এ, স্টাইলিংকে পরিষ্কার CSS custom properties-এ এবং analytics বা discussion-কে environment flag-এর পেছনে রাখলে মূল সাইট পুনরায় না লিখেই প্রতিটি স্তর স্বাধীনভাবে উন্নত করা যায়।
