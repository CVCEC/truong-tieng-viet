/* =====================================================================
   KHUNG CHƯƠNG TRÌNH "TIẾNG VIỆT CƠ BẢN" (Bài 1–80) – THAM CHIẾU ONTARIO (soạn 03-12-2026)
   Yêu cầu của CVCEC: lồng ghép thiết kế chương trình cho người học dưới 15 tuổi, đi theo khung chung của Ontario.
   CHỈ THAM CHIẾU: Ontario không có chương trình tiếng Việt cấp tỉnh. Khung này mượn cấu trúc của
   Language, lớp 1–8 (2023) và thang 4 mức của Growing Success (2010). Đây không phải chương trình của
   Bộ Giáo dục Ontario và không được Bộ công nhận; không ghi "đạt chuẩn" hay "được công nhận" ở đâu cả.
   Giải thích, bảng 80 bài × mạch: KHUNG-ONTARIO.md ở gốc kho. Nguồn nghiên cứu: bản nghiên cứu Ontario (03-12-2026).

   Dùng ở đâu: tools/build.mjs ghép tệp này (và chung/khung-ontario-hien.js) vào trang Bài 1–80.
     - Trang chính của bài: thẻ "Mình làm được…" (lamDuoc, có nút loa) + biểu tượng các mạch bài luyện (mach).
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
     lamDuoc   1–3 câu [tiếng Việt, English, (câu cho giọng đọc nếu khác: chữ cái đọc theo âm)];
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
      lamDuoc: [
        ["Mình nghe và chạm đúng nguyên âm, phụ âm.","I can hear and tap vowels and consonants."],
        ["Mình nghe và tìm đúng dấu thanh.","I can hear and find the right tone mark."]
      ] },
    2: { chang: "hat-mam", mau: "bai-02", mach: ["N0","N1","N2"], tuyChon: ["N3","N5"], thamChieu: ["B2.3","B2.4","A"],
      lamDuoc: [
        ["Mình nghe và chạm đúng phụ âm ghép.","I can hear and tap the right consonant cluster."],
        ["Mình nói được câu “Đây là …”.","I can say {“Đây là …”} (This is …)."]
      ] },
    3: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm b, c.","I can blend syllables with the sounds {b} and {c}.","Mình ghép được tiếng có âm bờ, âm cờ."],
        ["Mình đọc được từ và câu có b, c.","I can read words and sentences with {b} and {c}.","Mình đọc được từ và câu có âm bờ, âm cờ."],
        ["Mình tô và viết được b, c.","I can trace and spell {b} and {c}.","Mình tô và viết được bờ, cờ."]
      ] },
    4: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm d, đ.","I can blend syllables with the sounds {d} and {đ}.","Mình ghép được tiếng có âm dờ, âm đờ."],
        ["Mình đọc được từ và câu có d, đ.","I can read words and sentences with {d} and {đ}.","Mình đọc được từ và câu có âm dờ, âm đờ."],
        ["Mình viết đúng: d hay đ.","I can spell {d} or {đ} correctly.","Mình viết đúng: dờ hay đờ."]
      ] },
    5: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm k, h.","I can blend syllables with the sounds {k} and {h}.","Mình ghép được tiếng có âm ca, âm hờ."],
        ["Mình đọc được từ và câu có k, h.","I can read words and sentences with {k} and {h}.","Mình đọc được từ và câu có âm ca, âm hờ."],
        ["Mình viết đúng: c hay k.","I can spell {c} or {k} correctly.","Mình viết đúng: cờ hay ca."]
      ] },
    6: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm l, m.","I can blend syllables with the sounds {l} and {m}.","Mình ghép được tiếng có âm lờ, âm mờ."],
        ["Mình đọc được từ và câu có l, m.","I can read words and sentences with {l} and {m}.","Mình đọc được từ và câu có âm lờ, âm mờ."],
        ["Mình tô và viết được l, m.","I can trace and spell {l} and {m}.","Mình tô và viết được lờ, mờ."]
      ] },
    7: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm n, r.","I can blend syllables with the sounds {n} and {r}.","Mình ghép được tiếng có âm nờ, âm rờ."],
        ["Mình đọc được từ và câu có n, r.","I can read words and sentences with {n} and {r}.","Mình đọc được từ và câu có âm nờ, âm rờ."],
        ["Mình viết đúng: l hay n.","I can spell {l} or {n} correctly.","Mình viết đúng: lờ hay nờ."]
      ] },
    8: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm s, t.","I can blend syllables with the sounds {s} and {t}.","Mình ghép được tiếng có âm sờ, âm tờ."],
        ["Mình đọc được từ và câu có s, t.","I can read words and sentences with {s} and {t}.","Mình đọc được từ và câu có âm sờ, âm tờ."],
        ["Mình tô và viết được s, t.","I can trace and spell {s} and {t}.","Mình tô và viết được sờ, tờ."]
      ] },
    9: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.1","B2.2","B2.3","B2.4","B2.5","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm v, x.","I can blend syllables with the sounds {v} and {x}.","Mình ghép được tiếng có âm vờ, âm xờ."],
        ["Mình đọc được từ và câu có v, x.","I can read words and sentences with {v} and {x}.","Mình đọc được từ và câu có âm vờ, âm xờ."],
        ["Mình viết đúng: s hay x.","I can spell {s} or {x} correctly.","Mình viết đúng: sờ hay xờ."]
      ] },
    10: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm ch.","I can blend syllables with the sound {ch}.","Mình ghép được tiếng có âm chờ."],
        ["Mình đọc được từ và câu có ch.","I can read words and sentences with {ch}.","Mình đọc được từ và câu có âm chờ."],
        ["Mình tô và viết được ch.","I can trace and spell {ch}.","Mình tô và viết được chờ."]
      ] },
    11: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm kh.","I can blend syllables with the sound {kh}.","Mình ghép được tiếng có âm khờ."],
        ["Mình đọc được từ và câu có kh.","I can read words and sentences with {kh}.","Mình đọc được từ và câu có âm khờ."],
        ["Mình viết đúng: ch hay kh.","I can spell {ch} or {kh} correctly.","Mình viết đúng: chờ hay khờ."]
      ] },
    12: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm gi.","I can blend syllables with the sound {gi}.","Mình ghép được tiếng có âm di."],
        ["Mình đọc được từ và câu có gi.","I can read words and sentences with {gi}.","Mình đọc được từ và câu có âm di."],
        ["Mình tô và viết được gi.","I can trace and spell {gi}.","Mình tô và viết được di."]
      ] },
    13: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm g.","I can blend syllables with the sound {g}.","Mình ghép được tiếng có âm gờ."],
        ["Mình đọc được từ và câu có g.","I can read words and sentences with {g}.","Mình đọc được từ và câu có âm gờ."],
        ["Mình viết đúng: g hay gi.","I can spell {g} or {gi} correctly.","Mình viết đúng: gờ hay di."]
      ] },
    14: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm gh.","I can blend syllables with the sound {gh}.","Mình ghép được tiếng có âm gờ kép."],
        ["Mình đọc được từ và câu có gh.","I can read words and sentences with {gh}.","Mình đọc được từ và câu có âm gờ kép."],
        ["Mình viết đúng: g hay gh.","I can spell {g} or {gh} correctly.","Mình viết đúng: gờ hay gờ kép."]
      ] },
    15: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm nh.","I can blend syllables with the sound {nh}.","Mình ghép được tiếng có âm nhờ."],
        ["Mình đọc được từ và câu có nh.","I can read words and sentences with {nh}.","Mình đọc được từ và câu có âm nhờ."],
        ["Mình tô và viết được nh.","I can trace and spell {nh}.","Mình tô và viết được nhờ."]
      ] },
    16: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm ng.","I can blend syllables with the sound {ng}.","Mình ghép được tiếng có âm ngờ."],
        ["Mình đọc được từ và câu có ng.","I can read words and sentences with {ng}.","Mình đọc được từ và câu có âm ngờ."],
        ["Mình tô và viết được ng.","I can trace and spell {ng}.","Mình tô và viết được ngờ."]
      ] },
    17: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm ngh.","I can blend syllables with the sound {ngh}.","Mình ghép được tiếng có âm ngờ kép."],
        ["Mình đọc được từ và câu có ngh.","I can read words and sentences with {ngh}.","Mình đọc được từ và câu có âm ngờ kép."],
        ["Mình viết đúng: ng hay ngh.","I can spell {ng} or {ngh} correctly.","Mình viết đúng: ngờ hay ngờ kép."]
      ] },
    18: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm tr.","I can blend syllables with the sound {tr}.","Mình ghép được tiếng có âm trờ."],
        ["Mình đọc được từ và câu có tr.","I can read words and sentences with {tr}.","Mình đọc được từ và câu có âm trờ."],
        ["Mình viết đúng: ch hay tr.","I can spell {ch} or {tr} correctly.","Mình viết đúng: chờ hay trờ."]
      ] },
    19: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm th.","I can blend syllables with the sound {th}.","Mình ghép được tiếng có âm thờ."],
        ["Mình đọc được từ và câu có th.","I can read words and sentences with {th}.","Mình đọc được từ và câu có âm thờ."],
        ["Mình viết đúng: t hay th.","I can spell {t} or {th} correctly.","Mình viết đúng: tờ hay thờ."]
      ] },
    20: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm ph.","I can blend syllables with the sound {ph}.","Mình ghép được tiếng có âm phờ."],
        ["Mình đọc được từ và câu có ph.","I can read words and sentences with {ph}.","Mình đọc được từ và câu có âm phờ."],
        ["Mình tô và viết được ph.","I can trace and spell {ph}.","Mình tô và viết được phờ."]
      ] },
    21: { chang: "hat-mam", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.3","B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có âm qu.","I can blend syllables with the sound {qu}.","Mình ghép được tiếng có âm quờ."],
        ["Mình đọc được từ và câu có qu.","I can read words and sentences with {qu}.","Mình đọc được từ và câu có âm quờ."],
        ["Mình viết đúng: c hay qu.","I can spell {c} or {qu} correctly.","Mình viết đúng: cờ hay quờ."]
      ] },
    22: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ia.","I can blend syllables with the rhyme {ia}."],
        ["Mình đọc được từ và câu có ia.","I can read words and sentences with {ia}."],
        ["Mình tô và viết được ia.","I can trace and spell {ia}."]
      ] },
    23: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ua, ưa.","I can blend syllables with the rhymes {ua} and {ưa}."],
        ["Mình đọc được từ và câu có ua, ưa.","I can read words and sentences with {ua} and {ưa}."],
        ["Mình tô và viết được ua, ưa.","I can trace and spell {ua} and {ưa}."]
      ] },
    24: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần an, ăn, ân.","I can blend syllables with the rhymes {an}, {ăn} and {ân}."],
        ["Mình đọc được từ và câu có an, ăn, ân.","I can read words and sentences with {an}, {ăn} and {ân}."],
        ["Mình tô và viết được an, ăn, ân.","I can trace and spell {an}, {ăn} and {ân}."]
      ] },
    25: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần on, ôn, ơn.","I can blend syllables with the rhymes {on}, {ôn} and {ơn}."],
        ["Mình đọc được từ và câu có on, ôn, ơn.","I can read words and sentences with {on}, {ôn} and {ơn}."],
        ["Mình tô và viết được on, ôn, ơn.","I can trace and spell {on}, {ôn} and {ơn}."]
      ] },
    26: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần en, ên, in, un.","I can blend syllables with the rhymes {en}, {ên}, {in} and {un}."],
        ["Mình đọc được từ và câu có en, ên, in, un.","I can read words and sentences with {en}, {ên}, {in} and {un}."],
        ["Mình tô và viết được en, ên, in, un.","I can trace and spell {en}, {ên}, {in} and {un}."]
      ] },
    27: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần am, ăm, âm.","I can blend syllables with the rhymes {am}, {ăm} and {âm}."],
        ["Mình đọc được từ và câu có am, ăm, âm.","I can read words and sentences with {am}, {ăm} and {âm}."],
        ["Mình tô và viết được am, ăm, âm.","I can trace and spell {am}, {ăm} and {âm}."]
      ] },
    28: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần om, ôm, ơm.","I can blend syllables with the rhymes {om}, {ôm} and {ơm}."],
        ["Mình đọc được từ và câu có om, ôm, ơm.","I can read words and sentences with {om}, {ôm} and {ơm}."],
        ["Mình tô và viết được om, ôm, ơm.","I can trace and spell {om}, {ôm} and {ơm}."]
      ] },
    29: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần em, êm, im, um.","I can blend syllables with the rhymes {em}, {êm}, {im} and {um}."],
        ["Mình đọc được từ và câu có em, êm, im, um.","I can read words and sentences with {em}, {êm}, {im} and {um}."],
        ["Mình tô và viết được em, êm, im, um.","I can trace and spell {em}, {êm}, {im} and {um}."]
      ] },
    30: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ai, ay, ây.","I can blend syllables with the rhymes {ai}, {ay} and {ây}."],
        ["Mình đọc được từ và câu có ai, ay, ây.","I can read words and sentences with {ai}, {ay} and {ây}."],
        ["Mình tô và viết được ai, ay, ây.","I can trace and spell {ai}, {ay} and {ây}."]
      ] },
    31: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần oi, ôi, ơi.","I can blend syllables with the rhymes {oi}, {ôi} and {ơi}."],
        ["Mình đọc được từ và câu có oi, ôi, ơi.","I can read words and sentences with {oi}, {ôi} and {ơi}."],
        ["Mình tô và viết được oi, ôi, ơi.","I can trace and spell {oi}, {ôi} and {ơi}."]
      ] },
    32: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ui, ưi.","I can blend syllables with the rhymes {ui} and {ưi}."],
        ["Mình đọc được từ và câu có ui, ưi.","I can read words and sentences with {ui} and {ưi}."],
        ["Mình tô và viết được ui, ưi.","I can trace and spell {ui} and {ưi}."]
      ] },
    33: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần eo, ao.","I can blend syllables with the rhymes {eo} and {ao}."],
        ["Mình đọc được từ và câu có eo, ao.","I can read words and sentences with {eo} and {ao}."],
        ["Mình tô và viết được eo, ao.","I can trace and spell {eo} and {ao}."]
      ] },
    34: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần au, âu, êu.","I can blend syllables with the rhymes {au}, {âu} and {êu}."],
        ["Mình đọc được từ và câu có au, âu, êu.","I can read words and sentences with {au}, {âu} and {êu}."],
        ["Mình tô và viết được au, âu, êu.","I can trace and spell {au}, {âu} and {êu}."]
      ] },
    35: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần iu, ưu.","I can blend syllables with the rhymes {iu} and {ưu}."],
        ["Mình đọc được từ và câu có iu, ưu.","I can read words and sentences with {iu} and {ưu}."],
        ["Mình tô và viết được iu, ưu.","I can trace and spell {iu} and {ưu}."]
      ] },
    36: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ac, ăc, âc.","I can blend syllables with the rhymes {ac}, {ăc} and {âc}."],
        ["Mình đọc được từ và câu có ac, ăc, âc.","I can read words and sentences with {ac}, {ăc} and {âc}."],
        ["Mình tô và viết được ac, ăc, âc.","I can trace and spell {ac}, {ăc} and {âc}."]
      ] },
    37: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần oc, ôc, uc, ưc.","I can blend syllables with the rhymes {oc}, {ôc}, {uc} and {ưc}."],
        ["Mình đọc được từ và câu có oc, ôc, uc, ưc.","I can read words and sentences with {oc}, {ôc}, {uc} and {ưc}."],
        ["Mình tô và viết được oc, ôc, uc, ưc.","I can trace and spell {oc}, {ôc}, {uc} and {ưc}."]
      ] },
    38: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần at, ăt, ât.","I can blend syllables with the rhymes {at}, {ăt} and {ât}."],
        ["Mình đọc được từ và câu có at, ăt, ât.","I can read words and sentences with {at}, {ăt} and {ât}."],
        ["Mình tô và viết được at, ăt, ât.","I can trace and spell {at}, {ăt} and {ât}."]
      ] },
    39: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ot, ôt, ơt.","I can blend syllables with the rhymes {ot}, {ôt} and {ơt}."],
        ["Mình đọc được từ và câu có ot, ôt, ơt.","I can read words and sentences with {ot}, {ôt} and {ơt}."],
        ["Mình tô và viết được ot, ôt, ơt.","I can trace and spell {ot}, {ôt} and {ơt}."]
      ] },
    40: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần et, êt, it.","I can blend syllables with the rhymes {et}, {êt} and {it}."],
        ["Mình đọc được từ và câu có et, êt, it.","I can read words and sentences with {et}, {êt} and {it}."],
        ["Mình tô và viết được et, êt, it.","I can trace and spell {et}, {êt} and {it}."]
      ] },
    41: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ut, ưt.","I can blend syllables with the rhymes {ut} and {ưt}."],
        ["Mình đọc được từ và câu có ut, ưt.","I can read words and sentences with {ut} and {ưt}."],
        ["Mình tô và viết được ut, ưt.","I can trace and spell {ut} and {ưt}."]
      ] },
    42: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ap, ăp, âp.","I can blend syllables with the rhymes {ap}, {ăp} and {âp}."],
        ["Mình đọc được từ và câu có ap, ăp, âp.","I can read words and sentences with {ap}, {ăp} and {âp}."],
        ["Mình tô và viết được ap, ăp, âp.","I can trace and spell {ap}, {ăp} and {âp}."]
      ] },
    43: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần op, ôp, ơp.","I can blend syllables with the rhymes {op}, {ôp} and {ơp}."],
        ["Mình đọc được từ và câu có op, ôp, ơp.","I can read words and sentences with {op}, {ôp} and {ơp}."],
        ["Mình tô và viết được op, ôp, ơp.","I can trace and spell {op}, {ôp} and {ơp}."]
      ] },
    44: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ep, êp, ip, up.","I can blend syllables with the rhymes {ep}, {êp}, {ip} and {up}."],
        ["Mình đọc được từ và câu có ep, êp, ip, up.","I can read words and sentences with {ep}, {êp}, {ip} and {up}."],
        ["Mình tô và viết được ep, êp, ip, up.","I can trace and spell {ep}, {êp}, {ip} and {up}."]
      ] },
    45: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần anh, ênh, inh.","I can blend syllables with the rhymes {anh}, {ênh} and {inh}."],
        ["Mình đọc được từ và câu có anh, ênh, inh.","I can read words and sentences with {anh}, {ênh} and {inh}."],
        ["Mình tô và viết được anh, ênh, inh.","I can trace and spell {anh}, {ênh} and {inh}."]
      ] },
    46: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ach, êch, ich.","I can blend syllables with the rhymes {ach}, {êch} and {ich}."],
        ["Mình đọc được từ và câu có ach, êch, ich.","I can read words and sentences with {ach}, {êch} and {ich}."],
        ["Mình tô và viết được ach, êch, ich.","I can trace and spell {ach}, {êch} and {ich}."]
      ] },
    47: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ang, ăng, âng.","I can blend syllables with the rhymes {ang}, {ăng} and {âng}."],
        ["Mình đọc được từ và câu có ang, ăng, âng.","I can read words and sentences with {ang}, {ăng} and {âng}."],
        ["Mình tô và viết được ang, ăng, âng.","I can trace and spell {ang}, {ăng} and {âng}."]
      ] },
    48: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ong, ông, ung, ưng.","I can blend syllables with the rhymes {ong}, {ông}, {ung} and {ưng}."],
        ["Mình đọc được từ và câu có ong, ông, ung, ưng.","I can read words and sentences with {ong}, {ông}, {ung} and {ưng}."],
        ["Mình tô và viết được ong, ông, ung, ưng.","I can trace and spell {ong}, {ông}, {ung} and {ưng}."]
      ] },
    49: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần iên, iêc, iêp.","I can blend syllables with the rhymes {iên}, {iêc} and {iêp}."],
        ["Mình đọc được từ và câu có iên, iêc, iêp.","I can read words and sentences with {iên}, {iêc} and {iêp}."],
        ["Mình tô và viết được iên, iêc, iêp.","I can trace and spell {iên}, {iêc} and {iêp}."]
      ] },
    50: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần iêng, iêm, yên.","I can blend syllables with the rhymes {iêng}, {iêm} and {yên}."],
        ["Mình đọc được từ và câu có iêng, iêm, yên.","I can read words and sentences with {iêng}, {iêm} and {yên}."],
        ["Mình tô và viết được iêng, iêm, yên.","I can trace and spell {iêng}, {iêm} and {yên}."]
      ] },
    51: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần iêu, yêu, iêt.","I can blend syllables with the rhymes {iêu}, {yêu} and {iêt}."],
        ["Mình đọc được từ và câu có iêu, yêu, iêt.","I can read words and sentences with {iêu}, {yêu} and {iêt}."],
        ["Mình tô và viết được iêu, yêu, iêt.","I can trace and spell {iêu}, {yêu} and {iêt}."]
      ] },
    52: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần uôi, uôm.","I can blend syllables with the rhymes {uôi} and {uôm}."],
        ["Mình đọc được từ và câu có uôi, uôm.","I can read words and sentences with {uôi} and {uôm}."],
        ["Mình tô và viết được uôi, uôm.","I can trace and spell {uôi} and {uôm}."]
      ] },
    53: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần uôc, uôt.","I can blend syllables with the rhymes {uôc} and {uôt}."],
        ["Mình đọc được từ và câu có uôc, uôt.","I can read words and sentences with {uôc} and {uôt}."],
        ["Mình tô và viết được uôc, uôt.","I can trace and spell {uôc} and {uôt}."]
      ] },
    54: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần uôn, uông.","I can blend syllables with the rhymes {uôn} and {uông}."],
        ["Mình đọc được từ và câu có uôn, uông.","I can read words and sentences with {uôn} and {uông}."],
        ["Mình tô và viết được uôn, uông.","I can trace and spell {uôn} and {uông}."]
      ] },
    55: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ươi, ươu.","I can blend syllables with the rhymes {ươi} and {ươu}."],
        ["Mình đọc được từ và câu có ươi, ươu.","I can read words and sentences with {ươi} and {ươu}."],
        ["Mình tô và viết được ươi, ươu.","I can trace and spell {ươi} and {ươu}."]
      ] },
    56: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ươc, ươt.","I can blend syllables with the rhymes {ươc} and {ươt}."],
        ["Mình đọc được từ và câu có ươc, ươt.","I can read words and sentences with {ươc} and {ươt}."],
        ["Mình tô và viết được ươc, ươt.","I can trace and spell {ươc} and {ươt}."]
      ] },
    57: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ươm, ươp.","I can blend syllables with the rhymes {ươm} and {ươp}."],
        ["Mình đọc được từ và câu có ươm, ươp.","I can read words and sentences with {ươm} and {ươp}."],
        ["Mình tô và viết được ươm, ươp.","I can trace and spell {ươm} and {ươp}."]
      ] },
    58: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần ươn, ương.","I can blend syllables with the rhymes {ươn} and {ương}."],
        ["Mình đọc được từ và câu có ươn, ương.","I can read words and sentences with {ươn} and {ương}."],
        ["Mình tô và viết được ươn, ương.","I can trace and spell {ươn} and {ương}."]
      ] },
    59: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần oa, oe.","I can blend syllables with the rhymes {oa} and {oe}."],
        ["Mình đọc được từ và câu có oa, oe.","I can read words and sentences with {oa} and {oe}."],
        ["Mình tô và viết được oa, oe.","I can trace and spell {oa} and {oe}."]
      ] },
    60: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần oan, oăn, oat, oăt.","I can blend syllables with the rhymes {oan}, {oăn}, {oat} and {oăt}."],
        ["Mình đọc được từ và câu có oan, oăn, oat, oăt.","I can read words and sentences with {oan}, {oăn}, {oat} and {oăt}."],
        ["Mình tô và viết được oan, oăn, oat, oăt.","I can trace and spell {oan}, {oăn}, {oat} and {oăt}."]
      ] },
    61: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần oai, uê, uy.","I can blend syllables with the rhymes {oai}, {uê} and {uy}."],
        ["Mình đọc được từ và câu có oai, uê, uy.","I can read words and sentences with {oai}, {uê} and {uy}."],
        ["Mình tô và viết được oai, uê, uy.","I can trace and spell {oai}, {uê} and {uy}."]
      ] },
    62: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần uân, uât.","I can blend syllables with the rhymes {uân} and {uât}."],
        ["Mình đọc được từ và câu có uân, uât.","I can read words and sentences with {uân} and {uât}."],
        ["Mình tô và viết được uân, uât.","I can trace and spell {uân} and {uât}."]
      ] },
    63: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần uyên, uyêt.","I can blend syllables with the rhymes {uyên} and {uyêt}."],
        ["Mình đọc được từ và câu có uyên, uyêt.","I can read words and sentences with {uyên} and {uyêt}."],
        ["Mình tô và viết được uyên, uyêt.","I can trace and spell {uyên} and {uyêt}."]
      ] },
    64: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần uây, oang, uyt.","I can blend syllables with the rhymes {uây}, {oang} and {uyt}."],
        ["Mình đọc được từ và câu có uây, oang, uyt.","I can read words and sentences with {uây}, {oang} and {uyt}."],
        ["Mình tô và viết được uây, oang, uyt.","I can trace and spell {uây}, {oang} and {uyt}."]
      ] },
    65: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần oăng, oac, oach.","I can blend syllables with the rhymes {oăng}, {oac} and {oach}."],
        ["Mình đọc được từ và câu có oăng, oac, oach.","I can read words and sentences with {oăng}, {oac} and {oach}."],
        ["Mình tô và viết được oăng, oac, oach.","I can trace and spell {oăng}, {oac} and {oach}."]
      ] },
    66: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần uya, uyp, uynh, uych, uyu.","I can blend syllables with the rhymes {uya}, {uyp}, {uynh}, {uych} and {uyu}."],
        ["Mình đọc được từ và câu có uya, uyp, uynh, uych, uyu.","I can read words and sentences with {uya}, {uyp}, {uynh}, {uych} and {uyu}."],
        ["Mình tô và viết được uya, uyp, uynh, uych, uyu.","I can trace and spell {uya}, {uyp}, {uynh}, {uych} and {uyu}."]
      ] },
    67: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần oong, yêm, oay.","I can blend syllables with the rhymes {oong}, {yêm} and {oay}."],
        ["Mình đọc được từ và câu có oong, yêm, oay.","I can read words and sentences with {oong}, {yêm} and {oay}."],
        ["Mình tô và viết được oong, yêm, oay.","I can trace and spell {oong}, {yêm} and {oay}."]
      ] },
    68: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần eng, oanh.","I can blend syllables with the rhymes {eng} and {oanh}."],
        ["Mình đọc được từ và câu có eng, oanh.","I can read words and sentences with {eng} and {oanh}."],
        ["Mình tô và viết được eng, oanh.","I can trace and spell {eng} and {oanh}."]
      ] },
    69: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần yêt, yêng, oen, oao.","I can blend syllables with the rhymes {yêt}, {yêng}, {oen} and {oao}."],
        ["Mình đọc được từ và câu có yêt, yêng, oen, oao.","I can read words and sentences with {yêt}, {yêng}, {oen} and {oao}."],
        ["Mình tô và viết được yêt, yêng, oen, oao.","I can trace and spell {yêt}, {yêng}, {oen} and {oao}."]
      ] },
    70: { chang: "cay-non", mau: "bo-am", mach: ["N0","N1","N2","N3","N4"], tuyChon: ["N5"], thamChieu: ["B2.4","B2.5","B2.6","C"],
      lamDuoc: [
        ["Mình ghép được tiếng có vần oet, uênh, ooc.","I can blend syllables with the rhymes {oet}, {uênh} and {ooc}."],
        ["Mình đọc được từ và câu có oet, uênh, ooc.","I can read words and sentences with {oet}, {uênh} and {ooc}."],
        ["Mình tô và viết được oet, uênh, ooc.","I can trace and spell {oet}, {uênh} and {ooc}."]
      ] },
    71: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      lamDuoc: [
        ["Mình đọc được bài “Gia đình của em”.","I can read the text {“Gia đình của em”}."],
        ["Mình xếp các sự việc theo đúng thứ tự.","I can put the events in the right order."],
        ["Mình đặt được câu theo mẫu “Ai là gì?”.","I can make sentences like {“Ai là gì?”}."]
      ] },
    72: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      lamDuoc: [
        ["Mình đọc được bài “Con cáo và chùm nho”.","I can read the text {“Con cáo và chùm nho”}."],
        ["Mình xếp các sự việc theo đúng thứ tự.","I can put the events in the right order."],
        ["Mình đặt được câu theo mẫu “Vì… nên…”.","I can make sentences like {“Vì… nên…”}."]
      ] },
    73: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      lamDuoc: [
        ["Mình đọc được bài “Con quạ khôn ngoan”.","I can read the text {“Con quạ khôn ngoan”}."],
        ["Mình xếp các sự việc theo đúng thứ tự.","I can put the events in the right order."],
        ["Mình đặt được câu theo mẫu “Nguyên nhân – nên – kết quả”.","I can make sentences like {“Nguyên nhân – nên – kết quả”}."]
      ] },
    74: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      lamDuoc: [
        ["Mình đọc được bài “Quà của bố”.","I can read the text {“Quà của bố”}."],
        ["Mình xếp các sự việc theo đúng thứ tự.","I can put the events in the right order."],
        ["Mình đặt được câu theo mẫu “Ai là gì? · Ai làm gì?”.","I can make sentences like {“Ai là gì? · Ai làm gì?”}."]
      ] },
    75: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      lamDuoc: [
        ["Mình đọc được bài “Em lớn lên rồi”.","I can read the text {“Em lớn lên rồi”}."],
        ["Mình xếp các sự việc theo đúng thứ tự.","I can put the events in the right order."],
        ["Mình đặt được câu theo mẫu “Ai làm gì?”.","I can make sentences like {“Ai làm gì?”}."]
      ] },
    76: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      lamDuoc: [
        ["Mình đọc được bài “Giàn mướp”.","I can read the text {“Giàn mướp”}."],
        ["Mình xếp các sự việc theo đúng thứ tự.","I can put the events in the right order."],
        ["Mình đặt được câu theo mẫu “Cái gì thế nào?”.","I can make sentences like {“Cái gì thế nào?”}."]
      ] },
    77: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      lamDuoc: [
        ["Mình đọc được bài “Hoa giấy”.","I can read the text {“Hoa giấy”}."],
        ["Mình xếp các sự việc theo đúng thứ tự.","I can put the events in the right order."],
        ["Mình đặt được câu theo mẫu “So sánh: … như …”.","I can make sentences like {“So sánh: … như …”}."]
      ] },
    78: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      lamDuoc: [
        ["Mình đọc được bài “Bàn tay cô giáo”.","I can read the text {“Bàn tay cô giáo”}."],
        ["Mình xếp các sự việc theo đúng thứ tự.","I can put the events in the right order."],
        ["Mình đặt được câu theo mẫu “Ai (cái gì) thế nào?”.","I can make sentences like {“Ai (cái gì) thế nào?”}."]
      ] },
    79: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      lamDuoc: [
        ["Mình đọc được bài “Em về ngôi trường em”.","I can read the text {“Em về ngôi trường em”}."],
        ["Mình xếp các sự việc theo đúng thứ tự.","I can put the events in the right order."],
        ["Mình đặt được câu theo mẫu “Ai (cái gì) thế nào?”.","I can make sentences like {“Ai (cái gì) thế nào?”}."]
      ] },
    80: { chang: "cay-lon", mau: "bo-doc", mach: ["N1","N3","N4","N5"], tuyChon: [], thamChieu: ["B2.7","B2.8","C","D","A"],
      lamDuoc: [
        ["Mình đọc được bài “Về quê – Ngôi nhà của bà”.","I can read the text {“Về quê – Ngôi nhà của bà”}."],
        ["Mình xếp các sự việc theo đúng thứ tự.","I can put the events in the right order."],
        ["Mình đặt được câu theo mẫu “Câu tả cảnh: … có …”.","I can make sentences like {“Câu tả cảnh: … có …”}."]
      ] }
  }
};
