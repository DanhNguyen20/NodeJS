function khongTimThay(req, res) {
  res.status(404).render('loi', { tieuDe: 'Không tìm thấy', maLoi: 404, thongBao: 'Trang bạn yêu cầu không tồn tại.' });
}
function xuLyLoi(err, req, res, next) {
  console.error(err.stack || err);
  res.status(500).render('loi', { tieuDe: 'Lỗi máy chủ', maLoi: 500, thongBao: 'Đã xảy ra lỗi. Vui lòng thử lại sau.' });
}
module.exports = { khongTimThay, xuLyLoi };
