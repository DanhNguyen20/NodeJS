
const http = require('http');

const server = http.createServer((req, res) => {
    // Sử dụng đối tượng URL để phân tích địa chỉ truy cập
    const url = new URL(req.url, `http://${req.headers.host}`);

    // Thiết lập kiểu nội dung trả về
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    // Xử lý đường dẫn /hello
    if (url.pathname === '/hello') {
        const name = url.searchParams.get('name');

        if (!name || !name.trim()) {
            res.statusCode = 400;
            return res.end('Lỗi: Vui lòng nhập tham số name!');
        }

        res.statusCode = 200;
        return res.end(`Xin chào ${name.trim()}.`);
    }

    // Xử lý đường dẫn /sum
    if (url.pathname === '/sum') {
        const a = url.searchParams.get('a');
        const b = url.searchParams.get('b');

        if (a === null || b === null || a.trim() === '' || b.trim() === '') {
            res.statusCode = 400;
            return res.end('Lỗi: Vui lòng nhập đầy đủ hai tham số a và b!');
        }

        const soA = Number(a);
        const soB = Number(b);

        if (!Number.isFinite(soA) || !Number.isFinite(soB)) {
            res.statusCode = 400;
            return res.end('Lỗi: a và b phải là số hợp lệ!');
        }

        const tong = soA + soB;

        res.statusCode = 200;
        return res.end(`Tổng = ${tong}`);
    }

    // Đường dẫn không tồn tại
    res.statusCode = 404;
    res.end('Lỗi 404: Không tìm thấy đường dẫn!');
});

// Khởi động Web Server tại cổng 3001
server.listen(3001, () => {
    console.log('Web Server đang chạy tại http://localhost:3001');
});
