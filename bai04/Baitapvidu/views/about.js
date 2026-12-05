const renderLayout = require("./layout");

function renderAbout() {
  const content = `
    <h1>Giới thiệu bản thân</h1>
    <p>Mình là <strong>Nguyễn Thành Danh</strong>, hiện đang theo học ngành Công nghệ thông tin và tập trung phát triển chuyên môn thực tế trong lĩnh vực triển khai, vận hành hệ thống Camera an ninh.</p>
    <h2>Thông tin cơ bản</h2>
    <ul class="info-list">
      <li><strong>Họ và tên:</strong> Nguyễn Thành Danh</li>
      <li><strong>Ngành học:</strong> Công nghệ thông tin</li>
      <li><strong>Lĩnh vực làm chủ:</strong> Hệ thống Camera giám sát (CCTV, Camera IP, cấu hình mạng &amp; lưu trữ)</li>
      <li><strong>Quê quán / Địa điểm:</strong> Ninh Hòa, Khánh Hòa</li>
      <li><strong>Mục tiêu nghề nghiệp:</strong> Trở thành kỹ thuật viên chuyên nghiệp trong mảng giải pháp an ninh thông minh và hạ tầng CNTT.</li>
    </ul>
    <a href="/skills" class="btn">Xem kỹ năng chuyên môn</a>
  `;
  return renderLayout("Giới thiệu", content);
}

module.exports = renderAbout;