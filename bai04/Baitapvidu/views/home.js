const renderLayout = require("./layout");

function renderHome() {
  const content = `
    <h1>Xin chào, mình là Nguyễn Thành Danh</h1>
    <p>Sinh viên ngành Công nghệ thông tin, định hướng chuyên sâu và làm chủ mảng hệ thống Camera giám sát, hạ tầng mạng và giải pháp an ninh.</p>
    <div class="grid">
      <div class="item-box">
        <h3>Hệ thống Camera &amp; CCTV</h3>
        <p>Tư vấn, lắp đặt, cấu hình camera IP/Analog, đầu ghi NVR/DVR và xem giám sát từ xa qua điện thoại, máy tính.</p>
      </div>
      <div class="item-box">
        <h3>Hạ tầng Mạng &amp; Thiết bị</h3>
        <p>Thi công hệ thống mạng LAN, cấu hình modem/router, switch PoE và xử lý sự cố kết nối ổn định.</p>
      </div>
      <div class="item-box">
        <h3>Công nghệ thông tin</h3>
        <p>Nền tảng lập trình web với Node.js, quản trị hệ thống và hỗ trợ kỹ thuật phần cứng, phần mềm.</p>
      </div>
    </div>
    <a href="/about" class="btn">Xem thông tin chi tiết</a>
  `;
  return renderLayout("Trang chủ", content);
}

module.exports = renderHome;