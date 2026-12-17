# CSE122 — Phát triển ứng dụng Web cơ bản

Kho lưu trữ bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** sử dụng HTML5, CSS3 và JavaScript thuần.

## Cấu trúc thư mục

- `ex01/` – `ex17/`: Các bài tập HTML cơ bản, biểu mẫu, bố cục và JavaScript căn bản.
- `ex20/`: Phòng thí nghiệm 13 hiệu ứng ảnh với CSS3 Filter, Transform & SVG `<filter id="song">`.
- `ex21/`: Bố cục cổng thông tin 4 vùng với CSS Grid Areas và Responsive `@media`.
- `ex22/`: Chuyển đổi giao diện Sáng / Tối sử dụng CSS Variables (`:root`, `body.toi`) & JavaScript.
- `ex23/`: Thư viện ảnh 3 cột với hiệu ứng Hover Zoom và lớp phủ chú thích gradient.
- `ex24/`: Bảng giá dịch vụ 3 gói chuyên nghiệp sử dụng CSS Grid & Flexbox (CSS thuần).

Mỗi thư mục bài tập tuân theo cấu trúc chuẩn:

```text
exNN/
├── index.html
├── css/
│   └── style.css
├── js/          (khi bài có yêu cầu JavaScript)
│   └── script.js
└── images/      (khi bài có sử dụng hình ảnh)
```

## Cài đặt & Chạy thử

1. Clone repository về máy:
   ```bash
   git clone https://github.com/thaitumenmen/cse122-2551271148.git
   cd cse122-2551271148
   ```
2. Mở trực tiếp tệp `index.html` trong từng thư mục (`ex20/index.html` … `ex24/index.html`) bằng trình duyệt web, hoặc chạy máy chủ tĩnh cục bộ:
   ```bash
   python -m http.server 8000
   ```
   Sau đó truy cập `http://localhost:8000/ex20/` (hoặc `ex21/`, `ex22/`, `ex23/`, `ex24/`).

## Tác giả & Liên hệ

- **Sinh viên:** Phạm Hoàng Hải (Mã SV: `2551271148`)
- **GitHub:** [https://github.com/thaitumenmen/cse122-2551271148](https://github.com/thaitumenmen/cse122-2551271148)
- **Email:** haihoangpham2012@gmail.com
