---
title: "在增加复杂性之前评估架构权衡"
description: "一份简洁的检查清单，用于判断个人技术平台何时真正需要数据库、外部 API 或额外的运行时依赖。"
pubDate: 2026-11-18
category: "Engineering Notes"
lang: "zh-Hans"
translationKey: "reading-architecture-tradeoffs-before-adding-complexity"
tags: ["architecture", "simplicity", "engineering"]
author: "Yash Pathak"
readingTime: "4 分钟"
featured: false
draft: false
---

每当你在项目中添加新的依赖或托管服务时，都会带来持续的维护成本：版本升级、身份验证流程、故障模式以及心智负担。

在向技术栈添加新层之前，先问自己三个问题：

## 1. `Git` 是否已经解决了存储问题？

对于结构化的长文内容——文章、文档、更新日志——保存在 `Git` 中的 `Markdown` 文件可以免费提供分支、差异对比、审查和即时备份。只有在读者需要频繁提交可变状态时，才真正需要数据库。

## 2. 这能否在 `Build Time` 完成？

在构建阶段计算分类列表、排序文章并高亮代码块，可以为每位访客消除延迟。请把边缘或服务器算力留给真正依赖每次请求输入的工作。

## 3. 这个边界（Boundary）是否可逆？

良好的抽象易于替换。将内容保留在标准 `Markdown` 中，样式保存在简洁的 CSS 变量中，并将统计或讨论功能放在环境变量开关之后，就能在不重写整个网站的情况下独立演进每一层。
