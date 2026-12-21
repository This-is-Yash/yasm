---
title: "Windows वर विश्वसनीय Local-to-Production Workflows तयार करणे"
description: "कोड production मध्ये पाठवण्यापूर्वी Node.js LTS सुसंगतता, Git line endings आणि काटेकोर build पडताळणीसाठी व्यावहारिक तपासण्या."
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "mr"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 मिनिटे"
featured: false
draft: false
---

अनेक सूक्ष्म deployment त्रुटी स्थानिक Windows संगणक आणि Linux CI runner यांच्यातील फरकामुळे घडतात. काही जाणीवपूर्वक सवयी यापैकी जवळपास सर्व समस्या दूर करतात.

## 1. सम-संख्या असलेल्या Node.js LTS आवृत्त्या जुळवा

Astro सारखे frameworks सक्रियपणे सम-संख्या असलेल्या Node.js आवृत्त्यांना (जसे v22 आणि v24/v26) समर्थन देतात. `package.json` मध्ये किमान engine अट नोंदवल्याने स्थानिक आणि CI दोन्ही ठिकाणी अपेक्षा स्पष्ट राहतात:

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. Line Endings अंदाजानुसार ठेवा

Windows वर Git बहुतेक वेळा `core.autocrlf = true` वापरते. Linux CI साठी shell scripts आणि config फाइल्स स्वच्छ LF राहिल्यास cross-platform संघांसाठी हे चांगले चालते. Staging पूर्वी नेहमी `git diff` तपासा.

## 3. Production Build स्थानिक पातळीवर तपासा

`astro dev` यशस्वीरित्या चालणे नेहमी स्वच्छ `astro build` ची हमी देत नाही. Static type तपासणी, मार्ग निर्मिती (`getStaticPaths`) आणि adapter bundling केवळ production build दरम्यान पूर्णपणे चालतात:

1. मोठ्या संरचनात्मक बदलांनंतर `npm run build` चालवा.
2. तयार झालेले routes आणि इशारे तपासा.
3. Remote branch वर पाठवण्यापूर्वी तयार bundle स्थानिक पातळीवर तपासून पहा.
