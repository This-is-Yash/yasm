---
title: "Why Zero-JS by Default Wins for Technical Blogs"
description: "Shipping HTML first keeps reading experiences instant, accessible, and resilient—even on constrained networks and older hardware."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "en"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 min read"
featured: true
draft: false
---

When readers open a technical article to debug an error or learn a new concept, they want clear typography, crisp code blocks, and immediate page load—not a multi-hundred-kilobyte client hydration bundle.

## The Cost of Default Hydration

In many single-page application frameworks, even a static blog post ships:

1. A framework runtime for virtual DOM reconciliation.
2. Duplicate article content inside serialized JSON payloads.
3. Client-side routing code for simple document navigation.

For a documentation or engineering blog, that JavaScript does almost no user-facing work.

## HTML-First with Astro

Astro flips the default: components render to clean HTML at build time (or on the server), and zero client JavaScript is shipped unless a component explicitly asks for it.

For YASM, the only client-side scripts needed across the entire site are small, progressive enhancements:

- Toggling the mobile navigation drawer.
- Filtering articles by category on the listing page.

Everything else—navigation, reading prose, syntax-highlighted code blocks, and responsive layouts—works cleanly with semantic HTML and CSS.

## Better Accessibility as a Byproduct

Standard `<a href="...">` links, semantic `<header>`, `<main>`, `<article>`, and `<footer>` landmarks, and native browser scroll restoration work reliably with screen readers and keyboard navigation without custom focus-management hacks.
