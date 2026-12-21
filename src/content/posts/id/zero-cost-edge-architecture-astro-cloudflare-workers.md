---
title: "Arsitektur Edge Tanpa Biaya: Deploy Astro di Cloudflare Workers"
description: "Cara menyusun blog teknis Astro 7 dengan @astrojs/cloudflare untuk pengiriman edge yang cepat, HTML pra-render, dan biaya infrastruktur ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "id"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 mnt"
featured: true
draft: false
---

Sebagian besar blog teknis pribadi tidak membutuhkan container yang berjalan terus-menerus atau database terkelola. Yang benar-benar dibutuhkan adalah TTFB global yang cepat, build yang terprediksi, dan nol kejutan tagihan bulanan.

Memadukan **Astro** dengan **Cloudflare Workers** memberi Anda kecepatan CDN statis sekaligus runtime edge opsional saat Anda menambahkan fitur dinamis nanti.

## Prerender Secara Default, SSR Hanya Jika Perlu

Saat `@astrojs/cloudflare` dikonfigurasi dengan `output: 'server'`, halaman konten tetap dapat dipra-render secara statis pada waktu build dengan mengekspor:

```ts
export const prerender = true;
```

Satu baris ini membuat Astro mengompilasi halaman utama, kategori, dan artikel `Markdown` menjadi aset statis dari edge cache Cloudflare—sementara rute dinamis tetap siap dijalankan di `workerd`.

## Penanganan Gambar Tanpa Binding Tambahan

Untuk kesederhanaan biaya nol, beralih ke `passthrough` menghindari kebutuhan provisioning binding Cloudflare Images tambahan:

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

## Menjaga Rahasia di Luar Repositori

ID analitik atau token CMS di masa depan harus berada di environment variables, bukan di kontrol versi:

- Abaikan `.env` dan `.dev.vars` di `.gitignore`.
- Dokumentasikan hanya nama variabel non-sensitif di `.env.example`.
- Anggap variabel `PUBLIC_*` terlihat di browser dan simpan token khusus di server atau CI.

> Arsitektur yang baik dimulai dari apa yang Anda pilih untuk **tidak** disediakan. Lebih sedikit komponen berarti build lebih cepat, latensi lebih rendah, dan debugging lebih mudah.
