const formNhap = document.getElementById("form-nhap");
const nhapViec = document.getElementById("nhap-viec");
const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");

const danhSachCongViec = [
    { ten: "Đọc chương HTML5 cơ bản", done: true },
    { ten: "Làm bài tập CSS Grid", done: false },
    { ten: "Quay video OBS nộp bài", done: false }
];

function capNhatThongKe() {
    const chuaHoanThanh = danhSachCongViec.filter(function (viec) {
        return !viec.done;
    }).length;
    chanTrangEl.textContent = `Còn ${chuaHoanThanh} việc chưa hoàn thành`;
}

function veDanhSach() {
    danhSachEl.innerHTML = "";

    danhSachCongViec.forEach(function (viec, index) {
        const li = document.createElement("li");
        if (viec.done) {
            li.classList.add("done");
        }

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";

        const tenViec = document.createElement("span");
        tenViec.className = "ten-viec";
        tenViec.textContent = viec.ten;

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";

        li.addEventListener("click", function () {
            danhSachCongViec[index].done = !danhSachCongViec[index].done;
            veDanhSach();
        });

        nutXoa.addEventListener("click", function (event) {
            event.stopPropagation();
            danhSachCongViec.splice(index, 1);
            veDanhSach();
        });

        li.appendChild(oKiem);
        li.appendChild(tenViec);
        li.appendChild(nutXoa);
        danhSachEl.appendChild(li);
    });

    capNhatThongKe();
}

formNhap.addEventListener("submit", function (event) {
    event.preventDefault();
    const tenMoi = nhapViec.value.trim();
    if (tenMoi === "") {
        return;
    }

    danhSachCongViec.push({ ten: tenMoi, done: false });
    nhapViec.value = "";
    nhapViec.focus();
    veDanhSach();
});

document.addEventListener("DOMContentLoaded", veDanhSach);
