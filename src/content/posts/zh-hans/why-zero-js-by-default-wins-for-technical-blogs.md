---
title: "为什么默认 Zero-JS 适合技术博客"
description: "以 HTML 优先交付内容，让阅读体验在弱网环境和旧设备上依然迅速、无障碍且稳定。"
pubDate: 2026-12-08
category: "Web Architecture"
lang: "zh-Hans"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 分钟"
featured: true
draft: false
---

当读者打开一篇技术文章来排查错误或学习新概念时，他们需要清晰的排版、锐利的代码块以及瞬时的页面加载——而不是几百千字节的客户端水合（hydration）包。

## 默认水合的代价

在许多单页应用框架中，即便是静态博客文章也会发送：

1. 用于虚拟 DOM 协调的完整框架运行时。
2. 在序列化 JSON 载荷中重复的文章正文。
3. 用于简单页面跳转的客户端路由代码。

对于文档或工程博客而言，这些 JavaScript 几乎没有为用户完成任何必要工作。

## 使用 Astro 的 HTML 优先策略

Astro 反转了这一默认行为：组件在构建时（或服务端）渲染为干净的 HTML，除非组件明确声明需要，否则不会向客户端发送任何 JavaScript。

在 YASM 中，整站仅在少量渐进增强场景中使用极少脚本：

- 切换移动端导航菜单。
- 在文章页按分类与关键词实时筛选。

其余一切——导航、正文阅读、代码高亮以及响应式布局——全部依托语义化 HTML 与 CSS 稳定运行。

## 水到渠成的无障碍体验

标准的 `<a href="...">` 链接、语义化的 `<header>`、`<main>`、`<article>`、`<footer>` 地标，以及浏览器原生的滚动恢复机制，无需额外焦点管理技巧即可与屏幕阅读器和键盘导航可靠协作。
