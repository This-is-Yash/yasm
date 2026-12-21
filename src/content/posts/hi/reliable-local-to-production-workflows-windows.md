---
title: "Windows पर विश्वसनीय Local-to-Production Workflows तैयार करना"
description: "Production में कोड भेजने से पहले Node.js LTS संगतता, Git line endings और सख्त build सत्यापन के व्यावहारिक उपाय।"
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "hi"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 मिनट"
featured: false
draft: false
---

कई सूक्ष्म deployment त्रुटियाँ स्थानीय Windows मशीन और Linux CI runner के बीच के अंतर के कारण होती हैं। कुछ सुनियोजित आदतें इनमें से लगभग सभी समस्याओं को समाप्त कर देती हैं।

## 1. सम-संख्या वाले Node.js LTS संस्करणों से मेल रखें

Astro जैसे frameworks सक्रिय रूप से सम-संख्या (even-numbered) वाले Node.js releases (जैसे v22 और v24/v26) का समर्थन करते हैं। `package.json` में न्यूनतम engine सीमा दर्ज करने से स्थानीय टर्मिनल और CI pipelines दोनों के लिए अपेक्षाएँ स्पष्ट रहती हैं:

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. Line Endings को अनुमानित रखें

Windows पर Git सामान्यतः `core.autocrlf = true` पर सेट रहता है। यह क्रॉस-प्लेटफ़ॉर्म टीमों के लिए उपयुक्त है, बशर्ते repo में shell scripts और config फ़ाइलें Linux CI के लिए साफ़ LF स्वरूप में रहें। Staging से पहले हमेशा `git diff` अवश्य जाँचें।

## 3. Production Build को स्थानीय स्तर पर सत्यापित करें

केवल `astro dev` का सफलतापूर्वक चलना हमेशा साफ़ `astro build` की गारंटी नहीं देता। Static type जांच, route निर्माण (`getStaticPaths`), और adapter bundling केवल production build के दौरान ही पूरी तरह चलते हैं:

1. बड़े संरचनात्मक बदलावों के बाद `npm run build` चलाएँ।
2. निर्मित routes और चेतावनियों का निरीक्षण करें।
3. Remote branch पर भेजने से पहले तैयार bundle का स्थानीय परीक्षण करें।
