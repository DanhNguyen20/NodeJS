document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("scoreForm");
  if (!form) return;
  ["regular", "midterm", "finalExam"].forEach((id) => {
    const input = document.getElementById(id);
    input.addEventListener("input", () => input.setCustomValidity(""));
  });
  form.addEventListener("submit", (event) => {
    for (const id of ["regular", "midterm", "finalExam"]) {
      const input = document.getElementById(id);
      const value = Number(input.value);
      if (input.value.trim() === "" || !Number.isFinite(value) || value < 0 || value > 10) {
        event.preventDefault();
        input.setCustomValidity("Vui lòng nhập điểm hợp lệ từ 0 đến 10.");
        input.reportValidity();
        input.focus();
        return;
      }
    }
  });
});
