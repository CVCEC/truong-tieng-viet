# Khung chương trình "Tiếng Việt cơ bản" (Bài 1–80) – tham chiếu Ontario

Soạn 03-12-2026 theo yêu cầu của CVCEC: lồng ghép thiết kế chương trình cho người học dưới 15 tuổi (Làng học tập Trâu Con), đi theo khung chung của tỉnh bang Ontario (Canada).

> **Chỉ tham chiếu.** Ontario không có chương trình tiếng Việt cấp tỉnh (Chương trình Ngôn ngữ Quốc tế Tiểu học do học khu tự lo chương trình). Khung này chỉ mượn **cấu trúc** của *Language, lớp 1–8 (2023)* và thang 4 mức của *Growing Success (2010)*. Đây **không phải chương trình của Bộ Giáo dục Ontario và không được Bộ công nhận**; không cấp tín chỉ, không thay chương trình của học khu. Không ghi "đạt chuẩn Ontario" hay "được công nhận" ở bất kỳ trang nào.
>
> EN: Learning goals are organized *with reference to* the structure of Ontario (Canada) language curricula. This is not an Ontario Ministry of Education program and is not recognized by the Ministry.

Nguồn nghiên cứu: bản nghiên cứu Ontario của CVCEC (03-12-2026) – tài liệu đã đọc: DCP Language 1–8 (2023), DCP Assessment and Evaluation (Growing Success), Ontario Schools K–12 mục 2.5.3. Tên mạch và mong đợi cụ thể của FSL 2013 **chưa kiểm được tận nguồn**, nên khung không ghi mã FSL.

## 1. Tệp và cách hiển thị

| Tệp | Việc |
|---|---|
| `chung/khung-ontario.js` | Dữ liệu (`window.TTV_KHUNG_ONTARIO`): 6 mạch, mã tham chiếu, 3 chặng, thang 4 mức, mạch của từng trò (`troMach`), và 80 bài (`bai[N]`: chặng, mạch, mạch tuỳ chọn, mã tham chiếu, 1–3 câu "Mình làm được…" song ngữ). |
| `chung/khung-ontario-hien.js`, `chung/khung-ontario.css` | Hiển thị. `tools/build.mjs` chỉ ghép vào Bài 1–80 (không ghép vào bài ôn tập và Bài 81–145). |
| `tests/khung-ontario.mjs` | Kiểm dữ liệu; thêm `--trang` (sau `node tools/build.mjs`) để kiểm mạch của mỗi bài khớp đúng các trò trong `GAME_ORDER` + `GAME_BUOC` thật, mạch tuỳ chọn khớp "Chơi thêm" và thơ. |

Người học thấy gì:

- **Trang chính của bài:** một thẻ trắng ngay dưới phần đầu trang có nút loa và 1–3 câu "Mình làm được…" (EN "I can…"), kèm biểu tượng các mạch bài luyện (🔤 Chữ và âm · 👂 Nghe · 🗣️ Nói · 📖 Đọc · ✏️ Viết · 🏮 Văn hoá – lễ nghĩa). Nút loa đọc câu tiếng Việt (giọng Trâu Con; tệp `loi-kn-b<số bài>-<thứ tự>.mp3`, đã có trong `AM-THANH.md` và `giong-ai/can-doc.tsv`; chưa có tệp thì tạm dùng giọng máy qua bộ mẫu như các câu khác của kho).
- **Màn kết thúc mỗi trò:** nhãn mức cạnh sao (không thay sao): 🌱 Đang làm quen · 🌿 Đang tiến bộ · 🌳 Làm được · ⭐ Làm rất tốt (EN Getting started · Making progress · I can do it · Excellent).
- **Không hiện** nhãn bậc, tên chặng, số chặng hay mã tham chiếu cho trẻ (Làng không hiện nhãn bậc). Chặng và mã tham chiếu chỉ để đối chiếu trong tệp này.

Không thêm khoá localStorage, không đổi khoá cũ, không đổi `TTV.ghiKetQua` (vẫn gửi đúng `diem`, `diemToiDa`, `sao` như trước), không đổi nội dung bài học.

## 2. Sáu mạch

| Mạch | Tên (VI / EN) | Biểu tượng | Tham chiếu Language 2023 | Trò được tính vào mạch |
|---|---|---|---|---|
| N0 | Chữ và âm / Letters and sounds | 🔤 | B2.1–B2.6 (Foundations of Language: nhận biết âm vị, bảng chữ cái, tương ứng chữ – âm, đọc và viết từ) | Bài 1: 4 chặng nghe – chạm; Bài 2: 2 chặng nghe – chạm phụ âm ghép (2a, 2b); bộ âm – vần: làm quen âm/vần mới (ghép tiếng); ở "Chơi thêm": ôn bài cũ, bảng ghép thanh, hái quả, ôn chữ cái |
| N1 | Nghe / Listening | 👂 | C, A | các chặng nghe – chạm của Bài 1–2; bước "Nghe – nói lại" (Bài 2–70); ở "Chơi thêm" của bộ âm – vần: ôn bài cũ, bảng ghép thanh, đọc nhanh, nghe – viết, ôn chữ cái, ôn từ vựng; tập đọc: thơ "Lên Tám" (nghe và đọc theo), từ khó, đọc từng đoạn (chạm câu để nghe) |
| N2 | Nói / Speaking | 🗣️ | A, D | bước "Nghe – nói lại" (đợt F, 03-12-2026) trong vòng học Bài 2–70: nghe mẫu, nghe chậm, tự nói, tự chọn mặt cười 😀 🙂 😐. Không micro, không ghi âm, không gửi, không chấm điểm Nói, không tính sao |
| N3 | Đọc / Reading | 📖 | B2.7, B2.8, C | bộ âm – vần: đọc từ, đọc câu – xếp câu (trò chính); nối từ – tranh, lật thẻ, đoán tranh, đọc nhanh, ôn từ vựng (Chơi thêm); tập đọc: khởi động, từ mới, từ khó, đọc đoạn, đọc hiểu, sắp xếp sự việc, điền từ |
| N4 | Viết / Writing | ✏️ | B2.5, B2.6, D | bộ âm – vần: tô chữ (trò chính), nghe – viết (Chơi thêm); tập đọc: luyện câu theo mẫu, điền từ, tô chữ |
| N5 | Văn hoá – lễ nghĩa / Culture and courtesy | 🏮 | A (liên hệ bản thân, cộng đồng); nguyên tắc sư phạm đáp ứng văn hoá của Ontario | thơ lễ nghĩa "Lên Tám" (Bài 71–80, ba vòng: nghe và đọc, thơ nói gì, em làm được). Bài 1–70: thẻ nhỏ "🏮 Em làm được" ở màn kết thúc (câu hỏi – câu đúng của đoạn thơ trong `chung/tho-le-nghia.json`), không tính sao nên ghi ○ |

Bốn mạch N1–N4 khớp bốn kỹ năng Nghe, Nói, Đọc, Viết của `TTV_LO_TRINH` (bộ mẫu chung).

**Mạch của một bài = hợp các mạch của mọi trò trong `GAME_ORDER` (trò tính tiến độ) và `GAME_BUOC` (bước "Nghe – nói lại", không tính điểm) của bài.** Mạch chỉ có ở trò tuỳ chọn (thơ, "Chơi thêm") ghi riêng ở `tuyChon` (dấu ○ trong bảng), không hiện biểu tượng: thơ "Lên Sáu" và thẻ "Em làm được" ở Bài 1–70 cho N5, "Nét viết" của Bài 1 cho N4, các trò cũ của Bài 2 (đọc từ, săn phụ âm ghép) cho N3. `tests/khung-ontario.mjs --trang` kiểm cả mạch chính lẫn mạch tuỳ chọn. Mạch từng trò ở `troMach` trong `chung/khung-ontario.js`.

## 3. Ba chặng (theo trình độ, không theo tuổi)

| Chặng | Bài | Nội dung | Gần với kỳ vọng Language 2023 (chỉ để phụ huynh ở Ontario tham khảo) |
|---|---|---|---|
| Hạt mầm | 1–21 | chữ cái, thanh, phụ âm đơn và phụ âm ghép | nền tảng lớp 1, B2.1–B2.3 (bằng tiếng Việt) |
| Cây non | 22–70 | vần | lớp 1–2, B2.4–B2.6 |
| Cây lớn | 71–80 | đọc hiểu bài ngắn | lớp 2–4, B2.7–B2.8, C, D |

Một bạn 12 tuổi mới bắt đầu vẫn học từ Bài 1; nhóm tuổi chỉ đổi giao diện và giọng điệu, không đổi nội dung.

## 4. Thang 4 mức (Growing Success) và sao

Ontario dùng 4 mức, mức 3 là chuẩn của tỉnh. Trường giữ ngưỡng thành thạo **80% = mức 3**. Tỉ lệ đúng là số lượt đúng / số lượt của lần chơi vừa xong (đúng điểm gửi `TTV.ghiKetQua`).

| Mức | Tỉ lệ đúng | Hiện cho trẻ |
|---|---|---|
| 1 | dưới 50% | 🌱 Đang làm quen |
| 2 | 50–79% | 🌿 Đang tiến bộ |
| 3 | 80–84% | 🌳 Làm được |
| 4 | từ 85% | ⭐ Làm rất tốt |

- Sao giữ nguyên cách tính cũ; mức hiện cạnh sao, không thay sao. Trò tuỳ chọn không tính sao thì không hiện mức.
- CVCEC chốt thang này ngày 03-12-2026 (đợt F): mức chỉ tính theo tỉ lệ đúng của lượt chơi vừa xong; bỏ điều kiện cũ "mức 4 cần từ 95% và trò đã có 3 sao từ trước". Lần đầu chơi đạt từ 85% là mức 4 ngay. Không đọc thêm sao đã lưu, không thêm khoá.
- Không gắn 4 hạng mục thành tích của Ontario vào từng trò (quá nhiều chữ).

## 5. Bảng 80 bài × mạch

● mạch bài luyện (trò tính tiến độ) · ○ chỉ có ở trò tuỳ chọn. Câu "Mình làm được…" bản tiếng Anh xem trong `chung/khung-ontario.js`.

| Bài | Tên bài | Chặng | N0 | N1 | N2 | N3 | N4 | N5 | Tham chiếu Language 2023 | "Mình làm được…" |
|---|---|---|:-:|:-:|:-:|:-:|:-:|:-:|---|---|
| 1 | Bảng chữ cái, nguyên âm và phụ âm | Hạt mầm | ● | ● |  |  | ○ | ○ | B2.1, B2.2, B2.3 | Mình nghe và chạm đúng nguyên âm, phụ âm. · Mình nghe và tìm đúng dấu thanh. |
| 2 | Phụ âm ghép | Hạt mầm | ● | ● | ● | ○ |  | ○ | B2.3, B2.4, A | Mình nghe và chạm đúng phụ âm ghép. · Mình nói được câu “Đây là …”. |
| 3 | Âm b, c | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.1, B2.2, B2.3, B2.4, B2.5, C | Mình ghép được tiếng có âm b, c. · Mình đọc được từ và câu có b, c. · Mình tô và viết được b, c. |
| 4 | Âm d, đ | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.1, B2.2, B2.3, B2.4, B2.5, C | Mình ghép được tiếng có âm d, đ. · Mình đọc được từ và câu có d, đ. · Mình viết đúng: d hay đ. |
| 5 | Âm k, h | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.1, B2.2, B2.3, B2.4, B2.5, C | Mình ghép được tiếng có âm k, h. · Mình đọc được từ và câu có k, h. · Mình viết đúng: c hay k. |
| 6 | Âm l, m | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.1, B2.2, B2.3, B2.4, B2.5, C | Mình ghép được tiếng có âm l, m. · Mình đọc được từ và câu có l, m. · Mình tô và viết được l, m. |
| 7 | Âm n, r | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.1, B2.2, B2.3, B2.4, B2.5, C | Mình ghép được tiếng có âm n, r. · Mình đọc được từ và câu có n, r. · Mình viết đúng: l hay n. |
| 8 | Âm s, t | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.1, B2.2, B2.3, B2.4, B2.5, C | Mình ghép được tiếng có âm s, t. · Mình đọc được từ và câu có s, t. · Mình tô và viết được s, t. |
| 9 | Âm v, x | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.1, B2.2, B2.3, B2.4, B2.5, C | Mình ghép được tiếng có âm v, x. · Mình đọc được từ và câu có v, x. · Mình viết đúng: s hay x. |
| 10 | Âm ch | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm ch. · Mình đọc được từ và câu có ch. · Mình tô và viết được ch. |
| 11 | Âm kh | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm kh. · Mình đọc được từ và câu có kh. · Mình viết đúng: ch hay kh. |
| 12 | Âm gi | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm gi. · Mình đọc được từ và câu có gi. · Mình tô và viết được gi. |
| 13 | Âm g | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm g. · Mình đọc được từ và câu có g. · Mình viết đúng: g hay gi. |
| 14 | Âm gh | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm gh. · Mình đọc được từ và câu có gh. · Mình viết đúng: g hay gh. |
| 15 | Âm nh | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm nh. · Mình đọc được từ và câu có nh. · Mình tô và viết được nh. |
| 16 | Âm ng | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm ng. · Mình đọc được từ và câu có ng. · Mình tô và viết được ng. |
| 17 | Âm ngh | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm ngh. · Mình đọc được từ và câu có ngh. · Mình viết đúng: ng hay ngh. |
| 18 | Âm tr | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm tr. · Mình đọc được từ và câu có tr. · Mình viết đúng: ch hay tr. |
| 19 | Âm th | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm th. · Mình đọc được từ và câu có th. · Mình viết đúng: t hay th. |
| 20 | Âm ph | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm ph. · Mình đọc được từ và câu có ph. · Mình tô và viết được ph. |
| 21 | Âm qu | Hạt mầm | ● | ● | ● | ● | ● | ○ | B2.3, B2.4, B2.5, B2.6, C | Mình ghép được tiếng có âm qu. · Mình đọc được từ và câu có qu. · Mình viết đúng: c hay qu. |
| 22 | Vần ia | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ia. · Mình đọc được từ và câu có ia. · Mình tô và viết được ia. |
| 23 | Vần ua, ưa | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ua, ưa. · Mình đọc được từ và câu có ua, ưa. · Mình tô và viết được ua, ưa. |
| 24 | Vần an, ăn, ân | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần an, ăn, ân. · Mình đọc được từ và câu có an, ăn, ân. · Mình tô và viết được an, ăn, ân. |
| 25 | Vần on, ôn, ơn | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần on, ôn, ơn. · Mình đọc được từ và câu có on, ôn, ơn. · Mình tô và viết được on, ôn, ơn. |
| 26 | Vần en, ên, in, un | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần en, ên, in, un. · Mình đọc được từ và câu có en, ên, in, un. · Mình tô và viết được en, ên, in, un. |
| 27 | Vần am, ăm, âm | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần am, ăm, âm. · Mình đọc được từ và câu có am, ăm, âm. · Mình tô và viết được am, ăm, âm. |
| 28 | Vần om, ôm, ơm | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần om, ôm, ơm. · Mình đọc được từ và câu có om, ôm, ơm. · Mình tô và viết được om, ôm, ơm. |
| 29 | Vần em, êm, im, um | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần em, êm, im, um. · Mình đọc được từ và câu có em, êm, im, um. · Mình tô và viết được em, êm, im, um. |
| 30 | Vần ai, ay, ây | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ai, ay, ây. · Mình đọc được từ và câu có ai, ay, ây. · Mình tô và viết được ai, ay, ây. |
| 31 | Vần oi, ôi, ơi | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần oi, ôi, ơi. · Mình đọc được từ và câu có oi, ôi, ơi. · Mình tô và viết được oi, ôi, ơi. |
| 32 | Vần ui, ưi | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ui, ưi. · Mình đọc được từ và câu có ui, ưi. · Mình tô và viết được ui, ưi. |
| 33 | Vần eo, ao | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần eo, ao. · Mình đọc được từ và câu có eo, ao. · Mình tô và viết được eo, ao. |
| 34 | Vần au, âu, êu | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần au, âu, êu. · Mình đọc được từ và câu có au, âu, êu. · Mình tô và viết được au, âu, êu. |
| 35 | Vần iu, ưu | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần iu, ưu. · Mình đọc được từ và câu có iu, ưu. · Mình tô và viết được iu, ưu. |
| 36 | Vần ac, ăc, âc | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ac, ăc, âc. · Mình đọc được từ và câu có ac, ăc, âc. · Mình tô và viết được ac, ăc, âc. |
| 37 | Vần oc, ôc, uc, ưc | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần oc, ôc, uc, ưc. · Mình đọc được từ và câu có oc, ôc, uc, ưc. · Mình tô và viết được oc, ôc, uc, ưc. |
| 38 | Vần at, ăt, ât | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần at, ăt, ât. · Mình đọc được từ và câu có at, ăt, ât. · Mình tô và viết được at, ăt, ât. |
| 39 | Vần ot, ôt, ơt | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ot, ôt, ơt. · Mình đọc được từ và câu có ot, ôt, ơt. · Mình tô và viết được ot, ôt, ơt. |
| 40 | Vần et, êt, it | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần et, êt, it. · Mình đọc được từ và câu có et, êt, it. · Mình tô và viết được et, êt, it. |
| 41 | Vần ut, ưt | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ut, ưt. · Mình đọc được từ và câu có ut, ưt. · Mình tô và viết được ut, ưt. |
| 42 | Vần ap, ăp, âp | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ap, ăp, âp. · Mình đọc được từ và câu có ap, ăp, âp. · Mình tô và viết được ap, ăp, âp. |
| 43 | Vần op, ôp, ơp | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần op, ôp, ơp. · Mình đọc được từ và câu có op, ôp, ơp. · Mình tô và viết được op, ôp, ơp. |
| 44 | Vần ep, êp, ip, up | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ep, êp, ip, up. · Mình đọc được từ và câu có ep, êp, ip, up. · Mình tô và viết được ep, êp, ip, up. |
| 45 | Vần anh, ênh, inh | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần anh, ênh, inh. · Mình đọc được từ và câu có anh, ênh, inh. · Mình tô và viết được anh, ênh, inh. |
| 46 | Vần ach, êch, ich | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ach, êch, ich. · Mình đọc được từ và câu có ach, êch, ich. · Mình tô và viết được ach, êch, ich. |
| 47 | Vần ang, ăng, âng | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ang, ăng, âng. · Mình đọc được từ và câu có ang, ăng, âng. · Mình tô và viết được ang, ăng, âng. |
| 48 | Vần ong, ông, ung, ưng | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ong, ông, ung, ưng. · Mình đọc được từ và câu có ong, ông, ung, ưng. · Mình tô và viết được ong, ông, ung, ưng. |
| 49 | Vần iên, iêc, iêp | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần iên, iêc, iêp. · Mình đọc được từ và câu có iên, iêc, iêp. · Mình tô và viết được iên, iêc, iêp. |
| 50 | Vần iêng, iêm, yên | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần iêng, iêm, yên. · Mình đọc được từ và câu có iêng, iêm, yên. · Mình tô và viết được iêng, iêm, yên. |
| 51 | Vần iêu, yêu, iêt | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần iêu, yêu, iêt. · Mình đọc được từ và câu có iêu, yêu, iêt. · Mình tô và viết được iêu, yêu, iêt. |
| 52 | Vần uôi, uôm | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần uôi, uôm. · Mình đọc được từ và câu có uôi, uôm. · Mình tô và viết được uôi, uôm. |
| 53 | Vần uôc, uôt | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần uôc, uôt. · Mình đọc được từ và câu có uôc, uôt. · Mình tô và viết được uôc, uôt. |
| 54 | Vần uôn, uông | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần uôn, uông. · Mình đọc được từ và câu có uôn, uông. · Mình tô và viết được uôn, uông. |
| 55 | Vần ươi, ươu | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ươi, ươu. · Mình đọc được từ và câu có ươi, ươu. · Mình tô và viết được ươi, ươu. |
| 56 | Vần ươc, ươt | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ươc, ươt. · Mình đọc được từ và câu có ươc, ươt. · Mình tô và viết được ươc, ươt. |
| 57 | Vần ươm, ươp | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ươm, ươp. · Mình đọc được từ và câu có ươm, ươp. · Mình tô và viết được ươm, ươp. |
| 58 | Vần ươn, ương | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần ươn, ương. · Mình đọc được từ và câu có ươn, ương. · Mình tô và viết được ươn, ương. |
| 59 | Vần oa, oe | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần oa, oe. · Mình đọc được từ và câu có oa, oe. · Mình tô và viết được oa, oe. |
| 60 | Vần oan, oăn, oat, oăt | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần oan, oăn, oat, oăt. · Mình đọc được từ và câu có oan, oăn, oat, oăt. · Mình tô và viết được oan, oăn, oat, oăt. |
| 61 | Vần oai, uê, uy | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần oai, uê, uy. · Mình đọc được từ và câu có oai, uê, uy. · Mình tô và viết được oai, uê, uy. |
| 62 | Vần uân, uât | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần uân, uât. · Mình đọc được từ và câu có uân, uât. · Mình tô và viết được uân, uât. |
| 63 | Vần uyên, uyêt | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần uyên, uyêt. · Mình đọc được từ và câu có uyên, uyêt. · Mình tô và viết được uyên, uyêt. |
| 64 | Vần uây, oang, uyt | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần uây, oang, uyt. · Mình đọc được từ và câu có uây, oang, uyt. · Mình tô và viết được uây, oang, uyt. |
| 65 | Vần oăng, oac, oach | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần oăng, oac, oach. · Mình đọc được từ và câu có oăng, oac, oach. · Mình tô và viết được oăng, oac, oach. |
| 66 | Vần uya, uyp, uynh, uych, uyu | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần uya, uyp, uynh, uych, uyu. · Mình đọc được từ và câu có uya, uyp, uynh, uych, uyu. · Mình tô và viết được uya, uyp, uynh, uych, uyu. |
| 67 | Vần oong, yêm, oay | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần oong, yêm, oay. · Mình đọc được từ và câu có oong, yêm, oay. · Mình tô và viết được oong, yêm, oay. |
| 68 | Vần eng, oanh | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần eng, oanh. · Mình đọc được từ và câu có eng, oanh. · Mình tô và viết được eng, oanh. |
| 69 | Vần yêt, yêng, oen, oao | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần yêt, yêng, oen, oao. · Mình đọc được từ và câu có yêt, yêng, oen, oao. · Mình tô và viết được yêt, yêng, oen, oao. |
| 70 | Vần oet, uênh, ooc | Cây non | ● | ● | ● | ● | ● | ○ | B2.4, B2.5, B2.6, C | Mình ghép được tiếng có vần oet, uênh, ooc. · Mình đọc được từ và câu có oet, uênh, ooc. · Mình tô và viết được oet, uênh, ooc. |
| 71 | Gia đình của em | Cây lớn |  | ● |  | ● | ● | ● | B2.7, B2.8, C, D, A | Mình đọc được bài “Gia đình của em”. · Mình xếp các sự việc theo đúng thứ tự. · Mình đặt được câu theo mẫu “Ai là gì?”. |
| 72 | Con cáo và chùm nho | Cây lớn |  | ● |  | ● | ● | ● | B2.7, B2.8, C, D, A | Mình đọc được bài “Con cáo và chùm nho”. · Mình xếp các sự việc theo đúng thứ tự. · Mình đặt được câu theo mẫu “Vì… nên…”. |
| 73 | Con quạ khôn ngoan | Cây lớn |  | ● |  | ● | ● | ● | B2.7, B2.8, C, D, A | Mình đọc được bài “Con quạ khôn ngoan”. · Mình xếp các sự việc theo đúng thứ tự. · Mình đặt được câu theo mẫu “Nguyên nhân – nên – kết quả”. |
| 74 | Quà của bố | Cây lớn |  | ● |  | ● | ● | ● | B2.7, B2.8, C, D, A | Mình đọc được bài “Quà của bố”. · Mình xếp các sự việc theo đúng thứ tự. · Mình đặt được câu theo mẫu “Ai là gì? · Ai làm gì?”. |
| 75 | Em lớn lên rồi | Cây lớn |  | ● |  | ● | ● | ● | B2.7, B2.8, C, D, A | Mình đọc được bài “Em lớn lên rồi”. · Mình xếp các sự việc theo đúng thứ tự. · Mình đặt được câu theo mẫu “Ai làm gì?”. |
| 76 | Giàn mướp | Cây lớn |  | ● |  | ● | ● | ● | B2.7, B2.8, C, D, A | Mình đọc được bài “Giàn mướp”. · Mình xếp các sự việc theo đúng thứ tự. · Mình đặt được câu theo mẫu “Cái gì thế nào?”. |
| 77 | Hoa giấy | Cây lớn |  | ● |  | ● | ● | ● | B2.7, B2.8, C, D, A | Mình đọc được bài “Hoa giấy”. · Mình xếp các sự việc theo đúng thứ tự. · Mình đặt được câu theo mẫu “So sánh: … như …”. |
| 78 | Bàn tay cô giáo | Cây lớn |  | ● |  | ● | ● | ● | B2.7, B2.8, C, D, A | Mình đọc được bài “Bàn tay cô giáo”. · Mình xếp các sự việc theo đúng thứ tự. · Mình đặt được câu theo mẫu “Ai (cái gì) thế nào?”. |
| 79 | Em về ngôi trường em | Cây lớn |  | ● |  | ● | ● | ● | B2.7, B2.8, C, D, A | Mình đọc được bài “Em về ngôi trường em”. · Mình xếp các sự việc theo đúng thứ tự. · Mình đặt được câu theo mẫu “Ai (cái gì) thế nào?”. |
| 80 | Về quê – Ngôi nhà của bà | Cây lớn |  | ● |  | ● | ● | ● | B2.7, B2.8, C, D, A | Mình đọc được bài “Về quê – Ngôi nhà của bà”. · Mình xếp các sự việc theo đúng thứ tự. · Mình đặt được câu theo mẫu “Câu tả cảnh: … có …”. |

Số bài mỗi mạch (●): N0 70 · N1 80 · N2 69 · N3 78 · N4 78 · N5 10. Chạy `node tests/khung-ontario.mjs` để in lại.

## 6. Mạch còn mỏng (đề xuất, chưa làm – cần CVCEC duyệt)

- **N2 Nói – ĐÃ LÀM (đợt F, 03-12-2026):** bước "Nghe – nói lại" (`chung/nghe-noi.js`) trong vòng học Bài 2–70, không micro. Nói vẫn không có điểm (máy không chấm được); muốn luyện có nhận dạng giọng nói thì dẫn sang góc Luyện nói của cổng (micro tắt với hồ sơ dưới 13 tuổi).
- **N5 Văn hoá – lễ nghĩa – ĐÃ LÀM một phần (đợt F):** thẻ "🏮 Em làm được" ở màn kết thúc các trò Bài 1–70 (không tính sao, nên vẫn ○). Câu hỏi – câu đúng trong `chung/tho-le-nghia.json` chưa có bản tiếng Anh; ở English thẻ hiện kèm câu giải thích tiếng Anh của đoạn thơ.
- **N4 ở Bài 1–2:** Bài 1 chỉ có "Nét viết" tuỳ chọn, Bài 2 chưa có trò viết.
- Mở toàn văn FSL 2013 để kiểm tên mạch, số hiệu mong đợi rồi mới ghi thêm cột FSL.

## 7. Sửa khung

- Sửa câu, mạch, mã tham chiếu ở `chung/khung-ontario.js`; thêm hay bớt trò ở một bài thì cập nhật `troMach` và `mach`, rồi chạy `node tools/build.mjs && node tests/khung-ontario.mjs --trang`.
- Sửa câu tiếng Việt thì chạy lại `node tools/am-thanh.mjs` và `node tools/tao-can-doc.mjs` để danh sách câu cần đọc có câu mới.
- Câu "Mình làm được…": bắt đầu bằng "Mình", một hành động thấy được (nghe, chạm, đọc, ghép, tô, viết, nói), ngắn; bản EN bắt đầu bằng "I can", chữ tiếng Việt trong câu EN đặt trong `{…}`; cột thứ ba (nếu có) là câu cho giọng đọc khi chữ cái phải đọc theo âm (bờ, cờ…).
