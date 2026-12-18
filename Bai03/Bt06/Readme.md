# BÀI THỰC HÀNH 06 – XÂY DỰNG VÀ SỬ DỤNG MODULE NODE.JS

## 1. Mục tiêu
- Xây dựng module xử lý điểm trong file `xulyDiem.js`.
- Viết hàm tính điểm trung bình của 3 môn.
- Viết hàm xếp loại học tập.
- Sử dụng `module.exports` để xuất các hàm.
- Sử dụng `require()` để gọi module trong file `bai06.js`.
- Tạo dữ liệu 3 sinh viên và hiển thị kết quả trên Terminal.

## 2. Các bước thực hiện

**Bước 1:** Tạo thư mục `Bt06` trong thư mục `Bai03`.

**Bước 2:** Tạo file `xulyDiem.js` và viết các hàm tính điểm trung bình, xếp loại.

**Bước 3:** Sử dụng `module.exports` để xuất hai hàm.

**Bước 4:** Tạo file `bai06.js`, sử dụng `require('./xulyDiem')` để gọi các hàm.

**Bước 5:** Tạo dữ liệu 3 sinh viên và hiển thị họ tên, điểm trung bình, xếp loại.

## 3. Lệnh thực hiện

Mở Terminal tại thư mục `Bt06` và chạy:

```bash
node bai06.js
```

## 4. Kết quả thực hiện

Chương trình hiển thị thông tin của 3 sinh viên gồm:
- Họ tên.
- Điểm trung bình của 3 môn.
- Xếp loại học tập: Giỏi, Khá, Trung bình hoặc Yếu.

## 5. Ảnh minh chứng

### Ảnh 1: File xulyDiem.js
![Module xử lý điểm](AnhMinhChung/anh1.png)

### Ảnh 2: File bai06.js
![Chương trình chính](AnhMinhChung/anh2.png)

### Ảnh 3: Chạy chương trình trên Terminal
![Chạy chương trình](AnhMinhChung/anh3.png)

### Ảnh 4: Kết quả hiển thị
![Kết quả học tập](AnhMinhChung/anh4.png)

## 6. Kết luận

Đã hoàn thành bài thực hành xây dựng và sử dụng module trong Node.js bằng `module.exports` và `require()`. Chương trình tính điểm trung bình và xếp loại học tập cho 3 sinh viên đúng theo yêu cầu đề bài.
