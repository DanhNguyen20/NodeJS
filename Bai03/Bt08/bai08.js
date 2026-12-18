
const fs = require('fs');
const path = require('path');

async function main() {
    try {
        // Đường dẫn thư mục data
        const thuMucData = path.join(__dirname, 'data');

        // 1. Tạo thư mục data
        await fs.promises.mkdir(thuMucData, { recursive: true });
        console.log('1. Tạo thư mục data thành công!');

        // 2. Tạo và ghi nội dung vào ghichu.txt
        const fileGhiChu = path.join(thuMucData, 'ghichu.txt');

        const noiDung = `Dòng 1: Học lập trình Node.js.
Dòng 2: Thực hành module fs trong Node.js.
Dòng 3: Tạo, ghi, đổi tên, đọc và xóa tập tin.`;

        await fs.promises.writeFile(fileGhiChu, noiDung, 'utf8');
        console.log('2. Tạo và ghi nội dung vào ghichu.txt thành công!');

        // 3. Đổi tên ghichu.txt thành ghichu_moi.txt
        const fileMoi = path.join(thuMucData, 'ghichu_moi.txt');

        // Xóa file đích cũ nếu chạy chương trình lần trước
        await fs.promises.rm(fileMoi, { force: true });

        await fs.promises.rename(fileGhiChu, fileMoi);
        console.log('3. Đổi tên thành ghichu_moi.txt thành công!');

        // 4. Đọc và hiển thị nội dung sau khi đổi tên
        const noiDungDoc = await fs.promises.readFile(fileMoi, 'utf8');

        console.log('\n4. NỘI DUNG FILE GHICHU_MOI.TXT:');
        console.log(noiDungDoc);

        // 5. Tạo tập tin tam.txt
        const fileTam = path.join(thuMucData, 'tam.txt');

        await fs.promises.writeFile(fileTam, 'Đây là tập tin tạm.', 'utf8');
        console.log('\n5. Tạo tập tin tam.txt thành công!');

        // 6. Xóa tập tin tam.txt
        await fs.promises.unlink(fileTam);
        console.log('6. Xóa tập tin tam.txt thành công!');

        console.log('\nHOÀN THÀNH BÀI THỰC HÀNH 08!');

    } catch (error) {
        console.log('Có lỗi xảy ra:', error.message);
    }
}

main();
