---
title: "ゼロコストの Edge アーキテクチャ：Cloudflare Workers への Astro デプロイ"
description: "高速なエッジ配信、プリレンダリングされた HTML、₹0 のインフラコストを実現するための @astrojs/cloudflare による Astro 7 技術ブログ構成。"
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "ja"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6分"
featured: true
draft: false
---

ほとんどの個人技術ブログには、常時稼働するコンテナやマネージドデータベースは必要ありません。本当に必要なのは、高速なグローバル TTFB、予測可能なビルド、そして月額コストの心配がないことです。

**Astro** と **Cloudflare Workers** を組み合わせることで、静的 CDN の速度と、将来動的機能を追加したくなったときのオプショナルなエッジランタイムの両方を手に入れられます。

## デフォルトは Prerender、必要な箇所だけ SSR

`@astrojs/cloudflare` を `output: 'server'` で設定していても、各コンテンツページはビルド時に静的プリレンダリングできます。

```ts
export const prerender = true;
```

この1行だけで、Astro はホームページ、カテゴリ、および `Markdown` 記事を Cloudflare のエッジキャッシュから直接配信される静的アセットとして出力しつつ、動的ルートを `workerd` 用に残します。

## 追加の Binding なしでの画像処理

ゼロコストのシンプルさを優先するミニマルな技術ブログでは、`passthrough` を指定することで追加の Cloudflare Images binding を不要にできます。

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

## リポジトリからシークレットを除外する

将来の分析 ID や CMS トークンはソース管理ではなく環境変数に置きます。

- `.env` と `.dev.vars` を `.gitignore` で除外する。
- `.env.example` には機密でない変数名のみを記載する。
- `PUBLIC_*` 変数はブラウザに公開される前提で扱い、トークンはサーバー側または CI に限定する。

> 優れたアーキテクチャは「何をプロビジョニング**しない**か」から始まります。可動部が少ないほど、ビルドは速く、遅延は少なく、デバッグも容易になります。
