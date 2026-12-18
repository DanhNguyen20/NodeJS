
// Import các hàm từ file xulyDiem.js
const { tinhDiemTrungBinh, xepLoai } = require('./xulyDiem');

// Tạo dữ liệu 3 sinh viên
const danhSachSinhVien = [
    {
        hoTen: 'Nguyễn Văn An',
        diemToan: 9,
        diemVan: 8,
        diemAnh: 9
    },
    {
        hoTen: 'Trần Thị Bình',
        diemToan: 7,
        diemVan: 6,
        diemAnh: 7
    },
    {
        hoTen: 'Lê Văn Cường',
        diemToan: 4,
        diemVan: 5,
        diemAnh: 4
    }
];

// Hiển thị kết quả trên Terminal
console.log('===== KẾT QUẢ HỌC TẬP SINH VIÊN =====');

danhSachSinhVien.forEach((sv, index) => {
    const diemTB = tinhDiemTrungBinh(
        sv.diemToan,
        sv.diemVan,
        sv.diemAnh
    );

    const ketQuaXepLoai = xepLoai(diemTB);

    console.log(`\nSinh viên ${index + 1}:`);
    console.log('Họ tên:', sv.hoTen);
    console.log('Điểm trung bình:', diemTB.toFixed(2));
    console.log('Xếp loại:', ketQuaXepLoai);
});
