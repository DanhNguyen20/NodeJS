
# 👑 GOLDEN FRIEZA FRUIT EMPIRE
## BÀI TẬP 02 - LẬP TRÌNH NODEJS

**Đề tài:** Website quản lý và hiển thị sản phẩm trái cây  
**Công nghệ:** Node.js, Express.js, EJS, HTML, CSS  
**Giao diện:** Golden Frieza - The Golden Emperor of the Universe

---

# PHẦN 1. XÂY DỰNG VÀ CHẠY ỨNG DỤNG TRÊN LOCALHOST

## 1. Giới thiệu đề tài

Xây dựng website cửa hàng trái cây trực tuyến mang phong cách Golden Frieza trong Dragon Ball.

Website được thiết kế với phong cách hoàng kim, sử dụng các màu sắc chủ đạo:
- Vàng kim: thể hiện sức mạnh và quyền lực.
- Đen: tạo cảm giác huyền bí và sang trọng.
- Trắng: tạo điểm nhấn cho giao diện.
- Hiệu ứng phát sáng và chuyển động khi tương tác.

Website cung cấp danh sách các sản phẩm trái cây cùng thông tin chi tiết.

## 2. Các chức năng chính

- Hiển thị danh sách ít nhất 10 sản phẩm tại `/products`.
- Xem chi tiết sản phẩm tại `/products/:id`.
- Tìm kiếm sản phẩm theo tên tại `/search?name=...`.
- Lọc sản phẩm theo giá tối đa tại `/filter?maxPrice=...`.
- Xử lý trường hợp không tìm thấy sản phẩm.
- Hiển thị hình ảnh, tên, giá và danh mục sản phẩm.
- Giao diện responsive trên máy tính và điện thoại.

## 3. Cấu trúc thư mục

```text
Bt02/
│
├── app.js
├── package.json
├── README.md
│
├── data/
│   └── products.js
│
├── public/
│   └── style.css
│
└── views/
    ├── products.ejs
    └── detail.ejs
```

## 4. Các bước thực hiện

### Bước 1: Cài đặt Node.js

Truy cập:
https://nodejs.org/

Tải và cài đặt Node.js trên máy tính.

Kiểm tra phiên bản:

```bash
node -v
npm -v
```

### Bước 2: Mở thư mục dự án

Mở Visual Studio Code và mở thư mục Bt02.

Mở Terminal tại thư mục dự án.

### Bước 3: Cài đặt các thư viện

```bash
npm install
```

Nếu chưa có các thư viện cần thiết:

```bash
npm install express ejs
```

### Bước 4: Khởi chạy website

```bash
npm start
```

Nếu package.json chưa có script start, thêm:

```json
"scripts": {
    "start": "node app.js"
}
```

### Bước 5: Truy cập website

Mở trình duyệt và truy cập:

http://localhost:3000/products

## 5. Kiểm tra các chức năng

### Hiển thị sản phẩm

```text
http://localhost:3000/products
```

### Xem chi tiết sản phẩm

```text
http://localhost:3000/products/1
```

### Tìm kiếm sản phẩm

```text
http://localhost:3000/search?name=Táo
```

### Lọc sản phẩm theo giá

```text
http://localhost:3000/filter?maxPrice=100000
```

### Kiểm tra sản phẩm không tồn tại

```text
http://localhost:3000/products/999
```

## 6. Hình ảnh minh chứng chạy trên máy cá nhân

Chụp ảnh màn hình các bước sau và thêm vào README:

### Hình 1: Cấu trúc thư mục dự án

![Cấu trúc thư mục dự án](images/cau-truc-thu-muc.png)

### Hình 2: Cài đặt thư viện thành công

![Cài đặt thư viện](images/npm-install.png)

### Hình 3: Chạy ứng dụng bằng Terminal

![Chạy ứng dụng](images/npm-start.png)

### Hình 4: Giao diện danh sách sản phẩm

![Danh sách sản phẩm](images/products.png)

### Hình 5: Giao diện chi tiết sản phẩm

![Chi tiết sản phẩm](images/detail.png)

### Hình 6: Chức năng tìm kiếm

![Tìm kiếm sản phẩm](images/search.png)

### Hình 7: Chức năng lọc giá

![Lọc sản phẩm](images/filter.png)

### Hình 8: Trường hợp không tìm thấy sản phẩm

![Không tìm thấy sản phẩm](images/not-found.png)

---

# PHẦN 2. TRIỂN KHAI ỨNG DỤNG LÊN HOSTING MIỄN PHÍ

## 1. Giới thiệu

Sử dụng nền tảng Render để triển khai ứng dụng Node.js lên Internet.

Website sau khi triển khai có thể truy cập thông qua đường dẫn công khai.

Trang chủ Render:

https://render.com/

## 2. Các bước triển khai

### Bước 1: Đưa source code lên GitHub

Tạo repository trên GitHub với cấu trúc:

```text
NodeJS/
└── Bai04/
    └── Bt02/
        ├── app.js
        ├── package.json
        ├── README.md
        ├── data/
        ├── public/
        └── views/
```

Đẩy source code lên GitHub.

### Bước 2: Chuẩn bị ứng dụng để triển khai

Trong file app.js, sử dụng cổng PORT của môi trường hosting:

```javascript
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

Đảm bảo package.json có lệnh:

```json
"scripts": {
    "start": "node app.js"
}
```

### Bước 3: Tạo Web Service trên Render

1. Truy cập https://render.com/
2. Đăng ký hoặc đăng nhập tài khoản.
3. Chọn New.
4. Chọn Web Service.
5. Kết nối tài khoản GitHub.
6. Chọn repository chứa dự án Bt02.
7. Cấu hình:

```text
Runtime: Node
Build Command: npm install
Start Command: npm start
```

8. Chọn gói miễn phí nếu khả dụng.
9. Nhấn Deploy Web Service.

### Bước 4: Kiểm tra ứng dụng

Sau khi Render triển khai thành công, truy cập đường dẫn được cấp.

Kiểm tra các chức năng:
- Hiển thị danh sách sản phẩm.
- Xem chi tiết sản phẩm.
- Tìm kiếm sản phẩm.
- Lọc sản phẩm theo giá.
- Xử lý sản phẩm không tồn tại.

## 3. Hình ảnh minh chứng triển khai

### Hình 1: Repository trên GitHub

![GitHub Repository](images/github.png)

### Hình 2: Cấu hình Web Service trên Render

![Render Configuration](images/render-config.png)

### Hình 3: Triển khai ứng dụng thành công

![Render Deployment](images/render-success.png)

### Hình 4: Giao diện website sau triển khai

![Website Deployment](images/deployed-website.png)

## 4. Đường dẫn ứng dụng

**GitHub Repository:**

Dán đường dẫn repository của bạn tại đây.

**Website đã triển khai:**

Dán đường dẫn Render của bạn tại đây.

Ví dụ:

```text
https://ten-du-an.onrender.com/products
```

---

# KẾT LUẬN

Qua bài tập này, em đã xây dựng được website quản lý và hiển thị sản phẩm trái cây bằng Node.js và Express.js.

Website đáp ứng các yêu cầu:
- Hiển thị danh sách sản phẩm.
- Xem chi tiết sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo giá.
- Xử lý trường hợp không tìm thấy sản phẩm.
- Thiết kế giao diện theo phong cách Golden Frieza.
- Triển khai ứng dụng lên hosting miễn phí.

**Em xin chân thành cảm ơn!**

👑 GOLDEN FRIEZA FRUIT EMPIRE  
THE GOLDEN EMPEROR OF THE UNIVERSE
