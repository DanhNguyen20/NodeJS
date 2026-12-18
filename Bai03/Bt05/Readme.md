# BÀI THỰC HÀNH 05 – TRUY VẤN VÀ CẬP NHẬT DỮ LIỆU MONGODB

## 1. Mục tiêu
Sử dụng collection `students` của database `qlsinhvien` từ Bài 04 để thực hiện:
- Tìm sinh viên có điểm lớn hơn hoặc bằng 7 bằng `find()` và `$gte`.
- Sắp xếp điểm theo thứ tự giảm dần bằng `sort()`.
- Cập nhật điểm sinh viên theo mã `masv` bằng `updateOne()` và `$set`.
- Hiển thị lại thông tin sinh viên sau khi cập nhật.

## 2. Các bước thực hiện

**Bước 1: Mở thư mục Bt05 trong VS Code.**

**Bước 2: Khởi tạo dự án và cài thư viện MongoDB.**

```bash
npm init -y
npm install mongodb
```

**Bước 3: Tạo tập tin `bai05.js` và viết chương trình theo yêu cầu.**

**Bước 4: Chạy chương trình.**

```bash
node bai05.js
```

**Bước 5: Kiểm tra kết quả trên Terminal và MongoDB Compass.**

## 3. Kết quả thực hiện

- Hiển thị danh sách sinh viên có điểm từ 7 trở lên.
- Kết quả được sắp xếp theo điểm giảm dần.
- Cập nhật điểm sinh viên theo mã sinh viên thành công.
- Hiển thị lại thông tin sau cập nhật.

## 4. Ảnh minh chứng

### Ảnh 1: Mã nguồn chương trình
![Mã nguồn bài 05](AnhMinhChung/anh1.png)

### Ảnh 2: Chạy chương trình trên Terminal
![Chạy chương trình](AnhMinhChung/anh2.png)

### Ảnh 3: Kết quả lọc và sắp xếp sinh viên
![Kết quả lọc và sắp xếp](AnhMinhChung/anh3.png)

### Ảnh 4: Kết quả cập nhật dữ liệu
![Kết quả cập nhật](AnhMinhChung/anh4.png)

## 5. Kết luận

Đã hoàn thành bài thực hành truy vấn và cập nhật dữ liệu MongoDB bằng Node.js. Chương trình thực hiện đúng các yêu cầu đề bài.
