const danhSachKyQuan = [
    {
        ten: "1. Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        anh: "images/1-vinh-ha-long.jpg"
    },
    {
        ten: "2. Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        anh: "images/2-son-doong.jpg"
    },
    {
        ten: "3. Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        anh: "images/3-thac-ban-gioc.jpg"
    },
    {
        ten: "4. Fansipan",
        moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        anh: "images/4-fansipan.jpg"
    },
    {
        ten: "5. Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        anh: "images/5-mekong.jpg"
    },
    {
        ten: "6. Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        anh: "images/6-phong-nha.jpg"
    }
];

const luoiKyQuan = document.getElementById("luoi-ky-quan");

function ketXuatKyQuan() {
    luoiKyQuan.innerHTML = "";

    danhSachKyQuan.forEach(function (kyQuan) {
        const the = document.createElement("article");
        the.className = "the";

        const anh = document.createElement("img");
        anh.src = kyQuan.anh;
        anh.alt = kyQuan.ten;

        const noiDung = document.createElement("div");
        noiDung.className = "noi-dung";

        const tieuDe = document.createElement("h3");
        tieuDe.textContent = kyQuan.ten;

        const moTa = document.createElement("p");
        moTa.textContent = kyQuan.moTa;

        noiDung.appendChild(tieuDe);
        noiDung.appendChild(moTa);
        the.appendChild(anh);
        the.appendChild(noiDung);
        luoiKyQuan.appendChild(the);
    });
}

document.addEventListener("DOMContentLoaded", ketXuatKyQuan);
