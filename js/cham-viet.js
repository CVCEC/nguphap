/*!
 * cham-viet.js – Trâu Con chấm bài viết ở bước Vận dụng (góc Ngữ pháp tiếng Việt).
 * Chấm trên máy, không gửi bài đi đâu. Chỉ chấm những điều máy kiểm tra được chắc chắn:
 * số câu, viết hoa đầu câu, dấu câu cuối câu, có dùng đúng từ bài yêu cầu.
 * Máy chỉ chấm hình thức; ý câu, chính tả, cách dùng từ người học tự soát (đọc to, so với bài mẫu; mục "nguoiLon" trong dữ liệu).
 * Dùng trong trình duyệt (window.NPChamViet) và trong Node (kiểm thử).
 */
(function (goc, tao) {
  if (typeof module === "object" && module.exports) module.exports = tao();
  else goc.NPChamViet = tao();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  function nfc(s) { return String(s == null ? "" : s).normalize("NFC"); }
  var CHU = /[\p{L}\p{N}]/u;

  /** Tách đoạn viết thành câu: dấu . ! ? … hoặc xuống dòng kết thúc một câu. */
  function tachCau(van) {
    var ds = [];
    nfc(van).split(/\n+/).forEach(function (dong) {
      var m = dong.match(/[^.!?…]+[.!?…]*/g) || [];
      m.forEach(function (c) { c = c.trim(); if (c && CHU.test(c)) ds.push(c); });
    });
    return ds;
  }
  function tu(cau) { return (nfc(cau).toLowerCase().match(/[\p{L}\p{N}]+/gu) || []); }
  /** Câu có cụm từ không (so trọn tiếng, không phân biệt hoa thường). "#so" = chữ số 0–9. */
  function timTu(cau, ds) {
    var thap = " " + tu(cau).join(" ") + " ";
    for (var i = 0; i < ds.length; i++) {
      if (ds[i] === "#so") { var m = cau.match(/\d+/); if (m) return m[0]; continue; }
      var cum = tu(ds[i]).join(" ");
      if (cum && thap.indexOf(" " + cum + " ") >= 0) return cum;
    }
    return null;
  }
  function chuDau(cau) { var m = nfc(cau).match(/\p{L}/u); return m ? m[0] : ""; }
  function trich(cau) { var t = cau.length > 28 ? cau.slice(0, 26) + "…" : cau; return "“" + t + "”"; }

  /* Song ngữ (29-11-2026): L = { en, d } – en: lời nhắc tiếng Anh; d: dịch chuỗi "thieu" trong dữ liệu (data/dich-en.js).
     Câu trích từ bài viết và từ tiếng Việt trong lời nhắc giữ nguyên. */
  var VI = { en: false, d: function (s) { return s; } };
  function thieuCua(k, L, macDinhVi, macDinhEn) { return k.thieu ? L.d(k.thieu) : (L.en ? macDinhEn : macDinhVi); }
  function cauSo(i, L) { return (L.en ? "Sentence " : "Câu ") + (i + 1); }

  var KIEM = {
    soCau: function (ds, k, L) {
      var n = k.it || 1;
      if (ds.length >= n) return null;
      if (L.en) return ds.length === 0 ? "You haven’t written a sentence yet." : "You have written " + ds.length + " sentence" + (ds.length > 1 ? "s" : "") + ". Add more to reach " + n + ".";
      return ds.length === 0 ? "Các bạn chưa viết câu nào." : "Các bạn mới viết " + ds.length + " câu. Viết thêm cho đủ " + n + " câu nhé.";
    },
    vietHoa: function (ds, k, L) {
      for (var i = 0; i < ds.length; i++) {
        var c = chuDau(ds[i]);
        if (c && c === c.toLowerCase() && c !== c.toUpperCase()) return cauSo(i, L) + " " + trich(ds[i]) + (L.en ? ": start the sentence with a capital letter." : ": chữ đầu câu cần viết hoa.");
      }
      return null;
    },
    dauCau: function (ds, k, L) {
      for (var i = 0; i < ds.length; i++) if (!/[.!?…]$/.test(ds[i])) return cauSo(i, L) + " " + trich(ds[i]) + (L.en ? " has no punctuation mark at the end." : " chưa có dấu câu ở cuối.");
      return null;
    },
    moiCauCo: function (ds, k, L) {
      var n = Math.min(ds.length, k.soCau || ds.length);
      for (var i = 0; i < n; i++) if (!timTu(ds[i], k.tu)) return cauSo(i, L) + " " + trich(ds[i]) + (L.en ? " doesn’t have " : " chưa có ") + thieuCua(k, L, "từ bài yêu cầu", "the required word") + ".";
      return null;
    },
    khacNhau: function (ds, k, L) {
      if (ds.length < 2) return L.en ? "You need at least two sentences to compare." : "Cần ít nhất hai câu để so sánh.";
      var a = timTu(ds[0], k.tu), b = timTu(ds[1], k.tu);
      if (!a || !b) return L.en ? "Each sentence needs " + thieuCua(k, L, "", "the required word") + " to compare." : "Mỗi câu cần có một " + (k.thieu || "từ bài yêu cầu") + " để so sánh.";
      if (a !== b) return null;
      return L.en ? "Both sentences use the same word “" + a + "”. Change it in one sentence." : "Hai câu đang dùng cùng một từ “" + a + "”. Các bạn đổi ở một câu nhé.";
    },
    // Có dấu / kí tự (ví dụ "(" ")" hoặc "/"); moiCau: mỗi câu đều phải có
    coDau: function (ds, k, L) {
      if (k.it) { // đếm số lần xuất hiện của dấu đầu tiên trong cả bài
        var n = (ds.join(" ").split(k.dau[0]).length - 1);
        return n >= k.it ? null : (L.en ? "Your writing has " : "Bài viết mới có ") + n + "/" + k.it + " " + thieuCua(k, L, "dấu " + k.dau[0], "“" + k.dau[0] + "” marks") + ".";
      }
      var pham = k.moiCau ? ds : [ds.join(" ")];
      for (var i = 0; i < pham.length; i++) for (var j = 0; j < k.dau.length; j++) if (pham[i].indexOf(k.dau[j]) < 0) {
        var dau = thieuCua(k, L, "dấu " + k.dau.join(" "), "the mark " + k.dau.join(" "));
        if (L.en) return (k.moiCau ? cauSo(i, L) + " " + trich(pham[i]) + " doesn’t have " : "Your writing doesn’t have ") + dau + ".";
        return (k.moiCau ? "Câu " + (i + 1) + " " + trich(pham[i]) + " chưa có " : "Bài viết chưa có ") + dau + ".";
      }
      return null;
    },
    // Câu số k.cau (mặc định câu đầu) ngắn, không quá k.toiDa tiếng
    cauNgan: function (ds, k, L) {
      var c = ds[k.cau || 0]; if (!c) return null;
      if (tu(c).length <= (k.toiDa || 6)) return null;
      return cauSo(k.cau || 0, L) + " " + trich(c) + (L.en ? " is a bit long. " : " hơi dài. ") + thieuCua(k, L, "Câu này nên ngắn gọn.", "This sentence should be short.");
    },
    coTu: function (ds, k, L) {
      var pham = typeof k.cau === "number" ? (ds[k.cau] ? [ds[k.cau]] : []) : ds;
      var can = k.it || 1, thay = {};
      pham.forEach(function (c) { k.tu.forEach(function (t) { if (timTu(c, [t])) thay[t] = 1; }); });
      if (Object.keys(thay).length >= can) return null;
      var thieu = k.thieu ? L.d(k.thieu) : "“" + k.tu.slice(0, 4).join("”, “") + "”";
      if (L.en) {
        if (can > 1) return "Trâu Con found " + Object.keys(thay).length + "/" + can + " – needed: " + thieu + ".";
        return (typeof k.cau === "number" ? cauSo(k.cau, L) + " doesn’t have " : "Your writing doesn’t have ") + thieu + ".";
      }
      if (can > 1) return "Trâu Con mới tìm thấy " + Object.keys(thay).length + "/" + can + " " + thieu + ".";
      return (typeof k.cau === "number" ? "Câu " + (k.cau + 1) + " chưa có " : "Bài viết chưa có ") + thieu + ".";
    }
  };

  /** Chấm một bài. cfg = { tuDong: [...] }. Trả { rong, cau, ketQua: [{ ten, dat, nhac }], soDat, tong, sao }.
   *  tuyChon (không bắt buộc): { en: true, dich: fn } – lời nhắc tiếng Anh. ten luôn là tên tiêu chí tiếng Việt (để ghi kết quả). */
  function cham(van, cfg, tuyChon) {
    var L = tuyChon && tuyChon.en ? { en: true, d: tuyChon.dich || VI.d } : VI;
    var ds = tachCau(van), ketQua = [];
    if (!ds.length) return { rong: true, cau: [], ketQua: [], soDat: 0, tong: (cfg.tuDong || []).length, sao: 0 };
    (cfg.tuDong || []).forEach(function (k) {
      var f = KIEM[k.loai], nhac = f ? f(ds, k, L) : null;
      // k.mem: tiêu chí máy chỉ đoán được (theo danh sách từ quen). Không tìm thấy thì nhắc nhẹ, không trừ điểm.
      if (nhac && k.mem) ketQua.push({ ten: k.ten, dat: true, hoi: true, nhac: nhac + " " + (k.memNhac ? L.d(k.memNhac)
        : L.en ? "If you used a different word, compare your writing with the example, or ask someone who knows Vietnamese." : "Nếu các bạn đã dùng từ khác, hãy so với bài mẫu hoặc nhờ người biết tiếng Việt xem giúp nhé.") });
      else ketQua.push({ ten: k.ten, dat: !nhac, nhac: nhac });
    });
    var soDat = ketQua.filter(function (r) { return r.dat; }).length, tong = ketQua.length;
    var sao = soDat === tong ? 3 : soDat >= tong - 1 ? 2 : 1;
    var soHoi = ketQua.filter(function (r) { return r.hoi; }).length;
    return { rong: false, cau: ds, ketQua: ketQua, soDat: soDat, tong: tong, sao: sao, soHoi: soHoi };
  }
  return { cham: cham, tachCau: tachCau, timTu: timTu };
});
