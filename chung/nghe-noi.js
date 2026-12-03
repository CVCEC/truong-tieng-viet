/* =====================================================================
   NGHE – NÓI LẠI (đợt F, CVCEC đồng ý 03-12-2026) – bước luyện mạch Nói (N2) trong vòng học, KHÔNG dùng micro
   Giống phần "tự luyện không micro" của Luyện nói ở cổng (luyen-noi/luyen-cau.js): nghe mẫu → nói theo → nghe chậm →
   tự chọn mặt cười 😀 🙂 😐. Không ghi âm, không gửi gì đi, không dùng nhận dạng giọng nói, không tính điểm Nói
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
  const MAT = [['de', '😀', 'Dễ', 'Easy'], ['vua', '🙂', 'Tạm được', 'Okay'], ['kho', '😐', 'Còn khó', 'Still hard']];
  const PHAN_HOI = {
    de: ['Tuyệt quá! Các bạn nói rất tự tin.', 'Wonderful! You said it with confidence.'],
    vua: ['Tốt lắm! Nghe mẫu chậm thêm một lần rồi nói lại nhé.', 'Good! Listen slowly once more, then say it again.'],
    kho: ['Không sao đâu! Mình nghe mẫu chậm, nói từng tiếng một, rồi thử lại nhé.', 'That\'s okay! Listen slowly, say it one syllable at a time, then try again.']
  };
  const nut = (cls, vi, en, fn) => h('button', { class: cls, type: 'button', onclick: e => { App.unlockAudio(); fn(e); } }, ui(vi, en));

  function tao(cfg) {
    Object.assign(PHRASES, NN_PHRASES); Object.assign(PHRASES_EN, NN_PHRASES_EN);
    if (typeof ICONS !== 'undefined') ICONS.nnNoi = ICON;
    const desc = cfg.desc || 'Nghe mẫu, nghe chậm, tự nói theo rồi chọn mặt cười. Không dùng micro.';
    const descEn = (cfg.en && cfg.en.desc) || 'Listen to the model, listen slowly, say it yourself, then pick a face. No microphone.';
    return {
      num: 0, nhan: ['Nghe – nói lại', 'Listen and say'], title: 'Nói theo Trâu Con', icon: 'nnNoi', desc,
      levels: [], chain: false, buoc: true,
      en: { title: 'Say it with Trâu Con', desc: descEn, levels: [] },
      start() {
        const L = cfg.muc(); const chon = {}; let i = 0;
        const show = () => {
          const my = Runner.seq, m = L[i];
          const nghe = cham => Speech.say([m.clip], { cham });
          const bNghe = nut('btn nn-nghe', '🔊 Nghe mẫu', '🔊 Listen', e => { bounce(e.currentTarget, 'speaking', 1400); nghe(false); });
          const bCham = nut('btn ghost small nn-nghe', '🐢 Nghe chậm', '🐢 Listen slowly', e => { bounce(e.currentTarget, 'speaking', 1800); nghe(true); });
          const ph = h('p', { class: 'nn-phan-hoi', 'aria-live': 'polite', hidden: true });
          const bTiep = nut('btn ghost nn-tiep', i < L.length - 1 ? 'Tiếp ›' : 'Xong ›', i < L.length - 1 ? 'Next ›' : 'Done ›', () => {
            i++; if (i < L.length) show(); else UI.finish(L.length, ['Các bạn đã nghe và nói theo ' + L.length + ' lần.', 'You listened and said ' + L.length + ' items.']);
          });
          const mat = h('div', { class: 'nn-mat', role: 'group', 'aria-label': tt('Các bạn nói được thế nào?', 'How did it go?') },
            MAT.map(([k, bt, vi, en]) => h('button', { class: 'nn-mat-nut', type: 'button', 'aria-pressed': String(chon[i] === k), onclick: e => {
              App.unlockAudio(); chon[i] = k; bounce(e.currentTarget, 'pop-ok');
              e.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
              ph.hidden = false; uiText(ph, PHAN_HOI[k][0], PHAN_HOI[k][1]);
              bTiep.className = 'btn nn-tiep';
            } }, h('span', { class: 'nn-mat-bt', 'aria-hidden': 'true' }, bt), h('span', { class: 'nn-mat-chu' }, tt(vi, en)))));
          UI.stage.replaceChildren(h('div', { class: 'nn' },
            h('div', { class: 'nn-the' },
              m.tranh ? h('div', { class: 'nn-tranh', html: m.tranh }) : null,
              h('p', { class: 'nn-chu' + (Array.from(m.chu).length > 14 ? ' dai' : ''), lang: 'vi' }, m.chu)),
            h('div', { class: 'nn-hang' }, bNghe, bCham),
            h('p', { class: 'nn-hoi' }, ui('Các bạn nói được thế nào?', 'How did it go?')),
            mat, ph,
            h('div', { class: 'nn-hang' }, bTiep),
            h('p', { class: 'nn-ghi-chu' }, ui('Không ghi âm, không gửi đi.', 'Nothing is recorded or sent.')),
            dotsRow(L.length, i)));
          UI.progress((i + 1) + ' / ' + L.length);
          UI.guide(i === 0 ? ['s:nn-intro', m.clip] : [m.clip], { show: ['s:nn-intro'] })
            .then(() => { if (my === Runner.seq) later(() => { if (my === Runner.seq) { hienLoi($('#guideText'), ['s:nn-luot']); Speech.say(['s:nn-luot']); } }, 300); });
        };
        show();
      }
    };
  }
  const ICON = SV(`<circle cx="34" cy="50" r="22" fill="#F6E3BC"/><path d="M24 46 h4 M40 46 h4" stroke-width="4"/><path d="M26 58 C30 64 38 64 42 58" stroke-width="3.5"/><path d="M62 34 C70 40 70 60 62 66 M72 26 C84 36 84 64 72 74" stroke="#D9573F" stroke-width="4"/>`);
  return { tao, ICON };
})();
