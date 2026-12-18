BÀI 04: XÂY DỰNG WEB VỚI EXPRESS FRAMEWORK
1. Thông tin bài tập
Môn học: Lập trình NodeJS
Bài: Bài 04 - Xây dựng web với nền tảng Express (Express Framework)
Tên dự án: Baitapvidu
Công nghệ sử dụng: Node.js, Express.js, Pug, Body-parser
Công cụ lập trình: Visual Studio Code
2. Giới thiệu dự án

Xây dựng ứng dụng máy tính đơn giản sử dụng Express.js và mô hình MVC (Model - View - Controller).

Ứng dụng cho phép người dùng nhập hai số và thực hiện bốn phép tính cơ bản:

Phép cộng (Add).
Phép trừ (Subtract).
Phép nhân (Multiply).
Phép chia (Divide).

Kết quả được hiển thị trực tiếp trên giao diện website.

3. Cấu trúc thư mục dự án
text
Baitapvidu/
│
├── controllers/
│   └── calculatorController.js
│
├── models/
│   └── calculatorModel.js
│
├── public/
│   └── styles.css
│
├── views/
│   └── calculator.pug
│
├── images/
│   ├── 01-cautruc.png
│   ├── 02-caidat.png
│   ├── 03-server.png
│   ├── 04-giaodien.png
│   └── 05-ketqua.png
│
├── app.js
├── package.json
├── package-lock.json
└── README.md

4. Các bước thực hiện
Bước 1: Khởi tạo dự án

Mở Terminal tại thư mục Baitapvidu và thực hiện lệnh:

bash
npm init -y

Bước 2: Cài đặt các thư viện cần thiết
bash
npm install express pug body-parser

Bước 3: Xây dựng cấu trúc MVC

Tạo các thư mục và tập tin:

controllers: Chứa file xử lý yêu cầu.
models: Chứa logic tính toán.
views: Chứa giao diện Pug.
public: Chứa file CSS.
app.js: File cấu hình và khởi chạy ứng dụng Express.
Bước 4: Khởi chạy ứng dụng

Sử dụng lệnh:

bash
node app.js


Khi chạy thành công, Terminal hiển thị:

text
Server is running on port 3000

Bước 5: Truy cập website

Mở trình duyệt và truy cập:

http://localhost:3000/calculator

5. Kết quả thực hiện

Ứng dụng máy tính thực hiện được các phép tính:

Phép tính	Dữ liệu	Kết quả
Cộng	10 + 5	15
Trừ	10 - 5	5
Nhân	10 * 5	50
Chia	10 / 5	2

Ứng dụng sử dụng mô hình MVC để phân chia rõ ràng phần xử lý dữ liệu, điều khiển và giao diện người dùng.

6. Hình ảnh minh họa
Ảnh 1: Cấu trúc thư mục dự án

!Cấu trúc thư mục

Ảnh 2: Cài đặt các thư viện

!Cài đặt thư viện

Ảnh 3: Khởi chạy Server thành công

!Server chạy thành công

Ảnh 4: Giao diện máy tính

!Giao diện máy tính

Ảnh 5: Kết quả thực hiện phép tính

!Kết quả tính toán

7. Kết luận

Qua bài thực hành, em đã tìm hiểu và áp dụng được các kiến thức cơ bản về Express.js, mô hình MVC, Route, Middleware, Template Engine và xử lý lỗi.

Đồng thời, em đã xây dựng thành công ứng dụng máy tính đơn giản bằng Node.js và Express.js.
