
// Kết nối MongoDB
const { MongoClient } = require('mongodb');

// Địa chỉ MongoDB
const url = 'mongodb://127.0.0.1:27017';

// Tạo MongoClient
const client = new MongoClient(url);

// Hàm thực hiện chương trình
async function main() {
    try {
        // Kết nối đến MongoDB
        await client.connect();
        console.log('1. Kết nối MongoDB thành công!');

        // Chọn database và collection
        const db = client.db('qlsinhvien');
        const students = db.collection('students');

        // Danh sách 3 sinh viên
        const danhSachSinhVien = [
            {
                masv: 'SV004',
                hoten: 'Nguyễn Văn An',
                tuoi: 20,
                diem: 8.5
            },
            {
                masv: 'SV005',
                hoten: 'Trần Thị Bình',
                tuoi: 21,
                diem: 7.5
            },
            {
                masv: 'SV006',
                hoten: 'Lê Văn Cường',
                tuoi: 19,
                diem: 9.0
            }
        ];

        // Thêm nhiều sinh viên bằng insertMany()
        const ketQua = await students.insertMany(danhSachSinhVien);

        console.log('\n2. Thêm sinh viên thành công!');
        console.log('Số sinh viên đã thêm:', ketQua.insertedCount);

        // Tìm và hiển thị danh sách sinh viên
        console.log('\n3. DANH SÁCH SINH VIÊN TRONG MONGODB:');

        const danhSach = await students.find({}).toArray();

        console.log(danhSach);

        // Hiển thị từng sinh viên
        danhSach.forEach((sv, index) => {
            console.log(`\nSinh viên ${index + 1}:`);
            console.log('Mã sinh viên:', sv.masv);
            console.log('Họ tên:', sv.hoten);
            console.log('Tuổi:', sv.tuoi);
            console.log('Điểm:', sv.diem);
        });

    } catch (error) {
        console.log('Có lỗi xảy ra:', error.message);
    } finally {
        // Đóng kết nối MongoDB
        await client.close();
        console.log('\n4. Đã đóng kết nối MongoDB!');
    }
}

// Chạy chương trình
main();
