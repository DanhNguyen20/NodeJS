# BÀI THỰC HÀNH 08 – QUẢN LÝ TẬP TIN VỚI MODULE FS

## 1. Mục tiêu
Sử dụng module `fs` trong Node.js để:
- Tạo thư mục `data`.
- Tạo tập tin `ghichu.txt` và ghi ít nhất 3 dòng nội dung.
- Đổi tên tập tin thành `ghichu_moi.txt` bằng `fs.rename()`.
- Đọc và hiển thị nội dung tập tin sau khi đổi tên.
- Tạo tập tin `tam.txt` và xóa bằng `fs.unlink()`.
- Hiển thị thông báo sau từng thao tác.

## 2. Các bước thực hiện

**Bước 1:** Mở thư mục Bt08 trong Visual Studio Code.

**Bước 2:** Tạo tập tin `bai08.js` và nhập mã nguồn.

**Bước 3:** Mở Terminal và chạy lệnh:

```bash
node bai08.js
```

**Bước 4:** Kiểm tra kết quả trên Terminal và thư mục data.

## 3. Kết quả thực hiện

- Tạo thư mục data thành công.
- Ghi được 3 dòng nội dung vào ghichu.txt.
- Đổi tên thành ghichu_moi.txt thành công.
- Đọc và hiển thị nội dung sau khi đổi tên.
- Tạo và xóa tam.txt thành công.

## 4. Ảnh minh chứng

### Ảnh 1: Mã nguồn bai08.js
![Mã nguồn](AnhMinhChung/anh1.png)

### Ảnh 2: Chạy chương trình trên Terminal
![Terminal](AnhMinhChung/anh2.png)

### Ảnh 3: Nội dung file ghichu_moi.txt
![Nội dung tập tin](AnhMinhChung/anh3.png)

### Ảnh 4: Thư mục data sau khi thực hiện
![Thư mục data](AnhMinhChung/anh4.png)

## 5. Kết luận

Đã hoàn thành bài thực hành sử dụng module fs để tạo thư mục, ghi tập tin, đổi tên, đọc nội dung và xóa tập tin trong Node.js.
