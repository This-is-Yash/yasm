---
title: "Vì sao Zero-JS mặc định thắng thế cho các blog kỹ thuật"
description: "Ưu tiên gửi HTML giúp trải nghiệm đọc tức thì, dễ tiếp cận và bền bỉ—ngay cả trên mạng chậm và thiết bị cũ."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "vi"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 phút"
featured: true
draft: false
---

Khi người đọc mở một bài viết kỹ thuật để gỡ lỗi hoặc học khái niệm mới, họ cần kiểu chữ rõ ràng, khối mã sắc nét và tải trang tức thì—không phải gói hydration nặng hàng trăm kilobyte.

## Chi phí của Hydration mặc định

Trong nhiều framework single-page application, ngay cả một bài blog tĩnh cũng gửi kèm:

1. Toàn bộ runtime của framework để đối chiếu virtual DOM.
2. Nội dung bài viết bị lặp lại trong JSON payload tuần tự hóa.
3. Mã định tuyến phía máy khách chỉ để chuyển trang đơn giản.

Với tài liệu kỹ thuật hoặc blog lập trình, lượng JavaScript đó hầu như không làm công việc hữu ích nào cho người đọc.

## HTML-First với Astro

Astro đảo ngược mặc định đó: các component kết xuất ra HTML sạch lúc build (hoặc trên server), và không gửi bất kỳ JavaScript nào xuống trình duyệt trừ khi được yêu cầu rõ ràng.

Ở YASM, script phía máy khách chỉ giới hạn ở vài cải tiến nhỏ:

- Đóng mở menu điều hướng trên di động.
- Tìm kiếm và lọc danh mục trên trang danh sách bài viết.

Mọi thứ khác—điều hướng, nội dung đọc, tô sáng cú pháp mã và bố cục đáp ứng—hoạt động gọn gàng bằng HTML ngữ nghĩa và CSS.

## Khả năng tiếp cận tốt hơn một cách tự nhiên

Các liên kết `<a href="...">` chuẩn, vùng ngữ nghĩa `<header>`, `<main>`, `<article>`, `<footer>` và cơ chế khôi phục cuộn tự nhiên hoạt động tin cậy với trình đọc màn hình và bàn phím.
