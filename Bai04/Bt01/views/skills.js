const renderLayout = require("./layout");

function renderSkills() {
  const content = `
    <h1>Kỹ năng Chuyên môn</h1>
    <p>Những kỹ năng thực tế mình đã tích lũy trong quá trình học tập CNTT và triển khai mảng Camera:</p>
    <div class="grid">
      <div class="item-box">
        <h3>Triển khai &amp; Cấu hình Camera</h3>
        <p>Lắp đặt camera IP, camera Wi-Fi, đầu ghi hình, cấu hình tên miền, P2P và phân quyền xem trực tuyến.</p>
      </div>
      <div class="item-box">
        <h3>Mạng máy tính &amp; PoE</h3>
        <p>Bấm cáp mạng, thiết lập địa chỉ IP tĩnh, cấu hình Router, Switch PoE và tối ưu băng thông truyền tải hình ảnh.</p>
      </div>
      <div class="item-box">
        <h3>Bảo trì &amp; Xử lý sự cố</h3>
        <p>Kiểm tra nguồn, tín hiệu, ổ cứng lưu trữ và khắc phục nhanh các lỗi mất kết nối hệ thống giám sát.</p>
      </div>
      <div class="item-box">
        <h3>Lập trình &amp; Công cụ CNTT</h3>
        <p>Xây dựng web cơ bản với HTML, CSS, JavaScript, Node.js (Express) và quản lý mã nguồn bằng Git/GitHub.</p>
      </div>
    </div>
  `;
  return renderLayout("Kỹ năng", content);
}

module.exports = renderSkills;