/*!
 * tro-choi.js – Trò chơi có hình của góc Ngữ pháp tiếng Việt.
 * Bốn dạng: chonTranh (chọn tranh), xepCau (xếp thẻ thành câu), chamTu (chạm từ trong câu), phanLoai (xếp thẻ vào giỏ).
 * Chạm bằng sự kiện click (bàn phím dùng được); kéo thả thẻ ở phanLoai bằng Pointer Events.
 * Phản hồi theo bộ chữ chung: "Đúng rồi!" / "Thử lại nhé". Dữ liệu: data/tro-choi.js.
 */
(function () {
  "use strict";
  var tao = function (the, lop, chu) { var el = document.createElement(the); if (lop) el.className = lop; if (chu != null) el.textContent = chu; return el; };
  function nut(lop, chu, viec) { var b = tao("button", lop, chu); b.type = "button"; if (viec) b.addEventListener("click", viec); return b; }
  function nfc(s) { return String(s == null ? "" : s).normalize("NFC"); }
  /* Song ngữ (29-11-2026): chữ hướng dẫn theo NP (js/chung.js); câu chữ bài học (thẻ, câu, từ, lựa chọn) giữ tiếng Việt */
  function en() { return !!(window.NP && NP.en && NP.en()); }
  function t(vi, eng) { return en() ? eng : vi; }
  function dich(s) { return window.NP && NP.dich ? NP.dich(s) : s; }
  function vi(el) { if (en()) el.lang = "vi"; return el; }
  function hoaDau(s) { s = nfc(s); return s.charAt(0).toUpperCase() + s.slice(1); }
  // Lắc nhẹ một lần khi sai: dùng hiệu ứng chung của bộ mẫu (ttv-lac)
  function rung(el) { el.classList.remove("ttv-lac"); void el.offsetWidth; el.classList.add("ttv-lac"); }

  /* Tranh "ai gọi ai": người bên trái nói "ơi!" về phía người bên phải */
  function tranhGoi(t) {
    var o = tao("div", "tc-goi"); o.setAttribute("aria-hidden", "true");
    function nguoi(h, nhan) { var n = tao("span", "tc-nguoi"); n.appendChild(tao("span", "tc-mat", h)); n.appendChild(vi(tao("span", "tc-nhan", nhan))); return n; }
    o.appendChild(nguoi(t.tu, t.nhanTu));
    var g = tao("span", "tc-loi"); g.appendChild(vi(tao("span", "tc-bong", "ơi!"))); g.appendChild(tao("span", "tc-mui", "➜")); o.appendChild(g);
    o.appendChild(nguoi(t.den, t.nhanDen));
    return o;
  }
  function veTranh(t) {
    if (t.tu) return tranhGoi(t);
    if (t.chu) { // lựa chọn bằng chữ (có thể kèm hình nhỏ ở trên)
      var c = tao("div", "tc-lua-chu");
      if (t.hinh) c.appendChild(tao("span", "tc-lua-hinh", t.hinh)).setAttribute("aria-hidden", "true");
      c.appendChild(vi(tao("span", "tc-lua-van", t.chu))); return c;
    }
    var o = tao("div", "tc-hinh", t.hinh || ""); o.setAttribute("aria-hidden", "true"); return o;
  }
  function veHoi(khung, v) { if (v.hoi) khung.appendChild(tao("p", "tc-hoi", dich(v.hoi))); }
  function moTaTranh(h) { return h.tu ? h.nhanTu + t(" gọi ", " calls ") + h.nhanDen : (h.chu || ""); }

  // Đếm lượt đúng / sai của trò đang chơi (để gửi kết quả lên cổng khi xong trò)
  var dem = null;
  /* Ghi kết quả từng câu của trò đang chơi: ma = mã câu trong trò ("c2", "the3"), tu = câu / từ ĐÍCH lấy từ dữ liệu
     (không bao giờ là chữ của bé), dung = đúng ngay lần đầu, loi = loại lỗi khi sai. */
  function ghiCau(ma, tu, dung, loi) {
    if (!dem) return;
    var c = { ma: ma, tu: String(tu || "").normalize("NFC").replace(/\s+/g, " ").trim().slice(0, 30), dung: !!dung, mang: "ngu-phap" };
    if (!dung && loi) c.loi = loi;
    dem.cau.push(c);
  }
  // loai (tuỳ chọn): loại lỗi theo TTV.loaiLoi → câu gợi ý cụ thể (D5, 29-11-2026)
  function phanHoi(o, dung, them, loai) {
    if (dem) { if (dung) dem.dung++; else dem.sai++; }
    o.textContent = "";
    var chuSai = (loai && window.TTV && TTV.goiYLoi) ? TTV.goiYLoi(loai, en() ? "en" : "vi") : t("Thử lại nhé", "Try again!");
    o.appendChild(tao("span", dung ? "ttv-nhan-dung" : "ttv-nhan-sai", dung ? t("Đúng rồi!", "Correct!") : chuSai));
    if (them) o.appendChild(tao("span", "tc-them", them));
  }
  function chamVong(n, i) {
    var c = tao("div", "tc-vong"); c.setAttribute("aria-label", t("Vòng ", "Round ") + (i + 1) + "/" + n);
    for (var k = 0; k < n; k++) c.appendChild(tao("span", k < i ? "da" : k === i ? "dang" : ""));
    return c;
  }

  /* ---------- 1. Chọn tranh ---------- */
  function chonTranh(khung, tc, xongTro) {
    var i = 0;
    function ve() {
      khung.textContent = "";
      var v = tc.vong[i], daXong = false, daSai = false;
      khung.appendChild(chamVong(tc.vong.length, i));
      veHoi(khung, v);
      if (v.hinh) khung.appendChild(tao("div", "tc-hinh", v.hinh)).setAttribute("aria-hidden", "true");
      if (v.cau) khung.appendChild(vi(tao("p", "tc-cau", v.cau)));
      var luoi = tao("div", "tc-luoi-tranh" + (v.lua.length > 2 ? " ba" : "")), ph = tao("div", "tc-phan-hoi"); ph.setAttribute("aria-live", "polite");
      v.lua.forEach(function (l, j) {
        var b = nut("tc-tranh", null, function () {
          if (daXong) return;
          if (l.dung) {
            daXong = true; b.classList.add("dung"); phanHoi(ph, true);
            ghiCau("c" + (i + 1), l.tranh.chu || v.cau || moTaTranh(l.tranh), !daSai, "ngu-phap");
            setTimeout(function () { i++; if (i < tc.vong.length) ve(); else xongTro(); }, 900);
          } else { daSai = true; b.classList.add("sai"); rung(b); phanHoi(ph, false, dich(l.nhac || tc.nhac) || t("Các bạn đọc lại câu rồi chọn lại nhé.", "Read the sentence again, then choose again.")); }
        });
        b.setAttribute("aria-label", (l.tranh.chu ? "" : t("Tranh ", "Picture ") + (j + 1) + ": ") + moTaTranh(l.tranh));
        b.appendChild(veTranh(l.tranh)); luoi.appendChild(b);
      });
      khung.appendChild(luoi); khung.appendChild(ph);
    }
    ve();
  }

  function oTrongNhan(k) { return t("Ô " + (k + 1) + " còn trống", "Slot " + (k + 1) + " is empty"); }

  /* ---------- 2. Xếp thẻ thành câu ---------- */
  function xepCau(khung, tc, xongTro) {
    var i = 0;
    function ve() {
      khung.textContent = "";
      var v = tc.vong[i], o = [], daXong = false, daSai = false;
      khung.appendChild(chamVong(tc.vong.length, i));
      veHoi(khung, v);
      if (v.tranh) { var tr = tao("div", "tc-tranh-de"); tr.appendChild(veTranh(v.tranh)); khung.appendChild(tr); }
      var dai = v.the.some(function (t) { return t.length > 16; }); // thẻ là cả câu: xếp thành cột cho dễ đọc
      var hang = vi(tao("div", "tc-o-hang" + (dai ? " doc" : ""))), kho = vi(tao("div", "tc-the-hang" + (dai ? " doc" : ""))), ph = tao("div", "tc-phan-hoi"); ph.setAttribute("aria-live", "polite");
      var oTrong = v.the.map(function (_, k) { var s = nut("tc-o", "", function () { traVe(k); }); s.setAttribute("aria-label", oTrongNhan(k)); hang.appendChild(s); return s; });
      var the = v.the.map(function (chu, k) { var b = nut("tc-the", chu, function () { datVao(k); }); kho.appendChild(b); return b; });
      function datVao(k) {
        if (daXong || the[k].disabled) return;
        var cho = o.indexOf(undefined); if (cho < 0) cho = o.length; if (cho >= oTrong.length) return;
        o[cho] = k; the[k].disabled = true; the[k].classList.add("da-dat");
        oTrong[cho].textContent = v.the[k]; oTrong[cho].classList.add("co"); oTrong[cho].setAttribute("aria-label", t("Ô ", "Slot ") + (cho + 1) + ": " + v.the[k] + t(". Chạm để bỏ ra", ". Tap to remove"));
        if (o.filter(function (x) { return x !== undefined; }).length === oTrong.length) kiem();
      }
      function traVe(cho) {
        if (daXong || o[cho] === undefined) return;
        var k = o[cho]; o[cho] = undefined; the[k].disabled = false; the[k].classList.remove("da-dat");
        oTrong[cho].textContent = ""; oTrong[cho].classList.remove("co", "sai"); oTrong[cho].setAttribute("aria-label", oTrongNhan(cho));
        ph.textContent = "";
      }
      function kiem() {
        var cau = o.map(function (k) { return v.the[k]; }).join(" ");
        if (nfc(cau) === nfc(v.dung)) {
          daXong = true; oTrong.forEach(function (s) { s.classList.add("dung"); });
          var hoan = v.hien || hoaDau(v.dung); if (!/[.!?…]$/.test(hoan)) hoan += ".";
          phanHoi(ph, true, hoan); vi(ph.lastChild);
          ghiCau("c" + (i + 1), hoan, !daSai, "trat-tu"); // thẻ đã đặt đủ, chỉ có thể sai thứ tự
          setTimeout(function () { i++; if (i < tc.vong.length) ve(); else xongTro(); }, 1300);
        } else { daSai = true; oTrong.forEach(function (s) { s.classList.add("sai"); }); rung(hang); phanHoi(ph, false, t("Chạm vào ô để bỏ thẻ ra, rồi xếp lại nhé.", "Tap a slot to take a card out, then try again."), "trat-tu"); }
      }
      khung.appendChild(hang); khung.appendChild(kho); khung.appendChild(ph);
    }
    ve();
  }

  /* ---------- 3. Chạm từ trong câu ---------- */
  function chamTu(khung, tc, xongTro) {
    var i = 0;
    function ve() {
      khung.textContent = "";
      var v = tc.vong[i], daXong = false;
      khung.appendChild(chamVong(tc.vong.length, i));
      veHoi(khung, v);
      if (v.hinh) khung.appendChild(tao("div", "tc-hinh", v.hinh)).setAttribute("aria-hidden", "true");
      var daSai = false, cau = vi(tao("p", "tc-cau tc-cau-tu")), ph = tao("div", "tc-phan-hoi"); ph.setAttribute("aria-live", "polite");
      v.cau.forEach(function (t, k) {
        if (/^[.,!?…:;]$/.test(t)) { cau.appendChild(tao("span", "tc-dau", t)); return; }
        var b = nut("tc-tu", t, function () {
          if (daXong) return;
          if (v.dung.indexOf(k) >= 0) {
            daXong = true; b.classList.add("dung"); phanHoi(ph, true);
            ghiCau("c" + (i + 1), v.dung.map(function (x) { return v.cau[x]; }).join(" "), !daSai, "ngu-phap");
            setTimeout(function () { i++; if (i < tc.vong.length) ve(); else xongTro(); }, 900);
          } else { daSai = true; b.classList.add("sai"); rung(b); phanHoi(ph, false, dich(tc.nhac) || ""); }
        });
        cau.appendChild(b);
      });
      khung.appendChild(cau); khung.appendChild(ph);
    }
    ve();
  }

  /* ---------- 4. Xếp thẻ vào giỏ (chạm hoặc kéo thả) ---------- */
  function phanLoai(khung, tc, xongTro) {
    khung.textContent = "";
    var chon = null, conLai = tc.the.length;
    var kho = vi(tao("div", "tc-the-hang")), hangGio = tao("div", "tc-gio-hang"), ph = tao("div", "tc-phan-hoi"); ph.setAttribute("aria-live", "polite");
    var gio = tc.gio.map(function (g, j) {
      var b = nut("tc-gio", null, function () { if (chon) tha(chon, j); });
      b.appendChild(tao("span", "tc-gio-hinh", g.hinh || "🧺")); b.appendChild(tao("span", "tc-gio-ten", dich(g.ten)));
      var trong = tao("span", "tc-gio-trong"); b.appendChild(trong); b._trong = trong;
      b.setAttribute("aria-label", t("Giỏ: ", "Basket: ") + dich(g.ten)); hangGio.appendChild(b); return b;
    });
    function boChon() { if (chon) { chon.el.setAttribute("aria-pressed", "false"); chon = null; } }
    function tha(c, j) {
      if (c.the.gio === j) {
        c.el.remove(); var nho = vi(tao("span", "tc-the-nho", c.the.chu)); gio[j]._trong.appendChild(nho);
        gio[j].classList.add("vui"); setTimeout(function () { gio[j].classList.remove("vui"); }, 400);
        chon = null; conLai--; phanHoi(ph, true);
        ghiCau("the" + (c.so + 1), c.the.chu, !c.daSai, "ngu-phap");
        if (!conLai) setTimeout(xongTro, 900);
      } else { c.daSai = true; rung(c.el); rung(gio[j]); boChon(); phanHoi(ph, false, "“" + c.the.chu + t("” không thuộc giỏ này.", "” doesn’t belong in this basket.")); }
    }
    tc.the.forEach(function (t, so) {
      var b = nut("tc-the keo-duoc", t.chu); b.setAttribute("aria-pressed", "false");
      var c = { the: t, el: b, so: so, daSai: false };
      b.addEventListener("click", function () { if (b._vuaKeo) { b._vuaKeo = false; return; } var dang = chon === c; boChon(); if (!dang) { chon = c; b.setAttribute("aria-pressed", "true"); } });
      // Kéo thả bằng Pointer Events
      var keo = null;
      b.addEventListener("pointerdown", function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        keo = { x: e.clientX, y: e.clientY, di: false };
        try { b.setPointerCapture(e.pointerId); } catch (er) {}
      });
      b.addEventListener("pointermove", function (e) {
        if (!keo) return;
        var dx = e.clientX - keo.x, dy = e.clientY - keo.y;
        if (!keo.di && Math.abs(dx) + Math.abs(dy) > 8) { keo.di = true; b.classList.add("dang-keo"); }
        if (keo.di) { b.style.transform = "translate(" + dx + "px," + dy + "px)"; e.preventDefault(); }
      });
      function thoi(e) {
        if (!keo) return;
        var di = keo.di; keo = null; b.classList.remove("dang-keo"); b.style.transform = "";
        if (!di) return;
        b._vuaKeo = true; setTimeout(function () { b._vuaKeo = false; }, 50);
        b.style.visibility = "hidden"; // để tìm giỏ nằm dưới ngón tay, không phải chính thẻ
        var duoi = document.elementFromPoint(e.clientX, e.clientY), j = -1;
        b.style.visibility = "";
        gio.forEach(function (g, k) { if (g === duoi || g.contains(duoi)) j = k; });
        if (j >= 0) tha(c, j);
      }
      b.addEventListener("pointerup", thoi); b.addEventListener("pointercancel", function () { keo = null; b.classList.remove("dang-keo"); b.style.transform = ""; });
      kho.appendChild(b);
    });
    khung.appendChild(kho); khung.appendChild(hangGio); khung.appendChild(ph);
  }

  var LOAI = { chonTranh: chonTranh, xepCau: xepCau, chamTu: chamTu, phanLoai: phanLoai };
  var HUONG_DAN_EN = {
    chonTranh: "Read carefully, then tap the right choice.",
    xepCau: "Tap the cards in the right order. Tap a slot to take a card out.",
    chamTu: "Tap the right part of the sentence.",
    phanLoai: "Tap a card, then tap the right basket. You can also drag a card into a basket."
  };
  var HUONG_DAN = {
    chonTranh: "Các bạn đọc kĩ rồi chạm vào lựa chọn đúng nhé.",
    xepCau: "Chạm vào các thẻ theo thứ tự đúng. Chạm vào ô để bỏ thẻ ra.",
    chamTu: "Chạm vào phần đúng trong câu nhé.",
    phanLoai: "Chạm vào một thẻ, rồi chạm vào giỏ đúng. Các bạn cũng có thể kéo thẻ thả vào giỏ."
  };
  var BIEU = { chonTranh: "kinh-lup", xepCau: "tro-choi", chamTu: "dung", phanLoai: "sach" };  // tên biểu tượng của bộ mẫu

  /** Vẽ chuỗi trò chơi vào khung. tuyChon.xong() khi xong trò cuối.
   *  tuyChon.xongTro(j, { dung, sai, giay, cau }) mỗi lần chơi xong trò thứ j (0, 1, 2…), kể cả khi chơi lại. */
  function ve(khung, ds, tuyChon) {
    var j = 0;
    function moTro() {
      khung.textContent = "";
      var tc = ds[j], the = tao("div", "np-the vien-goc tc-the-tro");
      var dau = tao("div", "np-the-dem");
      dau.appendChild(tao("span", "np-chip-bai", t("Trò chơi ", "Game ") + (j + 1) + "/" + ds.length));
      var cham = tao("div", "np-cham"); cham.setAttribute("aria-hidden", "true");
      ds.forEach(function (_, k) { cham.appendChild(tao("span", k === j ? "dang" : k < j ? "da" : "")); });
      dau.appendChild(cham); the.appendChild(dau);
      var h = tao("h2"); var bt = tao("span", "tc-bieu"); bt.setAttribute("aria-hidden", "true"); if (window.TTV && TTV.bieuTuong) bt.innerHTML = TTV.bieuTuong(BIEU[tc.loai] || "tro-choi"); h.appendChild(bt); h.appendChild(document.createTextNode(" " + dich(tc.ten))); the.appendChild(h);
      the.appendChild(tao("p", "tc-huong-dan", dich(tc.huongDan) || (en() ? HUONG_DAN_EN : HUONG_DAN)[tc.loai]));
      var choi = tao("div", "tc-choi"); the.appendChild(choi);
      khung.appendChild(the);
      var luot = { dung: 0, sai: 0, cau: [], batDau: Date.now() }; dem = luot;
      LOAI[tc.loai](choi, tc, function () {
        if (dem === luot) dem = null;
        if (tuyChon && tuyChon.xongTro) { try { tuyChon.xongTro(j, { dung: luot.dung, sai: luot.sai, giay: Math.round((Date.now() - luot.batDau) / 1000),
          cau: luot.cau.map(function (c) { var o = {}; for (var x in c) o[x] = c[x]; o.ma = "t" + (j + 1) + "-" + c.ma; return o; }) }); } catch (e) {} }
        choi.textContent = "";
        var xong = tao("div", "tc-xong");
        xong.appendChild(tao("span", "ttv-nhan-dung", t("Đúng rồi!", "Well done!")));
        xong.appendChild(tao("p", null, j < ds.length - 1 ? t("Các bạn xong trò “" + tc.ten + "” rồi!", "You finished “" + dich(tc.ten) + "”!")
          : t("Các bạn đã chơi xong cả " + ds.length + " trò. Giỏi quá!", "You’ve finished all " + ds.length + " games. Great job!")));
        var hang = tao("div", "np-dieu-huong");
        var cl = nut("ttv-nut-phu", t("Chơi lại", "Play again"), function () { moTro(); }); if (window.TTV && TTV.bieuTuong) cl.insertAdjacentHTML("afterbegin", TTV.bieuTuong("lam-lai")); hang.appendChild(cl);
        if (j < ds.length - 1) hang.appendChild(nut("ttv-nut phai", t("Trò tiếp ›", "Next game ›"), function () { j++; moTro(); }));
        else if (tuyChon && tuyChon.xong) tuyChon.xong(hang);
        xong.appendChild(hang); choi.appendChild(xong);
      });
    }
    moTro();
  }
  window.NPTroChoi = { ve: ve };
})();
