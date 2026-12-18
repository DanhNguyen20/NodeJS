let danhSachSach = [
  { ma: 'S001', ten: 'Dế Mèn phiêu lưu ký', tacGia: 'Tô Hoài', theLoai: 'Văn học', namXuatBan: 1941, soLuong: 12 },
  { ma: 'S002', ten: 'Tuổi thơ dữ dội', tacGia: 'Phùng Quán', theLoai: 'Văn học', namXuatBan: 1988, soLuong: 8 },
  { ma: 'S003', ten: 'Cho tôi xin một vé đi tuổi thơ', tacGia: 'Nguyễn Nhật Ánh', theLoai: 'Văn học', namXuatBan: 2008, soLuong: 15 },
  { ma: 'S004', ten: 'Mắt biếc', tacGia: 'Nguyễn Nhật Ánh', theLoai: 'Tiểu thuyết', namXuatBan: 1990, soLuong: 10 },
  { ma: 'S005', ten: 'Nhà giả kim', tacGia: 'Paulo Coelho', theLoai: 'Tiểu thuyết', namXuatBan: 1988, soLuong: 7 },
  { ma: 'S006', ten: 'Đắc nhân tâm', tacGia: 'Dale Carnegie', theLoai: 'Kỹ năng sống', namXuatBan: 1936, soLuong: 20 },
  { ma: 'S007', ten: 'Tu duy nhanh và chậm', tacGia: 'Daniel Kahneman', theLoai: 'Tâm lý', namXuatBan: 2011, soLuong: 6 },
  { ma: 'S008', ten: 'Lược sử thời gian', tacGia: 'Stephen Hawking', theLoai: 'Khoa học', namXuatBan: 1988, soLuong: 9 },
  { ma: 'S009', ten: 'Harry Potter và hòn đá phù thủy', tacGia: 'J. K. Rowling', theLoai: 'Fantasy', namXuatBan: 1997, soLuong: 11 },
  { ma: 'S010', ten: 'Cà phê cùng Tony', tacGia: 'Tony Buổi Sáng', theLoai: 'Kỹ năng sống', namXuatBan: 2015, soLuong: 14 }
];

function layTatCa(tuKhoa = '') {
  const tuKhoaChuan = tuKhoa.trim().toLocaleLowerCase('vi');
  if (!tuKhoaChuan) return [...danhSachSach];
  return danhSachSach.filter(s =>
    [s.ma, s.ten, s.tacGia, s.theLoai].some(v => v.toLocaleLowerCase('vi').includes(tuKhoaChuan))
  );
}
function timTheoMa(ma) { return danhSachSach.find(s => s.ma === ma); }
function them(sach) { danhSachSach.push(sach); }
function capNhat(ma, duLieu) {
  const index = danhSachSach.findIndex(s => s.ma === ma);
  if (index === -1) return false;
  danhSachSach[index] = { ...danhSachSach[index], ...duLieu, ma };
  return true;
}
function xoa(ma) {
  const index = danhSachSach.findIndex(s => s.ma === ma);
  if (index === -1) return false;
  danhSachSach.splice(index, 1);
  return true;
}
module.exports = { layTatCa, timTheoMa, them, capNhat, xoa };
