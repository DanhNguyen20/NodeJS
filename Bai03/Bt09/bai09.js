
const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function main() {
    try {
        // 1. Kết nối MongoDB
        await client.connect();
        console.log('Kết nối MongoDB thành công!');

        // 2. Chọn database và collection riêng
        const db = client.db('qlsinhvien');
        const students = db.collection('students_test');

        // 3. Tạo dữ liệu mẫu
        const danhSachSinhVien = [
            { masv: 'TEST001', hoten: 'Nguyễn Văn An', tuoi: 20, diem: 8.5 },
            { masv: 'TEST002', hoten: 'Trần Thị Bình', tuoi: 21, diem: 7.0 },
            { masv: 'TEST003', hoten: 'Lê Văn Cường', tuoi: 19, diem: 6.5 },
            { masv: 'TEST004', hoten: 'Phạm Thị Dung', tuoi: 20, diem: 4.5 },
            { masv: 'TEST005', hoten: 'Hoàng Văn Em', tuoi: 22, diem: 3.5 }
        ];

        // Xóa dữ liệu mẫu cũ của bài này để chạy lại không bị trùng
        const maMau = danhSachSinhVien.map(sv => sv.masv);
        await students.deleteMany({ masv: { $in: maMau } });

        const ketQuaThem = await students.insertMany(danhSachSinhVien);
        console.log('\nĐã thêm', ketQuaThem.insertedCount, 'sinh viên mẫu.');

        // 4. Xóa một sinh viên theo mã bằng deleteOne()
        const maSinhVienXoa = 'TEST003';

        const ketQuaXoaMot = await students.deleteOne({
            masv: maSinhVienXoa
        });

        console.log('\nKẾT QUẢ DELETEONE:');
        console.log('Mã sinh viên cần xóa:', maSinhVienXoa);
        console.log('Số bản ghi đã xóa:', ketQuaXoaMot.deletedCount);

        // 5. Xóa sinh viên có điểm dưới 5 bằng deleteMany()
        const ketQuaXoaNhieu = await students.deleteMany({
            diem: { $lt: 5 }
        });

        console.log('\nKẾT QUẢ DELETEMANY:');
        console.log('Số sinh viên có điểm dưới 5 đã xóa:', ketQuaXoaNhieu.deletedCount);

        // 6. Hiển thị danh sách sinh viên còn lại
        console.log('\nDANH SÁCH SINH VIÊN CÒN LẠI:');

        const danhSachConLai = await students.find({}).toArray();

        if (danhSachConLai.length === 0) {
            console.log('Không còn sinh viên nào.');
        } else {
            danhSachConLai.forEach((sv, index) => {
                console.log(`\nSinh viên ${index + 1}:`);
                console.log('Mã sinh viên:', sv.masv);
                console.log('Họ tên:', sv.hoten);
                console.log('Tuổi:', sv.tuoi);
                console.log('Điểm:', sv.diem);
            });
        }

        console.log('\nTổng số sinh viên còn lại:', danhSachConLai.length);

    } catch (error) {
        console.log('Có lỗi xảy ra:', error.message);
    } finally {
        await client.close();
        console.log('\nĐã đóng kết nối MongoDB!');
    }
}

main();
