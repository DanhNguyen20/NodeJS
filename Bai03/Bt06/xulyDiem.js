
// Hàm tính điểm trung bình của 3 môn
function tinhDiemTrungBinh(diemToan, diemVan, diemAnh) {
    return (diemToan + diemVan + diemAnh) / 3;
}

// Hàm xếp loại học tập
function xepLoai(diemTrungBinh) {
    if (diemTrungBinh >= 8) {
        return 'Giỏi';
    } else if (diemTrungBinh >= 6.5) {
        return 'Khá';
    } else if (diemTrungBinh >= 5) {
        return 'Trung bình';
    } else {
        return 'Yếu';
    }
}

// Xuất các hàm để file khác sử dụng
module.exports = {
    tinhDiemTrungBinh,
    xepLoai
};
