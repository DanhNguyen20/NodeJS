
const http = require('http');

// Tạo Web Server
const server = http.createServer((req, res) => {

    // Trang chủ
    if (req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <h1>Xin chào! Chào mừng đến với Website Node.js</h1>
            <h2>Thông tin sinh viên</h2>
            <p>Mã sinh viên: SV001</p>
        `);
    }

    // Trang giới thiệu
    else if (req.url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <h1>GIỚI THIỆU BẢN THÂN</h1>
            <p>Họ và tên: Nguyễn Văn A</p>
            <p>Mã sinh viên: SV001</p>
            <p>Lớp: CNTT18B</p>
            <p>Ngành học: Công nghệ thông tin</p>
            <p>Sở thích: Lập trình và công nghệ</p>
        `);
    }

    // Đường dẫn không tồn tại
    else {
        res.writeHead(404, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <h1>404 - Không tìm thấy trang</h1>
            <p>Đường dẫn bạn truy cập không tồn tại!</p>
        `);
    }
});

// Khởi động Server tại cổng 3000
server.listen(3000, () => {
    console.log('Web Server đang chạy tại http://localhost:3000');
    console.log('Trang chủ: http://localhost:3000');
    console.log('Giới thiệu: http://localhost:3000/about');
});
