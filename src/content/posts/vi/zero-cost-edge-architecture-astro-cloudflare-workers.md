---
title: "Kiến trúc Edge chi phí bằng 0: Triển khai Astro trên Cloudflare Workers"
description: "Cách cấu trúc blog kỹ thuật Astro 7 với @astrojs/cloudflare để phân phối edge nhanh, HTML kết xuất sẵn và chi phí hạ tầng ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "vi"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 phút"
featured: true
draft: false
---

Hầu hết các blog kỹ thuật cá nhân không cần container chạy liên tục hay cơ sở dữ liệu được quản lý. Thứ chúng thực sự cần là TTFB toàn cầu nhanh, quá trình build ổn định và không có chi phí phát sinh hằng tháng.

Kết hợp **Astro** với **Cloudflare Workers** mang lại tốc độ CDN tĩnh đồng thời giữ lại một edge runtime tùy chọn khi bạn muốn thêm tính năng động về sau.

## Kết xuất sẵn mặc định, SSR chỉ khi cần

Ngay cả khi `@astrojs/cloudflare` được cấu hình với `output: 'server'`, từng trang nội dung vẫn có thể được kết xuất tĩnh lúc build bằng cách xuất:

```ts
export const prerender = true;
```

Chỉ một dòng này cho phép Astro biên dịch trang chủ, trang danh mục và các bài viết `Markdown` thành tài nguyên tĩnh phục vụ thẳng từ edge cache của Cloudflare—trong khi các route động vẫn sẵn sàng cho `workerd`.

## Xử lý ảnh không cần binding bổ sung

Với một blog tối giản ưu tiên chi phí bằng 0, chuyển `imageService` sang `passthrough` giúp tránh phải cấu hình thêm binding Cloudflare Images:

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

## Giữ bí mật bên ngoài kho mã nguồn

Các ID phân tích hoặc token CMS sau này phải nằm trong biến môi trường chứ không nằm trong mã nguồn:

- Giữ `.env` và `.dev.vars` trong `.gitignore`.
- Chỉ ghi tên biến không nhạy cảm trong `.env.example`.
- Coi biến `PUBLIC_*` là hiển thị trên trình duyệt và giới hạn token ở phía máy chủ hoặc CI.

> Kiến trúc tốt bắt đầu từ những gì bạn chọn **không** cấp phát. Ít thành phần hơn đồng nghĩa với build nhanh hơn, độ trễ thấp hơn và gỡ lỗi dễ dàng hơn.
