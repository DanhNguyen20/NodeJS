const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_CODE = process.env.ADMIN_CODE || "123456";

let requestCount = 0;
const recentRequests = [];
const pathCounts = {};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

// Middleware 1: ghi nhật ký truy cập và lưu một số request gần nhất.
app.use((req, res, next) => {
  const time = new Date().toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh"
  });
  const log = { time, method: req.method, path: req.originalUrl };
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  recentRequests.unshift(log);
  if (recentRequests.length > 12) recentRequests.pop();
  next();
});

// Middleware 2: đếm mọi HTTP request đến máy chủ.
app.use((req, res, next) => {
  requestCount += 1;
  pathCounts[req.path] = (pathCounts[req.path] || 0) + 1;
  next();
});

const css = `
:root{--navy:#172554;--blue:#3157c8;--sky:#eaf0ff;--ink:#202b3c;--muted:#6b7890;--line:#e7ebf2;--bg:#f5f7fb;--white:#fff;--green:#16845b;--red:#c2414b}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,Arial,sans-serif;line-height:1.6}
a{color:inherit;text-decoration:none}.topbar{background:var(--navy);color:#fff}.top-inner{max-width:1120px;margin:auto;padding:13px 22px;display:flex;align-items:center;justify-content:space-between;gap:18px}
.brand{font-size:18px;font-weight:800;letter-spacing:.2px}.brand span{color:#9db7ff}.nav{display:flex;gap:8px;flex-wrap:wrap}.nav a{padding:8px 12px;border-radius:9px;color:#dce5ff;font-size:14px}.nav a:hover,.nav a.active{background:#ffffff1c;color:#fff}
.container{max-width:1120px;margin:34px auto;padding:0 22px}.hero{background:linear-gradient(120deg,#1e3477,#4269d5);color:white;border-radius:20px;padding:46px;display:grid;grid-template-columns:1.5fr 1fr;gap:25px;align-items:center;box-shadow:0 14px 32px #233d8420}
.eyebrow{font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#bcd0ff}.hero h1{font-size:clamp(30px,4vw,44px);line-height:1.15;margin:12px 0}.hero p{color:#e2eaff;max-width:620px}.hero-art{background:#ffffff16;border:1px solid #ffffff35;border-radius:18px;padding:24px;text-align:center}.hero-art .symbol{font-size:64px}.hero-art strong{display:block;font-size:18px}.hero-art small{color:#d8e3ff}
.actions{display:flex;gap:11px;flex-wrap:wrap;margin-top:24px}.btn{display:inline-flex;align-items:center;justify-content:center;padding:11px 17px;border-radius:10px;background:var(--blue);color:#fff;font-weight:700;border:0;cursor:pointer;font-size:14px}.btn.light{background:#fff;color:var(--navy)}.btn.outline{background:transparent;border:1px solid #cbd5e1;color:var(--ink)}.btn:hover{filter:brightness(.96)}
.section-head{display:flex;justify-content:space-between;align-items:end;gap:15px;margin:34px 0 16px}.section-head h2{margin:0;font-size:23px}.section-head p{margin:3px 0 0;color:var(--muted);font-size:14px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:17px}.card{background:var(--white);border:1px solid var(--line);border-radius:15px;padding:21px;box-shadow:0 5px 18px #26365308}.card-icon{width:44px;height:44px;border-radius:12px;background:var(--sky);display:grid;place-items:center;font-size:22px}.card h3{margin:13px 0 5px;font-size:17px}.card p{margin:0;color:var(--muted);font-size:14px}
.panel{background:#fff;border:1px solid var(--line);border-radius:16px;padding:25px;box-shadow:0 5px 18px #26365308}.muted{color:var(--muted)}.tag{display:inline-block;background:#edf2ff;color:#3157c8;border-radius:20px;padding:4px 10px;font-size:12px;font-weight:700}.status{font-weight:800;color:var(--green)}.danger{color:var(--red)}
.news-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:17px}.news-top{height:110px;border-radius:12px;background:linear-gradient(135deg,#e7edff,#cbd8ff);display:grid;place-items:center;font-size:38px}
.stat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin-bottom:18px}.stat-value{font-size:32px;font-weight:800;color:var(--blue);margin-top:8px}.bar-row{display:grid;grid-template-columns:110px 1fr 35px;align-items:center;gap:10px;margin:13px 0;font-size:13px}.bar-track{height:9px;border-radius:20px;background:#edf0f6;overflow:hidden}.bar-fill{height:100%;border-radius:20px;background:linear-gradient(90deg,#4e70dc,#8aa5ff)}
.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:11px 9px;border-bottom:1px solid var(--line);white-space:nowrap}th{color:var(--muted);font-weight:700}
.form{max-width:480px}.field{display:block;margin:17px 0 7px;font-size:14px;font-weight:700}input{width:100%;padding:12px 13px;border:1px solid #d8deea;border-radius:10px;font-size:15px;outline:none}input:focus{border-color:#6d8be8;box-shadow:0 0 0 3px #3157c81a}
.notice{padding:13px 15px;background:#fff5e9;color:#92570b;border-radius:10px;font-size:14px;margin:16px 0}.notice.error{background:#fff0f0;color:#a52e38}.notice.success{background:#eaf8f1;color:#146b49}
.footer{margin-top:48px;background:#172554;color:#dce5ff;padding:24px 22px;text-align:center;font-size:13px}.footer span{color:#9db7ff}
@media(max-width:760px){.top-inner{align-items:flex-start;flex-direction:column}.hero{grid-template-columns:1fr;padding:30px}.grid,.news-grid{grid-template-columns:1fr 1fr}.stat-grid{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.container{padding:0 14px;margin:22px auto}.grid,.news-grid,.stat-grid{grid-template-columns:1fr}.hero{padding:24px}.section-head{align-items:flex-start;flex-direction:column}}
`;

function layout(title, active, content) {
  const links = [
    ["/", "Trang chủ"], ["/news", "Tin tức"],
    ["/admin", "Quản trị"], ["/stats", "Thống kê"]
  ];
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)} | NodeJS Practice</title><style>${css}</style></head><body>
<header class="topbar"><div class="top-inner">
<a class="brand" href="/">NODE<span>JS</span> <span style="color:#fff;font-weight:500">| Bài thực hành</span></a>
<nav class="nav">${links.map(([url,label]) => `<a class="${active===url?'active':''}" href="${url}">${label}</a>`).join("")}</nav>
</div></header><main class="container">${content}</main>
<footer class="footer">Ứng dụng thực hành <span>Node.js & Express</span> · Middleware · HTTP Status</footer>
</body></html>`;
}

app.get("/", (req, res) => {
  res.status(200).send(layout("Trang chủ", "/", `
    <section class="hero">
      <div><div class="eyebrow">NODE.JS · EXPRESS.JS</div>
        <h1>Thực hành Middleware<br>và xử lý HTTP</h1>
        <p>Ứng dụng minh họa cách xây dựng máy chủ NodeJS, ghi nhật ký truy cập, thống kê yêu cầu và kiểm soát quyền truy cập.</p>
        <div class="actions"><a class="btn light" href="/news">Khám phá tin tức →</a><a class="btn" style="background:#ffffff20;border:1px solid #ffffff66" href="/stats">Xem thống kê</a></div>
      </div>
      <div class="hero-art"><div class="symbol">⌘</div><strong>Express Server</strong><small>Đang sẵn sàng nhận yêu cầu</small></div>
    </section>
    <div class="section-head"><div><h2>Các chức năng chính</h2><p>Những nội dung được triển khai trong bài thực hành.</p></div><span class="tag">4 trang chức năng</span></div>
    <section class="grid">
      <article class="card"><div class="card-icon">📝</div><h3>Ghi nhật ký</h3><p>Lưu thời gian, phương thức HTTP và đường dẫn truy cập vào Server Logs.</p></article>
      <article class="card"><div class="card-icon">📊</div><h3>Đếm yêu cầu</h3><p>Theo dõi tổng số HTTP request gửi đến máy chủ kể từ khi khởi động.</p></article>
      <article class="card"><div class="card-icon">🔐</div><h3>Kiểm soát truy cập</h3><p>Bảo vệ trang quản trị bằng mã truy cập giả lập và phản hồi HTTP 403.</p></article>
    </section>
    <div class="section-head"><div><h2>Kiểm tra nhanh</h2><p>Thử các đường dẫn và trạng thái HTTP của ứng dụng.</p></div></div>
    <section class="panel"><p><span class="status">200 OK</span> · Trang chủ, tin tức và thống kê.</p><p><span class="danger">403 Forbidden</span> · Trang quản trị khi mã truy cập không hợp lệ.</p><p><span class="danger">404 Not Found</span> · Đường dẫn không tồn tại.</p></section>
  `));
});

app.get("/news", (req, res) => {
  res.status(200).send(layout("Tin tức", "/news", `
    <div class="section-head"><div><span class="tag">CẬP NHẬT</span><h2 style="margin-top:10px">Tin tức công nghệ</h2><p>Một số nội dung giới thiệu về Node.js và phát triển web.</p></div></div>
    <section class="news-grid">
      <article class="card"><div class="news-top">⚙️</div><span class="tag">Node.js</span><h3>Node.js là gì?</h3><p>Node.js cho phép chạy JavaScript ở phía máy chủ, phù hợp để xây dựng ứng dụng web.</p></article>
      <article class="card"><div class="news-top">🚀</div><span class="tag">Express</span><h3>Bắt đầu với Express</h3><p>Express giúp khai báo route, middleware và xử lý các yêu cầu HTTP thuận tiện.</p></article>
      <article class="card"><div class="news-top">🛡️</div><span class="tag">Bảo mật</span><h3>Kiểm soát truy cập</h3><p>Máy chủ cần kiểm tra quyền truy cập và trả về mã trạng thái phù hợp.</p></article>
    </section>
    <p class="status" style="margin-top:22px">HTTP 200 - OK</p><a class="btn" href="/">← Về trang chủ</a>
  `));
});

app.get("/admin", (req, res) => {
  const suppliedCode = req.query.code;
  if (suppliedCode === undefined) {
    return res.status(200).send(layout("Quản trị", "/admin", `
      <div class="section-head"><div><span class="tag">KHU VỰC HẠN CHẾ</span><h2 style="margin-top:10px">Đăng nhập quản trị</h2><p>Nhập mã truy cập giả lập để kiểm tra quyền truy cập.</p></div></div>
      <section class="panel form">
        <div class="card-icon">🔐</div><h3>Yêu cầu mã truy cập</h3>
        <form method="GET" action="/admin">
          <label class="field" for="code">Mã truy cập</label>
          <input id="code" name="code" type="password" placeholder="Nhập mã truy cập" required>
          <div class="actions"><button class="btn" type="submit">Kiểm tra quyền truy cập</button></div>
        </form>
        <div class="notice">Mã giả lập mặc định dùng trong bài thực hành: <strong>123456</strong>.</div>
      </section>
    `));
  }

  if (suppliedCode !== ADMIN_CODE) {
    return res.status(403).send(layout("403 - Forbidden", "/admin", `
      <section class="panel"><span class="tag">HTTP 403</span><h2 class="danger">Không được phép truy cập</h2>
        <p>Mã truy cập không chính xác. Máy chủ đã từ chối yêu cầu đến trang quản trị.</p>
        <div class="notice error">403 Forbidden — Bạn không có quyền truy cập tài nguyên này.</div>
        <a class="btn" href="/admin">Thử lại</a> <a class="btn outline" href="/">Về trang chủ</a>
      </section>
    `));
  }

  res.status(200).send(layout("Quản trị", "/admin", `
    <section class="panel"><span class="tag">HTTP 200 · ĐÃ XÁC THỰC</span><h2>Truy cập quản trị thành công</h2>
      <p>Máy chủ đã xác nhận mã truy cập hợp lệ.</p>
      <div class="notice success">Bạn đã vượt qua bước kiểm tra mã truy cập giả lập.</div>
      <a class="btn" href="/stats">Xem thống kê hệ thống</a>
    </section>
  `));
});

app.get("/stats", (req, res) => {
  const paths = ["/", "/news", "/admin", "/stats"];
  const max = Math.max(1, ...paths.map(path => pathCounts[path] || 0));
  const bars = paths.map(path => {
    const count = pathCounts[path] || 0;
    const width = Math.round((count / max) * 100);
    return `<div class="bar-row"><strong>${path}</strong><div class="bar-track"><div class="bar-fill" style="width:${width}%"></div></div><span>${count}</span></div>`;
  }).join("");

  const rows = recentRequests.map(item => `<tr><td>${escapeHtml(item.time)}</td><td>${escapeHtml(item.method)}</td><td>${escapeHtml(item.path)}</td></tr>`).join("");

  res.status(200).send(layout("Thống kê", "/stats", `
    <div class="section-head"><div><span class="tag">SERVER OVERVIEW</span><h2 style="margin-top:10px">Thống kê hệ thống</h2><p>Dữ liệu được ghi nhận trong bộ nhớ của tiến trình hiện tại.</p></div></div>
    <section class="stat-grid">
      <article class="card"><div class="muted">Tổng yêu cầu HTTP</div><div class="stat-value">${requestCount}</div></article>
      <article class="card"><div class="muted">Đường dẫn đã theo dõi</div><div class="stat-value">${Object.keys(pathCounts).length}</div></article>
      <article class="card"><div class="muted">Nhật ký gần đây</div><div class="stat-value">${recentRequests.length}</div></article>
    </section>
    <section class="panel"><h3>Lượt truy cập theo đường dẫn</h3><p class="muted">Biểu đồ cập nhật khi có yêu cầu mới.</p>${bars}</section>
    <div class="section-head"><div><h2>Nhật ký truy cập gần đây</h2><p>Tối đa 12 yêu cầu mới nhất của tiến trình.</p></div></div>
    <section class="panel table-wrap"><table><thead><tr><th>Thời gian</th><th>Phương thức</th><th>Đường dẫn</th></tr></thead><tbody>${rows || "<tr><td colspan='3'>Chưa có dữ liệu</td></tr>"}</tbody></table></section>
    <p class="muted" style="font-size:13px;margin-top:14px">Lưu ý: bộ đếm được lưu trong RAM, sẽ đặt lại khi máy chủ khởi động lại.</p>
  `));
});

// Middleware cuối: xử lý đường dẫn không tồn tại.
app.use((req, res) => {
  res.status(404).send(layout("404 - Not Found", "", `
    <section class="panel"><span class="tag">HTTP 404</span><h2>Không tìm thấy trang</h2>
      <p>Đường dẫn <strong>${escapeHtml(req.originalUrl)}</strong> không tồn tại trên máy chủ.</p>
      <a class="btn" href="/">Quay về trang chủ</a>
    </section>
  `));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("========================================");
  console.log("NODEJS PRACTICE SERVER IS RUNNING");
  console.log(`Local URL: http://localhost:${PORT}`);
  console.log("Admin code: set ADMIN_CODE env var or use default 123456");
  console.log("========================================");
});
