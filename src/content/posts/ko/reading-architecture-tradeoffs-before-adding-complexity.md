---
title: "복잡성을 더하기 전에 아키텍처 트레이드오프 평가하기"
description: "개인 플랫폼에 데이터베이스, 외부 API 또는 추가 런타임 의존성이 실제로 필요한 시점을 판단하기 위한 간단한 체크리스트."
pubDate: 2026-11-18
category: "Engineering Notes"
lang: "ko"
translationKey: "reading-architecture-tradeoffs-before-adding-complexity"
tags: ["architecture", "simplicity", "engineering"]
author: "Yash Pathak"
readingTime: "4분"
featured: false
draft: false
---

프로젝트에 새로운 의존성이나 관리형 서비스를 추가할 때마다 버전 업그레이드, 인증 흐름, 장애 모드, 정신적 부담이라는 지속적인 비용이 따릅니다.

스택에 새로운 계층을 추가하기 전에 스스로에게 세 가지 질문을 해보세요.

## 1. `Git`이 이미 저장소 문제를 해결하고 있는가?

글, 문서, 변경 로그처럼 구조화된 긴 콘텐츠의 경우 `Git`으로 추적되는 `Markdown` 파일만으로 브랜치, diff, 리뷰, 즉시 백업을 무료로 얻을 수 있습니다. 데이터베이스는 독자가 빈번하게 변경 가능한 상태를 제출할 때만 필요합니다.

## 2. `Build Time`에 실행할 수 있는가?

빌드 시점에 카테고리 목록을 계산하고, 글을 정렬하고, 코드 블록을 강조 표시하면 모든 방문자의 지연 시간을 없앨 수 있습니다. 엣지나 서버 연산은 실제로 요청별 입력에 의존하는 작업에만 남겨두세요.

## 3. 이 경계(`Boundary`)는 되돌릴 수 있는가?

좋은 추상화는 교체가 쉽습니다. 콘텐츠를 표준 `Markdown`으로, 스타일을 깔끔한 CSS 변수로, 분석이나 토론 기능을 환경 변수 뒤에 두면 전체 사이트를 다시 작성하지 않고도 각 계층을 독립적으로 발전시킬 수 있습니다.
