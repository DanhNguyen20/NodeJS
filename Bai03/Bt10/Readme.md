# BÀI THỰC HÀNH 10 – LIÊN KẾT COLLECTION MONGODB

## 1. Mục tiêu
- Tạo collection `departments` lưu thông tin các khoa.
- Tạo collection `students_join` lưu thông tin sinh viên.
- Sử dụng `aggregate()` kết hợp `$lookup` để liên kết hai collection.
- Hiển thị danh sách sinh viên kèm mã khoa và tên khoa tương ứng.

## 2. Các bước thực hiện

**Bước 1:** Mở thư mục Bt10 trong Visual Studio Code.

**Bước 2:** Khởi tạo dự án và cài thư viện MongoDB nếu chưa có.

```bash
npm init -y
npm install mongodb
```

**Bước 3:** Tạo tập tin `bai10.js` và nhập mã nguồn.

**Bước 4:** Chạy chương trình bằng lệnh:

```bash
node bai10.js
```

**Bước 5:** Kiểm tra kết quả trên Terminal và MongoDB Compass.

## 3. Kết quả thực hiện

- Tạo thành công collection `departments` với 3 khoa.
- Tạo thành công collection `students_join` với 4 sinh viên.
- Liên kết dữ liệu bằng `aggregate()` và `$lookup`.
- Hiển thị mã sinh viên, họ tên, mã khoa và tên khoa tương ứng.

## 4. Ảnh minh chứng

### Ảnh 1: Mã nguồn bai10.js
![Mã nguồn](AnhMinhChung/anh1.png)

### Ảnh 2: Chạy chương trình trên Terminal
![Terminal](AnhMinhChung/anh2.png)

### Ảnh 3: Kết quả liên kết sinh viên với khoa
![Kết quả liên kết](AnhMinhChung/anh3.png)

### Ảnh 4: Collection departments trên MongoDB Compass
![Danh sách khoa](AnhMinhChung/anh4.png)

### Ảnh 5: Collection students_join trên MongoDB Compass
![Danh sách sinh viên](AnhMinhChung/anh5.png)

## 5. Kết luận

Đã hoàn thành bài thực hành liên kết hai collection trong MongoDB bằng `aggregate()` và `$lookup`. Kết quả hiển thị đầy đủ thông tin sinh viên cùng tên khoa tương ứng.

