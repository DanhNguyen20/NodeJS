const renderLayout = require("./layout");

function renderNotFound(requestedUrl) {
  const content = `
    <div class="error-code">404</div>
    <h1>Không tìm thấy trang (Not Found)</h1>
    <p>Đường dẫn <code>${requestedUrl}</code> không tồn tại trên hệ thống.</p>
    <p>Có thể bạn đã gõ nhầm địa chỉ hoặc trang đã được di chuyển.</p>
    <a href="/" class="btn">Quay về Trang chủ</a>
  `;
  return renderLayout("404 - Không tìm thấy", content);
}

module.exports = renderNotFound;