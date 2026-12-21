---
title: "零成本边缘架构：在 Cloudflare Workers 上部署 Astro"
description: "如何使用 @astrojs/cloudflare 构建 Astro 7 技术博客，实现快速边缘分发、预渲染 HTML 和 ₹0 基础设施成本。"
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "zh-Hans"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 分钟"
featured: true
draft: false
---

大多数个人技术博客并不需要持续运行的容器或托管数据库。它们真正需要的是快速的全球 TTFB、可预测的构建以及零月度基础设施意外支出。

将 **Astro** 与 **Cloudflare Workers** 结合使用，既能获得静态 CDN 的速度，又能在以后添加动态功能时拥有可选的边缘运行时。

## 默认预渲染，按需启用 SSR

即使将 `@astrojs/cloudflare` 配置为 `output: 'server'`，单个内容页面仍然可以在构建时通过导出以下语句进行静态预渲染：

```ts
export const prerender = true;
```

这一行代码就能让 Astro 将首页、分类页和 `Markdown` 文章编译为直接从 Cloudflare 边缘缓存提供的静态资源——同时让动态路由保持为 `workerd` 就绪状态。

## 无需额外绑定的图像处理

对于优先考虑零成本简洁性的极简技术博客，将 `imageService` 切换为 `passthrough` 可以避免配置额外的 Cloudflare Images binding：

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

## 将密钥保留在代码仓库之外

未来的统计 ID 或 CMS 令牌应存放在环境变量中，而不是源代码管理中：

- 在 `.gitignore` 中忽略 `.env` 和 `.dev.vars`。
- 在 `.env.example` 中仅记录非敏感变量名称。
- 将 `PUBLIC_*` 变量视为浏览器可见，令牌则严格限制在服务器端或 CI 中。

> 优秀的架构始于你选择**不**去配置的东西。更少的活动部件意味着更快的构建、更低的延迟和更简单的调试。
