---
title: "Merancang Alur Kerja Local-to-Production yang Andal di Windows"
description: "Pemeriksaan praktis untuk kompatibilitas Node.js LTS, line endings Git, dan verifikasi build ketat sebelum mengirim kode ke produksi."
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "id"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 mnt"
featured: false
draft: false
---

Banyak kegagalan deployment yang halus terjadi di celah antara mesin Windows lokal dan runner Linux CI. Beberapa kebiasaan yang terarah dapat menghilangkan hampir semuanya.

## 1. Cocokkan Versi Node.js LTS Bernomor Genap

Framework seperti Astro aktif mengikuti rilis Node.js bernomor genap (seperti v22 dan v24/v26). Mencatat batas minimum di `package.json` memperjelas ekspektasi bagi terminal lokal maupun CI:

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. Jaga Line Endings Tetap Konsisten

Di Windows, Git umumnya memakai `core.autocrlf = true`. Ini bekerja baik bagi tim lintas platform selama skrip shell dan berkas konfigurasi tetap menggunakan LF bersih di Linux CI. Selalu periksa `git diff` sebelum staging.

## 3. Verifikasi Build Produksi Secara Lokal

Sesi `astro dev` yang berjalan mulus tidak selalu menjamin `astro build` bersih. Pemeriksaan tipe statis, pembuatan rute (`getStaticPaths`), dan bundling adapter hanya berjalan penuh saat build produksi:

1. Jalankan `npm run build` setelah perubahan struktur besar.
2. Periksa rute keluaran dan peringatan yang dihasilkan.
3. Pratinjau bundel secara lokal sebelum melakukan push ke branch jarak jauh.
