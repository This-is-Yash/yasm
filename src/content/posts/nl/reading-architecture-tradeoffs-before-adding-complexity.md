---
title: "Architectuurafwegingen maken voordat je complexiteit toevoegt"
description: "Een eenvoudige checklist om te bepalen wanneer een persoonlijk platform echt een database, externe API of extra runtime-afhankelijkheid nodig heeft."
pubDate: 2026-11-18
category: "Engineering Notes"
lang: "nl"
translationKey: "reading-architecture-tradeoffs-before-adding-complexity"
tags: ["architecture", "simplicity", "engineering"]
author: "Yash Pathak"
readingTime: "4 min"
featured: false
draft: false
---

Elke afhankelijkheid of beheerde dienst die je aan een project toevoegt brengt doorlopende kosten met zich mee: versie-updates, authenticatie, faalmodi en mentale belasting.

Stel jezelf drie vragen voordat je een nieuwe laag toevoegt:

## 1. Lost `Git` opslag al op?

Voor gestructureerde teksten—artikelen, documentatie, changelogs—bieden `Markdown`-bestanden in `Git` gratis branches, diffs, reviews en directe back-ups. Een database is pas nodig wanneer lezers vaak veranderlijke gegevens insturen.

## 2. Kan dit tijdens `Build Time`?

Categorieën berekenen, artikelen sorteren en code markeren tijdens de build neemt vertraging voor elke bezoeker weg. Bewaar edge- of servercompute voor werk dat echt per verzoek verschilt.

## 3. Is deze grens omkeerbaar?

Goede abstracties blijven eenvoudig te vervangen. Door inhoud in standaard `Markdown` te houden, styling in CSS-variabelen en analyse of discussie achter omgevingsvariabelen, kun je elke laag los doorontwikkelen.
