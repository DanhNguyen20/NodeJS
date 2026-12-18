
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware xử lý dữ liệu form POST
app.use(bodyParser.urlencoded({ extended: true }));

// Phục vụ file CSS
app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình template engine Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Import Controller
const calculatorController = require('./controllers/calculatorController');

// Đăng ký route
app.use('/calculator', calculatorController);

// Trang chủ
app.get('/', (req, res) => {
    res.redirect('/calculator');
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.status || 500).send(
        err.message || 'Something broke!'
    );
});

// Route không tìm thấy
app.use((req, res) => {
    res.status(404).send('Không tìm thấy trang!');
});

// Khởi động server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
