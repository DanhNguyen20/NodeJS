
const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function main() {
    try {
        // 1. Kết nối MongoDB
        await client.connect();
        console.log('Kết nối MongoDB thành công!');

        // 2. Chọn database qlsinhvien
        const db = client.db('qlsinhvien');

        // 3. Chọn hai collection
        const departments = db.collection('departments');
        const students = db.collection('students_join');

        // 4. Tạo dữ liệu khoa mẫu
        const danhSachKhoa = [
            { makhoa: 'CNTT', tenkhoa: 'Công nghệ thông tin' },
            { makhoa: 'QTKD', tenkhoa: 'Quản trị kinh doanh' },
            { makhoa: 'KT', tenkhoa: 'Kế toán' }
        ];

        // 5. Tạo dữ liệu sinh viên mẫu
        const danhSachSinhVien = [
            { masv: 'SV101', hoten: 'Nguyễn Văn An', makhoa: 'CNTT' },
            { masv: 'SV102', hoten: 'Trần Thị Bình', makhoa: 'QTKD' },
            { masv: 'SV103', hoten: 'Lê Văn Cường', makhoa: 'CNTT' },
            { masv: 'SV104', hoten: 'Phạm Thị Dung', makhoa: 'KT' }
        ];

        // Xóa dữ liệu mẫu cũ để chạy lại không bị trùng
        await departments.deleteMany({
            makhoa: { $in: danhSachKhoa.map(khoa => khoa.makhoa) }
        });

        await students.deleteMany({
            masv: { $in: danhSachSinhVien.map(sv => sv.masv) }
        });

        // 6. Thêm dữ liệu vào collection departments
        await departments.insertMany(danhSachKhoa);
        console.log('Đã thêm 3 khoa thành công!');

        // 7. Thêm dữ liệu vào collection students_join
        await students.insertMany(danhSachSinhVien);
        console.log('Đã thêm 4 sinh viên thành công!');

        // 8. Liên kết hai collection bằng aggregate và $lookup
        console.log('\nDANH SÁCH SINH VIÊN KÈM TÊN KHOA:');

        const ketQua = await students.aggregate([
            {
                $lookup: {
                    from: 'departments',
                    localField: 'makhoa',
                    foreignField: 'makhoa',
                    as: 'thongTinKhoa'
                }
            },
            {
                $unwind: '$thongTinKhoa'
            },
            {
                $project: {
                    _id: 0,
                    masv: 1,
                    hoten: 1,
                    makhoa: 1,
                    tenkhoa: '$thongTinKhoa.tenkhoa'
                }
            }
        ]).toArray();

        // 9. Hiển thị kết quả
        ketQua.forEach((sv, index) => {
            console.log(`\nSinh viên ${index + 1}:`);
            console.log('Mã sinh viên:', sv.masv);
            console.log('Họ tên:', sv.hoten);
            console.log('Mã khoa:', sv.makhoa);
            console.log('Tên khoa:', sv.tenkhoa);
        });

        console.log('\nTổng số sinh viên đã liên kết:', ketQua.length);

    } catch (error) {
        console.log('Có lỗi xảy ra:', error.message);
    } finally {
        await client.close();
        console.log('\nĐã đóng kết nối MongoDB!');
    }
}

main();
