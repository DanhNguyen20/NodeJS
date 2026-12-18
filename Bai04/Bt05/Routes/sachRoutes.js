const express = require('express');
const router = express.Router();
const controller = require('../Controllers/sachController');

router.get('/', controller.hienThiDanhSach);
router.get('/them', controller.hienThiFormThem);
router.post('/them', controller.themSach);
router.get('/:ma/sua', controller.hienThiFormSua);
router.post('/:ma/sua', controller.capNhatSach);
router.post('/:ma/xoa', controller.xoaSach);
router.get('/:ma', controller.hienThiChiTiet);

module.exports = router;
