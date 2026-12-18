const renderLayout = require("./layout");

function renderHobbies() {
  const content = `
    <h1>Sở thích Cá nhân</h1>
    <p>Sau giờ học và công việc kỹ thuật, mình thường dành thời gian cho các hoạt động giải trí và rèn luyện thể chất:</p>
    <div class="grid">
      <div class="item-box">
        <h3>Bóng đá</h3>
        <p>Đam mê theo dõi các giải đấu bóng đá lớn và thường xuyên ra sân giao lưu cùng bạn bè tại Ninh Hòa.</p>
      </div>
      <div class="item-box">
        <h3>Chơi game</h3>
        <p>Giải trí với các tựa game chiến thuật và đồng đội để rèn phản xạ nhanh và tinh thần phối hợp nhóm.</p>
      </div>
      <div class="item-box">
        <h3>Tìm hiểu thiết bị công nghệ</h3>
        <p>Khám phá các dòng camera thông minh, thiết bị mạng mới và mẹo tối ưu hệ thống.</p>
      </div>
    </div>
  `;
  return renderLayout("Sở thích", content);
}

module.exports = renderHobbies;