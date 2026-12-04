/* =====================================================================
   NGHE – NÓI LẠI (đợt F, CVCEC đồng ý 03-12-2026) – bước luyện mạch Nói (N2) trong vòng học, KHÔNG dùng micro
   Từ đợt H (04-12-2026): nghe cả bộ từ rồi đọc cả bộ từ (chung/doc-ca-doan.js) – mặc định "Tự đọc to"; chỉ ghi âm
   (trong bộ nhớ, không lưu, không gửi) khi bộ mẫu cho micro. Không dùng nhận dạng giọng nói, không tính điểm Nói
   (máy không chấm được): bước này nằm trong GAME_BUOC (chung/dong-co.js), không có trong GAME_ORDER, nên không tính vào
   soTroChoi, không gọi TTV.ghiKetQua, không tính sao. Mặt cười đã chọn chỉ giữ trong trang (không lưu localStorage).

   NgheNoi.tao(cfg) trả về một trò (đặt vào GAMES.gN rồi GAME_BUOC.push({ id: 'gN', sau: 'g3' })):
     cfg.muc   () => [{ chu, clip, tranh }]   chu: chữ hiện (lang="vi"); clip: mã câu Trâu Con đọc ('w:…', 'k:…'); tranh: SVG (tuỳ)
     cfg.desc / cfg.en.desc                   mô tả trên thẻ ở trang chính (không bắt buộc)
   Nghe mẫu và nghe chậm phát qua Speech.say (tệp giọng của trường nếu có, chưa có thì giọng máy qua bộ mẫu – TTV.giong).
   ===================================================================== */
const NN_PHRASES = {
  'nn-intro': 'Các bạn nghe mẫu, rồi nói theo nhé!',
  'nn-luot': 'Đến lượt các bạn nói!'
};
const NN_PHRASES_EN = {
  'nn-intro': 'Listen to the model, then say it!',
  'nn-luot': 'Your turn to say it!'
};

const NgheNoi = (() => {
  function tao(cfg) {
    Object.assign(PHRASES, NN_PHRASES); Object.assign(PHRASES_EN, NN_PHRASES_EN);
    if (typeof ICONS !== 'undefined') ICONS.nnNoi = ICON;
    const desc = cfg.desc || 'Nghe mẫu, nghe chậm, tự nói theo rồi chọn mặt cười. Không dùng micro.';
    const descEn = (cfg.en && cfg.en.desc) || 'Listen to the model, listen slowly, say it yourself, then pick a face. No microphone.';
    return {
      num: 0, nhan: ['Nghe – nói lại', 'Listen and say'], title: 'Nói theo Trâu Con', icon: 'nnNoi', desc,
      levels: [], chain: false, buoc: true,
      en: { title: 'Say it with Trâu Con', desc: descEn, levels: [] },
      // Đợt H (CVCEC 04-12-2026): không nói từng từ một nữa – nghe CẢ BỘ TỪ (từ đang đọc sáng lên), rồi đọc CẢ BỘ TỪ
      // (chung/doc-ca-doan.js: mặc định "Tự đọc to"; ghi âm trong bộ nhớ chỉ khi bộ mẫu cho micro). Vẫn chạm một từ để nghe chậm.
      start() {
        const L = cfg.muc();
        const the = L.map(m => h('button', { class: 'nn-the', type: 'button', onclick: e => { App.unlockAudio(); bounce(e.currentTarget, 'speaking', 1800); Speech.say([m.clip], { cham: true }); } },
          m.tranh ? h('span', { class: 'nn-tranh', html: m.tranh }) : null,
          h('span', { class: 'nn-chu' + (Array.from(m.chu).length > 14 ? ' dai' : ''), lang: 'vi' }, m.chu)));
        const thanh = DocCaDoan.tao({ dong: the, ids: L.map(m => m.clip), ten: ['bộ từ', 'set of words'], ma: '-tu',
          xong: () => UI.finish(L.length, ['Các bạn đã nghe và đọc cả ' + L.length + ' từ.', 'You listened to and read all ' + L.length + ' words.']) });
        UI.stage.replaceChildren(h('div', { class: 'nn' },
          h('div', { class: 'nn-bo' }, the),
          h('p', { class: 'nn-hoi' }, ui('Chạm vào một từ để nghe chậm.', 'Tap a word to hear it slowly.')),
          thanh));
        UI.progress('');
      }
    };
  }
  const ICON = SV(`<circle cx="34" cy="50" r="22" fill="#F6E3BC"/><path d="M24 46 h4 M40 46 h4" stroke-width="4"/><path d="M26 58 C30 64 38 64 42 58" stroke-width="3.5"/><path d="M62 34 C70 40 70 60 62 66 M72 26 C84 36 84 64 72 74" stroke="#D9573F" stroke-width="4"/>`);
  return { tao, ICON };
})();
