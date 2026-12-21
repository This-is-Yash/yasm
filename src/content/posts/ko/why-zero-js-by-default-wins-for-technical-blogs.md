---
title: "기술 블로그에서 기본 Zero-JS가 승리하는 이유"
description: "HTML 우선 전송은 느린 네트워크와 구형 하드웨어에서도 즉시 열리고 접근성이 뛰어나며 견고한 읽기 경험을 유지합니다."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "ko"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5분"
featured: true
draft: false
---

독자가 오류를 디버깅하거나 새로운 개념을 배우기 위해 기술 글을 열 때 원하는 것은 수백 킬로바이트의 클라이언트 하이드레이션 번들이 아니라 명확한 타이포그래피, 깔끔한 코드 블록, 그리고 즉각적인 페이지 로딩입니다.

## 기본 하이드레이션의 비용

많은 SPA 프레임워크에서는 정적인 블로그 글조차 다음을 함께 전송합니다.

1. 가상 DOM 조정을 위한 전체 프레임워크 런타임.
2. 직렬화된 JSON 페이로드 내부에 중복된 본문 내용.
3. 단순 문서 이동을 위한 클라이언트 측 라우팅 코드.

문서나 엔지니어링 블로그에서 그 JavaScript는 독자를 위해 거의 유용한 일을 하지 않습니다.

## Astro와 함께하는 HTML 우선 방식

Astro는 기본값을 뒤집습니다. 컴포넌트는 빌드 시(또는 서버에서) 깔끔한 HTML로 렌더링되며, 명시적으로 요청하지 않는 한 클라이언트 JavaScript는 전혀 전송되지 않습니다.

YASM에서 클라이언트 스크립트는 작은 점진적 향상에만 사용됩니다.

- 모바일 내비게이션 메뉴 토글.
- 글 목록 페이지에서의 검색 및 카테고리 필터링.

그 외 모든 요소—탐색, 본문 읽기, 구문 강조 코드, 반응형 레이아웃—는 시맨틱 HTML과 CSS만으로 깔끔하게 작동합니다.

## 자연스럽게 따라오는 더 나은 접근성

표준 `<a href="...">` 링크, 시맨틱 `<header>`, `<main>`, `<article>`, `<footer>` 랜드마크, 그리고 브라우저 기본 스크롤 복원은 스크린 리더 및 키보드 탐색과 안정적으로 작동합니다.
