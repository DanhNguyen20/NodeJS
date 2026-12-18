# BÀI THỰC HÀNH 09 – XÓA DỮ LIỆU MONGODB

## 1. Mục tiêu
- Kết nối database `qlsinhvien`.
- Sử dụng collection riêng `students_test`.
- Thêm ít nhất 5 sinh viên mẫu.
- Sử dụng `deleteOne()` xóa một sinh viên theo mã.
- Sử dụng `deleteMany()` xóa sinh viên có điểm dưới 5.
- Hiển thị số bản ghi đã xóa và danh sách còn lại bằng `find()`.

## 2. Các bước thực hiện

**Bước 1:** Mở thư mục Bt09 trong Visual Studio Code.

**Bước 2:** Khởi tạo dự án và cài thư viện MongoDB nếu chưa có.

```bash
npm init -y
npm install mongodb
```

**Bước 3:** Tạo tập tin `bai09.js` và nhập mã nguồn.

**Bước 4:** Chạy chương trình bằng lệnh:

```bash
node bai09.js
```

**Bước 5:** Kiểm tra kết quả trên Terminal và MongoDB Compass.

## 3. Kết quả thực hiện

- Thêm thành công 5 sinh viên mẫu vào collection `students_test`.
- Xóa một sinh viên theo mã bằng `deleteOne()`.
- Xóa các sinh viên có điểm dưới 5 bằng `deleteMany()`.
- Hiển thị số bản ghi đã xóa.
- Hiển thị danh sách sinh viên còn lại bằng `find()`.

Kết quả mẫu: xóa 1 sinh viên bằng `deleteOne()`, xóa 2 sinh viên bằng `deleteMany()`, còn lại 2 sinh viên.

## 4. Ảnh minh chứng

### Ảnh 1: Mã nguồn bai09.js
![Mã nguồn](AnhMinhChung/anh1.png)

### Ảnh 2: Chạy chương trình trên Terminal
![Terminal](AnhMinhChung/anh2.png)

### Ảnh 3: Kết quả xóa bằng deleteOne và deleteMany
![Kết quả xóa](AnhMinhChung/anh3.png)

### Ảnh 4: Danh sách sinh viên còn lại
![Danh sách còn lại](AnhMinhChung/anh4.png)

### Ảnh 5: Collection students_test trên MongoDB Compass
![MongoDB Compass](AnhMinhChung/anh5.png)

## 5. Kết luận

Đã hoàn thành bài thực hành xóa dữ liệu trong MongoDB bằng Node.js, sử dụng `deleteOne()`, `deleteMany()` và `find()`.

