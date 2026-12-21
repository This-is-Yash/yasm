---
title: "Mô hình hóa nội dung TypeScript-First với Astro và TinaCMS"
description: "Đồng bộ Astro Content Collections và schema TinaCMS để tệp Markdown cục bộ luôn có kiểu dữ liệu chặt chẽ và sẵn sàng chỉnh sửa trực quan."
pubDate: 2026-12-03
category: "Web Architecture"
lang: "vi"
translationKey: "typescript-content-modeling-astro-tinacms"
tags: ["typescript", "tinacms", "content-collections", "zod"]
author: "Yash Pathak"
readingTime: "7 phút"
featured: true
draft: false
---

`Markdown` lưu trong `Git` là một trong những cách bền vững nhất để lưu trữ bài viết kỹ thuật. Kết hợp **Astro Content Collections** với **TinaCMS** giúp giữ các tệp `.md` thuần túy trong kho mã đồng thời kiểm tra mọi trường frontmatter lúc biên dịch.

## Một nguồn chân lý duy nhất tại `src/content/posts`

Thay vì nhân đôi luồng nội dung, cả Astro và TinaCMS đều trỏ thẳng tới cùng thư mục (`src/content/posts`):

- **Astro** nạp bài viết qua `glob()` trong `src/content.config.ts` và xác thực bằng `astro/zod`.
- **TinaCMS** định nghĩa các trường biên tập tương ứng trong `tina/config.ts` (`title`, `description`, `pubDate`, `category`, `tags`, `featured`, `body`).

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    featured: z.boolean().default(false),
  }),
});
```

## Chỉnh sửa trực quan không cần React với `@tinacms/astro`

`@tinacms/astro` hiện đại thay thế các lớp bọc React nặng nề bằng cầu nối vanilla-JS gọn nhẹ (`@tinacms/astro/integration`), nhờ đó trang production không cần cài React.

## Áp dụng từng bước không bị khóa chặt

Vì mỗi bài viết vẫn là `Markdown` chuẩn kèm YAML frontmatter, bạn có thể viết trong trình soạn thảo mã ngay hôm nay và bật TinaCMS bất cứ khi nào cần.
