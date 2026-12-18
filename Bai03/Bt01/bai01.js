
// Lớp SinhVien
class SinhVien {
    constructor(ma, hoTen, tuoi, diem) {
        this.ma = ma;
        this.hoTen = hoTen;
        this.tuoi = tuoi;
        this.diem = diem;
    }
}

// Khởi tạo danh sách 5 sinh viên
const danhSachSinhVien = [
    new SinhVien("SV001", "Nguyễn Văn An", 20, 8.5),
    new SinhVien("SV002", "Trần Thị Bình", 21, 4.5),
    new SinhVien("SV003", "Lê Văn Cường", 19, 7.0),
    new SinhVien("SV004", "Phạm Thị Dung", 22, 3.5),
    new SinhVien("SV005", "Hoàng Văn Em", 20, 6.5)
];

// Sử dụng arrow function để lọc sinh viên đạt yêu cầu
const sinhVienDatYeuCau = danhSachSinhVien.filter(
    (sinhVien) => sinhVien.diem >= 5
);

// Hiển thị danh sách sinh viên đạt yêu cầu
console.log("======================================");
console.log("    DANH SÁCH SINH VIÊN ĐẠT YÊU CẦU");
console.log("======================================");

sinhVienDatYeuCau.forEach((sinhVien) => {
    console.log(`Mã sinh viên: ${sinhVien.ma}`);
    console.log(`Họ và tên: ${sinhVien.hoTen}`);
    console.log(`Tuổi: ${sinhVien.tuoi}`);
    console.log(`Điểm: ${sinhVien.diem}`);
    console.log("--------------------------------------");
});

console.log(`Tổng số sinh viên đạt yêu cầu: ${sinhVienDatYeuCau.length}`);
