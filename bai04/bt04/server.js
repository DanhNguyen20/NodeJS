const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

// Middleware ghi nhật ký yêu cầu
app.use((req, res, next) => {
  const time = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get("/", (req, res) => {
  res.render("index", { title: "Tính điểm học tập", errors: [], values: {} });
});

app.post("/ket-qua", (req, res, next) => {
  try {
    const { fullName, regular, midterm, finalExam } = req.body;
    const values = { fullName, regular, midterm, finalExam };
    const errors = [];

    if (!fullName || !fullName.trim()) errors.push("Vui lòng nhập họ và tên.");
    else if (fullName.trim().length < 2 || fullName.trim().length > 60) errors.push("Họ tên phải từ 2 đến 60 ký tự.");

    const fields = [
      ["Điểm thường xuyên", regular],
      ["Điểm giữa kỳ", midterm],
      ["Điểm cuối kỳ", finalExam]
    ];
    for (const [label, value] of fields) {
      if (value === undefined || String(value).trim() === "") errors.push(`${label} không được để trống.`);
      else if (!Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 10) errors.push(`${label} phải là số từ 0 đến 10.`);
    }

    if (errors.length) return res.status(400).render("index", { title: "Kiểm tra thông tin", errors, values });

    const average = Number((Number(regular) * .2 + Number(midterm) * .3 + Number(finalExam) * .5).toFixed(2));
    let classification, description, resultClass;
    if (average >= 8.5) {
      classification = "Xuất sắc"; description = "Kết quả rất ấn tượng! Hãy tiếp tục phát huy nhé."; resultClass = "excellent";
    } else if (average >= 7) {
      classification = "Khá"; description = "Bạn đang có nền tảng tốt. Hãy duy trì phong độ!"; resultClass = "good";
    } else if (average >= 5) {
      classification = "Trung bình"; description = "Bạn đã đạt yêu cầu. Hãy dành thêm thời gian ôn tập."; resultClass = "average";
    } else {
      classification = "Chưa đạt"; description = "Đừng nản lòng, hãy lập kế hoạch học tập và cải thiện từng ngày."; resultClass = "low";
    }
    res.render("result", { title: "Kết quả học tập", fullName: fullName.trim(), regular: Number(regular), midterm: Number(midterm), finalExam: Number(finalExam), average, classification, description, resultClass });
  } catch (error) { next(error); }
});

// Middleware 404
app.use((req, res) => res.status(404).render("error", { title: "Không tìm thấy trang", code: 404, message: "Đường dẫn bạn truy cập không tồn tại." }));

// Middleware xử lý lỗi tập trung
app.use((err, req, res, next) => {
  console.error("Lỗi ứng dụng:", err.stack || err);
  res.status(500).render("error", { title: "Có lỗi xảy ra", code: 500, message: "Hệ thống gặp sự cố. Vui lòng thử lại sau." });
});

app.listen(PORT, "0.0.0.0", () => console.log(`GradeFlow đang chạy tại http://localhost:${PORT}`));