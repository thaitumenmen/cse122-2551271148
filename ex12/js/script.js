const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("ngay");
const inputThang = document.getElementById("thang");
const inputNam = document.getElementById("nam");

const hienNam = document.getElementById("hien-nam");
const hienThang = document.getElementById("hien-thang");
const hienNgay = document.getElementById("hien-ngay");
const hienThu = document.getElementById("hien-thu");
const loiChao = document.getElementById("loi-chao");

/**
 * Hiển thị lời chào buổi sáng theo mẫu đề bài.
 */
function capNhatLoiChao() {
    loiChao.textContent = "Chào buổi sáng!";
}

/**
 * Tính thứ trong tuần bằng tiếng Việt và cập nhật giao diện tờ lịch.
 */
function hienThiLich(ngay, thang, nam) {
    const date = new Date(nam, thang - 1, ngay);
    date.setFullYear(nam);

    if (
        Number.isNaN(ngay) ||
        Number.isNaN(thang) ||
        Number.isNaN(nam) ||
        date.getFullYear() !== nam ||
        date.getMonth() !== thang - 1 ||
        date.getDate() !== ngay
    ) {
        alert("Ngày, tháng, năm không hợp lệ! Vui lòng nhập lại.");
        return;
    }

    const boDinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
    const thuTrongTuan = boDinhDangThu.format(date);

    hienNam.textContent = nam;
    hienThang.textContent = `Tháng ${thang}`;
    hienNgay.textContent = ngay;
    hienThu.textContent = thuTrongTuan;
}

formLich.addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = parseInt(inputNgay.value, 10);
    const thang = parseInt(inputThang.value, 10);
    const nam = parseInt(inputNam.value, 10);

    hienThiLich(ngay, thang, nam);
});

document.addEventListener("DOMContentLoaded", function () {
    capNhatLoiChao();
    const ngay = parseInt(inputNgay.value, 10);
    const thang = parseInt(inputThang.value, 10);
    const nam = parseInt(inputNam.value, 10);
    hienThiLich(ngay, thang, nam);
});
