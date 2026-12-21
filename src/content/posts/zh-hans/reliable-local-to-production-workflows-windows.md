---
title: "在 Windows 上设计可靠的本地到生产工作流"
description: "将代码推送到生产环境前，关于 Node.js LTS 兼容性、Git 换行符与严格构建验证的实用检查。"
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "zh-Hans"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 分钟"
featured: false
draft: false
---

许多隐蔽的部署故障都出现在本地 Windows 机器与 Linux CI 运行器之间的差异里。几个有意识的习惯就能消除其中绝大多数问题。

## 1. 匹配偶数版本的 Node.js LTS

像 Astro 这样的框架积极跟踪偶数版本的 Node.js（如 v22 和 v24/v26）。在 `package.json` 中写明最低引擎要求，可以让本地终端和 CI 工作流都保持明确预期：

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. 保持换行符可预测

在 Windows 上，Git 通常默认启用 `core.autocrlf = true`。这对跨平台团队通常有效，前提是给 Linux CI 使用的 shell 脚本和配置文件保持干净的 LF。暂存前务必查看 `git diff`。

## 3. 在本地验证生产构建

`astro dev` 正常运行并不总能保证 `astro build` 无误。静态类型检查、路由生成（`getStaticPaths`）以及适配器打包只有在生产构建时才会完整执行：

1. 重大结构改动后运行 `npm run build`。
2. 检查生成的输出路由和警告信息。
3. 推送到远程分支前先在本地预览构建产物。
