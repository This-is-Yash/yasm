---
title: "Perché Zero-JS di default vince per i blog tecnici"
description: "Consegnare prima l'HTML mantiene la lettura istantanea, accessibile e resiliente—anche su reti lente e dispositivi datati."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "it"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 min"
featured: true
draft: false
---

Quando un lettore apre un articolo tecnico per risolvere un errore o imparare un concetto nuovo, desidera tipografia chiara, blocchi di codice nitidi e caricamento immediato—non un bundle di hydration da centinaia di kilobyte.

## Il costo dell'hydration predefinita

In molti framework single-page application, persino un semplice post statico invia:

1. Un intero runtime del framework per riconciliare il virtual DOM.
2. Contenuto dell'articolo duplicato dentro payload JSON serializzati.
3. Codice di routing lato client per una semplice navigazione tra documenti.

Per una documentazione o un blog di ingegneria, quel JavaScript non svolge quasi nessun lavoro utile per il lettore.

## HTML-first con Astro

Astro ribalta il comportamento predefinito: i componenti generano HTML pulito durante la build (o sul server) e zero JavaScript client viene inviato se non richiesto esplicitamente.

Su YASM gli unici script client riguardano piccoli miglioramenti progressivi:

- Aprire e chiudere il menu di navigazione mobile.
- Cercare e filtrare gli articoli per categoria.

Tutto il resto—navigazione, testo, codice evidenziato e layout responsive—funziona in modo pulito con HTML semantico e CSS.

## Accessibilità migliore come effetto naturale

I normali link `<a href="...">`, i landmark semantici `<header>`, `<main>`, `<article>`, `<footer>` e il ripristino nativo dello scorrimento funzionano in modo affidabile con screen reader e tastiera.
