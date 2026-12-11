# Sweet Cake – Bài thực hành Node.js (Bt02)

Website cửa hàng bánh ngọt sử dụng Node.js, Express, EJS, HTML và CSS. Dữ liệu 10 sản phẩm được lưu trong mảng JavaScript tại `server.js`, không sử dụng cơ sở dữ liệu.

## 1. Chức năng

- `GET /` – Trang chủ.
- `GET /products` – Danh sách 10 sản phẩm.
- `GET /products/:id` – Chi tiết sản phẩm theo mã số.
- `GET /categories/:slug` – Giao diện riêng cho từng danh mục.
- `GET /search?name=banh` – Tìm kiếm sản phẩm theo tên.
- `GET /filter?maxPrice=100000` – Lọc sản phẩm theo giá tối đa.
- Có thông báo khi không tìm thấy sản phẩm, danh mục hoặc trang.

## 2. Cài đặt và chạy trên máy cá nhân

Yêu cầu: Node.js và npm đã được cài đặt.

Mở Terminal tại thư mục `Bt02`, chạy:

```bash
npm install
npm start
```

Mở trình duyệt tại: http://localhost:3000

### Các địa chỉ kiểm tra

| Nội dung | Đường dẫn |
|---|---|
| Trang chủ | http://localhost:3000/ |
| Tất cả sản phẩm | http://localhost:3000/products |
| Chi tiết sản phẩm | http://localhost:3000/products/1 |
| Danh mục bánh kem | http://localhost:3000/categories/banh-kem |
| Danh mục bánh lạnh | http://localhost:3000/categories/banh-lanh |
| Tìm kiếm | http://localhost:3000/search?name=bánh |
| Lọc giá | http://localhost:3000/filter?maxPrice=100000 |
| Kiểm tra không tồn tại | http://localhost:3000/products/999 |

### Ảnh minh chứng cần bổ sung

Sau khi chạy ứng dụng, chụp màn hình thật trên máy cá nhân và chèn vào README:

1. Trang chủ.
2. Danh sách sản phẩm `/products`.
3. Một trang danh mục riêng.
4. Chi tiết sản phẩm `/products/1`.
5. Tìm kiếm `/search?name=bánh`.
6. Lọc giá `/filter?maxPrice=100000`.
7. Trường hợp không tìm thấy `/products/999`.

Có thể lưu ảnh trong thư mục `screenshots/` rồi chèn theo mẫu:

```markdown
![Trang chủ](screenshots/trang-chu.png)
```

## 3. Đưa mã nguồn lên GitHub

Tạo repository `Bt02` trên GitHub, sau đó chạy tại thư mục dự án:

```bash
git init
git add .
git commit -m "Hoan thanh bai thuc hanh NodeJS Bt02"
git branch -M main
git remote add origin https://github.com/USERNAME/Bt02.git
git push -u origin main
```

Thay `USERNAME` bằng tên tài khoản GitHub của bạn. Nếu đã có remote `origin`, không chạy lại lệnh `git remote add origin`.

## 4. Triển khai lên host miễn phí (Render)

1. Đẩy source code lên GitHub.
2. Đăng nhập Render và chọn tạo **New Web Service**.
3. Kết nối repository chứa dự án Bt02.
4. Chọn cấu hình:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Chọn gói miễn phí nếu tài khoản và khu vực của bạn có hỗ trợ.
6. Chờ Render triển khai thành công, sau đó mở URL Render cấp.

Ứng dụng sử dụng `process.env.PORT` nên có thể nhận cổng do host cung cấp.

**Link ứng dụng sau khi triển khai:** bổ sung URL Render thật tại đây sau khi triển khai thành công.

**Lưu ý:** Host miễn phí có thể giới hạn tài nguyên hoặc cho ứng dụng ngủ khi không hoạt động. Không ghi link giả; chỉ điền link sau khi đã mở thử thành công.
