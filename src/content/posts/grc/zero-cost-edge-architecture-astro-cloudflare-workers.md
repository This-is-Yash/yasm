---
title: "Ἀρχιτεκτονικὴ Edge ἄνευ Δαπάνης: Ἐφαρμογὴ τοῦ Astro ἐν Cloudflare Workers"
description: "Πῶς διατάσσεται τεχνικὸν ἡμερολόγιον Astro 7 μετὰ τοῦ @astrojs/cloudflare πρὸς ταχεῖαν παράδοσιν edge, προδιατετυπωμένον HTML καὶ δαπάνην ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "grc"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 λεπτά"
featured: true
draft: false
---

Τὰ πλεῖστα ἴδια τεχνικὰ ἡμερολόγια οὐ δέονται ἀδιαλείπτως τρέχοντος container ἢ διαχειριζομένου database. Ὅπερ ἀληθῶς χρήζουσιν ἐστὶ ταχὺ παγκόσμιον TTFB, σταθεραὶ κατασκευαὶ καὶ μηδεμία μηνιαία δαπάνη.

Ὁ συνδυασμὸς τοῦ **Astro** μετὰ τῶν **Cloudflare Workers** παρέχει τήν τε ταχύτητα στατικοῦ CDN καὶ προαιρετικὸν edge runtime ὁπότε ὕστερον δυναμικὰ μέρη προστεθῶσιν.

## Προδιατύπωσις ἐκ Κανόνος, SSR Μόνον κατ' Ἐκλογήν

Καὶ ὅτε τὸ `@astrojs/cloudflare` διὰ τοῦ `output: 'server'` ῥυθμίζεται, ἑκάστη σελὶς ἔτι δύναται ἐν χρόνῳ κατασκευῆς στατικῶς προδιατυποῦσθαι:

```ts
export const prerender = true;
```

Αὕτη ἡ μία γραμμὴ ποιεῖ τὸ Astro συντιθέναι τὴν ἀρχικὴν σελίδα, τὰς κατηγορίας καὶ τὰ ἄρθρα `Markdown` εἰς στατικὰ στοιχεῖα ἐκ τοῦ edge cache τοῦ Cloudflare—ἐνῷ αἱ δυναμικαὶ ὁδοὶ ἕτοιμοι μένουσιν ἐν `workerd`.

## Χειρισμὸς Εἰκόνων ἄνευ Προσθέτων Bindings

Δι' ἁπλότητα μηδενικῆς δαπάνης, ἡ ἐπιλογὴ `passthrough` ἀποφεύγει πρόσθετα Cloudflare Images bindings:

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

## Τήρησις Μυστικῶν Ἐκτὸς τοῦ Ἀποθετηρίου

Μελλοντικαὶ ταυτότητες analytics ἢ CMS tokens ἐν μεταβληταῖς περιβάλλοντος, οὐχὶ ἐν τῷ πηγαίῳ κώδικι, φυλακτέαι εἰσίν:

- Τήρει τὰ `.env` καὶ `.dev.vars` ἐν `.gitignore`.
- Ἐν `.env.example` μόνον μὴ μυστικὰ ὀνόματα γράφε.
- Τὰ `PUBLIC_*` ὡς ὁρατὰ ἐν περιηγητῇ ἡγοῦ, τὰ δὲ tokens αὐστηρῶς ἐν server ἢ CI φύλαττε.

> Ἡ ἀγαθὴ ἀρχιτεκτονικὴ ἄρχεται ἀφ' ὧν **μὴ** παρέχειν αἱρῇ. Ἐλάσσονα μέρη ταχυτέρας κατασκευὰς καὶ ῥᾳδίαν διόρθωσιν φέρουσιν.
