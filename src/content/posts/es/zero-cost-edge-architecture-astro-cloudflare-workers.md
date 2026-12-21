---
title: "Arquitectura Edge sin Costos: Desplegar Astro en Cloudflare Workers"
description: "Cómo estructurar un blog técnico en Astro 7 con @astrojs/cloudflare para entrega edge rápida, HTML prerenderizado y costo de infraestructura de ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "es"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 min"
featured: true
draft: false
---

La mayoría de los blogs técnicos personales no necesitan un contenedor ejecutándose continuamente ni una base de datos administrada. Lo que realmente necesitan es un TTFB global rápido, builds predecibles y cero sorpresas mensuales de infraestructura.

Combinar **Astro** con **Cloudflare Workers** te brinda velocidad de CDN estático y un runtime edge opcional cuando decidas agregar funciones dinámicas más adelante.

## Prerender por defecto, SSR solo cuando hace falta

Cuando `@astrojs/cloudflare` está configurado con `output: 'server'`, cada página de contenido puede prerenderizarse estáticamente en tiempo de compilación exportando:

```ts
export const prerender = true;
```

Esa sola línea permite que Astro compile tu página principal, categorías y artículos Markdown en assets estáticos servidos desde la caché edge de Cloudflare, mientras mantiene rutas dinámicas (como islas de vista previa CMS o futuros endpoints API) listas para ejecutarse en `workerd`.

## Manejo de imágenes sin bindings adicionales

Por defecto, el adaptador de Cloudflare configura transformaciones de imagen mediante un binding de Cloudflare Images. Para un blog técnico minimalista que prioriza la simplicidad a costo cero, usar `passthrough` evita aprovisionar bindings adicionales:

```js
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
});
```

## Mantener los secretos fuera del repositorio

Cualquier identificador de analítica o token de CMS debe vivir en variables de entorno y nunca en el código fuente:

- Mantén `.env` y `.dev.vars` ignorados en `.gitignore`.
- Documenta únicamente nombres de variables no sensibles en `.env.example`.
- Trata las variables `PUBLIC_*` como visibles en el navegador y mantén los tokens estrictamente del lado del servidor o en CI.

> Una buena arquitectura comienza por lo que decides **no** aprovisionar. Menos piezas móviles significan builds más rápidos, menor latencia y depuración más sencilla.
