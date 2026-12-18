const renderLayout = require("./layout");

function renderContact(submittedData = null) {
  const noticeHtml = submittedData
    ? `<div class="notice">
        <strong>Gửi liên hệ thành công!</strong> Cảm ơn <strong>${submittedData.name}</strong> (${submittedData.email}) đã gửi lời nhắn cho Thành Danh.
       </div>`
    : "";

  const content = `
    <h1>Thông tin Liên hệ</h1>
    <p>Bạn có thể liên hệ với mình để trao đổi về học tập, kỹ thuật camera hoặc giao lưu bóng đá, chơi game:</p>
    <ul class="info-list">
      <li><strong>Họ và tên:</strong> Nguyễn Thành Danh</li>
      <li><strong>Email:</strong> thanhdanh.cntt@gmail.com</li>
      <li><strong>Địa điểm:</strong> Ninh Hòa, Khánh Hòa</li>
    </ul>
    ${noticeHtml}
    <form method="POST" action="/contact">
      <div class="form-group">
        <label for="name">Họ và tên</label>
        <input id="name" name="name" type="text" placeholder="Nhập họ tên của bạn" required />
      </div>
      <div class="form-group">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" placeholder="example@gmail.com" required />
      </div>
      <div class="form-group">
        <label for="message">Nội dung lời nhắn</label>
        <textarea id="message" name="message" rows="4" placeholder="Nhập nội dung muốn trao đổi..." required></textarea>
      </div>
      <button type="submit" class="btn">Gửi lời nhắn</button>
    </form>
  `;
  return renderLayout("Liên hệ", content);
}

module.exports = renderContact;