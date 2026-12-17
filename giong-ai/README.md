# Giọng đọc VieNeu – Tiếng Việt cơ bản và Văn hoá truyền thống (Bài 1–145, Ôn tập 1–12)

Từ 13-12-2026 (CVCEC duyệt), câu trong `can-doc.tsv` (khoảng 12.700 câu, 156 bài; tệp `chung/audio/` và `bai-NN/audio/`, đúng tên mà bộ máy trò chơi tìm) đọc bằng **VieNeu-TTS v3 Turbo** (gói `vieneu` 3.8.7, Apache-2.0), thay giọng AI Kore (Google Gemini) cũ. Giọng tạm, dùng tới khi có giọng người thu. Câu chưa có tệp thì trang dùng giọng máy dự phòng (ngoại lệ riêng của kho, xem CLAUDE.md).

- **Phân giọng** (`tools/phan_giong.py` theo tiền tố tên tệp, workflow tự chạy → `giong.tsv`):
  - giọng nam **Hải Đăng** – `loi-…` (mã `s:`): lời Trâu Con (chào, hướng dẫn, khen, động viên, "Hôm nay mình học…");
  - giọng nữ **Ngọc Huyền** – `chu-` (chữ cái, đọc theo âm: bờ, cờ, quờ…), `ghep-`, `thanh-`, `tu-`, `cau-`, `mau-`, `net-`, `x-` (vần, đánh vần; vần tắc không dấu đọc theo thanh sắc: "áp", "ách");
  - `tho-…` (câu thơ Lên Sáu, Lên Tám, Thơ lễ nghĩa): **giọng cô Hà** (người thật, cắt từ bản ghi của Bài học cuộc sống, nguồn ở `tho-co-ha.tsv`) hoặc chờ cô Hà thu – robot không tạo, không ghi đè (`giu-co-ha.txt`, biến `GIU` trong `chay.txt`).
- **Robot:** `.github/workflows/giong-ai.yml` → `tools/giong_vieneu.py`, chạy trên GitHub Actions (CPU, không cần khoá API). Chạy khi sửa `chay.txt`, `can-doc.tsv`, `giong.tsv` hoặc `bo.txt`, hoặc bấm tay ở Actions → "Giọng đọc VieNeu" → Run workflow. Mỗi lượt gần 5,5 giờ; còn câu thì robot tự gọi lượt sau.
- **Danh sách câu:** `node tools/build.mjs && node tools/tao-can-doc.mjs` (và `node tools/am-thanh.mjs` để tạo lại AM-THANH.md của từng bài). Cột 5 (ghi chú "cần thu lại") robot không dùng.
- **Sổ tệp đã tạo:** `vieneu.tsv` (giọng, mã chữ, độ dài, độ to). Câu sửa chữ hoặc đổi giọng thì robot tạo lại. Tệp có sẵn mà sổ chưa ghi (bản thu người thật đặt vào sau) thì giữ nguyên.
- **Nghe kỹ:** `vieneu-kiem-tra.tsv` liệt kê tệp quá ngắn/dài so với số tiếng hoặc nhỏ tiếng. Chữ cái, vần đứng riêng luôn nên có người nghe.
- **Đọc lại một câu:** xoá dòng của tệp đó trong `vieneu.tsv` (hoặc xoá tệp), rồi chạy robot.
- **Không tạo một câu (để người thu tay):** ghi đường dẫn tệp vào `bo.txt`, mỗi dòng một tệp. Câu cần thu tay: `thu-tay.md`.
- **Tiến độ:** `trang-thai.md`; nhật ký: `nhat-ky.txt`.

## Đọc đúng âm tiếng Việt (CVCEC duyệt 17-12-2026)
Theo góp ý của giáo viên: bộ đổi chữ → âm của VieNeu đọc nhầm chữ, vần, tiếng đứng riêng sang tiếng Anh ("e" thành /i/, "u" thành /iu/, "im" thành "am"), tách đôi uô/ươ, và có khi sai thanh (bố thành bồ).
- `tools/am_tieng_viet.py` dựng lại chuỗi âm tiếng Việt cho câu ngắn (tối đa 4 tiếng) bị đọc sai, đưa thẳng vào VieNeu; vần tắc (ăp, ât, ach…) đọc thanh sắc.
- Câu chỉ có một tiếng: đọc tối đa 4 lần, đo đường cao độ (librosa) để chọn lần đúng thanh. Không lần nào chắc chắn thì ghi `vieneu-kiem-tra.tsv` "thanh chưa chắc – cần người nghe".
- Tên âm "gi" đọc là "giờ" (trước là "di").
- Tiếng đứng riêng (chữ, vần, tiếng) luôn đọc theo âm tiếng Việt và được kéo chậm khoảng 1,7 lần, tắt dần, nghỉ 0,25 giây cho rõ âm (CVCEC chọn mẫu "chậm hẳn" 17-12-2026). Câu dài nhắc vần (ví dụ "vần ac, ăc, âc") cũng được dựng âm tiếng Việt; câu nào vẫn còn âm tiếng Anh được ghi `vieneu-kiem-tra.tsv` "còn âm tiếng Anh – cần người nghe".
- Giọng người thu vẫn luôn được ưu tiên: tệp trong `bo.txt` không bị ghi đè.
