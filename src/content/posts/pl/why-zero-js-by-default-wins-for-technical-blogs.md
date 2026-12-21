---
title: "Dlaczego Zero-JS domyślnie wygrywa na blogach technicznych"
description: "Dostarczanie najpierw HTML zapewnia natychmiastowe, dostępne i odporne czytanie—nawet w wolnych sieciach i na starszym sprzęcie."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "pl"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 min"
featured: true
draft: false
---

Gdy czytelnicy otwierają artykuł techniczny, aby naprawić błąd lub poznać nową koncepcję, chcą czytelnej typografii, wyraźnych bloków kodu i natychmiastowego ładowania—a nie paczki hydracji o rozmiarze setek kilobajtów.

## Koszt domyślnej hydracji

W wielu frameworkach SPA nawet statyczny wpis blogowy wysyła:

1. Cały runtime frameworka do obsługi virtual DOM.
2. Zduplikowaną treść artykułu w zserializowanych obiektach JSON.
3. Kod routingu po stronie klienta do zwykłego przechodzenia między stronami.

W przypadku dokumentacji lub bloga inżynierskiego ten JavaScript niemal nic użytecznego nie robi.

## HTML-First z Astro

Astro odwraca domyślne podejście: komponenty renderują się podczas budowania (lub na serwerze) do czystego HTML, a do klienta nie trafia żaden JavaScript, chyba że komponent wyraźnie go wymaga.

W YASM drobne skrypty ograniczają się do lekkich ulepszeń progresywnych:

- Przełączanie mobilnego menu nawigacji.
- Wyszukiwanie i filtrowanie kategorii na liście artykułów.

Cała reszta—nawigacja, tekst, podświetlanie składni i responsywny układ—działa wyłącznie na semantycznym HTML i CSS.

## Lepsza dostępność jako naturalny efekt

Zwykłe linki `<a href="...">`, semantyczne znaczniki `<header>`, `<main>`, `<article>`, `<footer>` oraz natywne przywracanie przewijania niezawodnie współpracują z czytnikami ekranu i klawiaturą.
