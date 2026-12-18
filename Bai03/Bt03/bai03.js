
// Sử dụng module fs
const fs = require('fs');

// Thông tin sinh viên
const hoTen = 'Nguyễn Thành Danh';
const maSinhVien = 'CDCNTT!*B)%';
const tenLop = 'CNTT18B';

// Nội dung ban đầu
const noiDung = `Họ và tên: ${hoTen}
Mã sinh viên: ${maSinhVien}
`;

// Tạo tập tin thongtin.txt
fs.writeFileSync('thongtin.txt', noiDung);

console.log('1. Đã tạo tập tin thongtin.txt thành công!');

// Đọc và hiển thị nội dung ban đầu
console.log('\n2. Nội dung tập tin ban đầu:');
console.log(fs.readFileSync('thongtin.txt', 'utf8'));

// Ghi nối thêm tên lớp bằng appendFile()
fs.appendFileSync(
    'thongtin.txt',
    `Tên lớp: ${tenLop}\n`
);

console.log('3. Đã ghi nối thêm tên lớp thành công!');

// Đọc lại tập tin sau khi cập nhật
console.log('\n4. Nội dung tập tin sau khi cập nhật:');
console.log(fs.readFileSync('thongtin.txt', 'utf8'));

console.log('Hoàn thành bài thực hành module fs!');
