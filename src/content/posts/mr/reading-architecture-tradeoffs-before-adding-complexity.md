---
title: "गुंतागुंत वाढवण्यापूर्वी Architecture Trade-Offs चे मूल्यांकन"
description: "वैयक्तिक प्लॅटफॉर्मला खरोखर database, external API किंवा अतिरिक्त runtime dependency कधी लागते हे ठरवण्यासाठी सोपी यादी."
pubDate: 2026-11-18
category: "Engineering Notes"
lang: "mr"
translationKey: "reading-architecture-tradeoffs-before-adding-complexity"
tags: ["architecture", "simplicity", "engineering"]
author: "Yash Pathak"
readingTime: "4 मिनिटे"
featured: false
draft: false
---

जेव्हा तुम्ही प्रकल्पात नवीन dependency किंवा managed service जोडता, तेव्हा त्यासोबत सततचा भार येतो: version upgrades, authentication flows, failure modes आणि मानसिक गुंतागुंत.

stack मध्ये नवीन थर जोडण्यापूर्वी स्वतःला तीन प्रश्न विचारा:

## 1. `Git` आधीच Storage चा प्रश्न सोडवते का?

सुसंगत दीर्घ लेखनासाठी—लेख, documentation, changelogs—`Git` मध्ये ठेवलेल्या `Markdown` फाइल्स तुम्हाला मोफत branching, diffs, pull request reviews आणि तत्काळ backup देतात. जेव्हा वाचक सतत बदलणारा डेटा पाठवतात तेव्हाच database आवश्यक ठरते.

## 2. हे काम Build Time वर होऊ शकते का?

Build दरम्यान category यादी तयार करणे, लेख क्रमवारी लावणे आणि code highlight करणे प्रत्येक वाचकासाठी latency संपवते. Edge किंवा server compute फक्त अशा कामासाठी वापरा जे खरोखर प्रत्येक request नुसार बदलते.

## 3. ही सीमा (Boundary) बदलता येण्यासारखी आहे का?

चांगले abstractions बदलण्यास सोपे असतात. मजकूर मानक `Markdown` मध्ये, शैली स्वच्छ CSS गुणधर्मांमध्ये आणि analytics किंवा discussion एका environment flag मागे ठेवल्यास संपूर्ण साइट पुन्हा न लिहिता प्रत्येक थर स्वतंत्रपणे विकसित करता येतो.
