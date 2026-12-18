const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// Dữ liệu mẫu: 10 sản phẩm theo yêu cầu bài thực hành.
const products = [
  { id: 1, code: "SP01", name: "Bánh kem dâu", price: 250000, category: "Bánh kem", slug: "banh-kem", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900", description: "Bánh kem mềm mịn với lớp kem tươi béo nhẹ, trang trí dâu tây tươi. Phù hợp cho sinh nhật và những dịp đặc biệt.", tag: "Bán chạy" },
  { id: 2, code: "SP02", name: "Bánh tiramisu", price: 180000, category: "Bánh lạnh", slug: "banh-lanh", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900", description: "Tiramisu nhiều lớp mềm mượt, thơm vị cà phê và phủ bột cacao.", tag: "Được yêu thích" },
  { id: 3, code: "SP03", name: "Bánh mousse socola", price: 200000, category: "Bánh mousse", slug: "banh-mousse", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900", description: "Mousse socola đậm vị, kết cấu mềm mịn, dành cho tín đồ socola.", tag: "Mới" },
  { id: 4, code: "SP04", name: "Bánh cupcake vani", price: 35000, category: "Cupcake", slug: "cupcake", image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=900", description: "Cupcake vani nhỏ xinh với lớp kem trang trí nhẹ nhàng.", tag: "Nổi bật" },
  { id: 5, code: "SP05", name: "Bánh su kem", price: 15000, category: "Bánh ngọt", slug: "banh-ngot", image: "https://images.unsplash.com/photo-1551024506-0pel7c9b3a8f?w=900", description: "Vỏ bánh mềm nhẹ, bên trong là nhân kem trứng thơm béo.", tag: "Giá tốt" },
  { id: 6, code: "SP06", name: "Bánh red velvet", price: 220000, category: "Bánh kem", slug: "banh-kem", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=900", description: "Cốt bánh đỏ nhung mềm ẩm kết hợp kem phô mai chua dịu.", tag: "Bán chạy" },
  { id: 7, code: "SP07", name: "Bánh croissant", price: 30000, category: "Bánh mì", slug: "banh-mi", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900", description: "Bánh sừng bò nhiều lớp, thơm bơ và có lớp vỏ vàng giòn.", tag: "Mỗi ngày" },
  { id: 8, code: "SP08", name: "Bánh macaron", price: 25000, category: "Bánh ngọt", slug: "banh-ngot", image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=900", description: "Macaron vỏ giòn nhẹ, nhân mềm, nhiều màu sắc xinh xắn.", tag: "Dễ thương" },
  { id: 9, code: "SP09", name: "Bánh cheesecake", price: 190000, category: "Bánh lạnh", slug: "banh-lanh", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900", description: "Cheesecake béo thơm, vị phô mai cân bằng cùng lớp đế bánh giòn.", tag: "Được yêu thích" },
  { id: 10, code: "SP10", name: "Bánh bông lan trứng muối", price: 150000, category: "Bánh mặn", slug: "banh-man", image: "https://images.unsplash.com/photo-1607478900766-efe13248b125?w=900", description: "Bông lan mềm xốp kết hợp sốt phô mai và trứng muối đậm đà.", tag: "Đặc biệt" }
];

const categories = [
  { name: "Bánh kem", slug: "banh-kem", description: "Những chiếc bánh kem ngọt ngào cho ngày đặc biệt.", image: products[0].image },
  { name: "Bánh lạnh", slug: "banh-lanh", description: "Mát lạnh, mềm mịn và thơm ngon trong từng miếng bánh.", image: products[1].image },
  { name: "Bánh mousse", slug: "banh-mousse", description: "Mousse mềm mượt với nhiều hương vị hấp dẫn.", image: products[2].image },
  { name: "Cupcake", slug: "cupcake", description: "Những chiếc bánh nhỏ xinh cho ngày thêm vui.", image: products[3].image },
  { name: "Bánh ngọt", slug: "banh-ngot", description: "Các món bánh ngọt thơm ngon dùng mỗi ngày.", image: products[4].image },
  { name: "Bánh mì", slug: "banh-mi", description: "Bánh mì và bánh nướng thơm mùi bơ.", image: products[6].image },
  { name: "Bánh mặn", slug: "banh-man", description: "Hương vị mặn mà cho những ai thích đổi vị.", image: products[9].image }
];

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + "đ";
}

app.locals.formatPrice = formatPrice;
app.locals.categories = categories;

// Trang chủ
app.get("/", (req, res) => {
  res.render("home", {
    title: "Trang chủ",
    featuredProducts: products.slice(0, 5),
    categories,
    products
  });
});

// Tất cả sản phẩm
app.get("/products", (req, res) => {
  res.render("products", {
    title: "Tất cả sản phẩm",
    heading: "Tất cả sản phẩm",
    description: "Khám phá những chiếc bánh thơm ngon tại Sweet Cake.",
    products
  });
});

// Chi tiết sản phẩm
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(item => item.id === id);

  if (!product) {
    return res.status(404).render("not-found", {
      title: "Không tìm thấy sản phẩm",
      message: "Sản phẩm bạn đang tìm không tồn tại hoặc đã được cập nhật."
    });
  }

  const relatedProducts = products
    .filter(item => item.slug === product.slug && item.id !== product.id)
    .slice(0, 4);

  res.render("detail", { title: product.name, product, relatedProducts });
});

// Trang danh mục riêng
app.get("/categories/:slug", (req, res) => {
  const category = categories.find(item => item.slug === req.params.slug);

  if (!category) {
    return res.status(404).render("not-found", {
      title: "Không tìm thấy danh mục",
      message: "Danh mục bạn yêu cầu hiện chưa có."
    });
  }

  const categoryProducts = products.filter(item => item.slug === category.slug);
  res.render("category", {
    title: category.name,
    category,
    products: categoryProducts
  });
});

// Tìm kiếm theo tên: /search?name=bánh kem
app.get("/search", (req, res) => {
  const name = (req.query.name || "").trim();
  const normalizedName = name.toLocaleLowerCase("vi");

  const results = name
    ? products.filter(item => item.name.toLocaleLowerCase("vi").includes(normalizedName))
    : [];

  res.render("search", {
    title: "Tìm kiếm sản phẩm",
    name,
    products: results
  });
});

// Lọc theo giá tối đa: /filter?maxPrice=100000
app.get("/filter", (req, res) => {
  const rawMaxPrice = req.query.maxPrice;
  const maxPrice = Number(rawMaxPrice);
  const validPrice = rawMaxPrice !== undefined && rawMaxPrice !== "" &&
    Number.isFinite(maxPrice) && maxPrice >= 0;

  const results = validPrice
    ? products.filter(item => item.price <= maxPrice).sort((a, b) => a.price - b.price)
    : [];

  res.render("filter", {
    title: "Lọc sản phẩm theo giá",
    maxPrice: validPrice ? maxPrice : "",
    validPrice,
    products: results
  });
});

// Trang không tồn tại
app.use((req, res) => {
  res.status(404).render("not-found", {
    title: "Không tìm thấy trang",
    message: "Đường dẫn bạn truy cập không tồn tại."
  });
});

app.listen(PORT, () => {
  console.log(`Sweet Cake đang chạy tại http://localhost:${PORT}`);
});
