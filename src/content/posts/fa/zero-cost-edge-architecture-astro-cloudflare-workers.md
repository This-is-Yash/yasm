---
title: "معماری Edge بدون هزینه: استقرار Astro روی Cloudflare Workers"
description: "چگونه یک وبلاگ فنی Astro 7 را با @astrojs/cloudflare برای تحویل سریع لبه، HTML پیش‌رندر شده و هزینه زیرساخت ₹0 ساختاردهی کنیم."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "fa"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "۶ دقیقه"
featured: true
draft: false
---

بیشتر وبلاگ‌های فنی شخصی به کانتینر همیشه روشن یا پایگاه داده مدیریت‌شده نیازی ندارند. آنچه واقعاً لازم دارند TTFB سریع جهانی، بیلدهای قابل پیش‌بینی و نبود غافلگیری در هزینه ماهانه است.

ترکیب **Astro** با **Cloudflare Workers** هم سرعت CDN ایستا را فراهم می‌کند و هم یک محیط اجرای اختیاری در لبه برای افزودن قابلیت‌های پویا در آینده.

## پیش‌رندر به‌صورت پیش‌فرض، SSR فقط در صورت نیاز

حتی وقتی `@astrojs/cloudflare` با `output: 'server'` پیکربندی شده باشد، صفحات محتوایی همچنان می‌توانند در زمان ساخت به‌صورت ایستا پیش‌رندر شوند:

```ts
export const prerender = true;
```

همین یک خط باعث می‌شود Astro صفحه اصلی، دسته‌بندی‌ها و مقالات `Markdown` را به فایل‌های ایستا برای کش لبه Cloudflare تبدیل کند—در حالی که مسیرهای پویا برای اجرا در `workerd` آماده می‌مانند.

## مدیریت تصویر بدون بایندینگ اضافی

برای وبلاگ مینیمال با هزینه صفر، استفاده از `passthrough` نیاز به تعریف بایندینگ اضافی Cloudflare Images را برطرف می‌کند:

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

## نگه داشتن اسرار خارج از مخزن

شناسه‌های تحلیل یا توکن‌های CMS آینده باید در متغیرهای محیطی قرار گیرند نه در کنترل نسخه:

- فایل‌های `.env` و `.dev.vars` را در `.gitignore` نگه دارید.
- در `.env.example` فقط نام متغیرهای غیرحساس را مستند کنید.
- متغیرهای `PUBLIC_*` را قابل مشاهده در مرورگر در نظر بگیرید و توکن‌ها را محدود به سرور یا CI نگه دارید.

> معماری خوب با چیزهایی شروع می‌شود که تصمیم می‌گیرید **ایجاد نکنید**. اجزای کمتر یعنی بیلد سریع‌تر، تأخیر کمتر و خطایابی ساده‌تر.
