---
title: "제로 비용 엣지 아키텍처: Cloudflare Workers에 Astro 배포하기"
description: "빠른 엣지 전송, 사전 렌더링된 HTML, ₹0 인프라 비용을 위해 @astrojs/cloudflare로 Astro 7 기술 블로그를 구성하는 방법."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "ko"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6분"
featured: true
draft: false
---

대부분의 개인 기술 블로그는 상시 실행되는 컨테이너나 관리형 데이터베이스가 필요하지 않습니다. 실제로 필요한 것은 빠른 글로벌 TTFB, 예측 가능한 빌드, 그리고 월간 인프라 비용 걱정이 없는 환경입니다.

**Astro**와 **Cloudflare Workers**를 결합하면 정적 CDN의 속도와 향후 동적 기능을 추가할 수 있는 선택적 엣지 런타임을 모두 얻을 수 있습니다.

## 기본값은 Prerender, 필요할 때만 SSR

`@astrojs/cloudflare`가 `output: 'server'`로 설정되어 있더라도 개별 콘텐츠 페이지는 빌드 시점에 정적으로 사전 렌더링할 수 있습니다.

```ts
export const prerender = true;
```

이 한 줄만으로 Astro는 홈페이지, 카테고리 페이지, `Markdown` 글을 Cloudflare 엣지 캐시에서 바로 제공되는 정적 자산으로 컴파일하며, 동적 경로는 `workerd` 실행을 위해 준비된 상태로 유지됩니다.

## 추가 바인딩 없는 이미지 처리

제로 비용의 단순함을 우선하는 미니멀 기술 블로그에서는 `passthrough`로 전환하여 추가 Cloudflare Images 바인딩을 피할 수 있습니다.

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

## 저장소 외부에 비밀 값 보관하기

향후 분석 ID나 CMS 토큰은 소스 제어가 아닌 환경 변수에 보관해야 합니다.

- `.env`와 `.dev.vars`를 `.gitignore`에 유지하세요.
- `.env.example`에는 민감하지 않은 변수 이름만 문서화하세요.
- `PUBLIC_*` 변수는 브라우저에 노출되는 값으로 취급하고 토큰은 서버 측 또는 CI 범위로 제한하세요.

> 좋은 아키텍처는 무엇을 프로비저닝하지 **않을지** 선택하는 데서 시작합니다. 움직이는 부품이 적을수록 빌드는 빨라지고 지연 시간은 줄어들며 디버깅은 쉬워집니다.
