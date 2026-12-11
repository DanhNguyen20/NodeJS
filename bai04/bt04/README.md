# GradeFlow – Ứng dụng tính điểm học tập

Ứng dụng Node.js sử dụng **Express + Pug** để nhập điểm thường xuyên, giữa kỳ, cuối kỳ; tính điểm trung bình theo trọng số 20% – 30% – 50% và xếp loại học tập.

## 1. Công nghệ và chức năng

- Node.js, Express 5, Pug.
- Biểu mẫu nhập họ tên và ba cột điểm.
- Gửi dữ liệu bằng phương thức `POST` đến `/ket-qua`.
- Công thức: `Điểm TB = TX × 0.2 + GK × 0.3 + CK × 0.5`.
- Kiểm tra họ tên và điểm từ 0 đến 10 ở trình duyệt và máy chủ.
- Middleware ghi nhật ký, middleware 404 và middleware xử lý lỗi tập trung.
- Giao diện responsive cho máy tính và điện thoại.

### Quy tắc xếp loại

| Điểm trung bình | Xếp loại |
|---|---|
| 8.5–10 | Xuất sắc |
| 7.0–dưới 8.5 | Khá |
| 5.0–dưới 7.0 | Trung bình |
| Dưới 5.0 | Chưa đạt |

## 2. Chạy trên máy cá nhân (localhost)

### Bước 1 – Cài Node.js

Tải tại https://nodejs.org/ và kiểm tra:

```bash
node -v
npm -v
```

### Bước 2 – Mở thư mục `NodeJS/Bai04/Bt04`

Chạy cài đặt thư viện trong PowerShell:

```powershell
npm.cmd install
```

Nếu PowerShell chặn `npm.ps1`, hãy dùng `npm.cmd`.

### Bước 3 – Khởi động

```powershell
npm.cmd start
```

Mở trình duyệt: `http://localhost:3000`

### Bước 4 – Kiểm thử

1. Nhập họ tên và điểm hợp lệ, nhấn **Tính kết quả học tập**.
2. Kiểm tra điểm trung bình và xếp loại.
3. Thử bỏ trống họ tên hoặc nhập điểm ngoài khoảng 0–10.
4. Mở `http://localhost:3000/duong-dan-khong-co` để kiểm tra trang 404.
5. Quan sát terminal để xem nhật ký yêu cầu.

### Ảnh minh chứng localhost

Chụp ảnh thật và lưu vào `images/`:

| Nội dung | Tên ảnh gợi ý |
|---|---|
| Giao diện nhập điểm | `01-trang-chu.png` |
| Kết quả tính điểm | `02-ket-qua.png` |
| Kiểm tra dữ liệu không hợp lệ | `03-kiem-tra-du-lieu.png` |
| Trang lỗi 404 | `04-loi-404.png` |
| Terminal chạy ứng dụng | `05-terminal.png` |

## 3. Đưa mã nguồn lên GitHub

Repo chính: `NodeJS`; thư mục bài: `Bai04/Bt04`.

Mở PowerShell tại thư mục gốc `NodeJS`, sau đó:

```powershell
git add .
git commit -m "Hoan thanh Bai04 Bt04 - GradeFlow"
git push
```

Nếu chưa thiết lập Git/remote cho repo chính, hãy khởi tạo và kết nối remote GitHub trước khi push.

## 4. Triển khai miễn phí trên Render

1. Đẩy mã nguồn mới nhất lên GitHub.
2. Đăng nhập https://render.com bằng GitHub.
3. Chọn **New → Web Service**, kết nối repo `NodeJS`.
4. Cấu hình:

| Mục | Giá trị |
|---|---|
| Name | `gradeflow-bt04` |
| Root Directory | `Bai04/Bt04` |
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free (nếu có) |

5. Chọn **Create Web Service**, chờ trạng thái **Live**.
6. Mở URL Render được cấp để kiểm tra website.

Ứng dụng tự đọc cổng từ `process.env.PORT`, tương thích với hosting.

### Cập nhật ứng dụng trên hosting qua GitHub

Để đáp ứng yêu cầu cập nhật ít nhất một lần:

1. Sửa một nội dung giao diện trong `views/index.pug`, ví dụ câu giới thiệu.
2. Mở PowerShell tại thư mục gốc `NodeJS`, chạy:

```powershell
git add .
git commit -m "Cap nhat giao dien GradeFlow"
git push
```

3. Render tự triển khai commit mới nếu bật Auto-Deploy.
4. Mở website kiểm tra phiên bản mới; vào **Events** và **Logs** để xem quá trình.

### Thông tin triển khai thực tế

- URL Render: **DÁN URL THẬT CỦA BẠN**
- Ngày triển khai: **BỔ SUNG NGÀY THỰC TẾ**
- Commit cập nhật: **BỔ SUNG MÃ COMMIT / ẢNH MINH CHỨNG**

### Ảnh minh chứng hosting

Lưu ảnh thật trong `images/`:

| Nội dung | Tên ảnh gợi ý |
|---|---|
| Website hoạt động trên Render | `06-render-live.png` |
| Render Logs sau khi truy cập | `07-render-logs.png` |
| Lịch sử cập nhật sau khi push | `08-render-update.png` |

## 5. Cấu trúc thư mục

```text
NodeJS/
└── Bai04/
    └── Bt04/
        ├── server.js
        ├── package.json
        ├── README.md
        ├── .gitignore
        ├── views/
        │   ├── layout.pug
        │   ├── index.pug
        │   ├── result.pug
        │   └── error.pug
        ├── public/
        │   ├── css/style.css
        │   └── js/main.js
        └── images/
```

**Lưu ý:** Hãy thay URL Render và bổ sung ảnh chụp thật trước khi nộp. Không để nguyên các dòng hướng dẫn trong bản nộp cuối cùng.
