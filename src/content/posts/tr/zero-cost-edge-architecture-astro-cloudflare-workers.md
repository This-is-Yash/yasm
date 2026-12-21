---
title: "Sıfır Maliyetli Edge Mimarisi: Astro'yu Cloudflare Workers'a Dağıtmak"
description: "Hızlı edge dağıtımı, önceden işlenmiş HTML ve ₹0 altyapı maliyeti için Astro 7 teknik blogunun @astrojs/cloudflare ile nasıl yapılandırılacağı."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "tr"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 dk"
featured: true
draft: false
---

Kişisel teknik blogların çoğu sürekli çalışan bir konteynere veya yönetilen bir veritabanına ihtiyaç duymaz. Gerçekten ihtiyaç duydukları şey hızlı küresel TTFB, öngörülebilir derlemeler ve sıfır aylık fatura sürprizidir.

**Astro**'yu **Cloudflare Workers** ile eşleştirmek, statik CDN hızının yanında daha sonra dinamik özellikler eklemek istediğinizde isteğe bağlı bir edge çalışma zamanı sunar.

## Varsayılan Olarak Prerender, Yalnızca Gerektiğinde SSR

`@astrojs/cloudflare` `output: 'server'` ile yapılandırıldığında bile içerik sayfaları derleme sırasında statik olarak önceden işlenebilir:

```ts
export const prerender = true;
```

Bu tek satır, Astro'nun ana sayfanızı, kategorilerinizi ve `Markdown` makalelerinizi doğrudan Cloudflare edge önbelleğinden sunulan statik varlıklara derlemesini sağlarken dinamik rotaları `workerd` için hazır tutar.

## Ek Bağlamalar Olmadan Görsel Yönetimi

Sıfır maliyetli sadelik için `passthrough` seçeneğine geçmek ek bir Cloudflare Images bağlaması oluşturma gereğini ortadan kaldırır:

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

## Gizli Bilgileri Depo Dışında Tutmak

Gelecekteki analiz kimlikleri veya CMS belirteçleri kaynak kodda değil ortam değişkenlerinde yer almalıdır:

- `.env` ve `.dev.vars` dosyalarını `.gitignore` içinde tutun.
- `.env.example` dosyasında yalnızca hassas olmayan değişken adlarını belgeleyin.
- `PUBLIC_*` değişkenlerini tarayıcıda görünür kabul edin ve belirteçleri sunucu ya da CI ile sınırlı tutun.

> İyi mimari neyi **sağlamamayı** seçtiğinizle başlar. Daha az hareketli parça; daha hızlı derleme, daha düşük gecikme ve daha kolay hata ayıklama demektir.
