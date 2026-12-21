---
title: "பூஜ்ஜியச் செலவு Edge Architecture: Cloudflare Workers-இல் Astro Deploy செய்தல்"
description: "விரைவான edge delivery, prerendered HTML மற்றும் ₹0 infrastructure செலவிற்கு Astro 7 தொழில்நுட்ப வலைப்பதிவை @astrojs/cloudflare உடன் அமைப்பது எப்படி."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "ta"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 நிமிடம்"
featured: true
draft: false
---

பெரும்பாலான தனிப்பட்ட தொழில்நுட்ப வலைப்பதிவுகளுக்குத் தொடர்ந்து இயங்கும் container அல்லது managed database தேவையில்லை. அவற்றுக்குத் தேவையானது விரைவான உலகளாவிய TTFB, நிலையான builds மற்றும் பூஜ்ஜிய மாதாந்திரச் செலவு மட்டுமே.

**Astro** மற்றும் **Cloudflare Workers** இணைவது static CDN வேகத்துடன் எதிர்காலத்தில் dynamic வசதிகளைச் சேர்க்க விருப்பமான edge runtime-ஐயும் தருகிறது.

## இயல்பாக Prerender, தேவைப்படும்போது மட்டும் SSR

`@astrojs/cloudflare` `output: 'server'` என அமைக்கப்பட்டிருந்தாலும், கட்டுரைப் பக்கங்களை build நேரத்திலேயே statically prerender செய்யலாம்:

```ts
export const prerender = true;
```

இந்த ஒற்றை வரி Astro-ஐ உங்கள் முகப்புப் பக்கம், வகைப் பக்கங்கள் மற்றும் `Markdown` கட்டுரைகளை Cloudflare edge cache-இல் இருந்து நேரடியாக வழங்கப்படும் static assets-ஆக மாற்ற அனுமதிக்கிறது—அதே நேரத்தில் dynamic routes `workerd`-க்குத் தயாராக இருக்கும்.

## கூடுதல் Bindings இல்லாமல் Image Handling

பூஜ்ஜியச் செலவு எளிமைக்கு `passthrough` முறையைத் தேர்ந்தெடுப்பது கூடுதல் Cloudflare Images binding தேவையைத் தவிர்க்கிறது:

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

## Repository-க்கு வெளியே Secrets வைத்தல்

எதிர்கால analytics ID-கள் அல்லது CMS tokens source control-இல் இல்லாமல் environment variables-இல் இருக்க வேண்டும்:

- `.env` மற்றும் `.dev.vars` கோப்புகளை `.gitignore`-இல் வைக்கவும்.
- `.env.example`-இல் முக்கியமற்ற மாறிப் பெயர்களை மட்டும் ஆவணப்படுத்தவும்.
- `PUBLIC_*` மாறிகள் உலாவியில் தெரியும் எனக் கருதி tokens-ஐ server அல்லது CI-க்குள் மட்டும் கட்டுப்படுத்தவும்.

> சிறந்த architecture என்பது நீங்கள் எதை **சேர்க்காமல்** விடுகிறீர்கள் என்பதில் தொடங்குகிறது. குறைவான பாகங்கள் என்பது விரைவான builds, குறைந்த தாமதம் மற்றும் எளிமையான debugging ஆகும்.
