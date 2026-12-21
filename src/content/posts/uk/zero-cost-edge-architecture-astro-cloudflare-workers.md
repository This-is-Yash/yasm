---
title: "Edge-архітектура з нульовими витратами: розгортання Astro на Cloudflare Workers"
description: "Як налаштувати технічний блог Astro 7 із @astrojs/cloudflare для швидкої доставки на edge, пререндерингу HTML і витрат ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "uk"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 хв"
featured: true
draft: false
---

Більшості особистих технічних блогів не потрібен постійно запущений контейнер або керована база даних. Їм потрібні швидкий глобальний TTFB, передбачувані збірки та відсутність щомісячних рахунків.

Поєднання **Astro** з **Cloudflare Workers** дає швидкість статичного CDN і водночас опційний edge-рантайм, якщо пізніше знадобляться динамічні маршрути.

## Пререндеринг за замовчуванням, SSR лише за потреби

Навіть коли `@astrojs/cloudflare` налаштовано з `output: 'server'`, окремі сторінки контенту можна статично пререндерити під час збірки:

```ts
export const prerender = true;
```

Цей один рядок дозволяє Astro скомпілювати головну сторінку, категорії та статті `Markdown` у статичні ресурси в edge-кеші Cloudflare, залишаючи динамічні маршрути готовими для `workerd`.

## Робота із зображеннями без зайвих прив'язок

Для мінімалістичного блогу з нульовими витратами перехід на `passthrough` позбавляє потреби створювати додаткову прив'язку Cloudflare Images:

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

## Збереження секретів поза репозиторієм

Майбутні ідентифікатори аналітики або токени CMS мають зберігатися у змінних середовища, а не в контролі версій:

- Додайте `.env` і `.dev.vars` у `.gitignore`.
- У `.env.example` документуйте лише несекретні назви змінних.
- Вважайте змінні `PUBLIC_*` видимими у браузері, а токени тримайте на сервері або в CI.

> Добра архітектура починається з того, чого ви вирішили **не** розгортати. Менше рухомих частин означає швидші збірки, меншу затримку та простіше налагодження.
