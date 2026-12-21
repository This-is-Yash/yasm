---
title: "Windows Üzerinde Güvenilir Local-to-Production İş Akışları Tasarlamak"
description: "Kodu üretime göndermeden önce Node.js LTS uyumluluğu, Git satır sonları ve sıkı derleme doğrulaması için pratik kontroller."
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "tr"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 dk"
featured: false
draft: false
---

Pek çok ince dağıtım hatası yerel Windows makinesi ile Linux CI çalıştırıcısı arasındaki farkta ortaya çıkar. Birkaç bilinçli alışkanlık neredeyse tamamını ortadan kaldırır.

## 1. Çift Numaralı Node.js LTS Sürümlerini Eşleştirin

Astro gibi çatılar çift numaralı Node.js sürümlerini (v22 ve v24/v26 gibi) etkin biçimde takip eder. `package.json` dosyasına minimum motor kısıtını yazmak hem yerel hem CI beklentilerini netleştirir:

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. Satır Sonlarını Öngörülebilir Tutun

Windows üzerinde Git genellikle `core.autocrlf = true` varsayar. Linux CI için shell betikleri ve yapılandırma dosyaları temiz LF olarak kaldığı sürece çok platformlu ekiplerde sorunsuz çalışır. Staging öncesinde her zaman `git diff` kontrol edin.

## 3. Üretim Derlemesini Yerelde Doğrulayın

Çalışan bir `astro dev` oturumu her zaman temiz bir `astro build` garantisi vermez. Statik tip denetimi, rota üretimi (`getStaticPaths`) ve adaptör paketlemesi yalnızca üretim derlemesinde tam çalışır:

1. Büyük yapısal değişikliklerden sonra `npm run build` çalıştırın.
2. Üretilen rotaları ve uyarıları inceleyin.
3. Uzak dallara göndermeden önce paketi yerelde önizleyin.
