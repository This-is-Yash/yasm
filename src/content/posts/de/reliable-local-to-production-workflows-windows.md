---
title: "Zuverlässige Local-to-Production-Workflows unter Windows gestalten"
description: "Praktische Prüfungen für Node.js-LTS-Kompatibilität, Git-Zeilenenden und strikte Build-Verifikation vor dem Push in die Produktion."
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "de"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 Min."
featured: false
draft: false
---

Viele subtile Deployment-Fehler entstehen in der Lücke zwischen einer lokalen Windows-Maschine und einem Linux-CI-Runner. Wenige bewusste Gewohnheiten beseitigen fast alle davon.

## 1. Gerade Node.js-LTS-Versionen abgleichen

Frameworks wie Astro orientieren sich aktiv an geraden Node.js-Releases (wie v22 und v24/v26). Eine Mindestversion in `package.json` macht die Anforderungen lokal und in CI eindeutig:

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. Zeilenenden vorhersehbar halten

Unter Windows nutzt Git oft `core.autocrlf = true`. Das funktioniert im Team gut, solange Shell-Skripte und Konfigurationsdateien für Linux-CI sauberes LF behalten. Prüfen Sie vor dem Staging stets `git diff`.

## 3. Produktions-Build lokal prüfen

Ein laufendes `astro dev` garantiert noch kein fehlerfreies `astro build`. Statische Typprüfungen, Routengenerierung (`getStaticPaths`) und Adapter-Bundling laufen erst im Produktions-Build vollständig durch:

1. Nach größeren Änderungen `npm run build` ausführen.
2. Erzeugte Routen und Warnungen prüfen.
3. Das fertige Bundle vor dem Push lokal testen.
