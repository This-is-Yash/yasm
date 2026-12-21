---
title: "Windows par Reliable Local-to-Production Workflows design karna"
description: "Code ko production par push karne se pehle Node.js LTS compatibility, Git line endings aur strict build verification ke practical checks."
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "hi-Latn"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 min read"
featured: false
draft: false
---

Kai subtle deployment failures local Windows machine aur Linux CI runner ke beech ke gap mein hote hain. Kuch deliberate habits unmein se lagbhag sabhi ko khatam kar deti hain.

## 1. Even-Numbered Node.js LTS Versions match karein

Astro jaise frameworks actively even-numbered Node.js releases (jaise v22 aur v24/v26) ko track karte hain. `package.json` mein minimum engine constraint record karne se local terminals aur CI workflows dono ke liye runtime expectations clear ho jaati hain:

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. Line Endings ko Predictable rakhein

Windows par Git aksar `core.autocrlf = true` par default hota hai. Yeh cross-platform teams ke liye accha kaam karta hai, basharte repo mein shell scripts aur config files Linux CI mein clean LF rahein. Staging se pehle hamesha `git diff` check karein taaki generated tooling ne unrelated files na badli hon.

## 3. Production Build ko Locally Verify karein

Ek passing `astro dev` session hamesha clean `astro build` ki guarantee nahi deta. Static type checks, route generation (`getStaticPaths`), aur adapter bundling sirf production build ke dauraan poori tarah execute hote hain:

1. Bade structural changes ke baad `npm run build` chalayein.
2. Generated output routes aur warnings ko inspect karein.
3. Remote branches par push karne se pehle built bundle ko locally preview karein.
