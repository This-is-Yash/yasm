---
title: "Betrouwbare Local-to-Production workflows op Windows ontwerpen"
description: "Praktische controles voor Node.js LTS-compatibiliteit, Git-regeleinden en strikte buildverificatie voordat je code naar productie pusht."
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "nl"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 min"
featured: false
draft: false
---

Veel subtiele deployment-fouten ontstaan tussen een lokale Windows-machine en een Linux CI-runner. Een paar bewuste gewoontes nemen vrijwel alle risico's weg.

## 1. Gebruik even genummerde Node.js LTS-versies

Frameworks zoals Astro volgen actief even genummerde Node.js-releases (zoals v22 en v24/v26). Een minimale engine-eis in `package.json` maakt de verwachtingen duidelijk voor zowel lokale terminals als CI:

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. Houd regeleinden voorspelbaar

Op Windows staat Git vaak op `core.autocrlf = true`. Dat werkt prima voor teams over meerdere platformen, zolang shellscripts en configuratiebestanden voor Linux CI schone LF blijven. Controleer altijd `git diff` voor het stagen.

## 3. Controleer de productie-build lokaal

Een werkende `astro dev`-sessie garandeert niet altijd een foutloze `astro build`. Statische typecontroles, routegeneratie (`getStaticPaths`) en adapterbundeling draaien pas volledig tijdens de productiebuild:

1. Draai `npm run build` na grote wijzigingen.
2. Inspecteer gegenereerde routes en waarschuwingen.
3. Bekijk de gebouwde bundel lokaal voordat je pusht.
