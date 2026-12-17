(function () {
  const congGat = document.getElementById("cong-gat");
  const trangThai = document.getElementById("trang-thai");

  if (!congGat || !trangThai) {
    return;
  }

  function capNhatTrangThai() {
    const dangToi = document.body.classList.contains("toi");
    congGat.setAttribute("aria-checked", dangToi ? "true" : "false");
    trangThai.textContent = dangToi
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }

  congGat.addEventListener("click", function () {
    document.body.classList.toggle("toi");
    capNhatTrangThai();
  });

  capNhatTrangThai();
})();
