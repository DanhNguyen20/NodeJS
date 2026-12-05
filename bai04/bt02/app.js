
const express = require("express");
const products = require("./data/products");

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình EJS
app.set("view engine", "ejs");

// Sử dụng thư mục public
app.use(express.static("public"));

// Trang danh sách sản phẩm
app.get("/products", (req, res) => {
    res.render("products", {
        products,
        title: "Danh sách sản phẩm"
    });
});

// Xem chi tiết sản phẩm
app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).render("not-found", {
            message: "Không tìm thấy sản phẩm!"
        });
    }

    res.render("detail", { product });
});

// Tìm kiếm sản phẩm theo tên
app.get("/search", (req, res) => {
    const name = (req.query.name || "").trim();

    const result = products.filter(p =>
        p.name.toLowerCase().includes(name.toLowerCase())
    );

    res.render("products", {
        products: result,
        title: "Kết quả tìm kiếm"
    });
});

// Lọc sản phẩm theo giá
app.get("/filter", (req, res) => {
    const maxPrice = Number(req.query.maxPrice);

    if (
        req.query.maxPrice === undefined ||
        req.query.maxPrice.trim() === "" ||
        !Number.isFinite(maxPrice) ||
        maxPrice < 0
    ) {
        return res.status(400).send("Giá lọc không hợp lệ!");
    }

    const result = products.filter(p => p.price <= maxPrice);

    res.render("products", {
        products: result,
        title: "Sản phẩm theo giá"
    });
});

// Xử lý trang không tồn tại
app.use((req, res) => {
    res.status(404).render("not-found", {
        message: "Trang bạn yêu cầu không tồn tại!"
    });
});

// Khởi chạy server
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
