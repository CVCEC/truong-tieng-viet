/* =====================================================================
   TIỆN ÍCH CHUNG
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) { if (c == null || c === false) continue; el.append(c.nodeType ? c : document.createTextNode(String(c))); }
  return el;
}
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const later = (fn, ms) => { const t = setTimeout(fn, ms); Runner.timers.push(t); return t; };
// Sang lượt sau chỉ khi lời khen/đáp án đã đọc xong, nghỉ thêm một chút (ít nhất toiThieu ms kể từ lúc bấm), để tiếng cũ
// không dính vào đề mới (rà soát 01-01-2027: "nghe như đọc hai âm một lúc").
const sauKhiNoi = (p, fn, toiThieu = 1200) => {
  const seq = Runner.seq, t0 = Date.now();
  Promise.resolve(p).catch(() => {}).then(() => { if (seq !== Runner.seq) return; later(fn, Math.max(650, toiThieu - (Date.now() - t0))); });
};
const wait = ms => new Promise(r => later(r, ms));
function bounce(el, cls, ms = 1100) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); }
const dotsRow = (n, i) => h('div', { class: 'dots', 'aria-hidden': 'true' }, Array.from({ length: n }, (_, k) => h('span', { class: 'dot' + (k < i ? ' done' : k === i ? ' cur' : '') })));
const Store = {
  get(k, d) { try { const v = localStorage.getItem('ttvce-b' + LESSON.so + '-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ttvce-b' + LESSON.so + '-' + k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } }
};
/* =====================================================================
   SONG NGỮ VI / EN (29-11-2026)
   Ngôn ngữ do bộ mẫu chung quyết định: TTV.ngonNgu() → "vi" | "en"; cổng báo cho góc trong khung, bộ mẫu phát
   sự kiện "ttv-ngon-ngu" trên document. Mã trang chạy trước bộ mẫu (defer) nên lúc đầu đọc khoá "ttv-ngon-ngu"
   của bộ mẫu (chỉ đọc, không ghi, không thêm khoá mới).
   Ở EN: mọi lời hướng dẫn, nút, nhãn là tiếng Anh; chữ bài học (âm, vần, tiếng, từ, câu, thơ, bài đọc) giữ tiếng Việt,
   bọc lang="vi". Giọng Trâu Con vẫn đọc tiếng Việt (tệp ghi âm của trường / giọng máy dự phòng).
   tt(vi, en): chọn chuỗi theo ngôn ngữ lúc vẽ. pickL([vi, en]): như tt, cho dữ liệu dạng mảng.
   ===================================================================== */
const NgonNgu = {
  get ma() {
    try { if (window.TTV && typeof window.TTV.ngonNgu === 'function') return window.TTV.ngonNgu() === 'en' ? 'en' : 'vi'; } catch (e) {}
    try { return localStorage.getItem('ttv-ngon-ngu') === 'en' ? 'en' : 'vi'; } catch (e) { return 'vi'; }
  },
  get en() { return this.ma === 'en'; }
};
const tt = (vi, en) => (NgonNgu.en ? en : vi);
const pickL = x => (Array.isArray(x) ? (NgonNgu.en ? x[1] : x[0]) : x);
// Nhãn giao diện trong vùng chơi (#stage mang lang="vi"): ở EN bọc lang="en"
const ui = (vi, en) => (NgonNgu.en ? h('span', { lang: 'en' }, en) : vi);
const uiText = (el, vi, en) => { el.textContent = tt(vi, en); if (NgonNgu.en) el.lang = 'en'; else el.removeAttribute('lang'); return el; };
// Tên, mô tả, tên vòng của trò chơi: g.en = { title, desc, levels } (không có thì dùng tiếng Việt)
const gx = (g, k) => (NgonNgu.en && g.en && g.en[k] != null && (k !== 'levels' || g.en[k].length === g[k].length) ? g.en[k] : g[k]);
// Phần tĩnh của trang (khung.html): data-en="…" (chữ), data-en-html, data-en-aria-label, data-en-title
function dichTinh(root = document) {
  const en = NgonNgu.en;
  root.querySelectorAll('[data-en]').forEach(el => {
    if (!el.hasAttribute('data-vi')) el.setAttribute('data-vi', el.textContent);
    el.textContent = en ? el.getAttribute('data-en') : el.getAttribute('data-vi');
  });
  root.querySelectorAll('[data-en-html]').forEach(el => {
    if (!el.hasAttribute('data-vi-html')) el.setAttribute('data-vi-html', el.innerHTML);
    el.innerHTML = en ? el.getAttribute('data-en-html') : el.getAttribute('data-vi-html');
  });
  ['aria-label', 'title'].forEach(a => root.querySelectorAll('[data-en-' + a + ']').forEach(el => {
    if (!el.hasAttribute('data-vi-' + a)) el.setAttribute('data-vi-' + a, el.getAttribute(a) || '');
    el.setAttribute(a, en ? el.getAttribute('data-en-' + a) : el.getAttribute('data-vi-' + a));
  }));
}

// Bộ mẫu chung (mau.cvcec.org/v1) tự gán màu góc học theo tên miền. Mở ở tên miền khác (bản xem thử, máy thử)
// thì vẫn lấy màu của góc "baihoc" trong TTV_DANH_SACH. Bộ mẫu nạp kiểu defer nên đã chạy xong trước DOMContentLoaded.
document.addEventListener('DOMContentLoaded', () => {
  const T = window.TTV; if (!T || T.gocHienTai()) return;
  const m = T.goc('baihoc'); if (!m) return;
  const s = document.documentElement.style;
  s.setProperty('--ttv-goc', m.mau); s.setProperty('--ttv-goc-dam', m.mau_dam); s.setProperty('--ttv-goc-nhat', m.mau_nhat);
});


/* =====================================================================
   DỮ LIỆU CHUNG CHO MỌI BÀI — cách đọc chữ cái, phụ âm ghép, thanh, lời thoại chung của Trâu Con
   Mỗi bài khai báo thêm dữ liệu riêng trong bai-NN/bai.js (đối tượng LESSON, PHRASES riêng, GAMES).
   ===================================================================== */
// Đọc theo âm (không đọc tên chữ): bờ, cờ, dờ…; q đọc "quờ" (CVCEC quyết 03-12-2026, khớp TTV.giong.tenChuCai của bộ mẫu).
// Tệp cũ chung/audio/chu-q.mp3 đọc "quy" nên tools/build.mjs không đưa vào manifest (TEP_CAN_THU_LAI) cho tới khi thu lại.
const LETTER_SOUND = { a:'a', ă:'á', â:'ớ', b:'bờ', c:'cờ', d:'dờ', đ:'đờ', e:'e', ê:'ê', g:'gờ', h:'hờ', i:'i', k:'ca', l:'lờ', m:'mờ', n:'nờ', o:'o', ô:'ô', ơ:'ơ', p:'pờ', q:'quờ', r:'rờ', s:'sờ', t:'tờ', u:'u', ư:'ư', v:'vờ', x:'xờ', y:'i dài' };
// Tên đọc của 11 phụ âm ghép
const DIGRAPH_SOUND = { ch:'chờ', gh:'gờ kép', gi:'giờ', kh:'khờ', ng:'ngờ', ngh:'ngờ kép', nh:'nhờ', ph:'phờ', qu:'quờ', th:'thờ', tr:'trờ' };
const TONES = ['ngang', 'sac', 'huyen', 'hoi', 'nga', 'nang'];
const TONE_NAME = { ngang: 'ngang', sac: 'sắc', huyen: 'huyền', hoi: 'hỏi', nga: 'ngã', nang: 'nặng' };

/* Lời thoại chung: Trâu Con luôn xưng "mình", gọi "các bạn". File ghi âm của các câu này dùng chung cho mọi bài (Bài 1–80 Tiếng Việt cơ bản, Bài 81–145 Văn hoá truyền thống, bài ôn tập; chung/audio/). */
const COMMON_PHRASES = {
  'check': 'Xin chào các bạn! Các bạn có nghe thấy mình nói không?',
  'menu': 'Các bạn chọn một trò chơi để bắt đầu nhé!',
  'ok1': 'Đúng rồi!', 'ok2': 'Giỏi quá!', 'ok3': 'Các bạn làm tốt lắm!', 'ok4': 'Tuyệt vời!', 'ok5': 'Chính xác!',
  'retry1': 'Thử lại nhé!', 'retry2': 'Chưa đúng đâu, các bạn thử lại nhé!', 'retry3': 'Không sao đâu, mình cùng thử lại nhé!',
  'finish': 'Hoan hô! Các bạn giỏi quá!',
  'listen': 'Các bạn nghe nhé:',
  'all': 'Các bạn tìm được hết rồi!'
};
const PHRASES = { ...COMMON_PHRASES }; // mỗi bài thêm lời thoại riêng bằng Object.assign(PHRASES, {...})
/* Lời hướng dẫn tiếng Anh (chỉ để HIỆN chữ khi chọn English; giọng Trâu Con vẫn đọc câu tiếng Việt cùng mã).
   Mỗi bộ trò chơi / bài thêm bằng Object.assign(PHRASES_EN, {...}). Câu không có bản EN thì hiện tiếng Việt (lang="vi"). */
const PHRASES_EN = {
  'check': 'Hello! Can you hear me?',
  'menu': 'Choose a game to start!',
  'ok1': 'Correct!', 'ok2': 'Great job!', 'ok3': 'Well done!', 'ok4': 'Wonderful!', 'ok5': 'Exactly right!',
  'retry1': 'Try again!', 'retry2': 'Not quite. Try again!', 'retry3': 'That\'s OK, let\'s try again!',
  'finish': 'Hooray! Great job!',
  'listen': 'Listen:',
  'all': 'You found them all!'
};
const TONE_EN = { ngang: 'level tone (ngang)', sac: 'rising tone (sắc)', huyen: 'falling tone (huyền)', hoi: 'dipping tone (hỏi)', nga: 'broken tone (ngã)', nang: 'heavy tone (nặng)' };
// Lời chào ở EN: "Hello! Today's lesson:" + tên bài tiếng Việt (bọc lang="vi")
const loiChaoEn = () => PHRASES_EN.welcome ? [PHRASES_EN.welcome] : [(LESSON.on ? 'Hello everyone! Today we review: ' : 'Hello everyone! Today\'s lesson: ') + (LESSON.tenEn || ''), LESSON.tenEn ? null : h('span', { lang: 'vi' }, LESSON.ten)];
/* Hiện lời Trâu Con lên bong bóng: VI như cũ; EN thì câu hướng dẫn tiếng Anh, chữ bài học tiếng Việt bọc lang="vi" */
function hienLoi(el, ids) {
  ids = [].concat(ids).filter(x => x != null && x !== '');
  if (!NgonNgu.en) { el.textContent = Speech.textOf(ids.map(x => Array.isArray(x) ? x[0] : x)); return; }
  const out = [];
  for (const id of ids) {
    if (Array.isArray(id)) { out.push(id[1]); continue; }
    if (typeof id !== 'string') continue;
    const k = id.startsWith('s:') ? id.slice(2) : null;
    if (k === 'welcome') { out.push(...loiChaoEn().filter(Boolean)); continue; }
    if (k && PHRASES_EN[k] != null) { out.push(PHRASES_EN[k]); continue; }
    if (CLIPS_EN[id] != null) { out.push(CLIPS_EN[id]); continue; }
    if (id.startsWith('t:') && TONE_EN[id.slice(2)]) { out.push(TONE_EN[id.slice(2)]); continue; }
    // chữ cái, phụ âm ghép, vần: ở EN hiện chính chữ đó (giọng vẫn đọc theo âm: bờ, cờ…)
    if (/^[ldv]:/.test(id)) { out.push(h('span', { lang: 'vi' }, id.slice(2))); continue; }
    if (CLIPS[id] != null || k) { out.push(h('span', { lang: 'vi' }, String(CLIPS[id] ?? id).trim())); continue; }
    out.push(id); // chuỗi đã chọn sẵn theo ngôn ngữ
  }
  el.replaceChildren(); out.forEach((x, n) => { if (n) el.append(' '); el.append(x); });
}
const PRAISE = ['s:ok1', 's:ok2', 's:ok3', 's:ok4', 's:ok5'];
const RETRY = ['s:retry1', 's:retry2', 's:retry3'];

/* Kho câu nói: mỗi đoạn có một mã, để thay bằng file ghi âm giọng Trâu Con (xem AM-THANH.md của từng bài).
   Mã: l: chữ cái · d: phụ âm ghép · w: tiếng/từ · p: câu thơ · t: thanh · k: câu · m: màu · n: nét · s: lời thoại */
const CLIPS = {};
const CLIPS_EN = {}; // chữ hiện ở EN cho mã câu nói không phải chữ bài học (vd. tên nét chữ 'n:…')
ALPHABET.forEach(l => { CLIPS['l:' + l] = LETTER_SOUND[l]; });
DIGRAPHS.forEach(d => { CLIPS['d:' + d] = DIGRAPH_SOUND[d]; });
TONES.forEach(t => { CLIPS['t:' + t] = 'thanh ' + TONE_NAME[t]; });
function clipFile(id) {
  const i = id.indexOf(':'); const k = id.slice(0, i), v = id.slice(i + 1);
  const prefix = { l: 'chu', d: 'ghep', w: 'tu', p: 'tho', t: 'thanh', k: 'cau', m: 'mau', n: 'net', s: 'loi' }[k] || 'x';
  let body = k === 'p' ? v.padStart(2, '0') : (k === 'l' || k === 'w' || k === 'k') ? VN.telex(v) : v;
  // Tên tệp tối đa 255 byte (Linux/macOS/Windows): câu dài (vd. lời "Thơ nói gì?" 01-01-2027) lấy 60 ký tự đầu + mã băm 8 ký tự.
  // Ngưỡng 150 để mọi tên tệp cũ (dài nhất ~130) giữ nguyên.
  if (body.length > 150) {
    let h = 0x811c9dc5; const s = String(v).normalize('NFC');
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    body = body.slice(0, 60).replace(/-+$/, '') + '-' + h.toString(16).padStart(8, '0');
  }
  return prefix + '-' + body + '.mp3';
}

const SPEAKER = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12h5l7-6v20l-7-6H5z" fill="#3A3B3C"/><path d="M21 11.5c1.6 1.2 2.5 2.7 2.5 4.5s-.9 3.3-2.5 4.5M24.5 8c2.6 2 4 4.9 4 8s-1.4 6-4 8" fill="none" stroke="#3A3B3C" stroke-width="2.6" stroke-linecap="round"/></svg>';

/* =====================================================================
   GIỌNG TRÂU CON — ưu tiên file ghi âm trong audio/; chưa có thì giọng đọc tiếng Việt của máy làm dự phòng
   (ngoại lệ tạm thời của kho, xem CLAUDE.md). Giọng máy đi qua bộ mẫu chung (TTV.giong.doc, quy tắc 7):
   trang không gọi speechSynthesis trực tiếp. Máy không có giọng tiếng Việt thì im lặng và hiện lời nhắc.
   ===================================================================== */
const Speech = (() => {
  // Bộ mẫu nạp kiểu defer: chỉ dùng TTV.giong khi đã có (sau DOMContentLoaded, hoặc khi bé chạm)
  const giong = () => (window.TTV && window.TTV.giong) || null;
  const supported = !!window.speechSynthesis; // chỉ kiểm tra máy có chức năng đọc tiếng, không gọi trực tiếp
  let hasVi = false, voicesKnown = false, files = null, token = 0, unlocked = false, heard = false, coGhiAmRieng = false, dangTim = false;
  const audio = new Audio(); audio.preload = 'auto';
  function pickVoice() {
    const g = giong(); if (!g || !supported || dangTim || hasVi) return; // chưa thấy giọng Việt thì tìm lại (danh sách giọng nạp chậm)
    dangTim = true;
    g.coGiongViet().then(co => { dangTim = false; voicesKnown = true; hasVi = !!co; if (window.__voiceChanged) window.__voiceChanged(); }, () => { dangTim = false; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pickVoice); else pickVoice();
  fetch('audio/manifest.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null)
    .then(j => {
      // manifest.json do tools/build.mjs tự tạo: files = file ghi âm riêng của bài (audio/), chung = file dùng chung cho mọi bài (chung/audio/)
      if (!j) return;
      const own = Array.isArray(j.files) ? j.files : [], shared = Array.isArray(j.chung) ? j.chung : [];
      if (!own.length && !shared.length) return;
      files = new Map(); shared.forEach(n => files.set(n, ASSET + 'audio/' + n)); own.forEach(n => files.set(n, 'audio/' + n));
      // Chỉ coi là bài đã có ghi âm khi có file ghi âm riêng của bài (file dùng chung hiện chỉ là câu thơ lễ nghĩa giọng cô Hà)
      coGhiAmRieng = own.length > 0;
      if (window.__voiceChanged) window.__voiceChanged();
    }).catch(() => {});
  // chữ, phụ âm ghép, tiếng, màu (và các mã bài khai báo trong LESSON.shortClips): đọc tách nhau bằng dấu phẩy
  const isShort = id => /^[ldwm]:/.test(id) || (LESSON.shortClips || []).includes(id);
  function textOf(ids) {
    let out = '', prevShort = false;
    for (const id of [].concat(ids)) {
      const t = (CLIPS[id] ?? id).trim(); if (!t) continue;
      const short = isShort(id);
      if (!out) { out = t; prevShort = short; continue; }
      if (short && prevShort && !/[.!?,:;]$/.test(out)) out += ', ' + t;
      else { const needStop = !/[.!?,:;]$/.test(out) && t[0] !== t[0].toLowerCase(); out += (needStop ? '. ' : ' ') + t; }
      prevShort = short;
    }
    return out;
  }
  function chunks(ids) {
    const out = []; let cur = [], len = 0;
    for (const id of ids) {
      const t = CLIPS[id] ?? id; cur.push(id); len += t.length;
      if (len > 90 && /[.!?]$/.test(t.trim())) { out.push(textOf(cur)); cur = []; len = 0; }
    }
    if (cur.length) out.push(textOf(cur));
    return out;
  }
  function stop() { token++; try { audio.pause(); } catch (e) {} const g = giong(); if (g) { try { g.dung(); } catch (e) {} } }
  function unlock() { // gọi trong mỗi lần chạm cho tới khi trình duyệt cho phép phát tiếng (iPad)
    pickVoice();
    if (unlocked || !audio.paused) return;
    try { audio.src = SILENT_WAV; const p = audio.play(); if (p) p.then(() => { unlocked = true; }).catch(() => {}); } catch (e) {}
  }
  const fail = () => { if (!heard && window.__speechFail) window.__speechFail(); };
  // o.cham: nghe chậm (bước "Nghe – nói lại"): tệp ghi âm phát chậm lại, giọng máy đọc chậm hơn
  let cham = false;
  function playFile(name, my) {
    return new Promise(res => {
      if (my !== token) return res();
      audio.onended = audio.onerror = () => res();
      audio.src = files.get(name);
      try { audio.preservesPitch = true; audio.playbackRate = cham ? 0.7 : 1; } catch (e) {}
      const p = audio.play(); if (p) p.catch(() => res());
    });
  }
  function speakText(text, my) {
    return new Promise(res => {
      const g = giong();
      if (!g || !supported || my !== token || !text) return res();
      pickVoice();
      if (voicesKnown && !hasVi) { fail(); return res(); } // máy không có giọng tiếng Việt
      let done = false; const fin = () => { if (!done) { done = true; res(); } };
      g.doc(text, { toc: cham ? 0.55 : 0.82, baoThieu: false }).then(ok => {
        if (ok && !heard) { heard = true; if (window.__speechOk) window.__speechOk(); }
        else if (!ok && my === token) fail();
        fin();
      }, fin);
      // máy không báo đọc xong (iPad đang im lặng…): không chờ mãi
      setTimeout(() => { if (!done && !heard && my === token) fail(); fin(); }, 2600 + text.length * 150);
    });
  }
  async function say(ids, o = {}) {
    ids = [].concat(ids || []).filter(Boolean);
    stop(); const my = token; cham = !!o.cham;
    if (!ids.length) return;
    const names = ids.map(clipFile);
    if (files && names.every(n => files.has(n))) {
      for (const n of names) { if (my !== token) return; await playFile(n, my); }
      return;
    }
    for (const c of chunks(ids)) { if (my !== token) return; await speakText(c, my); }
  }
  return { say, stop, unlock, textOf, get hasVi() { return hasVi; }, get voicesKnown() { return voicesKnown; }, get hasRecordings() { return coGhiAmRieng; }, get supported() { return supported; }, get heard() { return heard; }, get voiceName() { return ''; } };
})();
const SILENT_WAV = (() => {
  const b = new ArrayBuffer(46), v = new DataView(b); const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 38, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, 2, true); v.setInt16(44, 0, true);
  return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
})();
const CHIME_WAV = (() => {
  const sr = 22050, n = Math.round(sr * 0.6), b = new ArrayBuffer(44 + n * 2), v = new DataView(b);
  const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) { const t = i / sr, f = t < 0.2 ? 880 : 1318.5, t0 = t < 0.2 ? t : t - 0.2; const env = Math.exp(-t0 * 7) * Math.min(1, t0 * 200); v.setInt16(44 + i * 2, Math.sin(2 * Math.PI * f * t) * env * 0.5 * 32767, true); }
  return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
})();

/* Âm hiệu ngắn (không cần file): "ting" khi đúng, âm trầm khi chưa đúng, nhạc hoàn thành */
const Sfx = (() => {
  let ctx = null;
  function unlock() { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch (e) { ctx = null; } }
  function note(f, t, d, type = 'sine', g = 0.16) {
    if (!ctx) return;
    const o = ctx.createOscillator(), a = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(g, t + 0.02); a.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(a).connect(ctx.destination); o.start(t); o.stop(t + d + 0.05);
  }
  const now = () => ctx ? ctx.currentTime + 0.01 : 0;
  return {
    unlock,
    ok() { const t = now(); note(880, t, 0.16); note(1318.5, t + 0.09, 0.3); },
    no() { const t = now(); note(247, t, 0.2, 'triangle', 0.13); note(196, t + 0.13, 0.28, 'triangle', 0.11); },
    win() { const t = now(); [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(f, t + i * 0.12, 0.35, 'sine', 0.14)); },
    whistle() { const t = now(); note(587, t, 0.35, 'square', 0.05); note(698, t, 0.35, 'square', 0.04); note(587, t + 0.45, 0.55, 'square', 0.05); note(698, t + 0.45, 0.55, 'square', 0.04); }
  };
})();

const TRAU_SRC = ASSET + 'img/trau-con.png';
function trauImg(cls = '') {
  return `<img class="trau ${cls}" src="${TRAU_SRC}" alt="${tt('Trâu Con đội nón lá', 'Trâu Con, the little buffalo, wearing a conical hat')}" width="541" height="640" draggable="false">`;
}
const trauSVG = trauImg; // tên cũ dùng trong Bài 1

/* =====================================================================
   HÌNH VẼ DÙNG CHUNG — khung SVG nét than chì, chữ trong tranh, khuôn mặt, dấu thanh
   Tranh riêng của từng bài nằm trong ICONS của bai-NN/bai.js
   ===================================================================== */
const SV = (inner, vb = '0 0 100 100') => `<svg viewBox="${vb}" fill="none" stroke="#3A3B3C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const TXT = (x, y, size, s, fill = '#2A231F', weight = 900) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito,'Segoe UI',Arial,sans-serif" font-weight="${weight}" font-size="${size}" fill="${fill}" stroke="none">${s}</text>`;
const SKIN = '#F6D2B8', HAND = '#F2C2A2', HAIR = '#3A3B3C';
const FACE = (skin = SKIN) => `<circle cx="44" cy="54" r="26" fill="${skin}"/><path d="M18 50 C16 24 70 20 70 50 C60 38 40 34 26 42 C22 44 20 47 18 50 Z" fill="${HAIR}"/>`;
const CHEEKS = `<ellipse cx="30" cy="62" rx="4.5" ry="2.6" fill="#F2A7A0" stroke="none"/><ellipse cx="58" cy="62" rx="4.5" ry="2.6" fill="#F2A7A0" stroke="none"/>`;
const EYES_OPEN = `<circle cx="34" cy="54" r="2.8" fill="#3A3B3C" stroke="none"/><circle cx="54" cy="54" r="2.8" fill="#3A3B3C" stroke="none"/>`;
const TONE_ICON = {
  ngang: SV(`<circle cx="20" cy="20" r="11" stroke-dasharray="3 4" stroke-width="2.5"/>`, '0 0 40 40'),
  sac: SV(`<path d="M13 31 L27 9" stroke-width="7"/>`, '0 0 40 40'),
  huyen: SV(`<path d="M13 9 L27 31" stroke-width="7"/>`, '0 0 40 40'),
  hoi: SV(`<path d="M12 15 C12 5 29 5 29 14 C29 21 20 21 20 30" stroke-width="6"/>`, '0 0 40 40'),
  nga: SV(`<path d="M6 24 C10 12 17 12 20 19 C23 26 30 26 34 14" stroke-width="6"/>`, '0 0 40 40'),
  nang: SV(`<circle cx="20" cy="21" r="7" fill="#3A3B3C" stroke="none"/>`, '0 0 40 40')
};

/* =====================================================================
   KÉO – THẢ BẰNG POINTER EVENTS (ngón tay, chuột, bút) + chạm chọn rồi chạm chỗ đặt + bàn phím
   ===================================================================== */
function zoneAt(zones, x, y) {
  for (const z of zones) {
    if (!z || !z.isConnected) continue;
    const r = z.getBoundingClientRect(), pad = 14;
    if (x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad) return z;
  }
  return null;
}
function draggable(el, o) {
  let st = null;
  el.addEventListener('pointerdown', e => {
    if (el.classList.contains('locked') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    App.unlockAudio();
    st = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, over: null };
    try { el.setPointerCapture(e.pointerId); } catch (_) {}
    if (o.onPick) o.onPick(el);
  });
  el.addEventListener('pointermove', e => {
    if (!st || e.pointerId !== st.id) return;
    const dx = e.clientX - st.x, dy = e.clientY - st.y;
    if (!st.moved && Math.hypot(dx, dy) > 9) { st.moved = true; el.classList.add('dragging'); }
    if (!st.moved) return;
    el.style.transform = `translate(${dx}px, ${dy}px) scale(1.06)`;
    const z = zoneAt(o.zones(), e.clientX, e.clientY);
    if (z !== st.over) { if (st.over) st.over.classList.remove('over'); st.over = z; if (z) z.classList.add('over'); }
  });
  const end = (e, cancel) => {
    if (!st || e.pointerId !== st.id) return;
    const s = st; st = null; el._lastPointer = performance.now();
    if (s.over) s.over.classList.remove('over');
    if (!s.moved) { if (!cancel && o.onTap) o.onTap(el); return; }
    el.classList.remove('dragging');
    const z = cancel ? null : zoneAt(o.zones(), e.clientX, e.clientY);
    const ok = z ? o.onDrop(el, z) : false;
    if (!ok && el.isConnected) {
      el.style.transition = 'transform .22s ease'; el.style.transform = '';
      setTimeout(() => { el.style.transition = ''; }, 240);
    } else el.style.transform = '';
  };
  el.addEventListener('pointerup', e => end(e, false));
  el.addEventListener('pointercancel', e => end(e, true));
  el.addEventListener('click', () => { // bàn phím (Enter/Space)
    if (el._lastPointer && performance.now() - el._lastPointer < 700) return;
    if (o.onPick) o.onPick(el); if (o.onTap) o.onTap(el);
  });
}
function Picker() {
  let sel = null;
  return {
    get: () => (sel && sel.isConnected ? sel : null),
    toggle(el) { if (sel === el) { el.classList.remove('selected'); sel = null; } else { if (sel) sel.classList.remove('selected'); sel = el; el.classList.add('selected'); } },
    clear() { if (sel) sel.classList.remove('selected'); sel = null; }
  };
}
function asZone(el, picker, tryDrop) {
  el.classList.add('zone');
  el.addEventListener('click', e => { if (e.target.closest('.tile,.tcard,.lchip')) return; const s = picker.get(); if (s) tryDrop(s, el); });
  if (el.tagName !== 'BUTTON') {
    el.tabIndex = 0; el.setAttribute('role', 'button');
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } });
  }
  return el;
}

/* =====================================================================
   BỘ ĐIỀU KHIỂN TRÒ CHƠI
   ===================================================================== */
const UI = {
  mistakes: 0, guideIds: [],
  get stage() { return $('#stage'); },
  // Ghi một dòng chữ riêng lên bong bóng (vd. "Mình đọc câu 2 nhé!"): text là chuỗi hoặc [vi, en]
  say(text) { this.guideShow = [text]; hienLoi($('#guideText'), this.guideShow); },
  // ids: các đoạn Trâu Con nói; o.show: đoạn hiện trên bong bóng (khi không muốn lộ đáp án); o.silent: chỉ hiện chữ
  guide(ids, o = {}) {
    if (o === true) o = { silent: true };
    this.guideIds = [].concat(ids);
    const chao = App.welcomeNext;
    if (App.welcomeNext) { App.welcomeNext = false; this.guideIds = ['s:welcome', ...this.guideIds]; o = { ...o, silent: false }; }
    this.guideShow = o.show ? [...(chao ? ['s:welcome'] : []), ...[].concat(o.show)] : this.guideIds;
    hienLoi($('#guideText'), this.guideShow);
    return o.silent ? Promise.resolve() : Speech.say(this.guideIds);
  },
  progress(t) { $('#gProg').textContent = t; $('#gProg').hidden = !t; },
  mascot(cls) { const s = $('#guideTrau .trau'); if (!s) return; s.classList.remove('nod', 'tilt'); void s.getBoundingClientRect(); s.classList.add(cls); setTimeout(() => s.classList.remove(cls), 1000); },
  ok(els, sayIds) { Sfx.ok(); [].concat(els || []).forEach(e => bounce(e, 'pop-ok')); this.mascot('nod'); return sayIds !== null ? Speech.say(sayIds || [pick(PRAISE)]) : Promise.resolve(); },
  no(els, sayIds) { this.mistakes++; Sfx.no(); [].concat(els || []).forEach(e => bounce(e, 'shake')); this.mascot('tilt'); Speech.say(sayIds || [pick(RETRY)]); },
  hint(el) { bounce(el, 'hint-pulse', 3100); },
  // Chữ của màn hoàn thành (vẽ lại được khi đổi ngôn ngữ); text là chuỗi hoặc [vi, en]
  veFinish() {
    const f = this.fin; if (!f) return;
    $('#finTitle').textContent = pickL(f.tieuDe);
    $('#finStars').hidden = f.stars == null;
    if (f.stars != null) $('#finStars').setAttribute('aria-label', tt(f.stars + ' trên 3 sao', f.stars + ' of 3 stars'));
    $('#finText').textContent = pickL(f.text) || '';
    // Mức 1–4 (khung tham chiếu Ontario, chỉ Bài 1–80: chung/khung-ontario-hien.js), hiện cạnh sao
    const fm = $('#finMuc'); if (fm) { if (typeof KhungOn !== 'undefined' && KhungOn) KhungOn.veMuc(fm, f.muc); else fm.hidden = true; }
    // Thẻ nhỏ "Em làm được" (mạch Văn hoá – lễ nghĩa, Bài 1–70; đợt F 03-12-2026): việc làm lễ phép lấy từ đoạn thơ lễ nghĩa
    // của bài (chung/tho-le-nghia.json: hoi, dung). Không tính sao. Không hiện ở chính trò thơ (đã có vòng "Em làm được").
    const cu = $('#finEmLam'); if (cu) cu.remove();
    const em = f.emLam && typeof TLN !== 'undefined' && TLN.theEmLam ? TLN.theEmLam() : null;
    if (em) { em.id = 'finEmLam'; $('#finText').after(em); }
    // Hành trình (đợt H, 04-12-2026): lần đầu học xong bài thì tặng bưu thiếp của trạm / tem của làng (chung/hanh-trinh-bai.js)
    const th = $('#finThuong'); if (th) th.remove();
    if (f.thuong && typeof HTBai !== 'undefined' && HTBai) (em || $('#finText')).after(HTBai.khoi());
    $('#finNext').textContent = f.kieu === 'vong' ? tt('Vòng tiếp theo ›', 'Next round ›') : f.kieu === 'chang' ? tt('Chặng tiếp ›', 'Next stage ›') : f.kieu === 'tro' ? tt('Trò chơi tiếp theo ›', 'Next game ›') : tt('Về trang chính', 'Back to lesson home');
    $('#finAgain').textContent = f.onLai ? tt('Ôn lại', 'Practise again') : tt('Chơi lại', 'Play again');
  },
  /* Màn hoàn thành. o (không bắt buộc, dùng cho chặng theo vòng học 5 bước – chung/vong-hoc.js):
     o.sao = số sao 0–3 tính sẵn; o.diem = số lượt đúng ngay lần đầu; o.dat = đạt ngưỡng 80% (dưới 80% thì nút chính là "Ôn lại").
     Trò TUỲ CHỌN (g.tuyChon, vd. thơ "Lên Sáu" từ 03-12-2026) và trò "Chơi thêm" (GAME_THEM): không tính vào tiến độ của bài,
     nên không gọi TTV.ghiKetQua; trò tuỳ chọn còn không tính sao (sao cũ đã lưu vẫn giữ nguyên trong ttvce-bN-stars). */
  finish(total, text, o = {}) {
    const g = GAMES[Runner.id];
    const buoc = laBuoc(Runner.id), tuyChon = !!g.tuyChon || buoc, tinh = GAME_ORDER.includes(Runner.id);
    const ratio = this.mistakes / Math.max(1, total);
    const stars = tuyChon ? null : o.sao != null ? o.sao : ratio <= 0.15 ? 3 : ratio <= 0.5 ? 2 : 1;
    const dat = o.dat == null ? true : !!o.dat;
    const n = Math.max(1, Math.round(total) || 1);
    const diem = o.diem != null ? Math.max(0, Math.min(n, o.diem)) : Math.max(0, Math.min(n, Math.round(n - this.mistakes)));
    // Mức 1–4 của lượt này (Bài 1–80): chỉ theo tỉ lệ đúng (<50%, 50–79%, 80–84%, ≥85%). Không thêm khoá.
    const muc = !tuyChon && typeof KhungOn !== 'undefined' && KhungOn ? KhungOn.tinhMuc(diem / n) : null;
    if (!tuyChon) {
      const best = Store.get('stars', {});
      if ((best[Runner.id] || 0) < stars) { best[Runner.id] = stars; Store.set('stars', best); }
    }
    // Hành trình: mọi trò chính đều có sao → bài xong (khoá 'ttvce-hanh-trinh'); trả về bưu thiếp / tem khi xong lần đầu
    const thuong = !tuyChon && tinh && typeof HTBai !== 'undefined' && HTBai ? HTBai.kiem(Store.get('stars', {})) : null;
    // Ghi kết quả học lên cổng (bộ mẫu tự bỏ qua khi ngoài cổng hoặc học thử). Không tạo khoá localStorage mới.
    if (!tuyChon && tinh) try {
      const T = window.TTV;
      if (T && T.ghiKetQua) T.ghiKetQua({
        bai: LESSON.slug, hoatDong: Runner.id, soTroChoi: GAME_ORDER.length,
        diem, diemToiDa: n, sao: stars,
        thoiGianGiay: Math.round((Date.now() - (Runner.batDau || Date.now())) / 1000)
      });
    } catch (e) { /* không để việc ghi kết quả làm hỏng màn hoàn thành */ }
    if (stars != null) $('#finStars').innerHTML = '★'.repeat(stars) + '<span class="off">' + '★'.repeat(3 - stars) + '</span>';
    const hasNextLevel = g.chain && Runner.level < g.levels.length - 1;
    const ds = tinh || buoc ? thuTuHoc() : GAME_THEM.includes(Runner.id) ? GAME_THEM : [];
    const nextGame = ds.length ? ds[ds.indexOf(Runner.id) + 1] : null;
    const nb = $('#finNext'), ab = $('#finAgain');
    // 0 sao: Trâu Con động viên, không khen
    const tieuDe = tuyChon ? ['Xong rồi!', 'All done!'] : stars === 0 ? ['Mình cùng thử lại nhé!', 'Let\'s try again together!'] : !dat ? ['Các bạn cố lên nhé!', 'Keep going!'] : ['Các bạn giỏi quá!', 'Great job!'];
    this.fin = { stars, text, tieuDe, muc, onLai: !dat, kieu: hasNextLevel ? 'vong' : nextGame ? (GAMES[nextGame].nhan && g.nhan ? 'chang' : 'tro') : 'nha', emLam: Runner.id !== 'g1', thuong };
    this.veFinish();
    // Dưới 80%: "Ôn lại" là nút chính, vẫn đi tiếp được (không chặn)
    nb.className = dat ? 'btn' : 'btn ghost small'; ab.className = dat ? 'btn ghost small' : 'btn';
    if (hasNextLevel) nb.onclick = () => { App.closeFinish(); Runner.open(Runner.id, Runner.level + 1); };
    else if (nextGame) nb.onclick = () => { App.closeFinish(); App.go(nextGame); };
    else nb.onclick = () => { App.closeFinish(); App.go(''); };
    ab.onclick = () => { App.closeFinish(); Runner.open(Runner.id, Runner.level); };
    $('#finHome').onclick = () => { App.closeFinish(); App.go(''); };
    $('#finish').hidden = false; (dat ? nb : ab).focus({ preventScroll: true });
    if (stars === 0 || !dat) Speech.say(['s:retry3']); else { Sfx.win(); Speech.say(['s:finish']); }
  }
};
const Runner = {
  id: null, level: 0, timers: [], seq: 0, batDau: 0,
  // Đầu màn chơi: số trò, số vòng, tên trò, các nút vòng (vẽ lại khi đổi ngôn ngữ)
  header() {
    const g = GAMES[this.id]; if (!g) return; const id = this.id;
    const dau = g.tuyChon ? tt('Tuỳ chọn', 'Optional') : g.nhan ? pickL(g.nhan) : GAME_ORDER.includes(id) ? tt('Trò chơi ', 'Game ') + g.num + ' / ' + GAME_ORDER.length : tt('Chơi thêm', 'More practice');
    // (bước không tính điểm như "Nghe – nói lại" có g.nhan riêng, không đánh số "Trò chơi n / N")
    $('#gEyebrow').textContent = dau + (g.levels.length > 1 ? tt(' · Vòng ', ' · Round ') + (this.level + 1) + ' / ' + g.levels.length : '');
    $('#gTitle').textContent = gx(g, 'title');
    document.title = gx(g, 'title') + ' · Trường Tiếng Việt Của Em · ' + nhanBai();
    const lv = $('#gLevels'); lv.replaceChildren(); lv.hidden = g.levels.length < 2;
    const ten = gx(g, 'levels');
    g.levels.forEach((name, i) => lv.append(h('button', { class: 'chip', type: 'button', 'aria-pressed': String(i === this.level), onclick: () => { App.unlockAudio(); this.open(id, i); } }, (i + 1) + '. ' + ten[i])));
  },
  // Rời trò / đổi vòng: dừng tiếng, dừng ghi âm và xoá bản ghi trong bộ nhớ (chung/doc-ca-doan.js)
  clear() { this.seq++; this.timers.forEach(clearTimeout); this.timers = []; Speech.stop(); if (typeof DocCaDoan !== 'undefined') DocCaDoan.don(); },
  open(id, level = 0) {
    const g = GAMES[id]; if (!g) return;
    this.clear(); this.id = id; this.level = Math.min(Math.max(0, level), Math.max(0, g.levels.length - 1));
    UI.mistakes = 0; this.batDau = Date.now();
    $('#home').hidden = true; $('#game').hidden = false; $('#finish').hidden = true;
    this.header();
    UI.progress('');
    UI.stage.replaceChildren();
    try { history.replaceState(null, '', '#' + id + (this.level ? '-' + (this.level + 1) : '')); } catch (e) {}
    g.start(this.level);
    window.scrollTo({ top: 0 });
  }
};

/* =====================================================================
   7 TRÒ CHƠI (theo trình tự bài học)
   ===================================================================== */
const GAMES = {};
const nhanBai = () => tt(LESSON.nhan || ('Bài ' + LESSON.so), LESSON.nhanEn || LESSON.nhan || ('Lesson ' + LESSON.so));
const GAME_ORDER = []; // mỗi bài điền: GAME_ORDER.push('g1', 'g2', …) – các trò TÍNH vào tiến độ của bài (soTroChoi)
const GAME_THEM = [];  // trò "Chơi thêm" (không bắt buộc, không tính tiến độ), vd. các trò cũ của Bài 1 sau khi chia chặng (03-12-2026)
const GAME_ALIAS = {}; // tên khác trên địa chỉ, vd. { '1a': 'g8' } → /bai-1/#1a
/* Bước luyện KHÔNG tính điểm nằm trong vòng học chính (đợt F, 03-12-2026), vd. "Nghe – nói lại" (chung/nghe-noi.js):
   GAME_BUOC.push({ id: 'g17', sau: 'g3' }) → hiện ngay sau trò g3 ở danh sách chính và nút "Trò chơi tiếp theo" đi qua nó;
   không nằm trong GAME_ORDER, nên không tính vào soTroChoi, không gọi TTV.ghiKetQua, không tính sao, không hiện mức. */
const GAME_BUOC = [];
const laBuoc = id => GAME_BUOC.some(b => b.id === id);
// Thứ tự học ở danh sách chính: các trò tính tiến độ (GAME_ORDER), chen các bước không tính điểm vào sau trò của nó
function thuTuHoc() {
  const ds = GAME_ORDER.slice();
  GAME_BUOC.forEach(b => { if (!GAMES[b.id]) return; const k = ds.indexOf(b.sau); ds.splice(k < 0 ? ds.length : k + 1, 0, b.id); });
  return ds;
}

/* =====================================================================
   ỨNG DỤNG: trang chính, điều hướng (#g1, #g1-2 …), mở khóa âm thanh
   ===================================================================== */
const App = {
  audioReady: false, welcomeNext: false,
  soundCheck() {
    this.unlockAudio();
    const panel = $('#checkPanel'); panel.hidden = false;
    const chime = new Audio(CHIME_WAV); const p = chime.play(); if (p) p.catch(() => {});
    Speech.say(['s:check']);
    const row = (cls, mark, text) => `<li><span class="k ${cls}">${mark}</span><span>${text}</span></li>`;
    const render = done => {
      this.checkDone = done;
      const voiceLine = Speech.hasRecordings ? row('ok', '✓', tt('Trò chơi đang dùng file ghi âm giọng Trâu Con.', 'The games use recordings of Trâu Con\'s voice.'))
        : !Speech.supported ? row('bad', '✗', tt('Trình duyệt này không có chức năng đọc tiếng.', 'This browser cannot read text aloud.'))
        : !Speech.voicesKnown ? (done ? row('bad', '✗', tt('Không tìm thấy giọng đọc tiếng Việt trên máy.', 'No Vietnamese voice was found on this device.')) : row('wait', '…', tt('Đang tìm giọng đọc tiếng Việt trên máy…', 'Looking for a Vietnamese voice on this device…')))
        : Speech.hasVi ? row('ok', '✓', tt('Máy có giọng đọc tiếng Việt: ', 'This device has a Vietnamese voice: ') + (Speech.voiceName || tt('tiếng Việt', 'Vietnamese')) + '.')
        : row('bad', '✗', tt('Máy chưa có giọng đọc tiếng Việt.', 'This device has no Vietnamese voice yet.'));
      const spoke = Speech.heard ? row('ok', '✓', tt('Trâu Con đã nói. Nếu vẫn không nghe thấy, hãy tăng âm lượng và tắt chế độ Im lặng.', 'Trâu Con has spoken. If you still cannot hear anything, turn the volume up and switch off Silent mode.'))
        : done ? row('bad', '✗', tt('Trâu Con chưa phát ra tiếng.', 'Trâu Con has not made a sound yet.')) : row('wait', '…', tt('Trâu Con đang thử nói…', 'Trâu Con is trying to speak…'));
      panel.lang = NgonNgu.ma;
      panel.innerHTML = '<ul>' + row('wait', '♪', tt('Vừa phát một tiếng “ting ting”. Nếu nghe thấy tiếng này mà không nghe Trâu Con nói, lỗi nằm ở giọng đọc của máy.', 'A “ding ding” sound just played. If you heard it but not Trâu Con, the problem is the device\'s reading voice.')) + voiceLine + spoke + '</ul>' +
        (done && !Speech.heard ? tt('<h3>Cách sửa trên iPad</h3><ol>' +
          '<li>Mở trò chơi bằng <b>Safari</b> (không mở bên trong ứng dụng khác).</li>' +
          '<li>Vuốt mở <b>Trung tâm điều khiển</b>, tắt chế độ <b>Im lặng</b> (biểu tượng chuông) và <b>Không làm phiền</b>, rồi tăng âm lượng.</li>' +
          '<li>Vào <b>Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói</b>, chọn <b>Tiếng Việt</b> và tải một giọng (ví dụ Linh).</li>' +
          '<li>Tải lại trang rồi bấm <b>Kiểm tra âm thanh</b> lần nữa.</li></ol>',
          '<h3>How to fix it on an iPad</h3><ol>' +
          '<li>Open the games in <b>Safari</b> (not inside another app).</li>' +
          '<li>Swipe open <b>Control Center</b>, switch off <b>Silent</b> mode (the bell icon) and <b>Do Not Disturb</b>, then turn the volume up.</li>' +
          '<li>Go to <b>Settings › Accessibility › Spoken Content › Voices</b>, choose <b>Vietnamese</b> and download a voice (for example Linh).</li>' +
          '<li>Reload the page and tap <b>Sound check</b> again.</li></ol>') : '');
    };
    this.checkRender = render;
    render(false); clearTimeout(this.checkTimer);
    this.checkTimer = setTimeout(() => render(true), 3200);
  },
  soundHelp(show) {
    const msg = tt('Chưa nghe thấy tiếng? Hãy tắt chế độ Im lặng của máy, tăng âm lượng, rồi bấm loa lần nữa. Ở trang chính có nút “Kiểm tra âm thanh”.',
      'No sound yet? Switch off Silent mode, turn the volume up, then tap the speaker again. The lesson home page has a “Sound check” button.');
    const el = $('#soundHelp'); if (!el) return;
    if (show && (this.helpDismissed || !$('#home').hidden)) return;
    $('#soundHelpText').textContent = msg; el.hidden = !show;
    clearTimeout(this.helpTimer); if (show) this.helpTimer = setTimeout(() => { el.hidden = true; }, 12000);
  },
  unlockAudio() { Sfx.unlock(); Speech.unlock(); },
  updateVoiceNote(failed) {
    const n = $('#voiceNote'); if (!n) return;
    if (failed && !Speech.hasRecordings && !Speech.heard && !(Speech.voicesKnown && !Speech.hasVi) && Speech.supported) { n.textContent = tt('Chưa nghe thấy Trâu Con nói? Hãy tăng âm lượng, tắt chế độ im lặng của máy, rồi bấm nút loa lần nữa.', 'Can\'t hear Trâu Con? Turn the volume up, switch off Silent mode, then tap the speaker button again.'); n.hidden = false; return; }
    if (Speech.hasRecordings) { n.hidden = true; return; }
    if (!Speech.supported) { n.textContent = tt('Trình duyệt này chưa đọc được tiếng. Các bạn vẫn chơi được, chỉ là Trâu Con không nói. Hãy thử mở bằng Safari, Chrome hoặc Edge.', 'This browser cannot read aloud yet. You can still play; Trâu Con just won\'t speak. Try Safari, Chrome or Edge.'); n.hidden = false; return; }
    if (Speech.voicesKnown && !Speech.hasVi) { n.textContent = tt('Máy này chưa có giọng đọc tiếng Việt nên Trâu Con chưa nói được. Các bạn vẫn chơi được bình thường. Thầy cô, bố mẹ có thể cài thêm giọng tiếng Việt trong phần cài đặt giọng nói của máy.', 'This device has no Vietnamese voice yet, so Trâu Con cannot speak. You can still play as usual. You can add a Vietnamese voice in the device\'s speech settings.'); n.hidden = false; return; }
    n.hidden = true;
  },
  renderHome() {
    const best = Store.get('stars', {});
    const the = (id, them) => {
      const g = GAMES[id]; const s = best[id] || 0;
      const so = g.nhan ? pickL(g.nhan) : them ? tt('Chơi thêm', 'More practice') : tt('Trò chơi ', 'Game ') + g.num;
      // Thẻ gọn (góp ý chuyên môn 01-01-2027: thẻ nhiều chữ nhìn bị ngộp): chỉ biểu tượng, nhãn, tên trò, sao.
      // Dòng mô tả cách chơi ẩn sau nút "?" trên thẻ; bấm thì mở ô nhỏ ngay dưới thẻ (bấm lại để đóng).
      const moTa = h('p', { class: 'gmo', id: 'gmo-' + id, hidden: true }, gx(g, 'desc'));
      const hoi = h('button', { class: 'ghoi', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'gmo-' + id, 'aria-label': tt('Cách chơi: ', 'How to play: ') + gx(g, 'title'), onclick: e => {
        const mo = moTa.hidden;
        document.querySelectorAll('.gmo').forEach(x => { x.hidden = true; });
        document.querySelectorAll('.ghoi').forEach(x => x.setAttribute('aria-expanded', 'false'));
        moTa.hidden = !mo; e.currentTarget.setAttribute('aria-expanded', String(mo)); e.stopPropagation(); } }, '?');
      if (!window.__ghoiDong) { // bấm ra ngoài hoặc phím Esc thì đóng ô cách chơi
        window.__ghoiDong = true;
        const dong = () => { document.querySelectorAll('.gmo').forEach(x => { x.hidden = true; }); document.querySelectorAll('.ghoi').forEach(x => x.setAttribute('aria-expanded', 'false')); };
        document.addEventListener('click', e => { if (!e.target.closest('.gmo')) dong(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') dong(); });
      }
      return h('div', { class: 'gcard-o' + (them ? ' them' : '') }, h('div', { class: 'gcard-k' },
        h('button', { class: 'gcard' + (them ? ' them' : ''), type: 'button', onclick: () => { this.unlockAudio(); this.go(id); } },
          h('span', { class: 'gicon', html: typeof ICONS[g.icon] === 'function' ? ICONS[g.icon]('vowel') : ICONS[g.icon] }),
          h('span', { class: 'gnum' }, so + (g.levels.length > 1 ? ' · ' + g.levels.length + tt(' vòng', ' rounds') : '')),
          h('span', { class: 'gname' }, gx(g, 'title')),
          laBuoc(id) ? h('span', { class: 'gstars gkhong' }, tt('Không tính sao', 'No stars')) :
          h('span', { class: 'gstars', 'aria-label': s ? tt(s + ' trên 3 sao', s + ' of 3 stars') : tt('Chưa chơi', 'Not played yet'), html: s ? '★'.repeat(s) + '<span class="off">' + '★'.repeat(3 - s) + '</span>' : '' })),
        hoi), moTa);
    };
    const chang = GAME_ORDER.some(id => GAMES[id].nhan);
    uiText($('#menuTitle'), chang ? 'Chọn chặng' : 'Chọn trò chơi', chang ? 'Choose a stage' : 'Choose a game');
    $('#cards').replaceChildren(...thuTuHoc().map(id => { const c = the(id, false); if (laBuoc(id)) c.classList.add('buoc'); return c; }));
    // Phần tuỳ chọn ở cuối trang: trò "Chơi thêm" và thẻ "Nghe thơ (tuỳ chọn)" (chung/tho-le-nghia.js)
    let tc = $('#tuyChon');
    if (!tc) { tc = h('section', { id: 'tuyChon', class: 'tuy-chon' }); $('#cards').after(tc); }
    tc.replaceChildren();
    if (GAME_THEM.length) tc.append(h('h2', { class: 'menu-title' }, ui('Chơi thêm (tuỳ chọn)', 'More practice (optional)')), h('div', { class: 'cards' }, GAME_THEM.map(id => the(id, true))));
    if (typeof TLN !== 'undefined' && TLN.tuyChon) tc.append(TLN.theTuyChon());
    tc.hidden = !tc.children.length;
    // Thẻ "Hôm nay mình học:" và biểu tượng mạch (khung tham chiếu Ontario, chỉ Bài 1–80)
    if (typeof KhungOn !== 'undefined' && KhungOn) KhungOn.veTrangChinh();
  },
  go(id) {
    const url = id ? '#' + id : location.pathname + location.search;
    try { history.pushState(null, '', url); } catch (e) {}
    this.route();
  },
  route() {
    // Khoá cả trang bài (chung/hanh-trinh-bai.js): bài chưa tới trạm thì không vào trò chơi
    if (typeof HTBai !== 'undefined' && HTBai && HTBai.khoa()) { Runner.clear(); Runner.id = null; HTBai.veKhoa(); return; }
    const m = location.hash.match(/^#(g\d{1,2}|[0-9a-z]{1,4})(?:-(\d{1,2}))?$/); // #g1 mở trò 1, #g1-2 mở vòng 2 (đếm từ 1); #1a: tên khác (GAME_ALIAS)
    $('#finish').hidden = true;
    const id = m && (GAMES[m[1]] ? m[1] : GAME_ALIAS[m[1]]);
    if (id && GAMES[id]) { Runner.open(id, m[2] ? Math.max(0, +m[2] - 1) : 0); return; }
    Runner.clear(); Runner.id = null;
    $('#game').hidden = true; $('#home').hidden = false;
    document.title = 'Trường Tiếng Việt Của Em · ' + nhanBai();
    this.renderHome();
  },
  closeFinish() { $('#finish').hidden = true; },
  // Chữ tĩnh của trang theo ngôn ngữ; lang của trang; lời chào ở trang chính
  veNgonNgu(dau) {
    document.documentElement.lang = NgonNgu.ma;
    dichTinh();
    hienLoi($('#heroText'), ['s:welcome']);
    const stage = $('#stage'); if (stage) stage.lang = 'vi';
    document.querySelectorAll('img.trau').forEach(i => { i.alt = tt('Trâu Con đội nón lá', 'Trâu Con, the little buffalo, wearing a conical hat'); });
    if (!dau) { this.updateVoiceNote(); if (!$('#checkPanel').hidden && this.checkRender) this.checkRender(!!this.checkDone); if (!$('#soundHelp').hidden) this.soundHelp(true); }
  },
  doiNgonNgu() {
    if (NgonNgu.ma === this.nnDaVe) return;
    this.nnDaVe = NgonNgu.ma;
    this.veNgonNgu(false);
    if ($('#htKhoa') && !$('#htKhoa').hidden) { this.route(); return; }
    if (!$('#finish').hidden) { Runner.header(); UI.veFinish(); hienLoi($('#guideText'), UI.guideShow || []); return; }
    if (Runner.id) { Runner.open(Runner.id, Runner.level); return; } // vẽ lại trò đang chơi từ đầu vòng
    document.title = 'Trường Tiếng Việt Của Em · ' + nhanBai();
    this.renderHome();
  },
  init() {
    Object.entries(PHRASES).forEach(([k, v]) => { CLIPS['s:' + k] = v; });
    this.nnDaVe = NgonNgu.ma; this.veNgonNgu(true);
    window.__voiceChanged = () => this.updateVoiceNote();
    $('#heroTrau').innerHTML = trauImg('wave');
    $('#guideTrau').innerHTML = trauImg('bob');
    $('#finTrau').innerHTML = trauImg('wave');
    $('#btnSay').innerHTML = SPEAKER; $('#btnSayHero').innerHTML = SPEAKER;
    $('#soundHelpClose').addEventListener('click', () => { this.helpDismissed = true; $('#soundHelp').hidden = true; });
    window.__speechFail = () => { this.soundHelp(true); this.updateVoiceNote(true); };
    window.__speechOk = () => { this.soundHelp(false); this.updateVoiceNote(); };
    $('#btnStart').addEventListener('click', () => { this.unlockAudio(); this.welcomeNext = true; this.go(GAME_ORDER[0] || 'g1'); });
    $('#btnCheck').addEventListener('click', () => this.soundCheck());
    $('#btnSayHero').addEventListener('click', e => { this.unlockAudio(); Speech.say(['s:welcome', 's:menu']); bounce(e.currentTarget, 'speaking', 1600); });
    $('#btnSay').addEventListener('click', e => { this.unlockAudio(); Speech.say(UI.guideIds); UI.mascot('nod'); bounce(e.currentTarget, 'speaking', 1600); });
    $('#heroTrau').addEventListener('click', () => { this.unlockAudio(); Speech.say(['s:welcome']); });
    $('#guideTrau').addEventListener('click', () => { this.unlockAudio(); Speech.say(UI.guideIds); UI.mascot('nod'); });
    $('#btnHome').addEventListener('click', () => this.go(''));
    const logo = $('#logoLink'); if (logo) logo.addEventListener('click', e => { e.preventDefault(); this.go(''); });
    ['pointerdown', 'pointerup', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, () => this.unlockAudio(), { capture: true, passive: true }));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#finish').hidden) { this.closeFinish(); } });
    window.addEventListener('popstate', () => this.route());
    // Đổi ngôn ngữ (nút VI/EN của bộ mẫu, hoặc cổng báo vào khung): vẽ lại màn đang mở
    document.addEventListener('ttv-ngon-ngu', () => this.doiNgonNgu());
    // Bộ mẫu nạp kiểu defer: khi đã sẵn sàng, ngôn ngữ có thể khác lúc vẽ đầu
    const kiemLai = () => this.doiNgonNgu();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kiemLai); else setTimeout(kiemLai, 0);
    window.addEventListener('load', kiemLai);
    this.route();
    setTimeout(() => this.updateVoiceNote(), 1800);
  }
};
