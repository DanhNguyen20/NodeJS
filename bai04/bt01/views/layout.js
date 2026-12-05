function renderLayout(title, content) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Nguyễn Thành Danh</title>
  <link rel="stylesheet" href="/style.css" />
</head>
<body>
  <nav class="navbar">
    <div class="nav-container">
      <a href="/" class="brand">Nguyễn Thành Danh</a>
      <ul class="nav-links">
        <li><a href="/">Trang chủ</a></li>
        <li><a href="/about">Giới thiệu</a></li>
        <li><a href="/skills">Kỹ năng</a></li>
        <li><a href="/hobbies">Sở thích</a></li>
        <li><a href="/contact">Liên hệ</a></li>
      </ul>
    </div>
  </nav>

  <main class="container">
    <section class="card">
      ${content}
    </section>
  </main>

  <footer>
    Website giới thiệu bản thân — Nguyễn Thành Danh | Xây dựng bằng Node.js &amp; Express
  </footer>
</body>
</html>`;
}

module.exports = renderLayout;