# BÀI TẬP 02 - XÂY DỰNG WEB SERVER BẰNG NODE.JS

## 1. Mục tiêu bài tập

- Sử dụng module HTTP của Node.js để tạo Web Server.
- Khởi chạy Web Server tại cổng 3000.
- Xây dựng trang chủ `/`.
- Xây dựng trang giới thiệu `/about`.
- Xử lý đường dẫn không tồn tại bằng mã trạng thái HTTP 404.

## 2. Các bước thực hiện

### Bước 1: Tạo thư mục Bt02

Tạo thư mục Bt02 bên trong Bai03 của repository NodeJS.

### Bước 2: Tạo tập tin bai02.js

Sử dụng module HTTP:

```javascript
const http = require('http');
```

Tạo Web Server bằng `http.createServer()`.

### Bước 3: Xây dựng các đường dẫn

- `/`: Hiển thị lời chào và mã sinh viên.
- `/about`: Hiển thị thông tin giới thiệu bản thân.
- Đường dẫn khác: Hiển thị thông báo không tìm thấy trang và trả về HTTP 404.

### Bước 4: Khởi chạy Web Server

Sử dụng lệnh:

```bash
node bai02.js
```

Địa chỉ Web Server:

http://localhost:3000

## 3. Kiểm tra kết quả

**Trang chủ:**

http://localhost:3000

Hiển thị lời chào và mã sinh viên.

**Trang giới thiệu:**

http://localhost:3000/about

Hiển thị thông tin giới thiệu bản thân.

**Trang không tồn tại:**

http://localhost:3000/abc

Hiển thị thông báo 404 - Không tìm thấy trang.

## 4. Kết quả thực hiện

Web Server hoạt động thành công tại cổng 3000.

Các đường dẫn được xử lý đúng:
- Trang chủ trả về HTTP 200.
- Trang giới thiệu trả về HTTP 200.
- Đường dẫn không tồn tại trả về HTTP 404.

## 5. Ảnh minh chứng

Thư mục AnhMinhChung lưu các ảnh:

- anh1.png: Mã nguồn bai02.js trong VS Code.
- anh2.png: Terminal sau khi chạy node bai02.js.
- anh3.png: Kết quả trang chủ localhost:3000.
- anh4.png: Kết quả trang giới thiệu localhost:3000/about.
- anh5.png: Kết quả trang lỗi localhost:3000/abc.

## 6. Liên kết GitHub

Repository: NodeJS

Thư mục bài tập: Bai03/Bt02

Link GitHub: (Dán liên kết repository tại đây.)

## 7. Kết luận

Đã hoàn thành bài thực hành tạo Web Server bằng module HTTP của Node.js, xử lý các đường dẫn và mã trạng thái HTTP theo yêu cầu.