---
title: "Đánh giá đánh đổi kiến trúc trước khi thêm độ phức tạp"
description: "Danh sách kiểm tra đơn giản để quyết định khi nào một nền tảng cá nhân thực sự cần cơ sở dữ liệu, API ngoài hoặc phụ thuộc mới."
pubDate: 2026-11-18
category: "Engineering Notes"
lang: "vi"
translationKey: "reading-architecture-tradeoffs-before-adding-complexity"
tags: ["architecture", "simplicity", "engineering"]
author: "Yash Pathak"
readingTime: "4 phút"
featured: false
draft: false
---

Mỗi thư viện phụ thuộc hoặc dịch vụ được quản lý bạn thêm vào dự án đều đi kèm chi phí duy trì: nâng cấp phiên bản, luồng xác thực, lỗi phát sinh và gánh nặng nhận thức.

Trước khi thêm một lớp mới vào stack, hãy tự hỏi ba câu:

## 1. `Git` đã giải quyết việc lưu trữ chưa?

Với nội dung dài có cấu trúc—bài viết, tài liệu, nhật ký thay đổi—các tệp `Markdown` trong `Git` mang lại nhánh, diff, review và sao lưu tức thì hoàn toàn miễn phí. Cơ sở dữ liệu chỉ cần thiết khi người đọc gửi trạng thái thay đổi liên tục.

## 2. Việc này có thể chạy ở `Build Time` không?

Tính toán danh mục, sắp xếp bài viết và tô sáng mã nguồn lúc build giúp loại bỏ độ trễ cho mọi người đọc. Chỉ dành tài nguyên edge hoặc server cho công việc thực sự phụ thuộc vào từng yêu cầu.

## 3. Ranh giới (`Boundary`) này có thể đảo ngược không?

Những lớp trừu tượng tốt luôn dễ thay thế. Giữ nội dung bằng `Markdown` chuẩn, giao diện bằng biến CSS sạch và phân tích hay thảo luận sau biến môi trường giúp bạn nâng cấp từng phần mà không phải viết lại toàn bộ trang.
