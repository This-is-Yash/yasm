---
title: "Pourquoi le Zero-JS par défaut l'emporte pour les blogs techniques"
description: "Livrer du HTML en premier rend la lecture instantanée, accessible et robuste—même sur des réseaux limités et du matériel ancien."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "fr"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 min"
featured: true
draft: false
---

Lorsqu'un lecteur ouvre un article technique pour corriger une erreur ou apprendre un concept, il veut une typographie claire, des blocs de code nets et un chargement immédiat—pas un bundle d'hydratation de plusieurs centaines de kilo-octets.

## Le coût de l'hydratation par défaut

Dans de nombreux frameworks SPA, même un simple billet statique envoie :

1. Un runtime complet pour la réconciliation du DOM virtuel.
2. Le contenu de l'article dupliqué dans des charges JSON sérialisées.
3. Du routage côté client pour une simple navigation entre documents.

Pour une documentation ou un blog d'ingénierie, ce JavaScript n'apporte presque rien au lecteur.

## HTML d'abord avec Astro

Astro inverse le comportement par défaut : les composants génèrent du HTML propre lors du build (ou côté serveur), et zéro JavaScript client n'est envoyé sauf demande explicite.

Sur YASM, les seuls scripts clients se limitent à de légères améliorations progressives :

- Ouvrir et fermer le menu mobile.
- Filtrer et rechercher les articles dans l'index.

Tout le reste—navigation, texte, coloration syntaxique et mise en page—fonctionne avec du HTML sémantique et du CSS.

## Une meilleure accessibilité naturellement

Les liens `<a href="...">` standards, les repères sémantiques `<header>`, `<main>`, `<article>`, `<footer>` et la restauration native du défilement fonctionnent de manière fiable au clavier et avec les lecteurs d'écran.
