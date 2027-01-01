/* =====================================================================
   VÒNG HỌC 5 BƯỚC – chặng ngắn 3–5 phút (CVCEC duyệt 29-11-2026; dùng cho Bài 1 chia chặng từ 03-12-2026)
   1. Nghe câu mục tiêu "Hôm nay mình học: …" (nút loa; CVCEC 04-12-2026 bỏ "Mình làm được…") và làm quen các chữ của chặng (chạm để nghe)
   2. Xem mẫu: hình động khoảng 2 giây (loa → ngón tay chạm đúng → thẻ xanh)
   3. Chơi 5 lượt: nghe, chạm đúng. "Đúng rồi!" / "Thử lại nhé!" + gợi ý theo loại lỗi; sai 2 lần thì nháy sáng đáp án
   4. Sao 0–3 theo số lượt đúng ngay lần đầu (5/5 → 3 · 4/5 → 2 · 1–3/5 → 1 · 0 → 0, Trâu Con động viên)
   5. Đạt ≥ 80% → "Chặng tiếp ›"; dưới 80% → nút chính "Ôn lại" (vẫn đi tiếp được) – xem UI.finish trong dong-co.js
   Ghi kết quả: UI.finish gọi TTV.ghiKetQua (hoatDong = mã trò, diem = số lượt đúng ngay, diemToiDa = số lượt).

   VongHoc.tao(cfg) trả về một trò chơi (đặt vào GAMES.gN):
     cfg.nhan    ['Chặng 1a', 'Stage 1a']          cfg.title / cfg.en.title / cfg.desc / cfg.en.desc / cfg.icon
     cfg.mucTieu ['Hôm nay mình học: …', 'Today’s lesson: …'] (câu tiếng Việt là câu Trâu Con đọc – mã 's:vh-mt-<ma>')
     cfg.ma      mã ngắn của chặng (vd. '1a') để đặt mã câu nói
     cfg.lamQuen [mục] – các mục chạm để nghe ở bước 1     cfg.luot = () => [{ dung, chon: [mục…] }, …]
     cfg.nhanMuc(mục) → chữ hiện trên thẻ   cfg.ngheMuc(mục) → mã câu nói (vd. 'l:a', 'w:lá')
     cfg.loi(chọn, đúng) → mã lời gợi ý theo loại lỗi (vd. 's:vh-dau-phu') hoặc null
   ===================================================================== */
// Lời thoại chỉ thêm vào bài có chặng (gọi trong VongHoc.tao), để AM-THANH.md của bài khác không có câu thừa
const VH_PHRASES = {
  'vh-xem': 'Các bạn xem mình làm mẫu nhé!',
  'vh-choi': 'Đến lượt các bạn! Các bạn nghe rồi chạm nhé!',
  'vh-nghe-lai': 'Các bạn nghe lại thật kỹ nhé!',
  'vh-dau-phu': 'Các bạn nhìn kỹ dấu trên đầu chữ nhé!',
  'vh-nhin-ky': 'Hai chữ này trông giống nhau, các bạn nhìn kỹ nhé!',
  'vh-d-dd': 'Chữ đờ có thêm một nét ngang các bạn nhé!',
  'vh-sac-huyen': 'Dấu sắc đi lên, dấu huyền đi xuống các bạn nhé!',
  'vh-hoi-nga': 'Dấu hỏi như cái móc câu, dấu ngã như làn sóng các bạn nhé!',
  'vh-nang': 'Dấu nặng là một chấm nhỏ ở dưới chữ các bạn nhé!',
  'vh-ngang': 'Thanh ngang thì không có dấu các bạn nhé!'
};
const VH_PHRASES_EN = {
  'vh-xem': 'Watch me first!',
  'vh-choi': 'Your turn! Listen, then tap.',
  'vh-nghe-lai': 'Listen again carefully!',
  'vh-dau-phu': 'Look closely at the mark on top of the letter!',
  'vh-nhin-ky': 'These two letters look alike. Look closely!',
  'vh-d-dd': 'The letter đ has an extra line across it!',
  'vh-sac-huyen': 'The sắc mark goes up, the huyền mark goes down!',
  'vh-hoi-nga': 'The hỏi mark is like a fish hook, the ngã mark is like a wave!',
  'vh-nang': 'The nặng mark is a small dot under the letter!',
  'vh-ngang': 'The level tone has no mark!'
};

const VongHoc = (() => {
  const BUOC = [['Mục tiêu', 'Goal'], ['Xem mẫu', 'Watch'], ['Chơi', 'Play'], ['Sao', 'Stars']];
  const thanhBuoc = k => h('ol', { class: 'vh-buoc', 'aria-label': tt('Các bước', 'Steps') },
    BUOC.map((b, i) => h('li', { class: i < k ? 'xong' : i === k ? 'dang' : '', 'aria-current': i === k ? 'step' : null }, h('span', { class: 'vh-so', 'aria-hidden': 'true' }, i < k ? '✓' : String(i + 1)), h('span', { class: 'vh-ten' }, pickL(b)))));
  const loa = (nghe, nhan) => h('button', { class: 'vh-loa', type: 'button', 'aria-label': nhan, html: SPEAKER, onclick: e => { App.unlockAudio(); bounce(e.currentTarget, 'speaking', 1400); nghe(); } });
  const nutTiep = (vi, en, fn) => h('button', { class: 'btn vh-tiep', type: 'button', onclick: () => { App.unlockAudio(); fn(); } }, ui(vi, en));

  function tao(cfg) {
    Object.assign(PHRASES, VH_PHRASES); Object.assign(PHRASES_EN, VH_PHRASES_EN);
    const ma = cfg.ma, mtId = 's:vh-mt-' + ma;
    PHRASES['vh-mt-' + ma] = cfg.mucTieu[0]; CLIPS[mtId] = cfg.mucTieu[0];
    PHRASES_EN['vh-mt-' + ma] = cfg.mucTieu[1];
    const the = (muc, cls) => h('button', { class: 'vh-the ' + (cls || ''), type: 'button', lang: 'vi' }, cfg.nhanMuc(muc));

    /* Bước 1: câu mục tiêu + làm quen */
    function mucTieu() {
      const ds = cfg.lamQuen.map(m => { const b = the(m, 'nho'); b.addEventListener('click', () => { App.unlockAudio(); bounce(b, 'pop-ok'); Speech.say([cfg.ngheMuc(m)]); }); return b; });
      UI.stage.append(h('div', { class: 'vh' }, thanhBuoc(0),
        h('div', { class: 'vh-the-muc-tieu' },
          loa(() => Speech.say([mtId]), tt('Nghe câu mục tiêu', 'Listen to the goal')),
          h('p', { class: 'vh-muc-tieu', lang: NgonNgu.en ? 'en' : 'vi' }, pickL(cfg.mucTieu))),
        h('div', { class: 'vh-lam-quen' }, ds),
        h('div', { class: 'vh-hang' }, nutTiep('Xem mẫu ›', 'Watch ›', () => Runner.open(Runner.id, 1)))));
      UI.progress('');
      UI.guide([mtId]);
    }

    /* Bước 2: xem mẫu (hình động khoảng 2 giây) */
    function xemMau() {
      const my = Runner.seq;
      const l = cfg.luot()[0];
      const ds = l.chon.slice(0, 3);
      if (!ds.includes(l.dung)) ds[ds.length - 1] = l.dung;
      const k = ds.indexOf(l.dung);
      const tay = h('span', { class: 'vh-tay', 'aria-hidden': 'true', html: '<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M14 4 C14 1 19 1 19 4 V20 C19 17 24 17 24 20 V22 C24 19 29 19 29 22 V24 C29 21 34 21 34 24 V34 C34 42 29 46 22 46 H20 C14 46 11 43 8 38 L3 29 C1 26 5 23 8 26 L14 32 Z" fill="#FFFFFF" stroke="#3A3B3C" stroke-width="2.5" stroke-linejoin="round"/></svg>' });
      const thes = ds.map((m, i) => the(m, i === k ? 'mau-dung' : ''));
      thes.forEach(b => { b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); });
      const san = h('div', { class: 'vh-mau', style: '--vh-k:' + k + ';--vh-n:' + ds.length }, h('span', { class: 'vh-loa-mau', html: SPEAKER, 'aria-hidden': 'true' }), h('div', { class: 'vh-chon' }, thes), tay);
      const lai = h('button', { class: 'btn ghost small', type: 'button', onclick: () => { App.unlockAudio(); Runner.open(Runner.id, 1); } }, ui('Xem lại', 'Watch again'));
      UI.stage.append(h('div', { class: 'vh' }, thanhBuoc(1), san, h('div', { class: 'vh-hang' }, nutTiep('Chơi ›', 'Play ›', () => Runner.open(Runner.id, 2)), lai)));
      UI.progress('');
      UI.guide(['s:vh-xem'], { show: ['s:vh-xem'] }).then(() => { if (my === Runner.seq) { san.classList.add('chay'); later(() => { if (my === Runner.seq) Speech.say([cfg.ngheMuc(l.dung)]); }, 300); later(() => { if (my === Runner.seq) { thes[k].classList.add('right'); Sfx.ok(); } }, 2000); } });
    }

    /* Bước 3: chơi 5 lượt → bước 4–5 (UI.finish) */
    function choi() {
      const L = cfg.luot(); let i = 0, dungNgay = 0;
      const show = () => {
        const my = Runner.seq;
        const l = L[i]; let sai = 0, xong = false;
        const nghe = () => Speech.say([cfg.ngheMuc(l.dung)]);
        const phanHoi = h('p', { class: 'vh-phan-hoi', 'aria-live': 'polite' });
        const thes = l.chon.map(m => {
          const b = the(m, 'choice');
          b.addEventListener('click', () => {
            if (xong) return; App.unlockAudio();
            if (m === l.dung) {
              xong = true; if (!sai) dungNgay++; b.classList.add('right');
              phanHoi.className = 'vh-phan-hoi dung'; uiText(phanHoi, 'Đúng rồi!', 'Correct!');
              // Chỉ khen "Đúng rồi!", không đọc lại chữ vừa chọn; đọc xong mới sang lượt sau (tránh nghe như đề có hai âm)
              sauKhiNoi(UI.ok(b, ['s:ok1']), () => { if (my !== Runner.seq) return; i++; if (i < L.length) show(); else ketThuc(); }, 1600);
            } else {
              sai++;
              const loi = cfg.loi ? cfg.loi(m, l.dung) : null;
              phanHoi.className = 'vh-phan-hoi sai'; phanHoi.replaceChildren(ui('Thử lại nhé', 'Try again'));
              if (loi) { phanHoi.append(' · '); const g = h('span'); hienLoi(g, [loi]); phanHoi.append(g); }
              UI.no(b, ['s:retry1', loi || 's:vh-nghe-lai', cfg.ngheMuc(l.dung)]);
              if (sai >= 2) UI.hint(thes[l.chon.indexOf(l.dung)]);
            }
          });
          return b;
        });
        const dots = h('div', { class: 'dots' }, L.map((_, n) => h('span', { class: 'dot' + (n < i ? ' done' : n === i ? ' cur' : '') })));
        UI.stage.replaceChildren(h('div', { class: 'vh' }, thanhBuoc(2),
          h('div', { class: 'vh-nghe' }, loa(nghe, tt('Nghe lại', 'Listen again'))),
          h('div', { class: 'vh-chon' }, thes), phanHoi, dots));
        UI.progress((i + 1) + ' / ' + L.length);
        UI.guide(i === 0 ? ['s:vh-choi', cfg.ngheMuc(l.dung)] : [cfg.ngheMuc(l.dung)], { show: ['s:vh-choi'] });
      };
      const ketThuc = () => {
        const n = L.length, tile = dungNgay / n;
        const sao = tile >= 1 ? 3 : tile >= 0.8 ? 2 : tile > 0 ? 1 : 0;
        UI.finish(n, [`Đúng ngay ${dungNgay} / ${n} lượt.`, `Right first time: ${dungNgay} / ${n}.`], { sao, diem: dungNgay, dat: tile >= 0.8 });
      };
      show();
    }

    return {
      num: 0, nhan: cfg.nhan, title: cfg.title, icon: cfg.icon, desc: cfg.desc,
      levels: ['Mục tiêu', 'Xem mẫu', 'Chơi'], chain: false, vongHoc: true,
      en: { title: cfg.en.title, desc: cfg.en.desc, levels: ['Goal', 'Watch', 'Play'] },
      start(level) { [mucTieu, xemMau, choi][level](); }
    };
  }

  // Lượt chơi: n mục đích lấy từ ds, mỗi lượt soChon lựa chọn; ưu tiên một chữ "dễ nhầm" (giong) làm lựa chọn sai;
  // tranh(a, b) = true thì hai mục không đứng cùng một lượt (vd. s/x, d/r đọc giống nhau ở giọng miền Bắc)
  function luotNgauNhien(ds, o = {}) {
    const n = o.n || 5, soChon = o.soChon || 3, giong = o.giong || {}, tranh = o.tranh || (() => false);
    const dich = shuffle(ds.slice()).slice(0, n);
    return dich.map(d => {
      const chon = [d];
      const gan = shuffle((giong[d] || []).filter(x => ds.includes(x) && !tranh(x, d)));
      if (gan.length) chon.push(gan[0]);
      for (const x of shuffle(ds.slice())) { if (chon.length >= soChon) break; if (!chon.includes(x) && !chon.some(c => tranh(c, x))) chon.push(x); }
      return { dung: d, chon: shuffle(chon) };
    });
  }
  return { tao, luotNgauNhien };
})();
