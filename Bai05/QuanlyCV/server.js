require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/quanlycv_db';

app.use(cors());
app.use(express.json());

const renderHtmlUi = () => `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TaskFlow — Sổ tay công việc cá nhân</title>
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --bg: #fef9ef;
      --paper: #ffffff;
      --ink: #18181b;
      --muted: #52525b;
      --orange: #ff6b35;
      --indigo: #4f46e5;
      --mint: #10b981;
      --yellow: #ffd166;
      --border: 2.5px solid #18181b;
      --shadow: 5px 5px 0px #18181b;
      --shadow-sm: 3px 3px 0px #18181b;
    }

    body {
      min-height: 100vh;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      background-image: radial-gradient(#d6d3d1 1px, transparent 1px);
      background-size: 20px 20px;
      color: var(--ink);
      padding: 24px 18px 60px;
    }

    .wrapper {
      max-width: 1180px;
      margin: 0 auto;
    }

    /* Header */
    .topbar {
      background: var(--yellow);
      border: var(--border);
      box-shadow: var(--shadow);
      border-radius: 14px;
      padding: 20px 26px;
      margin-bottom: 24px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
    }

    .topbar h1 {
      font-size: 1.75rem;
      font-weight: 900;
      letter-spacing: -0.02em;
    }

    .topbar p {
      font-size: 0.92rem;
      font-weight: 600;
      color: #27272a;
      margin-top: 2px;
    }

    .counter-pill {
      background: var(--ink);
      color: var(--yellow);
      padding: 8px 18px;
      border-radius: 999px;
      font-size: 0.9rem;
      font-weight: 800;
      box-shadow: var(--shadow-sm);
    }

    /* Bố cục 2 cột */
    .layout {
      display: grid;
      grid-template-columns: 360px 1fr;
      gap: 24px;
      align-items: start;
    }

    @media (max-width: 860px) {
      .layout {
        grid-template-columns: 1fr;
      }
    }

    .panel {
      background: var(--paper);
      border: var(--border);
      box-shadow: var(--shadow);
      border-radius: 14px;
      padding: 22px;
    }

    .panel h2 {
      font-size: 1.05rem;
      font-weight: 900;
      text-transform: uppercase;
      margin-bottom: 16px;
      display: inline-block;
      background: var(--indigo);
      color: #fff;
      padding: 4px 12px;
      border-radius: 6px;
      border: 2px solid var(--ink);
    }

    .field {
      margin-bottom: 14px;
    }

    label {
      display: block;
      font-size: 0.84rem;
      font-weight: 800;
      margin-bottom: 5px;
    }

    input, select, textarea {
      width: 100%;
      padding: 10px 12px;
      border: 2px solid var(--ink);
      border-radius: 8px;
      background: #fffdf7;
      font-size: 0.92rem;
      font-weight: 500;
      color: var(--ink);
      outline: none;
    }

    input:focus, select:focus, textarea:focus {
      background: #fff;
      box-shadow: 3px 3px 0px var(--indigo);
    }

    textarea {
      resize: vertical;
      min-height: 78px;
    }

    .btn-primary {
      width: 100%;
      background: var(--orange);
      color: #fff;
      border: var(--border);
      box-shadow: var(--shadow-sm);
      padding: 12px;
      border-radius: 10px;
      font-size: 0.96rem;
      font-weight: 900;
      text-transform: uppercase;
      cursor: pointer;
      transition: transform 0.1s, box-shadow 0.1s;
    }

    .btn-primary:hover {
      transform: translate(-1px, -1px);
      box-shadow: 5px 5px 0px var(--ink);
    }

    .btn-primary:active {
      transform: translate(2px, 2px);
      box-shadow: 1px 1px 0px var(--ink);
    }

    /* Cột phải: Toolbar + Danh sách */
    .right-col {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .toolbar {
      background: var(--paper);
      border: var(--border);
      box-shadow: var(--shadow-sm);
      border-radius: 12px;
      padding: 12px 16px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }

    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .filter-btn {
      padding: 7px 14px;
      border: 2px solid var(--ink);
      border-radius: 8px;
      background: #fff;
      font-size: 0.84rem;
      font-weight: 700;
      cursor: pointer;
    }

    .filter-btn.active {
      background: var(--ink);
      color: #fff;
    }

    .task-list {
      display: grid;
      gap: 14px;
    }

    .task-card {
      background: var(--paper);
      border: var(--border);
      box-shadow: var(--shadow-sm);
      border-radius: 12px;
      padding: 18px 20px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-start;
      gap: 14px;
    }

    .task-title {
      font-size: 1.12rem;
      font-weight: 800;
      margin-bottom: 4px;
    }

    .task-title.completed {
      text-decoration: line-through;
      color: var(--muted);
    }

    .task-desc {
      font-size: 0.9rem;
      color: var(--muted);
      margin-bottom: 10px;
    }

    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .tag {
      font-size: 0.78rem;
      font-weight: 700;
      padding: 4px 10px;
      border: 2px solid var(--ink);
      border-radius: 6px;
      background: #f4f4f5;
    }

    .tag.high {
      background: #fecdd3;
      color: #9f1239;
    }

    .tag.completed {
      background: #a7f3d0;
      color: #065f46;
    }

    .actions {
      display: flex;
      gap: 8px;
    }

    .btn-sm {
      padding: 7px 12px;
      border: 2px solid var(--ink);
      border-radius: 8px;
      background: #fff;
      font-size: 0.82rem;
      font-weight: 800;
      cursor: pointer;
    }

    .btn-sm:hover {
      background: var(--yellow);
    }

    .btn-del:hover {
      background: #fb7185;
      color: #fff;
    }

    .empty {
      background: var(--paper);
      border: 2.5px dashed var(--ink);
      border-radius: 12px;
      padding: 40px 20px;
      text-align: center;
      font-weight: 700;
      color: var(--muted);
    }

    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: var(--ink);
      color: #fff;
      border: 2px solid var(--yellow);
      padding: 12px 18px;
      border-radius: 10px;
      font-size: 0.88rem;
      font-weight: 700;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s;
      z-index: 99;
    }

    .toast.show {
      opacity: 1;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <header class="topbar">
      <div>
        <h1>TaskFlow — Sổ tay công việc</h1>
        <p>Nguyễn Thành Danh · Lớp CD_CNTT18B · Node.js + Express + MongoDB</p>
      </div>
      <div class="counter-pill" id="taskCount">0 việc</div>
    </header>

    <div class="layout">
      <!-- Cột trái: Form thêm việc -->
      <aside class="panel">
        <h2>Ghi việc mới</h2>
        <form id="taskForm">
          <div class="field">
            <label for="title">Việc cần làm *</label>
            <input type="text" id="title" placeholder="VD: Nộp báo cáo Node.js" required />
          </div>
          <div class="field">
            <label for="dueDate">Hạn chót *</label>
            <input type="datetime-local" id="dueDate" required />
          </div>
          <div class="field">
            <label for="priority">Mức độ quan trọng</label>
            <select id="priority">
              <option value="low">Thông thường (low)</option>
              <option value="medium" selected>Quan trọng (medium)</option>
              <option value="high">Khẩn cấp (high)</option>
            </select>
          </div>
          <div class="field">
            <label for="status">Tình trạng</label>
            <select id="status">
              <option value="pending" selected>Sắp làm (pending)</option>
              <option value="in-progress">Đang làm (in-progress)</option>
              <option value="completed">Đã hoàn tất (completed)</option>
            </select>
          </div>
          <div class="field">
            <label for="description">Ghi chú thêm</label>
            <textarea id="description" placeholder="Nội dung chi tiết hoặc link tài liệu..."></textarea>
          </div>
          <button type="submit" class="btn-primary">+ Thêm vào sổ tay</button>
        </form>
      </aside>

      <!-- Cột phải: Bộ lọc + Danh sách -->
      <main class="right-col">
        <div class="toolbar">
          <div class="filters">
            <button class="filter-btn active" data-query="">Tất cả</button>
            <button class="filter-btn" data-query="?status=completed">Đã hoàn tất</button>
            <button class="filter-btn" data-query="?priority=high">Khẩn cấp</button>
          </div>
          <button class="btn-sm" id="refreshBtn">Làm mới</button>
        </div>

        <section class="task-list" id="taskList"></section>
      </main>
    </div>
  </div>

  <div class="toast" id="toast"></div>

  <script>
    const API_URL = '/api/tasks';
    let currentQuery = '';

    const showToast = (msg) => {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2500);
    };

    const escapeHtml = (str) =>
      String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const loadTasks = async (query = currentQuery) => {
      currentQuery = query;
      try {
        const res = await fetch(\`\${API_URL}\${query}\`);
        const json = await res.json();
        const tasks = json.data || [];
        document.getElementById('taskCount').textContent = \`\${tasks.length} việc\`;

        const list = document.getElementById('taskList');
        if (!tasks.length) {
          list.innerHTML = '<div class="empty">Chưa có việc nào trong mục này. Thêm ở cột bên trái nhé!</div>';
          return;
        }

        list.innerHTML = tasks
          .map((t) => {
            const due = new Date(t.dueDate).toLocaleString('vi-VN');
            const isDone = t.status === 'completed';
            return \`
              <div class="task-card">
                <div>
                  <div class="task-title \${isDone ? 'completed' : ''}">\${escapeHtml(t.title)}</div>
                  <div class="task-desc">\${escapeHtml(t.description || 'Không có ghi chú')}</div>
                  <div class="tags">
                    <span class="tag">Hạn: \${due}</span>
                    <span class="tag \${t.priority === 'high' ? 'high' : ''}">\${t.priority}</span>
                    <span class="tag \${isDone ? 'completed' : ''}">\${t.status}</span>
                  </div>
                </div>
                <div class="actions">
                  <button class="btn-sm" onclick="toggleComplete('\${t._id}', '\${t.status}')">
                    \${isDone ? 'Mở lại' : 'Xong'}
                  </button>
                  <button class="btn-sm btn-del" onclick="deleteTask('\${t._id}')">Xóa</button>
                </div>
              </div>
            \`;
          })
          .join('');
      } catch (err) {
        showToast('Lỗi tải danh sách công việc');
      }
    };

    document.getElementById('taskForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        title: document.getElementById('title').value.trim(),
        dueDate: document.getElementById('dueDate').value,
        priority: document.getElementById('priority').value,
        status: document.getElementById('status').value,
        description: document.getElementById('description').value.trim()
      };

      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        e.target.reset();
        showToast('Đã thêm việc mới');
        loadTasks();
      } else {
        showToast(data.message || 'Dữ liệu không hợp lệ');
      }
    });

    window.toggleComplete = async (id, currentStatus) => {
      const nextStatus = currentStatus === 'completed' ? 'pending' : 'completed';
      const res = await fetch(\`\${API_URL}/\${id}\`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        showToast('Đã cập nhật trạng thái');
        loadTasks();
      }
    };

    window.deleteTask = async (id) => {
      const res = await fetch(\`\${API_URL}/\${id}\`, { method: 'DELETE' });
      if (res.ok) {
        showToast('Đã xóa công việc');
        loadTasks();
      }
    };

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        loadTasks(btn.dataset.query);
      });
    });

    document.getElementById('refreshBtn').addEventListener('click', () => loadTasks());

    loadTasks();
  </script>
</body>
</html>`;

app.get('/', (req, res) => {
  res.status(200).type('html').send(renderHtmlUi());
});

app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Quản lý công việc cá nhân đang hoạt động',
    endpoints: [
      'GET /api/tasks',
      'GET /api/tasks/:id',
      'POST /api/tasks',
      'PUT /api/tasks/:id',
      'DELETE /api/tasks/:id',
      'GET /api/tasks?status=completed',
      'GET /api/tasks?priority=high'
    ]
  });
});

app.use('/api/tasks', taskRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Không tìm thấy đường dẫn yêu cầu'
  });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'JSON gửi lên không hợp lệ'
    });
  }
  return res.status(500).json({
    success: false,
    message: 'Lỗi hệ thống nội bộ',
    error: err.message
  });
});

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Đã kết nối MongoDB thành công');
    app.listen(PORT, () => {
      console.log(`Server đang chạy tại http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Lỗi kết nối MongoDB:', err.message);
    process.exit(1);
  });