# BÀI THỰC HÀNH 07 – NODE.JS HTTP VÀ URL

## 1. Mục tiêu
- Sử dụng module `http` để tạo Web Server.
- Sử dụng đối tượng `URL` để phân tích đường dẫn và tham số.
- Tạo Web Server chạy tại cổng 3001.
- Xử lý chức năng chào hỏi và tính tổng hai số.
- Kiểm tra tham số và xử lý lỗi khi dữ liệu không hợp lệ.

## 2. Các bước thực hiện

**Bước 1: Mở thư mục Bt07 trong Visual Studio Code.**

**Bước 2: Tạo tập tin `bai07.js` và nhập mã nguồn.**

**Bước 3: Mở Terminal và chạy chương trình.**

```bash
node bai07.js
```

**Bước 4: Mở trình duyệt và kiểm tra các đường dẫn.**

- Chào hỏi: `http://localhost:3001/hello?name=Minh`
- Tính tổng: `http://localhost:3001/sum?a=10&b=20`
- Kiểm tra thiếu tham số: `http://localhost:3001/hello`
- Kiểm tra dữ liệu không hợp lệ: `http://localhost:3001/sum?a=abc&b=20`

## 3. Kết quả thực hiện

- Web Server khởi động thành công tại cổng 3001.
- Truy cập `/hello?name=Minh` hiển thị lời chào.
- Truy cập `/sum?a=10&b=20` hiển thị tổng bằng 30.
- Chương trình thông báo lỗi khi thiếu tham số hoặc dữ liệu không hợp lệ.
- Đường dẫn không tồn tại trả về lỗi 404.

## 4. Ảnh minh chứng

### Ảnh 1: Mã nguồn bai07.js
![Mã nguồn](AnhMinhChung/anh1.png)

### Ảnh 2: Chạy Web Server trên Terminal
![Terminal](AnhMinhChung/anh2.png)

### Ảnh 3: Kết quả chức năng chào hỏi
![Chào hỏi](AnhMinhChung/anh3.png)

### Ảnh 4: Kết quả tính tổng
![Tính tổng](AnhMinhChung/anh4.png)

### Ảnh 5: Kết quả kiểm tra lỗi
![Kiểm tra lỗi](AnhMinhChung/anh5.png)

## 5. Kết luận

Đã hoàn thành bài thực hành sử dụng module HTTP và đối tượng URL trong Node.js để xây dựng Web Server, xử lý tham số truy vấn và trả về kết quả theo yêu cầu.
