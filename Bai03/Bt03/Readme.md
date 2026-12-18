# BÀI TẬP 03 - LÀM VIỆC VỚI TẬP TIN BẰNG MODULE FS

## 1. Mục tiêu bài tập

- Sử dụng module fs của Node.js.
- Tạo tập tin thongtin.txt.
- Đọc và hiển thị nội dung tập tin lên Terminal.
- Sử dụng appendFile() để ghi nối thêm tên lớp.
- Đọc lại tập tin để kiểm tra nội dung sau cập nhật.

## 2. Các bước thực hiện

### Bước 1: Tạo thư mục Bt03

Tạo thư mục Bt03 bên trong Bai03 của repository NodeJS.

### Bước 2: Tạo tập tin bai03.js

Khai báo module fs:

```javascript
const fs = require('fs');
```

### Bước 3: Tạo tập tin thongtin.txt

Sử dụng hàm writeFile() để ghi họ tên và mã sinh viên vào tập tin.

### Bước 4: Đọc tập tin

Sử dụng hàm readFile() để đọc và hiển thị nội dung ban đầu.

### Bước 5: Ghi nối thêm tên lớp

Sử dụng hàm appendFile():

```javascript
fs.appendFile('thongtin.txt', `Tên lớp: ${tenLop}\n`, callback);
```

### Bước 6: Đọc lại tập tin

Sử dụng readFile() để kiểm tra nội dung sau khi cập nhật.

## 3. Lệnh chạy chương trình

```bash
node bai03.js
```

## 4. Kết quả thực hiện

- Tạo thành công tập tin thongtin.txt.
- Đọc được họ tên và mã sinh viên.
- Ghi nối thêm tên lớp thành công.
- Đọc lại và hiển thị đầy đủ nội dung sau cập nhật.

## 5. Ảnh minh chứng

Lưu ảnh vào thư mục AnhMinhChung:

- anh1.png: Mã nguồn bai03.js trong VS Code.
- anh2.png: Terminal hiển thị kết quả chạy node bai03.js.
- anh3.png: Nội dung tập tin thongtin.txt sau khi cập nhật.

## 6. Liên kết GitHub

Repository: NodeJS

Thư mục bài tập: Bai03/Bt03

Link GitHub: (Dán liên kết repository tại đây.)

## 7. Kết luận

Đã hoàn thành bài thực hành sử dụng module fs trong Node.js để tạo, đọc và ghi nối thêm nội dung tập tin bằng appendFile().