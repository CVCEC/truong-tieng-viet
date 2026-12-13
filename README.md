# Trường Tiếng Việt Của Em · 145 bài học và 12 bài ôn tập

Trò chơi tương tác cho từng bài học tiếng Việt, dẫn dắt bởi Trâu Con. Đăng tại **https://baihoc.cvcec.org/** (mỗi bài ở `/bai-N/`, bài ôn tập ở `/on-tap-N/`).

Trang có hai phần, là hai góc học riêng trong cổng vietclass.cvcec.org:

- **Tiếng Việt cơ bản** – Bài 1–80 và các bài ôn tập. Mục lục: `/?phan=tieng-viet` (cổng: `#baihoc`).
- **Văn hoá truyền thống** – Bài 81–145. Mục lục: `/?phan=van-hoa` (cổng: `#vanhoa`).

Ranh giới đặt ở `BAI_DAU_VAN_HOA = 81` trong `tools/build.mjs`; nút "‹ Tất cả bài học" của mỗi bài quay về đúng mục lục của phần mình. Màu và ảnh Trâu Con của từng phần lấy từ `TTV_DANH_SACH` (bộ mẫu chung).

Mục lục của mỗi phần chỉ có tên góc, một câu mô tả và danh sách bài. Nút "Sổ tay hướng dẫn" (`data-ttv-so-tay`) mở Guide book của cổng (`https://vietclass.cvcec.org/guide-book/#goc-baihoc` hoặc `#goc-vanhoa`); lời chào của Trâu Con ở mục lục đã chuyển sang đó (CVCEC duyệt 30-11-2026).

## Đợt H (04-12-2026): Hành trình xe buýt, làng văn hoá, đọc cả khổ

**Trang chủ là một bản đồ hành trình** (`chung/hanh-trinh*.js|css`, dữ liệu `chung/tram.json`, `chung/lang.json`; `tools/build.mjs` dựng `site/index.html`).
- `/` và `?phan=tieng-viet`: xe buýt Trâu Con đi 80 trạm từ Thác Bản Giốc (Cao Bằng) đến Mũi Cà Mau; Bài N = trạm N. `?phan=van-hoa`: thăm 64 làng văn hoá ba miền (Bài 81–145).
- Banner là tranh 2D (SVG phẳng, `HTT.banner`), ảnh Trâu Con chính thức của góc đặt lên trên. Nền bản đồ là tranh 2D liền mạch (`HTT.banDo`) đổi cảnh theo vùng (Bắc: núi đá, ruộng bậc thang; Trung: biển; Tây Nguyên: đồi đất đỏ, cà phê; Nam: sông, dừa), con đường uốn lượn chạy qua.
- Mỗi trạm là một biển dừng xe tròn (số bài + tên ngắn). Đã xong: ✓; trạm đang học: Trâu Con (ảnh `trau-hiking.png` của bộ mẫu) + xe buýt; trạm sau: khoá (mờ, ổ khoá, chạm thì Trâu Con nhắc). Bài ôn tập là "trạm nghỉ" ☕ trong thẻ trạm.
- Bấm biển → thẻ trạm (bottom sheet ở điện thoại, popover ở iPad): tranh địa danh, bài học, "Vào học", "Xem bưu thiếp" / "Xem tem". Điện thoại: đường chạy dọc, trạm so le; iPad: đường uốn hình rắn 4–5 trạm một hàng. Trang tự cuộn tới trạm đang học (hoặc `#tram-N`).
- Mở khoá tuần tự. Học xong bài (mọi trò chính có ít nhất 1 sao) → bưu thiếp của trạm / tem của làng kèm lời chúc ở màn hoàn thành; bộ sưu tập trên trang chủ. Người học cũ: bài nào đã có sao (chụp lại lần đầu mở trang) tính là đã qua.
- **Khoá cả trang bài** (CVCEC 04-12-2026: nền tảng miễn phí chỉ dành cho học sinh, không để mở lớp thu phí bằng cách gửi link bài): bài chưa tới trạm mở bằng đường dẫn trực tiếp thì không vào được trò chơi (kể cả `#gN`), chỉ thấy thẻ "Trạm này chưa mở" / "Làng này chưa mở" (Trâu Con nhắc học xong trạm đang học; nút "Tới trạm đang học ›" và "‹ Về bản đồ hành trình"). Bài đầu của con đường (Bài 1, Bài 81) luôn mở – học thử như cũ. Bài đã xong hoặc đã có sao cũ vẫn vào được. Máy không cho dùng localStorage thì không khoá. Mã: `HTBai.khoa()` / `HTBai.veKhoa()` trong `chung/hanh-trinh-bai.js`, gọi ở `App.route()`. Kiểm thử tự động (`tests/choi-het.mjs`, `tests/choi-thu.mjs`) đặt sẵn `ttvce-hanh-trinh` để thử được bài bất kỳ.
- **Văn hoá truyền thống (Bài 81–145): 5 trò chính** – thơ "Lên Tám", Từ mới, Đọc cả đoạn, Đọc hiểu, Luyện câu (`g1, g3, g5, g6, g8`, `chung/mau/bo-doc.js`) – cần xong để qua làng; các trò còn lại là "Chơi thêm" (vẫn lưu sao vào khoá cũ).
- **Khoá localStorage mới duy nhất:** `ttvce-hanh-trinh` = `{ v:1, cu:[bài có sao lúc chụp], xong:[bài học xong], xem:[bưu thiếp/tem đã xem] }`. Khoá cũ `ttvce-bN-stars` và `TTV.ghiKetQua` không đổi. Trang bài vẫn mở được bằng đường dẫn trực tiếp (khoá chỉ ở bản đồ).

**Đọc cả khổ / cả đoạn / cả bộ từ** (`chung/doc-ca-doan.js`): thơ "Lên Sáu", "Lên Tám", trò `g5` "Đọc cả đoạn" (bộ tập đọc) và bước `g17` "Nghe – nói lại" không còn đọc từng câu: (1) nghe cả khổ/đoạn/bộ từ (câu đang đọc sáng lên), (2) đọc cả. Mặc định là **"Tự đọc to"** (không ghi âm). Chỉ khi bộ mẫu báo `TTV.choMicro() === true` (cổng tính theo đăng nhập và đồng ý của cha mẹ) mới có nút ghi âm: bản ghi MediaRecorder chỉ trong bộ nhớ trình duyệt để nghe lại, không lưu, không gửi, xoá khi rời trò/bài. Đoạn văn và bộ từ không dùng nhận dạng giọng nói.

**Micro cho đọc thơ (CVCEC – chị Trang, 07-12-2026: "có để micro ở phần đọc thơ nhé"):** với thơ (Thơ lễ nghĩa "Lên Sáu"/"Lên Tám", thơ của bộ âm, bộ đọc; `ma === ''` trong `DocCaDoan.tao`), khi `TTV.choMicro() === true` và trình duyệt có nhận dạng giọng nói (`TTV.nhanDang.hoTro()`), bước 2 có nút chính **"🎤 Đọc thơ"**: đọc cả khổ, đọc xong bấm lại; trang tô xanh tiếng đúng, tô nhẹ (cam) tiếng sai hoặc thiếu, phản hồi "Đúng rồi!" (từ 80% tiếng đúng) / "Thử lại nhé" (EN "Correct!" / "Try again"). Nghe và chấm bằng `TTV.nhanDang` của bộ mẫu (so NFC, bỏ dấu câu). Dùng nhận dạng giọng nói của trình duyệt như Luyện từ/câu của cổng (trình duyệt gửi giọng tới Google/Apple để đổi thành chữ; trang không lưu, không gửi đi đâu); nút "Ghi âm nghe lại" và "Tự đọc to" vẫn còn. Điểm đọc không gửi `TTV.ghiKetQua` (chưa có hoạt động đọc thơ; "Xong" của trò tính như cũ), không thêm khoá localStorage. Cổng phải trao micro cho baihoc.cvcec.org (`NGUON_MICRO`) và gửi `micro: true`. Thơ "Lên Tám" là trò chính ở mọi bài có thơ (Bài 71–145); thơ "Lên Sáu" (Bài 1–70) vẫn tuỳ chọn.

## Thơ lễ nghĩa (từ 16-11-2026) – “Lên Sáu” thành tuỳ chọn (từ 03-12-2026)

“Tiên học lễ, hậu học văn”: mỗi bài học một đoạn thơ của Tản Đà, trình độ cơ bản. Phần nâng cao (cô Hà giảng kỹ, viết văn) ở góc **Bài học cuộc sống** (cuocsong.cvcec.org).

**Tuỳ chọn (CVCEC duyệt 03-12-2026, theo bình duyệt chuyên môn "Bậc 0 đang quá tải"):** ở Bài 1–70 (thơ “Lên Sáu”, chính bài thơ góc Bài học cuộc sống gắn nhãn Bậc 3), thơ không còn là trò số 1. Bài vào thẳng phần học chính (nút "Bắt đầu chơi" mở trò đầu tiên của `GAME_ORDER`). Thơ còn ở thẻ nhỏ **"Nghe thơ (tuỳ chọn)"** (EN "Listen to the poem (optional)") cuối trang chính: nút "Nghe" phát cả đoạn, nút "Đọc cùng Trâu Con ›" mở `#g1` (ba vòng như cũ). Trò thơ không nằm trong `GAME_ORDER`, nên không tính vào `soTroChoi`, không gọi `TTV.ghiKetQua` và không tính sao; sao `g1` đã lưu trong `ttvce-bN-stars` vẫn giữ nguyên, chỉ thôi tính. Nội dung thơ và âm thanh không đổi. Thơ “Lên Tám” (Bài 71–145) vẫn là trò số 1; phạm vi đặt ở `THO_TUY_CHON` trong `chung/tho-le-nghia.js`.

- Bài 1–54: 54 đoạn “Lên Sáu”; Bài 55–70 ôn lại. Bài 71–135: 64 đoạn “Lên Tám” (bỏ qua Bài 122); Bài 136–145 ôn lại. Bài ôn tập (on-tap-N) giữ trò cũ.
- Ba vòng: Nghe và đọc theo (đọc tiếp sức với Trâu Con) → Thơ nói gì? (Trâu Con giải thích ngắn, nút EN) → Em làm được (chọn việc làm đúng).
- Dữ liệu: `chung/tho-le-nghia.json` (đã duyệt 16-11-2026). Trò chơi: `chung/tho-le-nghia.js`, `.css`. `tools/build.mjs` gắn vào mỗi bài hằng `THO_LN` là đoạn của bài.
- Câu thơ đọc bằng giọng cô Hà: `chung/audio/tho-ln-<đoạn>-<câu>.mp3`, cắt từ bản ghi âm của Bài học cuộc sống. Lời giải thích và câu hỏi chưa có ghi âm (dùng giọng máy dự phòng, xem ngoại lệ trong CLAUDE.md).
- Sao lưu theo mã trò `g1` như trò thơ cũ, nên sao đã có của bé không mất.

## Bài 1 chia chặng – vòng học 5 bước (từ 03-12-2026)

Bình duyệt: Bài 1 dạy cùng lúc 29 chữ cái, dấu thanh và các nét viết. Nay Bài 1 có **4 chặng ngắn** (3–5 phút, chơi độc lập), mỗi chặng theo vòng học 5 bước của trường (`chung/vong-hoc.js`, `chung/vong-hoc.css`): nghe câu "Hôm nay mình học: …" (nút loa) và chạm làm quen các chữ → xem mẫu (hình động khoảng 2 giây) → chơi 5 lượt nghe – chạm ("Đúng rồi!" / "Thử lại nhé" + gợi ý theo loại lỗi: dấu trên đầu chữ, d/đ, chữ trông giống nhau, sắc/huyền, hỏi/ngã, nặng, ngang) → sao 0–3 theo số lượt đúng ngay lần đầu → "Chặng tiếp ›", hoặc nút chính "Ôn lại" khi dưới 80% (vẫn đi tiếp được).

| Chặng | Mã trò | Địa chỉ | Nội dung |
|---|---|---|---|
| 1a | `g8` | `/bai-1/#1a` | 12 nguyên âm |
| 1b | `g9` | `/bai-1/#1b` | phụ âm nhóm 1: b c d đ g h k l |
| 1c | `g10` | `/bai-1/#1c` | phụ âm nhóm 2: m n p q r s t v x |
| 1d | `g11` | `/bai-1/#1d` | dấu thanh: la, là, lá, lả, lã, lạ (ma…) |
| 1e (tuỳ chọn) | `g7` | `/bai-1/#1e` | Nét viết (trò Tô nét cơ bản cũ) |

- `/bai-1/` giữ nguyên; "Bắt đầu chơi" mở chặng 1a. Chỉ 1a–1d tính vào tiến độ (`GAME_ORDER`, `soTroChoi` = 4); mỗi chặng xong gọi `TTV.ghiKetQua` (`diem` = số lượt đúng ngay, `diemToiDa` = 5).
- Các trò cũ `g2`–`g6` (Chuyến tàu chữ cái, Tìm bạn cho chữ, Chữ trốn ở đâu?, Xây nhà cho tiếng, Đội dấu cho chữ) giữ nguyên ở mục **"Chơi thêm (tuỳ chọn)"** (`GAME_THEM`): vẫn lưu sao trên máy, không gọi `TTV.ghiKetQua`. Mã trò cũ không đổi nên sao đã lưu vẫn hiện.
- Lượt nghe – chạm không để hai chữ đọc gần giống nhau cùng một lượt (i/y; s/x và d/r ở giọng miền Bắc).
- Tên chữ cái cho giọng máy lấy theo âm từ `TTV.giong.tenChuCai`; tệp `chung/audio/chu-*.mp3` vẫn được ưu tiên.
- **q đọc là "quờ"** (CVCEC quyết 03-12-2026; bỏ ngoại lệ "quy"). Tệp cũ `chung/audio/chu-q.mp3` đọc "quy" nên `tools/build.mjs` không đưa vào `audio/manifest.json` (danh sách `giong-ai/can-thu-lai.json`; tệp vẫn giữ, không xoá): trang đọc "quờ" bằng giọng máy qua bộ mẫu cho tới khi có bản thu mới. `AM-THANH.md` và `giong-ai/can-doc.tsv` ghi "cần thu lại". Từ 13-12-2026 robot VieNeu (`tools/giong_vieneu.py`) tạo lại tệp này với chữ "quờ"; người nghe thấy đúng thì bỏ dòng trong `can-thu-lai.json` (xem `giong-ai/thu-tay.md`).

## Đợt F (03-12-2026): trò chính, Bài 2 chia chặng, Nghe – nói lại, Em làm được

**Trò chính của từng bộ trò.** Chỉ trò chính tính vào tiến độ (`GAME_ORDER` → `soTroChoi`, bộ đếm "Trò chơi n / N", `TTV.ghiKetQua`). Các trò khác chuyển sang **"Chơi thêm (tuỳ chọn)"** (`GAME_THEM`): vẫn lưu sao vào khoá cũ `ttvce-bN-stars`, không gọi `TTV.ghiKetQua`. Mã trò không đổi, nên địa chỉ cũ `#gN`, `#gN-vòng` và sao đã lưu vẫn còn.

| Bộ trò | Bài | Trò chính (theo thứ tự) | Bước không tính điểm | Chơi thêm |
|---|---|---|---|---|
| `bai-01` | 1 | 1a `g8` nguyên âm · 1b `g9` phụ âm nhóm 1 · 1c `g10` phụ âm nhóm 2 · 1d `g11` dấu thanh | – | `g7` (1e Nét viết), `g2`–`g6` |
| `bai-02` | 2 | 2a `g8` ch kh nh ph th · 2b `g9` gh gi ng ngh qu tr | Nghe – nói lại `g17` ("Đây là …") sau 2b | `g2`–`g7` |
| `bo-am` | 3–70 | `g3` làm quen âm/vần (nghe, ghép tiếng) · `g5` đọc từ (+ luật chính tả nếu có) · `g10` đọc câu, xếp câu · `g11` tô chữ (bài chưa có nét chữ chuẩn: `g13` nghe – viết, không có nữa thì `g4` bảng 6 thanh) | Nghe – nói lại `g17` (từ khoá + câu của bài) sau `g3` | `g2`, `g4`, `g6`–`g9`, `g12`–`g15` |
| `bo-doc` | 71–80 | giữ nguyên | – | – |

- Bộ âm – vần chọn trò chính bằng cấu hình chung `TRO_CHINH_AM` / `TRO_VIET_AM` và hàm `troChinhAm` trong `chung/mau/bo-am.js` (không sửa 68 tệp bài). Hiện cả 68 bài đều có nét chữ chuẩn nên trò viết là `g11` Tô chữ: mỗi bài 4 trò chính.
- Thơ "Lên Sáu" (`g1`) vẫn tuỳ chọn như trước.
- **Bài 2 chia chặng** như Bài 1 (`chung/vong-hoc.js`): 2a `/bai-2/#2a`, 2b `/bai-2/#2b` (mỗi chặng 5 lượt nghe – chạm, gọi `TTV.ghiKetQua`). Gợi ý theo loại lỗi: 2a "nhìn kỹ chữ cái đầu tiên" (các phụ âm ghép đều có h ở sau), 2b "hai chữ trông giống nhau" (ng/ngh, gh/ngh). `/bai-2/#noi` mở bước Nghe – nói lại.

**Nghe – nói lại** (`chung/nghe-noi.js`, `.css`; mạch N2 Nói). Theo phần tự luyện không micro của Luyện nói ở cổng: 🔊 Nghe mẫu → 🐢 Nghe chậm (tệp giọng phát chậm hơn; giọng máy đọc chậm qua bộ mẫu) → tự nói → tự chọn 😀 Dễ / 🙂 Tạm được / 😐 Còn khó (phản hồi động viên). **Không micro, không ghi âm, không gửi gì đi, không nhận dạng giọng nói, không chấm điểm Nói**; không tính sao, không gọi `TTV.ghiKetQua` (bước nằm trong `GAME_BUOC` của `chung/dong-co.js`, không nằm trong `GAME_ORDER`). Mặt cười chỉ giữ trong trang, không lưu.

**Em làm được** (mạch N5). Màn kết thúc mọi trò của Bài 1–70 (trừ thơ) có thẻ nhỏ "🏮 Em làm được": câu hỏi và câu trả lời đúng của đoạn thơ lễ nghĩa của bài (`hoi`, `dung` trong `chung/tho-le-nghia.json`, có nút loa). Ở English hiện kèm câu giải thích tiếng Anh của đoạn thơ (`en`), vì `hoi`/`dung` chưa có bản tiếng Anh. Không tính sao.

**Thang mức** (KHUNG-ONTARIO.md mục 4): dưới 50% 🌱 · 50–79% 🌿 · 80–84% 🌳 · từ 85% ⭐, chỉ theo tỉ lệ đúng của lượt chơi.

**Phông chữ:** bỏ Google Fonts. `chung/khung.html` và mục lục (`tools/build.mjs`) đã nạp `cvcec-chung.css` (có `@font-face` Baloo 2, Nunito, Andika từ `https://mau.cvcec.org/v1/phong/`) nên chỉ bỏ link; phiếu bài tập `chung/mau/phieu-*.html` không nạp bộ mẫu nên tự khai `@font-face` trỏ về `https://mau.cvcec.org/v1/phong/`.

## Khung chương trình tham chiếu Ontario (từ 03-12-2026)

Yêu cầu của CVCEC: lồng ghép thiết kế chương trình cho người học dưới 15 tuổi, đi theo khung chung của Ontario. Chi tiết, bảng 80 bài × mạch: **[KHUNG-ONTARIO.md](KHUNG-ONTARIO.md)**.

- **Chỉ tham chiếu**: Ontario không có chương trình tiếng Việt cấp tỉnh; khung mượn cấu trúc *Language, lớp 1–8 (2023)* và thang 4 mức *Growing Success*. Không phải chương trình của Bộ Giáo dục Ontario, không được Bộ công nhận.
- 6 mạch: N0 Chữ và âm · N1 Nghe · N2 Nói · N3 Đọc · N4 Viết · N5 Văn hoá – lễ nghĩa. 3 chặng theo trình độ: Hạt mầm (Bài 1–21), Cây non (22–70), Cây lớn (71–80). Mạch của mỗi bài lấy đúng từ các trò trong `GAME_ORDER` và bước Nghe – nói lại (`GAME_BUOC`) (bảng `troMach`).
- Dữ liệu: `chung/khung-ontario.js` (`window.TTV_KHUNG_ONTARIO`). Hiển thị: `chung/khung-ontario-hien.js`, `.css`; `tools/build.mjs` chỉ ghép vào Bài 1–80.
- Trang chính của bài: thẻ "Hôm nay mình học:" (1–3 vế, nút loa; thay "Mình làm được…" theo CVCEC 04-12-2026) và biểu tượng mạch. Màn kết thúc: mức 🌱 Đang làm quen / 🌿 Đang tiến bộ / 🌳 Làm được (80–84%) / ⭐ Làm rất tốt (từ 85%; CVCEC 03-12-2026, chỉ theo tỉ lệ đúng) **cạnh sao**, không thay sao. Không hiện nhãn bậc, chặng hay mã tham chiếu cho trẻ.
- Không thêm khoá localStorage (mức chỉ tính từ điểm lượt chơi); `TTV.ghiKetQua` không đổi.
- Câu Trâu Con đọc: `loi-kn-b<số bài>-<thứ tự>.mp3` trong `bai-NN/audio/` (đã thêm vào `AM-THANH.md` và `giong-ai/can-doc.tsv`).

## Song ngữ VI / EN (từ 29-11-2026)

Người học chọn English (nút VI/EN của bộ mẫu chung, hoặc cổng báo vào khung) thì **toàn bộ hướng dẫn, nút, nhãn, lời Trâu Con trên bong bóng, màn kết quả** hiện tiếng Anh; **chữ bài học** (âm, vần, tiếng, từ, câu, thơ, bài đọc, câu hỏi đọc hiểu, lời giải nghĩa từ) giữ tiếng Việt, bọc `lang="vi"`. Giọng Trâu Con vẫn đọc tiếng Việt.

- Ngôn ngữ: `TTV.ngonNgu()`; trước khi bộ mẫu chạy thì đọc khoá `ttv-ngon-ngu` của bộ mẫu (chỉ đọc, không thêm khoá). Đổi ngôn ngữ (sự kiện `ttv-ngon-ngu`) thì trang vẽ lại màn đang mở.
- Mã: `tt(vi, en)`, `pickL([vi, en])`, `ui(vi, en)` trong `chung/dong-co.js`. Lời Trâu Con: `PHRASES_EN` (cùng mã với `PHRASES`). Tên, mô tả, tên vòng trò chơi: `GAMES.gN.en = { title, desc, levels }`. Màn kết quả: `UI.finish(n, [vi, en])`. Phần tĩnh của khung: thuộc tính `data-en`, `data-en-html`, `data-en-aria-label`.
- Tên bài tiếng Anh: `chung/ten-en.json` (bài Âm…/Vần… tự đặt trong `tools/build.mjs`). Mô tả bài tiếng Anh tự tạo từ số trò chơi.
- Trò Thơ lễ nghĩa: ở EN, câu giải thích tiếng Anh hiện sẵn.

## Cấu trúc

```
chung/                 PHẦN CHUNG — sửa một lần, mọi bài cùng được cập nhật (80 bài Tiếng Việt cơ bản, Bài 81–145 Văn hoá truyền thống, bài ôn tập)
  khung.html           khung trang: nạp bộ mẫu chung, trang chính (cảnh trời – mây – ruộng), màn chơi, màn hoàn thành
  giao-dien.css        biến cũ trỏ sang biến --ttv-* của bộ mẫu, màu chức năng, nút, Trâu Con, thẻ chữ, vùng thả, màn hình hẹp
  tap-doc.css          phông tập đọc Andika cho chữ, tiếng, từ (ghép sau cùng)
  chu-viet.js          chuẩn chữ tiếng Việt: NFC/NFD, bỏ thanh, tách thanh, đặt dấu, phân tích tiếng
  dong-co.js           giọng Trâu Con, âm hiệu, kéo – thả, điều khiển trò chơi, trang chính, #g1-2
  vong-hoc.js/.css     vòng học 5 bước cho chặng ngắn (Bài 1, Bài 2 từ 03-12-2026); thẻ "Nghe thơ (tuỳ chọn)"
  nghe-noi.js/.css     bước "Nghe – nói lại" (không micro, không tính điểm) và thẻ "Em làm được" ở màn kết thúc (đợt F)
  khung-ontario.js     khung chương trình Bài 1–80 tham chiếu Ontario (mạch, vế "Hôm nay mình học: …", thang 4 mức) – KHUNG-ONTARIO.md
  khung-ontario-hien.js/.css  thẻ "Hôm nay mình học:" ở trang chính và mức 1–4 ở màn kết thúc (chỉ ghép vào Bài 1–80)
  img/                 ảnh gốc Trâu Con và logo chữ (không vẽ lại, không kéo giãn)
  audio/               file ghi âm dùng chung cho mọi bài (lời khen, chữ cái, thanh…)
  mau/bo-am.*          bộ trò chơi chung cho bài âm, vần (Bài 3–70)
  mau/bo-doc.*         bộ trò chơi chung cho bài tập đọc (71–80), văn hóa truyền thống (81–145) và bài ôn tập
  mau/phieu-*.html/js  phiếu bài tập về nhà dựng tự động
bai-01/ … bai-145/     PHẦN RIÊNG của từng bài
on-tap-01/ … on-tap-12/  12 bài ôn tập (bai.json có "on": số ôn tập, "so": bài cuối được ôn + 0.5; DOC.nhom = các ga âm/vần)
  bai.json             số bài, tên bài, mô tả, phần thêm ở trang chính
  bai.js               dữ liệu bài học, lời thoại riêng, tranh, các trò chơi
  bai.css              giao diện riêng của các trò chơi trong bài
  audio/               file ghi âm riêng của bài
  AM-THANH.md          danh sách câu Trâu Con nói (tạo tự động)
tools/build.mjs        đóng gói → site/bai-N/index.html (một file duy nhất cho mỗi bài) + site/index.html (mục lục)
tools/am-thanh.mjs     tạo AM-THANH.md cho từng bài
tests/                 (bo-mau.mjs: lấy bộ mẫu từ raw.githubusercontent.com khi máy thử không vào được mau.cvcec.org) kiểm thử chuẩn chữ + mở thử mọi trò chơi, mọi vòng, chụp màn hình iPad và điện thoại
```

## Lệnh

| Việc | Lệnh |
|---|---|
| Đóng gói mọi bài vào `site/` | `node tools/build.mjs` |
| Chỉ đóng gói Bài 3 / Ôn tập 7 | `node tools/build.mjs 3` / `node tools/build.mjs on-tap-7` |
| Tự chơi hết mọi vòng | `node tests/choi-het.mjs 3 on-tap-7` |
| Kiểm thử chuẩn chữ | `node --test tests/chu-viet.test.mjs` |
| Kiểm khung tham chiếu Ontario (thêm `--trang` sau khi đóng gói: mạch khớp trò thật) | `node tests/khung-ontario.mjs --trang` |
| Mở thử mọi trò chơi, mọi vòng, chụp màn hình | `node tests/choi-thu.mjs` (cần Playwright) |
| Cập nhật AM-THANH.md | `node tools/am-thanh.mjs` |

Không cần cài thư viện nào để đóng gói (chỉ cần Node 18+). Thư mục `site/` là thứ đưa lên tên miền.

## Quy ước chung cho mọi bài

- Mở thẳng trò chơi: `#g1`, `#g2`…; mở vòng (đếm từ 1): `#g4-3` là vòng 3 của trò chơi 4.
- Điểm sao lưu trên máy theo từng bài (`ttvce-bN-stars`).
- Ghi kết quả học: chơi xong một trò (mỗi lần `UI.finish` trong `chung/dong-co.js`), trang gọi `TTV.ghiKetQua({ bai: "bai-12" | "on-tap-3", hoatDong: "gN", soTroChoi: số trò của bài, diem, diemToiDa, sao, thoiGianGiay })` của bộ mẫu chung; cổng ghi vào tài khoản người học (ngoài cổng hoặc học thử thì bộ mẫu bỏ qua). Không thêm khoá localStorage nào.
- File ghi âm: bỏ `.mp3` vào `chung/audio/` hoặc `bai-NN/audio/`, đặt đúng tên trong AM-THANH.md. Bước đóng gói tự tạo `manifest.json`. File của bài được ưu tiên hơn file dùng chung cùng tên.
- Thêm bài mới: chép `bai-02/` thành `bai-NN/`, sửa `bai.json` và `bai.js`. Chỉ thêm vào `chung/` những gì mọi bài đều cần.


## Bộ mẫu chung "Làng Trâu Con"

Mọi trang (mục lục và từng bài) nạp bộ mẫu chung của trường qua hai dòng link ngoài trong `chung/khung.html` và trang mục lục của `tools/build.mjs` (không gộp vào bản đóng gói):
`https://mau.cvcec.org/v1/cvcec-chung.css` và `https://mau.cvcec.org/v1/cvcec-chung.js`. Bộ mẫu chèn thanh các góc học (khi mở riêng, không chèn khi nằm trong khung của vietclass.cvcec.org) và dòng bản quyền. Màu, phông lấy từ biến `--ttv-*`; biến cũ trong `chung/giao-dien.css` (`--ink`, `--card`…) chỉ trỏ sang biến chung. Màu chức năng của trò chơi (nhóm âm, đúng/sai, tranh) vẫn giữ trong trang. Chữ cho bé tập đọc dùng Andika (`--ttv-phong-tap-doc`, quy định trong `chung/tap-doc.css`, ghép sau cùng).

### Ngoại lệ tạm thời: giọng máy cho lời Trâu Con
Quy tắc chung của trường (CLAUDE.md, quy tắc 7) không dùng giọng máy của thiết bị. Kho này **tạm thời** giữ giọng máy làm dự phòng vì Trâu Con đọc là phần chính của bài và chưa đủ tệp ghi âm (từ 13-12-2026 robot `giong-ai/` tạo dần giọng tạm VieNeu-TTS cho khoảng 12.000 câu: Hải Đăng cho lời Trâu Con `loi-`, Ngọc Huyền cho chữ, vần, từ, câu; câu thơ giữ giọng cô Hà): trang ưu tiên tệp ghi âm trong `audio/manifest.json`, chưa có tệp thì mới dùng giọng tiếng Việt của máy, đọc qua bộ mẫu chung `TTV.giong.doc` (`chung/dong-co.js` không gọi speechSynthesis trực tiếp, theo quy tắc 7 mới). Không gỡ phần dự phòng này cho đến khi đủ tệp theo AM-THANH.md của mọi bài.

---

Copyrighted by CVCEC Trường Tiếng Việt Của Em 2026

## Đăng web
GitHub Pages, *Settings → Pages → Source* phải là **GitHub Actions** (không phải "Deploy from a branch", nếu không GitHub sẽ đăng README đè lên bài học). Workflow `.github/workflows/dang-web.yml` chạy mỗi lần đẩy lên `main` và mỗi giờ (để video mới trên Cloudflare R2 tự hiện).
