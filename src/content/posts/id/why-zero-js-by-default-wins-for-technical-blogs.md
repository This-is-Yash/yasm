---
title: "Mengapa Zero-JS Secara Default Unggul untuk Blog Teknis"
description: "Mengirimkan HTML terlebih dahulu menjaga pengalaman membaca tetap instan, mudah diakses, dan tangguh—bahkan di jaringan lambat dan perangkat lama."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "id"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 mnt"
featured: true
draft: false
---

Saat pembaca membuka artikel teknis untuk memperbaiki error atau mempelajari konsep baru, mereka menginginkan tipografi yang jelas, blok kode yang tajam, dan pemuatan halaman seketika—bukan bundel hidrasi ratusan kilobita.

## Biaya Hidrasi Default

Di banyak framework single-page application, artikel blog statis sederhana pun mengirimkan:

1. Runtime framework lengkap untuk rekonsiliasi virtual DOM.
2. Konten artikel yang terduplikasi di dalam payload JSON terserialisasi.
3. Kode routing sisi klien untuk navigasi dokumen sederhana.

Untuk dokumentasi atau blog teknik, JavaScript tersebut hampir tidak melakukan pekerjaan berarti bagi pembaca.

## Pendekatan HTML-First dengan Astro

Astro membalikkan default tersebut: komponen dirender menjadi HTML bersih saat build (atau di server), dan nol JavaScript dikirim ke klien kecuali diminta secara eksplisit.

Untuk YASM, skrip sisi klien hanya digunakan untuk peningkatan progresif kecil:

- Membuka dan menutup menu navigasi seluler.
- Mencari dan memfilter artikel berdasarkan kategori.

Selebihnya—navigasi, teks bacaan, blok kode berpenyorotan sintaks, dan tata letak responsif—bekerja rapi dengan HTML semantik dan CSS.

## Aksesibilitas Lebih Baik Secara Alami

Tautan `<a href="...">` standar, penanda semantik `<header>`, `<main>`, `<article>`, `<footer>`, dan pemulihan gulir bawaan browser bekerja andal dengan pembaca layar serta navigasi keyboard.
