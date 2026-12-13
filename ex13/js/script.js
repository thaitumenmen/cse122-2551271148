const gioChuc = document.getElementById("gio-chuc");
const gioDonVi = document.getElementById("gio-don-vi");
const phutChuc = document.getElementById("phut-chuc");
const phutDonVi = document.getElementById("phut-don-vi");
const giayChuc = document.getElementById("giay-chuc");
const giayDonVi = document.getElementById("giay-don-vi");
const loiChao = document.getElementById("loi-chao");

/**
 * Trả về đường dẫn ảnh tương ứng với chữ số từ 0 đến 9.
 */
function layTenAnhSo(chuSo) {
    return `images/0${chuSo}.gif`;
}

/**
 * Cập nhật đồng hồ hh:mm:ss bằng ảnh LED và lời chào theo giờ hệ thống.
 */
function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    gioChuc.src = layTenAnhSo(Math.floor(gio / 10));
    gioDonVi.src = layTenAnhSo(gio % 10);

    phutChuc.src = layTenAnhSo(Math.floor(phut / 10));
    phutDonVi.src = layTenAnhSo(phut % 10);

    giayChuc.src = layTenAnhSo(Math.floor(giay / 10));
    giayDonVi.src = layTenAnhSo(giay % 10);

    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều";
    } else {
        loiChao.textContent = "Chào buổi tối";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    capNhat();
    setInterval(capNhat, 1000);
});
