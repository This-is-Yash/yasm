---
title: "Windows-இல் நம்பகமான Local-to-Production Workflows வடிவமைத்தல்"
description: "குறியீட்டை production-க்கு அனுப்பும் முன் Node.js LTS பொருத்தம், Git line endings மற்றும் கடுமையான build சரிபார்ப்புக்கான நடைமுறை வழிகள்."
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "ta"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 நிமிடம்"
featured: false
draft: false
---

பல நுட்பமான deployment பிழைகள் உள்ளூர் Windows கணினிக்கும் Linux CI runner-க்கும் இடையிலான வேறுபாட்டால் ஏற்படுகின்றன. சில கவனமான பழக்கங்கள் அவற்றில் பெரும்பாலானவற்றை நீக்கிவிடும்.

## 1. இரட்டை எண் Node.js LTS பதிப்புகளைப் பொருத்துங்கள்

Astro போன்ற கட்டமைப்புகள் இரட்டை எண் Node.js வெளியீடுகளை (v22 மற்றும் v24/v26 போன்றவை) பின்பற்றுகின்றன. `package.json`-இல் குறைந்தபட்ச வரம்பைக் குறிப்பிடுவது உள்ளூர் மற்றும் CI எதிர்பார்ப்புகளைத் தெளிவாக்கும்:

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. Line Endings-ஐ நிலையாக வைத்திருங்கள்

Windows-இல் Git பொதுவாக `core.autocrlf = true` இல் இருக்கும். Linux CI-க்கான shell scripts மற்றும் config கோப்புகள் சுத்தமான LF வடிவில் இருந்தால் இது நன்றாக வேலை செய்யும். Staging முன் எப்போதும் `git diff` பார்க்கவும்.

## 3. Production Build-ஐ உள்ளூரில் சரிபார்க்கவும்

`astro dev` இயங்குவது எப்போதும் பிழையற்ற `astro build`-க்கு உத்தரவாதம் தராது. Static type சோதனைகள், route உருவாக்கம் (`getStaticPaths`) மற்றும் adapter bundling production build போது மட்டுமே முழுமையாக இயங்கும்:

1. பெரிய மாற்றங்களுக்குப் பிறகு `npm run build` இயக்கவும்.
2. உருவான routes மற்றும் எச்சரிக்கைகளைச் சரிபார்க்கவும்.
3. Remote branch-க்கு அனுப்பும் முன் உள்ளூரில் முன்னோட்டம் பார்க்கவும்.
