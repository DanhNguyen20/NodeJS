# Bt05 – Quản lý sách bằng Node.js

Ứng dụng quản lý sách xây dựng bằng Node.js, Express, EJS và mô hình MVC. Giao diện sử dụng tiếng Việt.

## 1. Chức năng đã xây dựng

- Hiển thị danh sách tối thiểu 10 quyển sách.
- Xem thông tin chi tiết sách.
- Thêm, cập nhật và xóa sách.
- Tìm kiếm theo mã sách, tên sách, tác giả hoặc thể loại.
- Kiểm tra dữ liệu đầu vào: mã không trùng, trường bắt buộc, độ dài, năm xuất bản và số lượng.
- Middleware ghi nhật ký thời gian, phương thức HTTP và đường dẫn.
- Middleware xử lý trang không tồn tại (404) và lỗi máy chủ (500).
- Tổ chức mã nguồn theo MVC: Models, Views, Controllers, Routes.

**Lưu ý dữ liệu:** Bản thực hành này dùng dữ liệu lưu trong bộ nhớ để dễ chạy thử, vì vậy dữ liệu thêm/sửa/xóa sẽ trở về dữ liệu mẫu khi khởi động lại máy chủ. Nếu giảng viên yêu cầu lưu dữ liệu lâu dài, cần bổ sung cơ sở dữ liệu.

## 2. Cài đặt và chạy trên máy cá nhân (localhost)

Yêu cầu: Node.js và npm.

Mở terminal tại thư mục `Bt05`, thực hiện:

```bash
npm install
npm start
```

Mở trình duyệt tại:

```text
http://localhost:3000
```

### Các ảnh minh chứng cần bổ sung

Chụp ảnh màn hình thực tế sau khi chạy ứng dụng và chèn vào đây:

| Nội dung minh chứng | Ảnh |
|---|---|
| Terminal chạy `npm install` và `npm start` | `![Chạy ứng dụng](images/minh-chung-chay.png)` |
| Danh sách 10 quyển sách | `![Danh sách sách](images/minh-chung-danh-sach.png)` |
| Trang chi tiết sách | `![Chi tiết sách](images/minh-chung-chi-tiet.png)` |
| Biểu mẫu thêm sách | `![Thêm sách](images/minh-chung-them.png)` |
| Kết quả sửa và xóa sách | `![Sửa xóa sách](images/minh-chung-sua-xoa.png)` |
| Kết quả tìm kiếm | `![Tìm kiếm](images/minh-chung-tim-kiem.png)` |

Các đường dẫn ảnh trên là vị trí gợi ý. Hãy tạo thư mục `images`, lưu ảnh chụp thật vào đó và cập nhật nội dung nếu tên ảnh khác.

## 3. Kiểm thử với bạn học

Chia sẻ đường dẫn ứng dụng cho ít nhất 3 bạn học. Ghi nhận kết quả thật vào bảng sau, không điền thay phản hồi khi chưa kiểm thử.

| Người kiểm thử | Chức năng đã thử | Phản hồi / lỗi phát hiện | Cải tiến đã thực hiện |
|---|---|---|---|
| Bạn 1: … | … | … | … |
| Bạn 2: … | … | … | … |
| Bạn 3: … | … | … | … |

## 4. Triển khai trên Render (free host)

1. Đẩy thư mục `Bt05` lên GitHub trong repository `NodeJS`, theo cấu trúc `Bai04/Bt05`.
2. Đăng nhập https://dashboard.render.com/ bằng GitHub.
3. Chọn **New + → Web Service**, kết nối repository `NodeJS`.
4. Cấu hình:
   - **Branch:** `main` (hoặc nhánh đang chứa bài)
   - **Root Directory:** `Bai04/Bt05`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. Chọn **Deploy Web Service** và chờ trạng thái triển khai thành công.
6. Mở URL Render cấp để kiểm tra các chức năng.

Nếu thư mục trên GitHub đang dùng cách viết hoa/thường khác, nhập Root Directory đúng chính xác theo tên thư mục thực tế.

**Link ứng dụng Render:** Dán URL triển khai thành công tại đây: `https://...`

**Ảnh minh chứng triển khai:** Chèn ảnh trang Render báo ứng dụng đã hoạt động và ảnh website mở bằng URL Render.
