---
title: "தொழில்நுட்ப வலைப்பதிவுகளுக்கு Zero-JS by Default ஏன் சிறந்தது"
description: "HTML-ஐ முதலில் வழங்குவது மெதுவான இணையம் மற்றும் பழைய சாதனங்களிலும் வாசிப்பு அனுபவத்தை உடனடியாகவும் அணுகக்கூடியதாகவும் வைத்திருக்கும்."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "ta"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 நிமிடம்"
featured: true
draft: false
---

வாசகர்கள் ஒரு பிழையைத் தீர்க்கவோ புதிய கருத்தைக் கற்கவோ தொழில்நுட்பக் கட்டுரையைத் திறக்கும்போது, தெளிவான எழுத்துரு, சுத்தமான code blocks மற்றும் உடனடிப் பக்கத் திறப்பை எதிர்பார்க்கிறார்கள்—நூற்றுக்கணக்கான கிலோபைட் client hydration தொகுப்பை அல்ல.

## Default Hydration-இன் செலவு

பல single-page application கட்டமைப்புகளில் ஒரு எளிய static கட்டுரை கூட இவற்றை அனுப்புகிறது:

1. Virtual DOM ஒத்திசைவிற்கான முழு framework runtime.
2. Serialized JSON-க்குள் இரட்டிப்பாகிய கட்டுரை உரை.
3. எளிய பக்க மாற்றத்திற்கான client-side routing குறியீடு.

ஆவணங்கள் அல்லது பொறியியல் வலைப்பதிவிற்கு அந்த JavaScript வாசகருக்குப் பெரிதாக எந்தப் பயனும் தருவதில்லை.

## Astro உடன் HTML-First அணுகுமுறை

Astro இயல்பை மாற்றுகிறது: கூறுகள் build நேரத்தில் (அல்லது server-இல்) சுத்தமான HTML ஆக மாற்றப்படுகின்றன; ஒரு கூறு வெளிப்படையாகக் கேட்டாலன்றி client JavaScript அனுப்பப்படுவதில்லை.

YASM-இல் சிறிய progressive enhancements மட்டுமே client scripts பயன்படுத்துகின்றன:

- மொபைல் வழிசெலுத்தல் பட்டியலைத் திறந்து மூடுதல்.
- கட்டுரைப் பக்கத்தில் தேடல் மற்றும் வகை வடிகட்டல்.

மற்ற அனைத்தும்—வழிசெலுத்தல், உரை, syntax-highlighted குறியீடுகள் மற்றும் responsive வடிவமைப்பு—semantic HTML மற்றும் CSS-இல் எளிதாக இயங்குகின்றன.

## இயல்பான அணுகல்தன்மை (Accessibility)

வழக்கமான `<a href="...">` இணைப்புகள், semantic `<header>`, `<main>`, `<article>`, `<footer>` பகுதிகள் மற்றும் உலாவியின் இயல்பான scroll மீட்டெடுப்பு ஆகியவை screen readers மற்றும் விசைப்பலகை வழிசெலுத்தலுடன் நம்பகமாகச் செயல்படுகின்றன.
