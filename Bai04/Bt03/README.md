# BÀI THỰC HÀNH NODEJS – BÀI 04, BÀI TẬP 03

## 1. Giới thiệu
Ứng dụng Express có bốn trang `/`, `/news`, `/admin`, `/stats`; hai middleware ghi nhật ký và đếm yêu cầu; kiểm soát truy cập trang quản trị bằng mã giả lập; xử lý HTTP 200, 403, 404.

## 2. Công nghệ
- Node.js, Express.js
- Visual Studio Code
- Git, GitHub
- Render

## 3. Chạy trên máy cá nhân (localhost)

Mở PowerShell tại thư mục `Bai04/Bt03`. Nếu PowerShell chặn `npm.ps1`, dùng `npm.cmd` thay cho `npm`:

```powershell
npm.cmd install
npm.cmd start
```

Mở trình duyệt và kiểm tra:
- Trang chủ: http://localhost:3000/
- Tin tức: http://localhost:3000/news
- Trang quản trị (form nhập mã): http://localhost:3000/admin
- Quản trị với mã đúng (mặc định): http://localhost:3000/admin?code=123456
- Quản trị với mã sai (kỳ vọng 403): http://localhost:3000/admin?code=000000
- Thống kê: http://localhost:3000/stats
- Đường dẫn không tồn tại (kỳ vọng 404): http://localhost:3000/khong-ton-tai

Có thể thay mã giả lập bằng biến môi trường `ADMIN_CODE`. Mã mặc định `123456` chỉ dùng để minh họa bài thực hành, không dùng làm cơ chế bảo mật thực tế.

## 4. Kết quả và ảnh minh chứng localhost

Chạy ứng dụng, lần lượt mở các đường dẫn trên, sau đó chụp ảnh màn hình thật và lưu vào thư mục `images/` theo tên dưới đây:

1. `images/01-trang-chu.png` – Trang chủ.
2. `images/02-tin-tuc.png` – Trang tin tức.
3. `images/03-quan-tri.png` – Trang quản trị truy cập thành công.
4. `images/04-thong-ke.png` – Trang thống kê.
5. `images/05-http-status.png` – Kết quả 403 và 404.
6. `images/06-server-logs-localhost.png` – Terminal hiển thị log truy cập.

Chèn ảnh vào báo cáo bằng cú pháp Markdown, ví dụ:
`![Trang chủ](images/01-trang-chu.png)`

**Lưu ý:** Các ảnh minh chứng phải được chụp từ lần chạy thực tế trên máy cá nhân; không để phần ảnh trống khi nộp.

## 5. Giải thích chức năng

- Logger middleware ghi thời gian Việt Nam, phương thức HTTP và đường dẫn (`req.originalUrl`) ra Terminal.
- Request counter middleware tăng bộ đếm với mỗi request HTTP.
- `/admin` hiển thị form khi chưa có mã; mã đúng trả về 200; mã sai trả về 403.
- Middleware cuối cùng trả về 404 cho đường dẫn không được khai báo.
- `/`, `/news`, `/stats` trả về 200.
- `/stats` hiển thị tổng request, lượt truy cập theo đường dẫn và nhật ký gần đây.

Bộ đếm và nhật ký thống kê được lưu trong RAM của một tiến trình, nên sẽ đặt lại khi server khởi động lại. Trình duyệt có thể gửi thêm request phụ.

## 6. Đưa mã nguồn lên GitHub

Tạo repository tên `NodeJS` trên GitHub, giữ cấu trúc thư mục `Bai04/Bt03`. Mở terminal tại thư mục gốc `NodeJS` (thư mục cha của `Bai04`) và chạy:

```bash
git init
git add .
git commit -m "Hoan thanh Bai04 Bt03 NodeJS"
git branch -M main
git remote add origin https://github.com/TEN_TAI_KHOAN/NodeJS.git
git push -u origin main
```

Thay `TEN_TAI_KHOAN` bằng tên tài khoản GitHub. Nếu repository đã có Git hoặc remote `origin`, không chạy lặp lại `git init` hay `git remote add`.

## 7. Triển khai miễn phí trên Render

1. Đẩy repository `NodeJS` lên GitHub.
2. Đăng nhập https://render.com/ và chọn **New → Web Service**.
3. Kết nối repository `NodeJS`.
4. Cấu hình:
   - Branch: `main`
   - Root Directory: `Bai04/Bt03`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: Free (nếu tài khoản/khu vực còn được cung cấp)
5. Chọn Deploy và chờ dịch vụ báo **Live**.
6. Mở URL Render được cấp và kiểm tra các đường dẫn như phần 3.
7. Trong Render, mở dịch vụ → **Logs**, truy cập website ở tab khác rồi chụp log mới xuất hiện.

Có thể đặt biến môi trường `ADMIN_CODE` trong phần Environment của Render. Nếu không đặt, mã mặc định là `123456`.

### Link ứng dụng đã triển khai
**Thay dòng dưới bằng URL thật do Render cấp sau khi deploy thành công:**
https://nodejs-1-qdxa.onrender.com/

### Ảnh minh chứng hosting
Sau khi deploy, lưu ảnh thật:
- `images/07-render-live.png` – Dịch vụ Render trạng thái Live và website hoạt động.
- `images/08-render-logs.png` – Server Logs trên Render sau khi truy cập website.

## 8. Kết luận
Ứng dụng đã minh họa middleware ghi nhật ký, middleware đếm request, kiểm soát truy cập trang quản trị và xử lý các trạng thái HTTP 200, 403, 404. Hoàn tất báo cáo sau khi bổ sung ảnh localhost, ảnh Render Logs và URL triển khai thật.
