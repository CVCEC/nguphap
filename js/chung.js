/* Dùng chung cho trang chủ và trang bài của góc Ngữ pháp tiếng Việt.
   Khoá lưu sao (không đổi tên): "nguphap:baiN" → { sao: { khoiDong, khamPha, troChoi, luyenTap, vanDung } }
   (troChoi chỉ có ở bài đã soạn trò chơi; bài viết của bé không được lưu) */
(function () {
  "use strict";
  var BUOC = ["khoiDong", "khamPha", "troChoi", "luyenTap", "vanDung"];
  // Bước "Trò chơi" chỉ có ở bài đã soạn trò chơi (data/tro-choi.js)
  function troChoi(so) { var t = window.NP_TRO_CHOI && window.NP_TRO_CHOI[so]; return t || {}; }
  function buocCua(so) { var co = troChoi(so).troChoi; return BUOC.filter(function (b) { return b !== "troChoi" || (co && co.length); }); }
  function khoa(so) { return "nguphap:bai" + so; }
  function doc(so) {
    try { var s = localStorage.getItem(khoa(so)); var v = s ? JSON.parse(s) : null; return v && typeof v === "object" ? v : { sao: {} }; }
    catch (e) { return { sao: {} }; }
  }
  function ghi(so, v) { try { localStorage.setItem(khoa(so), JSON.stringify(v)); } catch (e) {} }
  function soSao(so) { var s = doc(so).sao || {}; return buocCua(so).filter(function (b) { return s[b]; }).length; }
  function tongSao(so) { return buocCua(so).length; }
  function tao(the, lop, chu) { var el = document.createElement(the); if (lop) el.className = lop; if (chu != null) el.textContent = chu; return el; }
  function nfc(s) { return String(s == null ? "" : s).normalize("NFC"); }
  function bai(so) { return (window.NGU_PHAP.bai || []).filter(function (b) { return b.so === so; })[0] || null; }
  function chuong(id) { return (window.NGU_PHAP.chuong || []).filter(function (c) { return c.id === id; })[0] || null; }
  function anhBai(b) { var c = chuong(b.chuong); return "assets/tranh/" + (b.anh || (c && c.anh) || "bia-tap-1") + ".jpg"; }
  // Ảnh Trâu Con chính thức của bộ mẫu chung (không vẽ lại, không kéo méo).
  function trau(ten) { return "https://mau.cvcec.org/assets/" + ten; }
  /* Song ngữ (29-11-2026): ngôn ngữ giao diện theo bộ mẫu (TTV.ngonNgu). Mã trang chạy trước bộ mẫu (defer),
     nên lúc đầu đọc khoá "ttv-ngon-ngu" của bộ mẫu (chỉ đọc, không ghi). Câu chữ bài học luôn là tiếng Việt. */
  function nn() {
    if (window.TTV && TTV.ngonNgu) return TTV.ngonNgu() === "en" ? "en" : "vi";
    try { return localStorage.getItem("ttv-ngon-ngu") === "en" ? "en" : "vi"; } catch (e) { return "vi"; }
  }
  function en() { return nn() === "en"; }
  function t(vi, eng) { return en() ? eng : vi; }
  // Chuỗi hướng dẫn trong dữ liệu trò chơi (data/dich-en.js); thiếu bản dịch thì giữ tiếng Việt
  function dich(s) { if (!en() || s == null) return s; var d = window.NP_DICH_EN; return (d && d[s]) || s; }
  // Bọc nội dung tiếng Việt khi trang đang ở chế độ English
  function vi(el) { el.lang = "vi"; return el; }
  function ganNgonNgu() {
    var r = document.documentElement, m = nn();
    r.lang = m; r.setAttribute("data-np-nn", m);
  }
  /* Gọi ve() khi đổi ngôn ngữ (sự kiện "ttv-ngon-ngu" của bộ mẫu) và khi bộ mẫu vừa sẵn sàng mà ngôn ngữ khác lúc vẽ. */
  function theoNgonNgu(ve) {
    var daVe = nn();
    function lai() { ganNgonNgu(); var m = nn(); if (m !== daVe) { daVe = m; ve(); } }
    document.addEventListener("ttv-ngon-ngu", lai);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(lai, 0); });
    window.addEventListener("load", lai);
  }
  ganNgonNgu();
  window.NP = { nn: nn, en: en, t: t, dich: dich, vi: vi, ganNgonNgu: ganNgonNgu, theoNgonNgu: theoNgonNgu, BUOC: BUOC, buocCua: buocCua, troChoi: troChoi, tongSao: tongSao, doc: doc, ghi: ghi, soSao: soSao, tao: tao, nfc: nfc, bai: bai, chuong: chuong, anhBai: anhBai, trau: trau };
})();
