/* =====================================================================
   KHUNG CHƯƠNG TRÌNH "TIẾNG VIỆT CƠ BẢN" (Bài 1–80) – THAM CHIẾU ONTARIO (soạn 03-12-2026)
   Yêu cầu của CVCEC: lồng ghép thiết kế chương trình cho người học dưới 15 tuổi, đi theo khung chung của Ontario.
   CHỈ THAM CHIẾU: Ontario không có chương trình tiếng Việt cấp tỉnh. Khung này mượn cấu trúc của
   Language, lớp 1–8 (2023) và thang 4 mức của Growing Success (2010). Đây không phải chương trình của
   Bộ Giáo dục Ontario và không được Bộ công nhận; không ghi "đạt chuẩn" hay "được công nhận" ở đâu cả.
   Giải thích, bảng 80 bài × mạch: KHUNG-ONTARIO.md ở gốc kho. Nguồn nghiên cứu: bản nghiên cứu Ontario (03-12-2026).

   Dùng ở đâu: tools/build.mjs ghép tệp này (và chung/khung-ontario-hien.js) vào trang Bài 1–80.
     - Trang chính của bài: thẻ "Hôm nay mình học:" (homNayHoc, có nút loa) + biểu tượng các mạch bài luyện (mach).
       (CVCEC 04-12-2026: bỏ câu "Mình làm được…" / "I can…" ở đầu bài vì dễ hiểu nhầm; thay bằng "Hôm nay mình học: …" / "Today’s lesson: …".)
     - Màn kết thúc của mỗi trò: mức 1–4 (muc) cạnh sao, tính từ tỉ lệ đúng của lượt chơi (không thêm khoá).
   Với trẻ: KHÔNG hiện nhãn bậc, số chặng hay mã tham chiếu (Làng không hiện nhãn bậc – CLAUDE.md).
   chang và thamChieu chỉ để đối chiếu nội bộ, trong KHUNG-ONTARIO.md.

   Mỗi bài (bai[N]):
     chang     'hat-mam' (Bài 1–21) | 'cay-non' (22–70) | 'cay-lon' (71–80)
     mau       bộ trò của bài: 'bai-01' | 'bai-02' | 'bo-am' | 'bo-doc' (khoá của troMach)
     mach      mạch bài thật sự luyện = hợp troMach[mau][mã trò] của mọi trò trong GAME_ORDER và GAME_BUOC (bước "Nghe – nói lại") của bài
     tuyChon   mạch chỉ có ở trò tuỳ chọn (thơ "Lên Sáu", "Chơi thêm"): không tính tiến độ, không hiện biểu tượng.
               Thẻ "Em làm được" (lễ nghĩa, màn kết thúc Bài 1–70) thuộc N5 nhưng không tính sao nên cũng không đưa vào mach.
     thamChieu mã kỳ vọng tham chiếu trong Language 1–8 (2023) (xem mach[...].thamChieu), chỉ để đối chiếu
     homNayHoc 1–3 vế việc học của bài, nối sau "Hôm nay mình học:" / "Today’s lesson:"
               [tiếng Việt, English, (câu cho giọng đọc nếu khác: chữ cái đọc theo âm)]; viết thường, không "Mình", không "được";
               trong câu English, {…} là chữ tiếng Việt (bọc lang="vi").
   tests/khung-ontario.mjs kiểm: đủ 80 bài, mạch khớp GAME_ORDER thật, câu ngắn, không có chữ "đạt chuẩn"/"công nhận".
   ===================================================================== */
(typeof window !== 'undefined' ? window : globalThis).TTV_KHUNG_ONTARIO = {
  phienBan: '2026-12-03',
  ghiChu: {
    vi: 'Mục tiêu học được sắp xếp có tham chiếu cấu trúc chương trình ngôn ngữ của Ontario (Canada). Đây không phải chương trình của Bộ Giáo dục Ontario và không được Bộ công nhận.',
    en: 'Learning goals are organized with reference to the structure of Ontario (Canada) language curricula. This is not an Ontario Ministry of Education program and is not recognized by the Ministry.'
  },
  // 6 mạch: N0 nền tảng (Language 2023, mạch B) + 4 kỹ năng (khớp Nghe, Nói, Đọc, Viết của TTV_LO_TRINH) + văn hoá – lễ nghĩa
  mach: {
    N0: { vi: 'Chữ và âm', en: 'Letters and sounds', bieuTuong: '🔤', thamChieu: ['B2.1', 'B2.2', 'B2.3', 'B2.4', 'B2.5', 'B2.6'] },
    N1: { vi: 'Nghe', en: 'Listening', bieuTuong: '👂', thamChieu: ['C', 'A'] },
    N2: { vi: 'Nói', en: 'Speaking', bieuTuong: '🗣️', thamChieu: ['A', 'D'] },
    N3: { vi: 'Đọc', en: 'Reading', bieuTuong: '📖', thamChieu: ['B2.7', 'B2.8', 'C'] },
    N4: { vi: 'Viết', en: 'Writing', bieuTuong: '✏️', thamChieu: ['B2.5', 'B2.6', 'D'] },
    N5: { vi: 'Văn hoá – lễ nghĩa', en: 'Culture and courtesy', bieuTuong: '🏮', thamChieu: ['A'] }
  },
  // Mã tham chiếu: Language, lớp 1–8 (2023), Ontario – chỉ những mã có trong bản nghiên cứu
  thamChieu: {
    A: 'Literacy Connections and Applications',
    'B2.1': 'Phonemic awareness (nhận biết âm vị: ghép, tách âm)',
    'B2.2': 'Alphabet knowledge (bảng chữ cái)',
    'B2.3': 'Letter–sound relationships (tương ứng chữ – âm)',
    'B2.4': 'Word reading and spelling: phonics (đọc, viết từ: ghép âm)',
    'B2.5': 'Word reading and spelling: orthographic and morphological knowledge (chính tả, cấu tạo từ)',
    'B2.6': 'Word reading and spelling: irregular / high-frequency words (từ đặc biệt, từ hay gặp)',
    'B2.7': 'Vocabulary (từ vựng)',
    'B2.8': 'Reading fluency: accuracy, rate, prosody (đọc trôi chảy)',
    C: 'Comprehension: Understanding and Responding to Texts (hiểu và đáp lại văn bản)',
    D: 'Composition: Expressing Ideas and Creating Texts (diễn đạt, tạo câu, đoạn)'
  },
  // 3 chặng theo trình độ (không theo tuổi); tên vui, chỉ dùng nội bộ và trong KHUNG-ONTARIO.md
  chang: {
    'hat-mam': { vi: 'Hạt mầm', en: 'Seed', tu: 1, den: 21, noiDung: 'chữ cái, thanh, phụ âm đơn và phụ âm ghép' },
    'cay-non': { vi: 'Cây non', en: 'Sprout', tu: 22, den: 70, noiDung: 'vần' },
    'cay-lon': { vi: 'Cây lớn', en: 'Young tree', tu: 71, den: 80, noiDung: 'đọc hiểu bài ngắn' }
  },
  /* Thang 4 mức (theo 4 mức của Growing Success; mức 3 là ngưỡng thành thạo 80% của trường). Hiện CẠNH sao, không thay sao.
     tiLe = số lượt đúng / số lượt của lần chơi vừa xong (cùng điểm gửi TTV.ghiKetQua).
     CVCEC chốt 03-12-2026 (đợt F): dưới 50% 🌱 · 50–79% 🌿 · 80–84% 🌳 · từ 85% ⭐. Chỉ theo tỉ lệ của lượt chơi,
     bỏ điều kiện "đã có 3 sao từ trước" (canBaSao) – lần đầu chơi đạt từ 85% là mức 4 ngay. */
  muc: [
    { muc: 1, tu: 0, vi: 'Đang làm quen', en: 'Getting started', bieuTuong: '🌱' },
    { muc: 2, tu: 0.5, vi: 'Đang tiến bộ', en: 'Making progress', bieuTuong: '🌿' },
    { muc: 3, tu: 0.8, vi: 'Làm được', en: 'I can do it', bieuTuong: '🌳' },
    { muc: 4, tu: 0.85, vi: 'Làm rất tốt', en: 'Excellent', bieuTuong: '⭐' }
  ],
  // Mạch của từng trò (theo nội dung trò thật trong bai-01/bai.js, bai-02/bai.js, chung/mau/bo-am.js, bo-doc.js, chung/tro-on.js)
  troMach: {
    "bai-01": { g8: ["N0","N1"], g9: ["N0","N1"], g10: ["N0","N1"], g11: ["N0","N1"] },
    "bai-02": { g8: ["N0","N1"], g9: ["N0","N1"], g17: ["N1","N2"] },
    "bo-am": { g2: ["N0","N1"], g3: ["N0"], g4: ["N0","N1"], g5: ["N3"], g6: ["N0"], g7: ["N3"], g8: ["N3"], g9: ["N3"], g10: ["N3"], g11: ["N4"], g12: ["N1","N3"], g13: ["N1","N4"], g14: ["N0","N1"], g15: ["N1","N3"], g16: ["N1","N3"], g17: ["N1","N2"] },
    "bo-doc": { g1: ["N1","N5"], g2: ["N3"], g3: ["N3"], g4: ["N1","N3"], g5: ["N1","N3"], g6: ["N3"], g7: ["N3"], g8: ["N4"], g9: ["N3","N4"], g10: ["N4"], g15: ["N1","N3"], g16: ["N1","N3"] }
  },
  // Trò tuỳ chọn (không tính tiến độ): thơ "Lên Sáu" (g1, Bài 1–70), "Chơi thêm" của Bài 1 và Bài 2.
  // Bài 3–70: trò "Chơi thêm" lấy mạch ở troMach["bo-am"] (trò nào là trò chính do chung/mau/bo-am.js – troChinhAm – chọn).
  troTuyChon: {
    "bai-01": { g1: ["N1","N5"], g7: ["N4"], g2: ["N0"], g3: ["N0"], g4: ["N0"], g5: ["N0"], g6: ["N0"] },
    "bai-02": { g1: ["N1","N5"], g2: ["N0","N1"], g3: ["N0"], g4: ["N0","N1"], g5: ["N3"], g6: ["N2"], g7: ["N0","N3"] },
    "bo-am": { g1: ["N1","N5"] },
    "bo-doc": {}
  },
  bai: {
    1: { chang: "hat-mam", mau: "bai-01", mach: ["N0","N1"], tuyChon: ["N4","N5"], thamChieu: ["B2.1","B2.2","B2.3"],
      homNayHoc: [
        ["nghe và ghi nhớ nguyên âm, phụ âm.","listening to and remembering vowels and consonants."],
        ["nghe và nhận ra các dấu thanh.","hearing and recognising the tone marks."]
      ] },
    2: { chang: "hat-mam", mau: "bai-02", mach: ["N0","N1","N2"], tuyChon: ["N3","N5"], thamChieu: ["B2.3","B2.4","A"],
      homNayHoc: [
        ["nghe và ghi nhớ phụ âm ghép.","listening to and remembering consonant clusters."],
        ["nói câu “Đây là …”.","saying {“Đây là …”} (This is …)."]
      ] },
    3: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      homNayHoc: [
        ["ghép tiếng có âm b, c.","blending syllables with the sounds {b} and {c}.","ghép tiếng có âm bờ, âm cờ."],
        ["đọc từ và câu có b, c.","reading words and sentences with {b} and {c}.","đọc từ và câu có âm bờ, âm cờ."],
        ["tô và viết b, c.","tracing and writing {b} and {c}.","tô và viết bờ, cờ."]
      ] },
    4: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      homNayHoc: [
        ["ghép tiếng có âm d, đ.","blending syllables with the sounds {d} and {đ}.","ghép tiếng có âm dờ, âm đờ."],
        ["đọc từ và câu có d, đ.","reading words and sentences with {d} and {đ}.","đọc từ và câu có âm dờ, âm đờ."],
        ["phân biệt d và đ khi viết.","telling {d} and {đ} apart when writing.","phân biệt dờ và đờ khi viết."]
      ] },
    5: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      homNayHoc: [
        ["ghép tiếng có âm k, h.","blending syllables with the sounds {k} and {h}.","ghép tiếng có âm ca, âm hờ."],
        ["đọc từ và câu có k, h.","reading words and sentences with {k} and {h}.","đọc từ và câu có âm ca, âm hờ."],
        ["phân biệt c và k khi viết.","telling {c} and {k} apart when writing.","phân biệt cờ và ca khi viết."]
      ] },
    6: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      homNayHoc: [
        ["ghép tiếng có âm l, m.","blending syllables with the sounds {l} and {m}.","ghép tiếng có âm lờ, âm mờ."],
        ["đọc từ và câu có l, m.","reading words and sentences with {l} and {m}.","đọc từ và câu có âm lờ, âm mờ."],
        ["tô và viết l, m.","tracing and writing {l} and {m}.","tô và viết lờ, mờ."]
      ] },
    7: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      homNayHoc: [
        ["ghép tiếng có âm n, r.","blending syllables with the sounds {n} and {r}.","ghép tiếng có âm nờ, âm rờ."],
        ["đọc từ và câu có n, r.","reading words and sentences with {n} and {r}.","đọc từ và câu có âm nờ, âm rờ."],
        ["phân biệt l và n khi viết.","telling {l} and {n} apart when writing.","phân biệt lờ và nờ khi viết."]
      ] },
    8: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      homNayHoc: [
        ["ghép tiếng có âm s, t.","blending syllables with the sounds {s} and {t}.","ghép tiếng có âm sờ, âm tờ."],
        ["đọc từ và câu có s, t.","reading words and sentences with {s} and {t}.","đọc từ và câu có âm sờ, âm tờ."],
        ["tô và viết s, t.","tracing and writing {s} and {t}.","tô và viết sờ, tờ."]
      ] },
    9: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      homNayHoc: [
        ["ghép tiếng có âm v, x.","blending syllables with the sounds {v} and {x}.","ghép tiếng có âm vờ, âm xờ."],
        ["đọc từ và câu có v, x.","reading words and sentences with {v} and {x}.","đọc từ và câu có âm vờ, âm xờ."],
        ["phân biệt s và x khi viết.","telling {s} and {x} apart when writing.","phân biệt sờ và xờ khi viết."]
      ] },
    10: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm ch.","blending syllables with the sound {ch}.","ghép tiếng có âm chờ."],
        ["đọc từ và câu có ch.","reading words and sentences with {ch}.","đọc từ và câu có âm chờ."],
        ["tô và viết ch.","tracing and writing {ch}.","tô và viết chờ."]
      ] },
    11: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm kh.","blending syllables with the sound {kh}.","ghép tiếng có âm khờ."],
        ["đọc từ và câu có kh.","reading words and sentences with {kh}.","đọc từ và câu có âm khờ."],
        ["phân biệt ch và kh khi viết.","telling {ch} and {kh} apart when writing.","phân biệt chờ và khờ khi viết."]
      ] },
    12: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm gi.","blending syllables with the sound {gi}.","ghép tiếng có âm di."],
        ["đọc từ và câu có gi.","reading words and sentences with {gi}.","đọc từ và câu có âm di."],
        ["tô và viết gi.","tracing and writing {gi}.","tô và viết di."]
      ] },
    13: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm g.","blending syllables with the sound {g}.","ghép tiếng có âm gờ."],
        ["đọc từ và câu có g.","reading words and sentences with {g}.","đọc từ và câu có âm gờ."],
        ["phân biệt g và gi khi viết.","telling {g} and {gi} apart when writing.","phân biệt gờ và di khi viết."]
      ] },
    14: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm gh.","blending syllables with the sound {gh}.","ghép tiếng có âm gờ kép."],
        ["đọc từ và câu có gh.","reading words and sentences with {gh}.","đọc từ và câu có âm gờ kép."],
        ["phân biệt g và gh khi viết.","telling {g} and {gh} apart when writing.","phân biệt gờ và gờ kép khi viết."]
      ] },
    15: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm nh.","blending syllables with the sound {nh}.","ghép tiếng có âm nhờ."],
        ["đọc từ và câu có nh.","reading words and sentences with {nh}.","đọc từ và câu có âm nhờ."],
        ["tô và viết nh.","tracing and writing {nh}.","tô và viết nhờ."]
      ] },
    16: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm ng.","blending syllables with the sound {ng}.","ghép tiếng có âm ngờ."],
        ["đọc từ và câu có ng.","reading words and sentences with {ng}.","đọc từ và câu có âm ngờ."],
        ["tô và viết ng.","tracing and writing {ng}.","tô và viết ngờ."]
      ] },
    17: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm ngh.","blending syllables with the sound {ngh}.","ghép tiếng có âm ngờ kép."],
        ["đọc từ và câu có ngh.","reading words and sentences with {ngh}.","đọc từ và câu có âm ngờ kép."],
        ["phân biệt ng và ngh khi viết.","telling {ng} and {ngh} apart when writing.","phân biệt ngờ và ngờ kép khi viết."]
      ] },
    18: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm tr.","blending syllables with the sound {tr}.","ghép tiếng có âm trờ."],
        ["đọc từ và câu có tr.","reading words and sentences with {tr}.","đọc từ và câu có âm trờ."],
        ["phân biệt ch và tr khi viết.","telling {ch} and {tr} apart when writing.","phân biệt chờ và trờ khi viết."]
      ] },
    19: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm th.","blending syllables with the sound {th}.","ghép tiếng có âm thờ."],
        ["đọc từ và câu có th.","reading words and sentences with {th}.","đọc từ và câu có âm thờ."],
        ["phân biệt t và th khi viết.","telling {t} and {th} apart when writing.","phân biệt tờ và thờ khi viết."]
      ] },
    20: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm ph.","blending syllables with the sound {ph}.","ghép tiếng có âm phờ."],
        ["đọc từ và câu có ph.","reading words and sentences with {ph}.","đọc từ và câu có âm phờ."],
        ["tô và viết ph.","tracing and writing {ph}.","tô và viết phờ."]
      ] },
    21: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có âm qu.","blending syllables with the sound {qu}.","ghép tiếng có âm quờ."],
        ["đọc từ và câu có qu.","reading words and sentences with {qu}.","đọc từ và câu có âm quờ."],
        ["phân biệt c và qu khi viết.","telling {c} and {qu} apart when writing.","phân biệt cờ và quờ khi viết."]
      ] },
    22: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ia.","blending syllables with the rhyme {ia}."],
        ["đọc từ và câu có ia.","reading words and sentences with {ia}."],
        ["tô và viết ia.","tracing and writing {ia}."]
      ] },
    23: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ua, ưa.","blending syllables with the rhymes {ua} and {ưa}."],
        ["đọc từ và câu có ua, ưa.","reading words and sentences with {ua} and {ưa}."],
        ["tô và viết ua, ưa.","tracing and writing {ua} and {ưa}."]
      ] },
    24: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần an, ăn, ân.","blending syllables with the rhymes {an}, {ăn} and {ân}."],
        ["đọc từ và câu có an, ăn, ân.","reading words and sentences with {an}, {ăn} and {ân}."],
        ["tô và viết an, ăn, ân.","tracing and writing {an}, {ăn} and {ân}."]
      ] },
    25: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần on, ôn, ơn.","blending syllables with the rhymes {on}, {ôn} and {ơn}."],
        ["đọc từ và câu có on, ôn, ơn.","reading words and sentences with {on}, {ôn} and {ơn}."],
        ["tô và viết on, ôn, ơn.","tracing and writing {on}, {ôn} and {ơn}."]
      ] },
    26: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần en, ên, in, un.","blending syllables with the rhymes {en}, {ên}, {in} and {un}."],
        ["đọc từ và câu có en, ên, in, un.","reading words and sentences with {en}, {ên}, {in} and {un}."],
        ["tô và viết en, ên, in, un.","tracing and writing {en}, {ên}, {in} and {un}."]
      ] },
    27: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần am, ăm, âm.","blending syllables with the rhymes {am}, {ăm} and {âm}."],
        ["đọc từ và câu có am, ăm, âm.","reading words and sentences with {am}, {ăm} and {âm}."],
        ["tô và viết am, ăm, âm.","tracing and writing {am}, {ăm} and {âm}."]
      ] },
    28: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần om, ôm, ơm.","blending syllables with the rhymes {om}, {ôm} and {ơm}."],
        ["đọc từ và câu có om, ôm, ơm.","reading words and sentences with {om}, {ôm} and {ơm}."],
        ["tô và viết om, ôm, ơm.","tracing and writing {om}, {ôm} and {ơm}."]
      ] },
    29: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần em, êm, im, um.","blending syllables with the rhymes {em}, {êm}, {im} and {um}."],
        ["đọc từ và câu có em, êm, im, um.","reading words and sentences with {em}, {êm}, {im} and {um}."],
        ["tô và viết em, êm, im, um.","tracing and writing {em}, {êm}, {im} and {um}."]
      ] },
    30: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ai, ay, ây.","blending syllables with the rhymes {ai}, {ay} and {ây}."],
        ["đọc từ và câu có ai, ay, ây.","reading words and sentences with {ai}, {ay} and {ây}."],
        ["tô và viết ai, ay, ây.","tracing and writing {ai}, {ay} and {ây}."]
      ] },
    31: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần oi, ôi, ơi.","blending syllables with the rhymes {oi}, {ôi} and {ơi}."],
        ["đọc từ và câu có oi, ôi, ơi.","reading words and sentences with {oi}, {ôi} and {ơi}."],
        ["tô và viết oi, ôi, ơi.","tracing and writing {oi}, {ôi} and {ơi}."]
      ] },
    32: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ui, ưi.","blending syllables with the rhymes {ui} and {ưi}."],
        ["đọc từ và câu có ui, ưi.","reading words and sentences with {ui} and {ưi}."],
        ["tô và viết ui, ưi.","tracing and writing {ui} and {ưi}."]
      ] },
    33: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần eo, ao.","blending syllables with the rhymes {eo} and {ao}."],
        ["đọc từ và câu có eo, ao.","reading words and sentences with {eo} and {ao}."],
        ["tô và viết eo, ao.","tracing and writing {eo} and {ao}."]
      ] },
    34: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần au, âu, êu.","blending syllables with the rhymes {au}, {âu} and {êu}."],
        ["đọc từ và câu có au, âu, êu.","reading words and sentences with {au}, {âu} and {êu}."],
        ["tô và viết au, âu, êu.","tracing and writing {au}, {âu} and {êu}."]
      ] },
    35: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần iu, ưu.","blending syllables with the rhymes {iu} and {ưu}."],
        ["đọc từ và câu có iu, ưu.","reading words and sentences with {iu} and {ưu}."],
        ["tô và viết iu, ưu.","tracing and writing {iu} and {ưu}."]
      ] },
    36: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ac, ăc, âc.","blending syllables with the rhymes {ac}, {ăc} and {âc}."],
        ["đọc từ và câu có ac, ăc, âc.","reading words and sentences with {ac}, {ăc} and {âc}."],
        ["tô và viết ac, ăc, âc.","tracing and writing {ac}, {ăc} and {âc}."]
      ] },
    37: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần oc, ôc, uc, ưc.","blending syllables with the rhymes {oc}, {ôc}, {uc} and {ưc}."],
        ["đọc từ và câu có oc, ôc, uc, ưc.","reading words and sentences with {oc}, {ôc}, {uc} and {ưc}."],
        ["tô và viết oc, ôc, uc, ưc.","tracing and writing {oc}, {ôc}, {uc} and {ưc}."]
      ] },
    38: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần at, ăt, ât.","blending syllables with the rhymes {at}, {ăt} and {ât}."],
        ["đọc từ và câu có at, ăt, ât.","reading words and sentences with {at}, {ăt} and {ât}."],
        ["tô và viết at, ăt, ât.","tracing and writing {at}, {ăt} and {ât}."]
      ] },
    39: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ot, ôt, ơt.","blending syllables with the rhymes {ot}, {ôt} and {ơt}."],
        ["đọc từ và câu có ot, ôt, ơt.","reading words and sentences with {ot}, {ôt} and {ơt}."],
        ["tô và viết ot, ôt, ơt.","tracing and writing {ot}, {ôt} and {ơt}."]
      ] },
    40: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần et, êt, it.","blending syllables with the rhymes {et}, {êt} and {it}."],
        ["đọc từ và câu có et, êt, it.","reading words and sentences with {et}, {êt} and {it}."],
        ["tô và viết et, êt, it.","tracing and writing {et}, {êt} and {it}."]
      ] },
    41: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ut, ưt.","blending syllables with the rhymes {ut} and {ưt}."],
        ["đọc từ và câu có ut, ưt.","reading words and sentences with {ut} and {ưt}."],
        ["tô và viết ut, ưt.","tracing and writing {ut} and {ưt}."]
      ] },
    42: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ap, ăp, âp.","blending syllables with the rhymes {ap}, {ăp} and {âp}."],
        ["đọc từ và câu có ap, ăp, âp.","reading words and sentences with {ap}, {ăp} and {âp}."],
        ["tô và viết ap, ăp, âp.","tracing and writing {ap}, {ăp} and {âp}."]
      ] },
    43: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần op, ôp, ơp.","blending syllables with the rhymes {op}, {ôp} and {ơp}."],
        ["đọc từ và câu có op, ôp, ơp.","reading words and sentences with {op}, {ôp} and {ơp}."],
        ["tô và viết op, ôp, ơp.","tracing and writing {op}, {ôp} and {ơp}."]
      ] },
    44: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ep, êp, ip, up.","blending syllables with the rhymes {ep}, {êp}, {ip} and {up}."],
        ["đọc từ và câu có ep, êp, ip, up.","reading words and sentences with {ep}, {êp}, {ip} and {up}."],
        ["tô và viết ep, êp, ip, up.","tracing and writing {ep}, {êp}, {ip} and {up}."]
      ] },
    45: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần anh, ênh, inh.","blending syllables with the rhymes {anh}, {ênh} and {inh}."],
        ["đọc từ và câu có anh, ênh, inh.","reading words and sentences with {anh}, {ênh} and {inh}."],
        ["tô và viết anh, ênh, inh.","tracing and writing {anh}, {ênh} and {inh}."]
      ] },
    46: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ach, êch, ich.","blending syllables with the rhymes {ach}, {êch} and {ich}."],
        ["đọc từ và câu có ach, êch, ich.","reading words and sentences with {ach}, {êch} and {ich}."],
        ["tô và viết ach, êch, ich.","tracing and writing {ach}, {êch} and {ich}."]
      ] },
    47: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ang, ăng, âng.","blending syllables with the rhymes {ang}, {ăng} and {âng}."],
        ["đọc từ và câu có ang, ăng, âng.","reading words and sentences with {ang}, {ăng} and {âng}."],
        ["tô và viết ang, ăng, âng.","tracing and writing {ang}, {ăng} and {âng}."]
      ] },
    48: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ong, ông, ung, ưng.","blending syllables with the rhymes {ong}, {ông}, {ung} and {ưng}."],
        ["đọc từ và câu có ong, ông, ung, ưng.","reading words and sentences with {ong}, {ông}, {ung} and {ưng}."],
        ["tô và viết ong, ông, ung, ưng.","tracing and writing {ong}, {ông}, {ung} and {ưng}."]
      ] },
    49: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần iên, iêc, iêp.","blending syllables with the rhymes {iên}, {iêc} and {iêp}."],
        ["đọc từ và câu có iên, iêc, iêp.","reading words and sentences with {iên}, {iêc} and {iêp}."],
        ["tô và viết iên, iêc, iêp.","tracing and writing {iên}, {iêc} and {iêp}."]
      ] },
    50: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần iêng, iêm, yên.","blending syllables with the rhymes {iêng}, {iêm} and {yên}."],
        ["đọc từ và câu có iêng, iêm, yên.","reading words and sentences with {iêng}, {iêm} and {yên}."],
        ["tô và viết iêng, iêm, yên.","tracing and writing {iêng}, {iêm} and {yên}."]
      ] },
    51: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần iêu, yêu, iêt.","blending syllables with the rhymes {iêu}, {yêu} and {iêt}."],
        ["đọc từ và câu có iêu, yêu, iêt.","reading words and sentences with {iêu}, {yêu} and {iêt}."],
        ["tô và viết iêu, yêu, iêt.","tracing and writing {iêu}, {yêu} and {iêt}."]
      ] },
    52: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần uôi, uôm.","blending syllables with the rhymes {uôi} and {uôm}."],
        ["đọc từ và câu có uôi, uôm.","reading words and sentences with {uôi} and {uôm}."],
        ["tô và viết uôi, uôm.","tracing and writing {uôi} and {uôm}."]
      ] },
    53: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần uôc, uôt.","blending syllables with the rhymes {uôc} and {uôt}."],
        ["đọc từ và câu có uôc, uôt.","reading words and sentences with {uôc} and {uôt}."],
        ["tô và viết uôc, uôt.","tracing and writing {uôc} and {uôt}."]
      ] },
    54: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần uôn, uông.","blending syllables with the rhymes {uôn} and {uông}."],
        ["đọc từ và câu có uôn, uông.","reading words and sentences with {uôn} and {uông}."],
        ["tô và viết uôn, uông.","tracing and writing {uôn} and {uông}."]
      ] },
    55: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ươi, ươu.","blending syllables with the rhymes {ươi} and {ươu}."],
        ["đọc từ và câu có ươi, ươu.","reading words and sentences with {ươi} and {ươu}."],
        ["tô và viết ươi, ươu.","tracing and writing {ươi} and {ươu}."]
      ] },
    56: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ươc, ươt.","blending syllables with the rhymes {ươc} and {ươt}."],
        ["đọc từ và câu có ươc, ươt.","reading words and sentences with {ươc} and {ươt}."],
        ["tô và viết ươc, ươt.","tracing and writing {ươc} and {ươt}."]
      ] },
    57: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ươm, ươp.","blending syllables with the rhymes {ươm} and {ươp}."],
        ["đọc từ và câu có ươm, ươp.","reading words and sentences with {ươm} and {ươp}."],
        ["tô và viết ươm, ươp.","tracing and writing {ươm} and {ươp}."]
      ] },
    58: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần ươn, ương.","blending syllables with the rhymes {ươn} and {ương}."],
        ["đọc từ và câu có ươn, ương.","reading words and sentences with {ươn} and {ương}."],
        ["tô và viết ươn, ương.","tracing and writing {ươn} and {ương}."]
      ] },
    59: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần oa, oe.","blending syllables with the rhymes {oa} and {oe}."],
        ["đọc từ và câu có oa, oe.","reading words and sentences with {oa} and {oe}."],
        ["tô và viết oa, oe.","tracing and writing {oa} and {oe}."]
      ] },
    60: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần oan, oăn, oat, oăt.","blending syllables with the rhymes {oan}, {oăn}, {oat} and {oăt}."],
        ["đọc từ và câu có oan, oăn, oat, oăt.","reading words and sentences with {oan}, {oăn}, {oat} and {oăt}."],
        ["tô và viết oan, oăn, oat, oăt.","tracing and writing {oan}, {oăn}, {oat} and {oăt}."]
      ] },
    61: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần oai, uê, uy.","blending syllables with the rhymes {oai}, {uê} and {uy}."],
        ["đọc từ và câu có oai, uê, uy.","reading words and sentences with {oai}, {uê} and {uy}."],
        ["tô và viết oai, uê, uy.","tracing and writing {oai}, {uê} and {uy}."]
      ] },
    62: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần uân, uât.","blending syllables with the rhymes {uân} and {uât}."],
        ["đọc từ và câu có uân, uât.","reading words and sentences with {uân} and {uât}."],
        ["tô và viết uân, uât.","tracing and writing {uân} and {uât}."]
      ] },
    63: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần uyên, uyêt.","blending syllables with the rhymes {uyên} and {uyêt}."],
        ["đọc từ và câu có uyên, uyêt.","reading words and sentences with {uyên} and {uyêt}."],
        ["tô và viết uyên, uyêt.","tracing and writing {uyên} and {uyêt}."]
      ] },
    64: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần uây, oang, uyt.","blending syllables with the rhymes {uây}, {oang} and {uyt}."],
        ["đọc từ và câu có uây, oang, uyt.","reading words and sentences with {uây}, {oang} and {uyt}."],
        ["tô và viết uây, oang, uyt.","tracing and writing {uây}, {oang} and {uyt}."]
      ] },
    65: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần oăng, oac, oach.","blending syllables with the rhymes {oăng}, {oac} and {oach}."],
        ["đọc từ và câu có oăng, oac, oach.","reading words and sentences with {oăng}, {oac} and {oach}."],
        ["tô và viết oăng, oac, oach.","tracing and writing {oăng}, {oac} and {oach}."]
      ] },
    66: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần uya, uyp, uynh, uych, uyu.","blending syllables with the rhymes {uya}, {uyp}, {uynh}, {uych} and {uyu}."],
        ["đọc từ và câu có uya, uyp, uynh, uych, uyu.","reading words and sentences with {uya}, {uyp}, {uynh}, {uych} and {uyu}."],
        ["tô và viết uya, uyp, uynh, uych, uyu.","tracing and writing {uya}, {uyp}, {uynh}, {uych} and {uyu}."]
      ] },
    67: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần oong, yêm, oay.","blending syllables with the rhymes {oong}, {yêm} and {oay}."],
        ["đọc từ và câu có oong, yêm, oay.","reading words and sentences with {oong}, {yêm} and {oay}."],
        ["tô và viết oong, yêm, oay.","tracing and writing {oong}, {yêm} and {oay}."]
      ] },
    68: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần eng, oanh.","blending syllables with the rhymes {eng} and {oanh}."],
        ["đọc từ và câu có eng, oanh.","reading words and sentences with {eng} and {oanh}."],
        ["tô và viết eng, oanh.","tracing and writing {eng} and {oanh}."]
      ] },
    69: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần yêt, yêng, oen, oao.","blending syllables with the rhymes {yêt}, {yêng}, {oen} and {oao}."],
        ["đọc từ và câu có yêt, yêng, oen, oao.","reading words and sentences with {yêt}, {yêng}, {oen} and {oao}."],
        ["tô và viết yêt, yêng, oen, oao.","tracing and writing {yêt}, {yêng}, {oen} and {oao}."]
      ] },
    70: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      homNayHoc: [
        ["ghép tiếng có vần oet, uênh, ooc.","blending syllables with the rhymes {oet}, {uênh} and {ooc}."],
        ["đọc từ và câu có oet, uênh, ooc.","reading words and sentences with {oet}, {uênh} and {ooc}."],
        ["tô và viết oet, uênh, ooc.","tracing and writing {oet}, {uênh} and {ooc}."]
      ] },
    71: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      homNayHoc: [
        ["đọc bài “Gia đình của em”.","reading the text {“Gia đình của em”}."],
        ["xếp các sự việc theo thứ tự.","putting the events in order."],
        ["đặt câu theo mẫu “Ai là gì?”.","making sentences like {“Ai là gì?”}."]
      ] },
    72: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      homNayHoc: [
        ["đọc bài “Con cáo và chùm nho”.","reading the text {“Con cáo và chùm nho”}."],
        ["xếp các sự việc theo thứ tự.","putting the events in order."],
        ["đặt câu theo mẫu “Vì… nên…”.","making sentences like {“Vì… nên…”}."]
      ] },
    73: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      homNayHoc: [
        ["đọc bài “Con quạ khôn ngoan”.","reading the text {“Con quạ khôn ngoan”}."],
        ["xếp các sự việc theo thứ tự.","putting the events in order."],
        ["đặt câu theo mẫu “Nguyên nhân – nên – kết quả”.","making sentences like {“Nguyên nhân – nên – kết quả”}."]
      ] },
    74: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      homNayHoc: [
        ["đọc bài “Quà của bố”.","reading the text {“Quà của bố”}."],
        ["xếp các sự việc theo thứ tự.","putting the events in order."],
        ["đặt câu theo mẫu “Ai là gì? · Ai làm gì?”.","making sentences like {“Ai là gì? · Ai làm gì?”}."]
      ] },
    75: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      homNayHoc: [
        ["đọc bài “Em lớn lên rồi”.","reading the text {“Em lớn lên rồi”}."],
        ["xếp các sự việc theo thứ tự.","putting the events in order."],
        ["đặt câu theo mẫu “Ai làm gì?”.","making sentences like {“Ai làm gì?”}."]
      ] },
    76: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      homNayHoc: [
        ["đọc bài “Giàn mướp”.","reading the text {“Giàn mướp”}."],
        ["xếp các sự việc theo thứ tự.","putting the events in order."],
        ["đặt câu theo mẫu “Cái gì thế nào?”.","making sentences like {“Cái gì thế nào?”}."]
      ] },
    77: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      homNayHoc: [
        ["đọc bài “Hoa giấy”.","reading the text {“Hoa giấy”}."],
        ["xếp các sự việc theo thứ tự.","putting the events in order."],
        ["đặt câu theo mẫu “So sánh: … như …”.","making sentences like {“So sánh: … như …”}."]
      ] },
    78: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      homNayHoc: [
        ["đọc bài “Bàn tay cô giáo”.","reading the text {“Bàn tay cô giáo”}."],
        ["xếp các sự việc theo thứ tự.","putting the events in order."],
        ["đặt câu theo mẫu “Ai (cái gì) thế nào?”.","making sentences like {“Ai (cái gì) thế nào?”}."]
      ] },
    79: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      homNayHoc: [
        ["đọc bài “Em về ngôi trường em”.","reading the text {“Em về ngôi trường em”}."],
        ["xếp các sự việc theo thứ tự.","putting the events in order."],
        ["đặt câu theo mẫu “Ai (cái gì) thế nào?”.","making sentences like {“Ai (cái gì) thế nào?”}."]
      ] },
    80: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      homNayHoc: [
        ["đọc bài “Về quê – Ngôi nhà của bà”.","reading the text {“Về quê – Ngôi nhà của bà”}."],
        ["xếp các sự việc theo thứ tự.","putting the events in order."],
        ["đặt câu theo mẫu “Câu tả cảnh: … có …”.","making sentences like {“Câu tả cảnh: … có …”}."]
      ] }
  }
};
