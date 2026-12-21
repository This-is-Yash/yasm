---
title: "Thiết kế quy trình Local-to-Production tin cậy trên Windows"
description: "Các bước kiểm tra thực tế về tương thích Node.js LTS, ký tự xuống dòng Git và xác minh build chặt chẽ trước khi đẩy mã lên production."
pubDate: 2026-11-26
category: "Systems & Tooling"
lang: "vi"
translationKey: "reliable-local-to-production-workflows-windows"
tags: ["windows", "git", "nodejs", "workflow"]
author: "Yash Pathak"
readingTime: "5 phút"
featured: false
draft: false
---

Nhiều lỗi triển khai tinh vi xảy ra ở khoảng cách giữa máy Windows cục bộ và Linux CI runner. Một vài thói quen có chủ đích sẽ loại bỏ hầu hết chúng.

## 1. Khớp các phiên bản Node.js LTS số chẵn

Các framework như Astro theo sát các bản phát hành Node.js số chẵn (như v22 và v24/v26). Ghi ràng buộc tối thiểu trong `package.json` giúp làm rõ kỳ vọng cho cả terminal cục bộ và CI:

```json
{
  "engines": {
    "node": ">=22.23.4"
  }
}
```

## 2. Giữ ký tự xuống dòng dễ dự đoán

Trên Windows, Git thường mặc định `core.autocrlf = true`. Điều này ổn với nhóm đa nền tảng miễn là shell script và tệp cấu hình dùng cho Linux CI vẫn giữ LF sạch. Luôn kiểm tra `git diff` trước khi stage.

## 3. Xác minh bản build production tại chỗ

Một phiên `astro dev` chạy ổn không phải lúc nào cũng đảm bảo `astro build` sạch lỗi. Kiểm tra kiểu tĩnh, tạo route (`getStaticPaths`) và đóng gói adapter chỉ chạy đầy đủ trong lúc build production:

1. Chạy `npm run build` sau các thay đổi cấu trúc lớn.
2. Kiểm tra danh sách route và cảnh báo được xuất ra.
3. Xem trước bản build cục bộ trước khi đẩy lên nhánh từ xa.
