---
title: "Edge-архитектура с нулевой стоимостью: деплой Astro в Cloudflare Workers"
description: "Как настроить технический блог на Astro 7 с @astrojs/cloudflare для быстрой доставки на edge, пререндеринга HTML и затрат ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "ru"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 мин"
featured: true
draft: false
---

Большинству личных технических блогов не нужен постоянно работающий контейнер или управляемая база данных. Им нужны быстрый глобальный TTFB, предсказуемые сборки и отсутствие ежемесячных счетов.

Связка **Astro** и **Cloudflare Workers** даёт скорость статического CDN и опциональный edge-рантайм, если позже понадобятся динамические маршруты.

## Пререндер по умолчанию, SSR только при необходимости

Даже при настройке `@astrojs/cloudflare` в режиме `output: 'server'` отдельные страницы контента можно статически пререндерить во время сборки:

```ts
export const prerender = true;
```

Эта единственная строка позволяет Astro собрать главную страницу, категории и статьи `Markdown` в статические файлы для edge-кэша Cloudflare, оставляя динамические маршруты готовыми для `workerd`.

## Работа с изображениями без лишних привязок

Для минималистичного блога с нулевыми затратами параметр `passthrough` избавляет от необходимости настраивать дополнительный binding Cloudflare Images:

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

## Секреты вне репозитория

Будущие идентификаторы аналитики или токены CMS должны храниться в переменных окружения, а не в системе контроля версий:

- Добавьте `.env` и `.dev.vars` в `.gitignore`.
- В `.env.example` указывайте только несекретные имена переменных.
- Считайте переменные `PUBLIC_*` открытыми для браузера, а токены храните только на сервере или в CI.

> Хорошая архитектура начинается с того, от чего вы решили **отказаться**. Меньше подвижных частей — быстрее сборки, ниже задержки и проще отладка.
