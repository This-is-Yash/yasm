---
title: "Waarom Zero-JS als standaard wint voor technische blogs"
description: "HTML eerst leveren houdt de leeservaring direct, toegankelijk en veerkrachtig—zelfs op trage netwerken en oudere apparaten."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "nl"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 min"
featured: true
draft: false
---

Wanneer lezers een technisch artikel openen om een fout op te lossen of een nieuw concept te leren, willen ze heldere typografie, scherpe codeblokken en directe laadtijd—geen hydration-bundel van honderden kilobytes.

## De kosten van standaard hydration

In veel single-page application frameworks verstuurt zelfs een statisch blogartikel:

1. Een volledige framework-runtime voor virtual DOM-reconciliatie.
2. Dubbele artikelinhoud in geserialiseerde JSON-payloads.
3. Client-side routingcode voor eenvoudige navigatie tussen documenten.

Voor documentatie of een engineering-blog doet dat JavaScript vrijwel niets nuttigs voor de lezer.

## HTML-first met Astro

Astro draait de standaard om: componenten renderen tijdens de build (of op de server) naar schone HTML en er wordt nul client-JavaScript verzonden tenzij een component daar expliciet om vraagt.

Voor YASM zijn kleine client-side scripts beperkt tot subtiele progressieve verbeteringen:

- Het mobiele navigatiemenu openen en sluiten.
- Zoeken en filteren op categorie op de artikelenpagina.

Al het andere—navigatie, tekst, syntax-highlighted codeblokken en responsieve indeling—werkt schoon met semantische HTML en CSS.

## Betere toegankelijkheid als bijproduct

Standaard `<a href="...">`-links, semantische `<header>`-, `<main>`-, `<article>`- en `<footer>`-landmarks en native scrollherstel werken betrouwbaar met schermlezers en toetsenbordnavigatie.
