---
title: "Warum Zero-JS als Standard für Technik-Blogs gewinnt"
description: "HTML zuerst auszuliefern hält das Leseerlebnis sofort verfügbar, barrierearm und robust—auch in langsamen Netzen."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "de"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 Min."
featured: true
draft: false
---

Wenn Leser einen Technikartikel öffnen, um einen Fehler zu beheben oder ein Konzept zu verstehen, erwarten sie klare Typografie, saubere Codeblöcke und sofortiges Laden—kein Hunderte Kilobyte großes Hydration-Bundle.

## Die Kosten standardmäßiger Hydration

In vielen Single-Page-Application-Frameworks verschickt selbst ein statischer Blogbeitrag:

1. Eine komplette Framework-Runtime für das Virtual DOM.
2. Doppelten Artikelinhalt in serialisierten JSON-Payloads.
3. Client-seitigen Routing-Code für einfache Dokumentnavigation.

Für Dokumentation oder ein Engineering-Blog leistet dieses JavaScript kaum sinnvolle Arbeit für Lesende.

## HTML-First mit Astro

Astro dreht den Standard um: Komponenten rendern beim Build (oder auf dem Server) zu sauberem HTML, und es wird null Client-JavaScript ausgeliefert, sofern eine Komponente es nicht ausdrücklich anfordert.

Bei YASM beschränkt sich Client-JavaScript auf kleine progressive Verbesserungen:

- Öffnen und Schließen des mobilen Navigationsmenüs.
- Suchen und Filtern nach Kategorie auf der Artikelseite.

Alles andere—Navigation, Fließtext, Syntax-Highlighting und responsives Layout—funktioniert rein mit semantischem HTML und CSS.

## Bessere Barrierefreiheit als Nebeneffekt

Standard-Links `<a href="...">`, semantische Landmarks `<header>`, `<main>`, `<article>`, `<footer>` und native Scroll-Wiederherstellung funktionieren zuverlässig mit Screenreadern und Tastaturnavigation.
