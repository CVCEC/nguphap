// Kiểm thử giải thích tiếng Anh của thẻ Khám phá: node tests/en.test.js
const assert = require("assert");
global.window = {};
require("../data/bai-hoc.js"); require("../data/bai-hoc-en.js");
const BAI = window.NGU_PHAP.bai, EN = window.NGU_PHAP_EN;
assert.strictEqual(BAI.length, 37, "phải có 37 bài");
let soThe = 0;
BAI.forEach(function (b) {
  const e = EN[b.so];
  assert.ok(e && Array.isArray(e.khamPha), "Bài " + b.so + ": thiếu NGU_PHAP_EN");
  assert.strictEqual(e.khamPha.length, b.khamPha.length, "Bài " + b.so + ": số thẻ tiếng Anh khác số thẻ Khám phá");
  e.khamPha.forEach(function (s, i) {
    assert.ok(typeof s === "string" && s.trim().length > 20, "Bài " + b.so + " thẻ " + (i + 1) + ": giải thích tiếng Anh rỗng");
    soThe++;
  });
  assert.ok(b.en && b.en.ten && b.en.ten.trim(), "Bài " + b.so + ": thiếu tên bài tiếng Anh");
});
assert.deepStrictEqual(Object.keys(EN).map(Number).sort((a, b) => a - b), BAI.map(b => b.so), "khoá NGU_PHAP_EN phải đúng số bài 1–37");
console.log("en: đủ " + BAI.length + " bài, " + soThe + " thẻ Khám phá có giải thích tiếng Anh");
