---
title: "तांत्रिक ब्लॉगसाठी Zero-JS by Default का जिंकते"
description: "HTML-first वितरणामुळे वाचन अनुभव तत्काळ, सुलभ आणि मजबूत राहतो—धीम्या नेटवर्कवर आणि जुन्या उपकरणांवरही."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "mr"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 मिनिटे"
featured: true
draft: false
---

जेव्हा वाचक एखादी चूक तपासण्यासाठी किंवा नवीन संकल्पना शिकण्यासाठी तांत्रिक लेख उघडतात, तेव्हा त्यांना स्पष्ट टायपोग्राफी, स्वच्छ कोड ब्लॉक्स आणि तत्काळ लोड होणारे पान हवे असते—शेकडो किलोबाईट्सचे client hydration bundle नाही.

## Default Hydration चा खर्च

अनेक single-page application frameworks मध्ये साधा static ब्लॉग लेखही पाठवतो:

1. Virtual DOM जुळवून घेण्यासाठी संपूर्ण framework runtime.
2. Serialized JSON payloads मध्ये पुन्हा भरलेला लेख मजकूर.
3. साध्या पान बदलासाठी client-side routing कोड.

दस्तऐवजीकरण किंवा अभियांत्रिकी ब्लॉगसाठी हा JavaScript वाचकासाठी जवळजवळ कोणतेही उपयुक्त काम करत नाही.

## Astro सोबत HTML-First पद्धत

Astro ही सवय उलट करते: components build time वर (किंवा server वर) स्वच्छ HTML मध्ये render होतात, आणि एखाद्या component ने स्पष्टपणे मागितल्याशिवाय शून्य client JavaScript पाठवले जाते.

YASM मध्ये फक्त लहान progressive enhancements साठी किमान scripts आहेत:

- मोबाइल नेव्हिगेशन मेनू उघडणे व बंद करणे.
- लेख सूचीमध्ये शोध आणि श्रेणी फिल्टर चालवणे.

बाकी सर्व—नेव्हिगेशन, मजकूर, syntax-highlighted कोड आणि responsive मांडणी—semantic HTML आणि CSS वर सहज चालते.

## आपोआप मिळणारी उत्तम Accessibility

मानक `<a href="...">` दुवे, semantic `<header>`, `<main>`, `<article>`, `<footer>` घटक आणि मूळ browser scroll restoration स्क्रीन रीडर्स आणि कीबोर्ड नेव्हिगेशनसोबत विश्वासार्हपणे काम करतात.
