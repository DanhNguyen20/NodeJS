const mongoose = require('mongoose');
const Task = require('../models/Task');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/tasks (hỗ trợ ?status=completed&priority=high)
exports.getTasks = async (req, res) => {
  try {
    const filter = {};

    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.priority) {
      filter.priority = req.query.priority;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi lấy danh sách công việc',
      error: error.message,
    });
  }
};

// GET /api/tasks/:id
exports.getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ',
      });
    }

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc',
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi xem chi tiết công việc',
      error: error.message,
    });
  }
};

// POST /api/tasks
exports.createTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority, status } = req.body;

    const task = await Task.create({
      title,
      description,
      dueDate,
      priority,
      status,
    });

    return res.status(201).json({
      success: true,
      message: 'Thêm công việc thành công',
      data: task,
    });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu công việc không hợp lệ',
        errors: Object.values(error.errors || {}).map((e) => e.message),
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi thêm công việc',
      error: error.message,
    });
  }
};

// PUT /api/tasks/:id
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ',
      });
    }

    const task = await Task.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc để cập nhật',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công',
      data: task,
    });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu cập nhật không hợp lệ',
        errors: Object.values(error.errors || {}).map((e) => e.message),
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi cập nhật công việc',
      error: error.message,
    });
  }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không hợp lệ',
      });
    }

    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc để xóa',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công',
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ khi xóa công việc',
      error: error.message,
    });
  }
};