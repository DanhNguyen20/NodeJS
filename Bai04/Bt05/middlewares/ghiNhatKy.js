function ghiNhatKy(req, res, next) {
  const thoiGian = new Date().toLocaleString('vi-VN');
  console.log(`[${thoiGian}] ${req.method} ${req.originalUrl}`);
  next();
}
module.exports = { ghiNhatKy };
