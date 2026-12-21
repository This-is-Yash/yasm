---
title: "Por qué Zero-JS por defecto gana en los blogs técnicos"
description: "Entregar HTML primero mantiene la experiencia de lectura instantánea, accesible y resistente, incluso en redes limitadas y hardware antiguo."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "es"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 min"
featured: true
draft: false
---

Cuando un lector abre un artículo técnico para depurar un error o aprender un concepto nuevo, busca tipografía clara, bloques de código nítidos y carga inmediata—no un paquete de hidratación de cientos de kilobytes.

## El costo de la hidratación por defecto

En muchos frameworks de aplicaciones de una sola página, incluso una entrada de blog estática envía:

1. Todo un runtime de framework para reconciliar el DOM virtual.
2. Contenido del artículo duplicado dentro de payloads JSON serializados.
3. Código de enrutamiento en el cliente para navegación simple entre documentos.

Para una documentación o blog de ingeniería, ese JavaScript prácticamente no aporta valor al lector.

## HTML primero con Astro

Astro invierte el valor por defecto: los componentes se renderizan en HTML limpio en tiempo de compilación (o en el servidor), y no se envía JavaScript al cliente a menos que un componente lo solicite explícitamente.

En YASM, los únicos scripts en el cliente se limitan a mejoras progresivas mínimas:

- Alternar el menú de navegación móvil.
- Filtrar artículos por categoría y búsqueda en la página de archivo.

Todo lo demás—navegación, texto, bloques de código resaltados y diseño adaptable—funciona limpiamente con HTML semántico y CSS.

## Mejor accesibilidad como resultado natural

Los enlaces estándar `<a href="...">`, los puntos de referencia semánticos `<header>`, `<main>`, `<article>` y `<footer>`, y la restauración nativa del desplazamiento funcionan de forma fiable con lectores de pantalla y teclado sin trucos complejos de gestión de foco.
