---
title: "Evaluating Architecture Trade-Offs Before Adding Complexity"
description: "A simple checklist for deciding when a personal platform actually needs a database, external API, or extra runtime dependency."
pubDate: 2026-11-18
category: "Engineering Notes"
lang: "en"
translationKey: "reading-architecture-tradeoffs-before-adding-complexity"
tags: ["architecture", "simplicity", "engineering"]
author: "Yash Pathak"
readingTime: "4 min read"
featured: false
draft: false
---

Every dependency or managed service you add to a project carries an ongoing tax: version upgrades, authentication flows, failure modes, and mental overhead.

Before adding a new layer to a stack, ask three questions:

## 1. Does Git Already Solve Storage?

For structured long-form content—articles, documentation, changelogs—Markdown files tracked in Git give you branching, diffs, pull request reviews, and instant backups for free. A database only becomes necessary when readers submit high-frequency mutable state.

## 2. Can This Run at Build Time?

Computing category lists, sorting articles, and highlighting code blocks during the build removes latency for every visitor. Save edge or server compute for work that genuinely depends on per-request inputs.

## 3. Is the Boundary Reversible?

Good abstractions stay easy to replace. Keeping content in standard Markdown, styling in clean CSS custom properties, and analytics behind a single environment flag means you can evolve each layer independently without rewriting the core site.
