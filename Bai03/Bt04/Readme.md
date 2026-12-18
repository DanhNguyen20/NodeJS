# BÀI TẬP 04 - KẾT NỐI VÀ THAO TÁC MONGODB

## 1. Mục tiêu bài tập

- Kết nối MongoDB đang chạy trên máy tính.
- Sử dụng database qlsinhvien.
- Sử dụng collection students.
- Thêm ít nhất 3 sinh viên bằng insertMany().
- Sử dụng find() để hiển thị danh sách sinh viên.
- Đóng kết nối sau khi hoàn thành.

## 2. Các bước thực hiện

### Bước 1: Tạo thư mục Bt04

Tạo thư mục Bt04 trong Bai03 của repository NodeJS.

### Bước 2: Cài đặt thư viện MongoDB

Sử dụng lệnh:

```bash
npm.cmd init -y
npm.cmd install mongodb
```

### Bước 3: Tạo tập tin bai04.js

Khai báo thư viện:

```javascript
const { MongoClient } = require('mongodb');
```

### Bước 4: Kết nối MongoDB

Sử dụng địa chỉ:

```javascript
const url = 'mongodb://127.0.0.1:27017';
```

Kết nối đến database qlsinhvien và collection students.

### Bước 5: Thêm dữ liệu sinh viên

Sử dụng insertMany() để thêm 3 sinh viên gồm:
- Mã sinh viên.
- Họ tên.
- Tuổi.
- Điểm.

### Bước 6: Hiển thị dữ liệu

Sử dụng find({}).toArray() để lấy danh sách sinh viên và hiển thị bằng console.log().

### Bước 7: Đóng kết nối

Sử dụng client.close() để đóng kết nối MongoDB sau khi hoàn thành.

## 3. Lệnh chạy chương trình

```bash
node bai04.js
```

## 4. Kết quả thực hiện

- Kết nối MongoDB thành công.
- Thêm thành công 3 sinh viên.
- Hiển thị danh sách sinh viên trên Terminal.
- Dữ liệu được lưu trong database qlsinhvien, collection students.
- Đóng kết nối MongoDB thành công.

## 5. Ảnh minh chứng

Lưu ảnh vào thư mục AnhMinhChung:

- anh1.png: Mã nguồn bai04.js trong VS Code.
- anh2.png: Terminal hiển thị kết quả chạy node bai04.js.
- anh3.png: MongoDB Compass hiển thị database qlsinhvien.
- anh4.png: Collection students hiển thị dữ liệu sinh viên.

## 6. Liên kết GitHub

Repository: NodeJS

Thư mục bài tập: Bai03/Bt04

Link GitHub: (Dán liên kết repository tại đây.)

## 7. Kết luận

Đã hoàn thành bài thực hành kết nối Node.js với MongoDB, thêm dữ liệu sinh viên bằng insertMany(), truy vấn bằng find() và đóng kết nối sau khi hoàn thành.