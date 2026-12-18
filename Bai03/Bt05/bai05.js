
const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function main() {
    try {
        // 1. Kết nối MongoDB
        await client.connect();
        console.log('Kết nối MongoDB thành công!');

        // 2. Chọn database và collection của Bài 04
        const db = client.db('qlsinhvien');
        const students = db.collection('students');

        // 3. Tìm sinh viên có điểm >= 7 và sắp xếp giảm dần
        console.log('\nDANH SÁCH SINH VIÊN CÓ ĐIỂM TỪ 7 TRỞ LÊN:');

        const danhSach = await students
            .find({ diem: { $gte: 7 } })
            .sort({ diem: -1 })
            .toArray();

        if (danhSach.length === 0) {
            console.log('Không tìm thấy sinh viên phù hợp.');
        } else {
            danhSach.forEach((sv, index) => {
                console.log(`\nSinh viên ${index + 1}:`);
                console.log('Mã sinh viên:', sv.masv);
                console.log('Họ tên:', sv.hoten);
                console.log('Điểm:', sv.diem);
            });
        }

        // 4. Cập nhật điểm sinh viên theo mã sinh viên
        const maSinhVien = 'SV004';
        const diemMoi = 9.5;

        console.log(`\nĐANG CẬP NHẬT ĐIỂM CHO ${maSinhVien}...`);

        const ketQua = await students.updateOne(
            { masv: maSinhVien },
            { $set: { diem: diemMoi } }
        );

        if (ketQua.matchedCount === 0) {
            console.log('Không tìm thấy sinh viên có mã:', maSinhVien);
        } else {
            console.log('Cập nhật điểm thành công!');
            console.log('Số bản ghi được cập nhật:', ketQua.modifiedCount);
        }

        // 5. Hiển thị lại thông tin sau khi cập nhật
        console.log('\nTHÔNG TIN SINH VIÊN SAU KHI CẬP NHẬT:');

        const sinhVienSauCapNhat = await students.findOne({
            masv: maSinhVien
        });

        if (sinhVienSauCapNhat) {
            console.log('Mã sinh viên:', sinhVienSauCapNhat.masv);
            console.log('Họ tên:', sinhVienSauCapNhat.hoten);
            console.log('Điểm mới:', sinhVienSauCapNhat.diem);
        }

    } catch (error) {
        console.log('Có lỗi xảy ra:', error.message);
    } finally {
        await client.close();
        console.log('\nĐã đóng kết nối MongoDB!');
    }
}

main();
