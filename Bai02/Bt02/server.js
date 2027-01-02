
const http = require('http');

const hostname = 'localhost';
const port = 3000;

// Thông tin sinh viên
const studentName = 'Nguyễn Thành Danh';
const studentId = 'CDCNTT18B05';

const server = http.createServer((req, res) => {

    // Xử lý trang chủ
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8'
        });

        res.end(`
            <!DOCTYPE html>
            <html lang="vi">
            <head>
                <meta charset="UTF-8">
                <title>Bài 2 - Node.js</title>
                
            </head>
            <body>
                <div class="card">
                    <h1>Xin chào!</h1>
                    <h2>Ứng dụng Node.js đầu tiên</h2>
                    <p><b>Họ tên:</b> ${studentName}</p>
                    <p><b>Mã sinh viên:</b> ${studentId}</p>
                    <p>Server đang hoạt động tại cổng 3000</p>
                </div>
            </body>
            </html>
        `);
    } else {
        res.writeHead(404, {
            'Content-Type': 'text/html; charset=utf-8'
        });
        res.end('<h1>404 - Khong tim thay trang</h1>');
    }
});

server.listen(port, hostname, () => {
    console.log(`Server dang chay tai http://${hostname}:${port}`);
});
