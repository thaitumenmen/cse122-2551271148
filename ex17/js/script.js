const formDangKy = document.getElementById("form-dang-ky");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhan = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const tbTong = document.getElementById("tb-tong");

function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
    inputEl.classList.remove("loi", "ok");
    tbEl.classList.remove("loi", "ok");

    if (hopLe) {
        inputEl.classList.add("ok");
        tbEl.classList.add("ok");
        tbEl.textContent = "✓ Hợp lệ";
    } else {
        inputEl.classList.add("loi");
        tbEl.classList.add("loi");
        tbEl.textContent = `✗ ${thongBao}`;
    }

    return hopLe;
}

function kiemTraHoTen() {
    const giaTri = hoTen.value.trim();
    if (giaTri.length === 0) {
        return datTrangThai(hoTen, tbHoTen, false, "Họ và tên không được để trống");
    }
    if (giaTri.length < 2) {
        return datTrangThai(hoTen, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return datTrangThai(hoTen, tbHoTen, true);
}

function kiemTraEmail() {
    const giaTri = email.value.trim();
    if (giaTri.length === 0) {
        return datTrangThai(email, tbEmail, false, "Email không được để trống");
    }
    if (!giaTri.includes("@")) {
        return datTrangThai(email, tbEmail, false, "Email không hợp lệ (thiếu @)");
    }
    const phan = giaTri.split("@");
    if (phan.length !== 2 || phan[1].trim() === "") {
        return datTrangThai(email, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
    }
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(giaTri)) {
        return datTrangThai(email, tbEmail, false, "Email không đúng định dạng chuẩn");
    }
    return datTrangThai(email, tbEmail, true);
}

function kiemTraMatKhau() {
    const giaTri = matKhau.value;
    if (giaTri.length < 6) {
        return datTrangThai(matKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return datTrangThai(matKhau, tbMatKhau, true);
}

function kiemTraXacNhan() {
    const giaTri = xacNhan.value;
    if (giaTri.length === 0) {
        return datTrangThai(xacNhan, tbXacNhan, false, "Vui lòng nhập xác nhận mật khẩu");
    }
    if (giaTri !== matKhau.value) {
        return datTrangThai(xacNhan, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
    }
    return datTrangThai(xacNhan, tbXacNhan, true);
}

hoTen.addEventListener("input", function () {
    tbTong.textContent = "";
    kiemTraHoTen();
});

email.addEventListener("input", function () {
    tbTong.textContent = "";
    kiemTraEmail();
});

matKhau.addEventListener("input", function () {
    tbTong.textContent = "";
    kiemTraMatKhau();
    if (xacNhan.value.length > 0 || xacNhan.classList.contains("loi") || xacNhan.classList.contains("ok")) {
        kiemTraXacNhan();
    }
});

xacNhan.addEventListener("input", function () {
    tbTong.textContent = "";
    kiemTraXacNhan();
});

formDangKy.addEventListener("submit", function (event) {
    event.preventDefault();

    const ok1 = kiemTraHoTen();
    const ok2 = kiemTraEmail();
    const ok3 = kiemTraMatKhau();
    const ok4 = kiemTraXacNhan();

    if (ok1 && ok2 && ok3 && ok4) {
        tbTong.textContent = "✓ Đăng ký tài khoản thành công!";
    } else {
        tbTong.textContent = "";
    }
});
