const Sach = require('../Models/sachModel');

function hienThiDanhSach(req, res) {
  const tuKhoa = req.query.tuKhoa || '';
  res.render('sach/danhSach', { tieuDe: 'Danh sách sách', danhSach: Sach.layTatCa(tuKhoa), tuKhoa });
}
function hienThiChiTiet(req, res, next) {
  const sach = Sach.timTheoMa(req.params.ma);
  if (!sach) return next();
  res.render('sach/chiTiet', { tieuDe: 'Chi tiết sách', sach });
}
function hienThiFormThem(req, res) {
  res.render('sach/form', { tieuDe: 'Thêm sách', sach: {}, hanhDong: '/sach/them', nutBam: 'Lưu sách', loi: [] });
}
function themSach(req, res) {
  const duLieu = layDuLieu(req.body);
  const loi = kiemTra(duLieu);
  if (Sach.timTheoMa(duLieu.ma)) loi.push('Mã sách đã tồn tại.');
  if (loi.length) return res.status(400).render('sach/form', { tieuDe: 'Thêm sách', sach: duLieu, hanhDong: '/sach/them', nutBam: 'Lưu sách', loi });
  Sach.them(duLieu);
  res.redirect('/sach');
}
function hienThiFormSua(req, res, next) {
  const sach = Sach.timTheoMa(req.params.ma);
  if (!sach) return next();
  res.render('sach/form', { tieuDe: 'Cập nhật sách', sach, hanhDong: `/sach/${encodeURIComponent(sach.ma)}/sua`, nutBam: 'Cập nhật', loi: [] });
}
function capNhatSach(req, res, next) {
  const sachCu = Sach.timTheoMa(req.params.ma);
  if (!sachCu) return next();
  const duLieu = layDuLieu(req.body);
  const loi = kiemTra(duLieu);
  if (loi.length) return res.status(400).render('sach/form', { tieuDe: 'Cập nhật sách', sach: { ...duLieu, ma: sachCu.ma }, hanhDong: `/sach/${encodeURIComponent(sachCu.ma)}/sua`, nutBam: 'Cập nhật', loi });
  Sach.capNhat(sachCu.ma, duLieu);
  res.redirect('/sach');
}
function xoaSach(req, res, next) {
  if (!Sach.xoa(req.params.ma)) return next();
  res.redirect('/sach');
}
function layDuLieu(body) {
  return {
    ma: String(body.ma || '').trim().toUpperCase(),
    ten: String(body.ten || '').trim(),
    tacGia: String(body.tacGia || '').trim(),
    theLoai: String(body.theLoai || '').trim(),
    namXuatBan: Number(body.namXuatBan),
    soLuong: Number(body.soLuong)
  };
}
function kiemTra(s) {
  const loi = [];
  const namHienTai = new Date().getFullYear();
  if (!/^[A-Z0-9-]{2,12}$/.test(s.ma)) loi.push('Mã sách phải gồm 2–12 ký tự chữ in hoa, số hoặc dấu gạch ngang.');
  if (s.ten.length < 2 || s.ten.length > 120) loi.push('Tên sách phải từ 2 đến 120 ký tự.');
  if (s.tacGia.length < 2 || s.tacGia.length > 80) loi.push('Tên tác giả phải từ 2 đến 80 ký tự.');
  if (s.theLoai.length < 2 || s.theLoai.length > 50) loi.push('Thể loại phải từ 2 đến 50 ký tự.');
  if (!Number.isInteger(s.namXuatBan) || s.namXuatBan < 1000 || s.namXuatBan > namHienTai) loi.push('Năm xuất bản không hợp lệ.');
  if (!Number.isInteger(s.soLuong) || s.soLuong < 0 || s.soLuong > 100000) loi.push('Số lượng phải là số nguyên từ 0 trở lên.');
  return loi;
}
module.exports = { hienThiDanhSach, hienThiChiTiet, hienThiFormThem, themSach, hienThiFormSua, capNhatSach, xoaSach };
