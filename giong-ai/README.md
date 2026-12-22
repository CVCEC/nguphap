# Giọng đọc VieNeu – Ngữ pháp

Từ 13-12-2026 (CVCEC duyệt), 941 câu của 37 bài trong `can-doc.tsv` (tạo bằng `node tools/tao-can-doc.js` từ `data/bai-hoc.js`; tệp `audio/bai-N/…mp3`) đọc bằng **VieNeu-TTS v3 Turbo** (gói `vieneu` 3.8.7, Apache-2.0), thay giọng AI Kore (Google Gemini) cũ. Giọng tạm, dùng tới khi có giọng người thu. Nút 🔊 Nghe của `bai.html` tự hiện khi tệp có.

Từ 22-12-2026 (CVCEC duyệt), thêm 532 câu của trò chơi (`data/tro-choi.js`: câu hỏi `tcT-vV-hoi.mp3` và câu của vòng `tcT-vV.mp3`) cho app Vietclass; tổng 1473 câu. Trang web chưa dùng các tệp này.

- **Phân giọng:** cả 941 câu là nội dung bài (tên bài, câu hỏi, thẻ Khám phá, Luyện tập, Vận dụng) → giọng nữ **Ngọc Huyền**. Lời Trâu Con (nếu thêm sau) → giọng nam **Hải Đăng**: ghi `hai-dang` cho tệp đó trong `giong.tsv`. Sau khi chạy lại `tao-can-doc.js`, thêm dòng cho câu mới vào `giong.tsv` (thiếu dòng thì robot dùng Ngọc Huyền).
- **Robot:** `.github/workflows/giong-ai.yml` → `tools/giong_vieneu.py`, chạy trên GitHub Actions (CPU, không cần khoá API). Chạy khi sửa `chay.txt`, `can-doc.tsv`, `giong.tsv` hoặc `bo.txt`, hoặc bấm tay ở Actions → "Giọng đọc VieNeu" → Run workflow.
- **Sổ tệp đã tạo:** `vieneu.tsv` (giọng, mã chữ, độ dài, độ to). Câu sửa chữ hoặc đổi giọng thì robot tạo lại. Tệp có sẵn mà sổ chưa ghi (bản thu người thật đặt vào sau) thì giữ nguyên.
- **Nghe kỹ:** `vieneu-kiem-tra.tsv` liệt kê tệp quá ngắn/dài so với số tiếng hoặc nhỏ tiếng.
- **Đọc lại một câu:** xoá dòng của tệp đó trong `vieneu.tsv` (hoặc xoá tệp), rồi chạy robot.
- **Không tạo một câu (để người thu tay):** ghi đường dẫn tệp vào `bo.txt`, mỗi dòng một tệp.
- **Tiến độ:** `trang-thai.md`; nhật ký: `nhat-ky.txt`.
