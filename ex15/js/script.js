const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhim = document.getElementById("ban-phim");

let bieuThuc = "";
let vuaTinhXong = false;

const TOAN_TU = ["+", "−", "×", "÷", "%"];

/**
 * Tách chuỗi biểu thức thành mảng token hợp lệ.
 */
function tachToken(chuoi) {
    const tokens = [];
    let i = 0;

    while (i < chuoi.length) {
        const ch = chuoi[i];

        if (ch === " ") {
            i++;
            continue;
        }

        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let so = ch;
            i++;
            while (i < chuoi.length && ((chuoi[i] >= "0" && chuoi[i] <= "9") || chuoi[i] === ".")) {
                so += chuoi[i];
                i++;
            }
            const giaTri = Number(so);
            if (Number.isNaN(giaTri)) {
                throw new Error("Số không hợp lệ");
            }
            tokens.push({ loai: "so", giaTri });
            continue;
        }

        if (ch === "+" || ch === "−" || ch === "-" || ch === "×" || ch === "*" || ch === "÷" || ch === "/" || ch === "%" || ch === "(" || ch === ")") {
            let chuanHoa = ch;
            if (ch === "−") chuanHoa = "-";
            if (ch === "×") chuanHoa = "*";
            if (ch === "÷") chuanHoa = "/";
            tokens.push({ loai: chuanHoa === "(" || chuanHoa === ")" ? chuanHoa : "toanTu", giaTri: chuanHoa });
            i++;
            continue;
        }

        throw new Error("Ký tự không hợp lệ");
    }

    return tokens;
}

/**
 * Tính giá trị biểu thức toán học an toàn bằng bộ phân tích đệ quy xuống.
 */
function tinhBieuThucAnToan(chuoi) {
    const tokens = tachToken(chuoi);
    let viTri = 0;

    function xem() {
        return tokens[viTri];
    }

    function doc() {
        return tokens[viTri++];
    }

    function phanTichCongTru() {
        let giaTri = phanTichNhanChia();
        while (xem() && xem().loai === "toanTu" && (xem().giaTri === "+" || xem().giaTri === "-")) {
            const tt = doc().giaTri;
            const phai = phanTichNhanChia();
            giaTri = tt === "+" ? giaTri + phai : giaTri - phai;
        }
        return giaTri;
    }

    function phanTichNhanChia() {
        let giaTri = phanTichDonNgoi();
        while (xem() && xem().loai === "toanTu" && (xem().giaTri === "*" || xem().giaTri === "/" || xem().giaTri === "%")) {
            const tt = doc().giaTri;
            if (tt === "%") {
                const tiep = xem();
                if (!tiep || tiep.loai === ")" || (tiep.loai === "toanTu" && tiep.giaTri !== "-")) {
                    giaTri = giaTri / 100;
                    continue;
                }
                const phai = phanTichDonNgoi();
                if (phai === 0) throw new Error("Chia 0");
                giaTri = giaTri % phai;
                continue;
            }
            const phai = phanTichDonNgoi();
            if (tt === "/" && phai === 0) {
                throw new Error("Chia 0");
            }
            giaTri = tt === "*" ? giaTri * phai : giaTri / phai;
        }
        return giaTri;
    }

    function phanTichDonNgoi() {
        if (xem() && xem().loai === "toanTu" && (xem().giaTri === "+" || xem().giaTri === "-")) {
            const tt = doc().giaTri;
            const gt = phanTichDonNgoi();
            return tt === "-" ? -gt : gt;
        }
        return phanTichNgoacHoacSo();
    }

    function phanTichNgoacHoacSo() {
        const tk = xem();
        if (!tk) {
            throw new Error("Thiếu toán hạng");
        }
        if (tk.loai === "(") {
            doc();
            const gt = phanTichCongTru();
            if (!xem() || xem().loai !== ")") {
                throw new Error("Thiếu ngoặc đóng");
            }
            doc();
            return gt;
        }
        if (tk.loai === "so") {
            doc();
            return tk.giaTri;
        }
        throw new Error("Biểu thức không hợp lệ");
    }

    if (tokens.length === 0) return 0;
    const ketQua = phanTichCongTru();
    if (viTri < tokens.length) {
        throw new Error("Biểu thức dư ký tự");
    }
    return Math.round(ketQua * 1e10) / 1e10;
}

function dinhDangHienThi(chuoi) {
    return chuoi.replace(/([+\−×÷%])/g, " $1 ").replace(/\s+/g, " ").trim();
}

function capNhatManHinh(giaTriKetQua) {
    phepTinhEl.textContent = dinhDangHienThi(bieuThuc);
    if (giaTriKetQua !== undefined) {
        ketQuaEl.textContent = giaTriKetQua;
    } else {
        ketQuaEl.textContent = bieuThuc === "" ? "0" : dinhDangHienThi(bieuThuc);
    }
}

function xoaSach() {
    bieuThuc = "";
    vuaTinhXong = false;
    capNhatManHinh("0");
}

function themNgoac() {
    if (vuaTinhXong) {
        bieuThuc = "";
        vuaTinhXong = false;
    }
    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    const kyTuCuoi = bieuThuc.slice(-1);

    if (soMo > soDong && (/[0-9)%]$/.test(kyTuCuoi))) {
        bieuThuc += ")";
    } else {
        if (/[0-9)]$/.test(kyTuCuoi)) {
            bieuThuc += "×(";
        } else {
            bieuThuc += "(";
        }
    }
    capNhatManHinh();
}

function themKyTu(giaTri) {
    if (vuaTinhXong) {
        if (TOAN_TU.includes(giaTri)) {
            vuaTinhXong = false;
        } else {
            bieuThuc = "";
            vuaTinhXong = false;
        }
    }

    const kyTuCuoi = bieuThuc.slice(-1);
    if (TOAN_TU.includes(giaTri) && giaTri !== "%" && TOAN_TU.includes(kyTuCuoi) && kyTuCuoi !== "%") {
        bieuThuc = bieuThuc.slice(0, -1) + giaTri;
    } else {
        bieuThuc += giaTri;
    }
    capNhatManHinh();
}

function tinhKetQua() {
    if (bieuThuc === "") return;
    try {
        const ketQua = tinhBieuThucAnToan(bieuThuc);
        phepTinhEl.textContent = dinhDangHienThi(bieuThuc);
        ketQuaEl.textContent = ketQua;
        bieuThuc = String(ketQua);
        vuaTinhXong = true;
    } catch (err) {
        phepTinhEl.textContent = dinhDangHienThi(bieuThuc);
        ketQuaEl.textContent = err.message === "Chia 0" ? "Lỗi chia 0" : "Lỗi";
        vuaTinhXong = true;
    }
}

banPhim.addEventListener("click", function (event) {
    const nut = event.target.closest("button");
    if (!nut) return;

    const hanhDong = nut.dataset.hanhDong;
    const giaTri = nut.dataset.giaTri;

    if (hanhDong === "xoa") {
        xoaSach();
    } else if (hanhDong === "ngoac") {
        themNgoac();
    } else if (hanhDong === "bang") {
        tinhKetQua();
    } else if (giaTri !== undefined) {
        themKyTu(giaTri);
    }
});

document.addEventListener("keydown", function (event) {
    const k = event.key;
    if ((k >= "0" && k <= "9") || k === "." || k === "(" || k === ")" || k === "%") {
        themKyTu(k);
    } else if (k === "+") {
        themKyTu("+");
    } else if (k === "-") {
        themKyTu("−");
    } else if (k === "*") {
        themKyTu("×");
    } else if (k === "/") {
        event.preventDefault();
        themKyTu("÷");
    } else if (k === "Enter" || k === "=") {
        event.preventDefault();
        tinhKetQua();
    } else if (k === "Escape" || k.toLowerCase() === "c") {
        xoaSach();
    } else if (k === "Backspace") {
        if (!vuaTinhXong && bieuThuc.length > 0) {
            bieuThuc = bieuThuc.slice(0, -1);
            capNhatManHinh();
        }
    }
});
