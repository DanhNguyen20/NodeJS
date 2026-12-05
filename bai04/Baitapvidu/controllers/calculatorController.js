// Import Express
const express = require('express');

// Tạo Router
const router = express.Router();

// Import Model
const calculatorModel = require('../models/calculatorModel');

// Route GET hiển thị trang máy tính
router.get('/', (req, res) => {
    res.render('calculator');
});

// Route POST xử lý phép tính
router.post('/calculate', (req, res, next) => {

    const { num1, num2, operation } = req.body;

    // Gọi Model để tính toán
    const result = calculatorModel.calculate(
        num1,
        num2,
        operation
    );

    // Kiểm tra lỗi
    if (!Number.isFinite(result)) {
        const err = new Error('Invalid input');
        err.status = 400;
        return next(err);
    }

    // Hiển thị kết quả
    res.render('calculator', {
        num1,
        num2,
        operation,
        result
    });
});

// Xuất Router
module.exports = router;