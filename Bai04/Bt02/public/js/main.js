const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("is-open");
  });
}

// Nếu ảnh bên ngoài không tải được, thay bằng nền dự phòng.
document.querySelectorAll(".product-image img, .category-card img, .detail-image img, .hero-art img, .about-photo img").forEach(img => {
  img.addEventListener("error", () => {
    img.style.display = "none";
    img.parentElement.classList.add("image-fallback");
  });
});
