// Đóng gói toàn bộ chương trình thành thư mục site/ để đưa lên baihoc.cvcec.org
//   node tools/build.mjs          → dựng mọi bài
//   node tools/build.mjs 2 5      → chỉ dựng Bài 2 và Bài 5
// Không cần cài thêm gói nào (chỉ dùng Node 18+).
//
// Mỗi bài ra một file site/bai-N/index.html duy nhất (HTML + CSS + JavaScript), ghép từ:
//   chung/khung.html + chung/giao-dien.css + chung/chu-viet.js + chung/dong-co.js   (phần chung)
//   bai-NN/bai.json  + bai-NN/bai.css      + bai-NN/bai.js                          (phần riêng)
// Bài nào ghi "mau": "bo-am" trong bai.json thì ghép thêm bộ 7 trò chơi chung chung/mau/bo-am.* và thư viện tranh chung/tranh.js.
// Ảnh và file ghi âm dùng chung nằm ở site/chung/; file ghi âm riêng của bài ở site/bai-N/audio/.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, cpSync, rmSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import vm from 'node:vm';
const qrcode = createRequire(import.meta.url)('./vendor/qrcode.cjs');
const SITE_URL = 'https://baihoc.cvcec.org/';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'site');
const read = p => readFileSync(join(ROOT, p), 'utf8');
const listMp3 = dir => existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.mp3')).sort() : [];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Bài ôn tập: thư mục on-tap-NN, bai.json có "on": số thứ tự ôn tập và "so" = số bài cuối được ôn + 0.5 (để đứng ngay sau bài đó trong mục lục)
//   node tools/build.mjs on-tap-7  → chỉ dựng Ôn tập số 7
const only = process.argv.slice(2);
const slugOf = m => m.on ? 'on-tap-' + m.on : 'bai-' + m.so;
const nhanOf = m => m.on ? 'Ôn tập ' + m.on : 'Bài ' + m.so;
// Song ngữ (29-11-2026): nhãn, tên và mô tả bài bằng tiếng Anh (hiện khi người học chọn English)
const nhanEnOf = m => m.on ? 'Review ' + m.on : 'Lesson ' + m.so;
const TEN_EN = JSON.parse(readFileSync(join(ROOT, 'chung/ten-en.json'), 'utf8'));
const tenEnOf = m => {
  const k = m.on ? 'on-tap-' + m.on : String(m.so);
  if (TEN_EN[k]) return TEN_EN[k];
  const a = /^(Âm|Vần) (.+)$/.exec(m.ten);
  if (a) { const nhieu = a[2].includes(','); return (a[1] === 'Âm' ? (nhieu ? 'Sounds ' : 'Sound ') : (nhieu ? 'Rhymes ' : 'Rhyme ')) + a[2]; }
  return '';
};
// Mô tả tiếng Anh: số trò chơi lấy từ đầu mô tả tiếng Việt ("11 trò chơi …"), kèm phiếu bài tập nếu có
const moTaEnOf = m => {
  if (m.moTaEn) return m.moTaEn;
  const n = /^(\d+) trò chơi/.exec(m.moTa || ''); if (!n) return '';
  // Bài 3–70 (đợt F, 03-12-2026): "4 trò chơi chính … nghe – nói lại; chơi thêm (tuỳ chọn) …"
  if (/^\d+ trò chơi chính/.test(m.moTa)) return `${n[1]} main games · Lesson ${m.so} · listen and say; more games are optional` + (/phiếu bài tập/.test(m.moTa) ? ' · with a homework sheet' : '') + '.';
  const r = /Bài (\d+)[–-](\d+)/.exec(m.moTa || '');
  const ve = m.on ? (r ? `Review of Lessons ${r[1]}–${r[2]}` : 'Review') : 'Lesson ' + m.so;
  return `${n[1]} interactive games · ${ve}` + (/phiếu bài tập/.test(m.moTa) ? ' · with a homework sheet' : '') + '.';
};
// Hai phần (hai góc học trên cổng, cùng tên miền baihoc.cvcec.org):
//   "tieng-viet" – Tiếng Việt cơ bản: Bài 1–80 và các bài ôn tập (góc "baihoc" trong TTV_DANH_SACH)
//   "van-hoa"    – Văn hoá truyền thống: Bài 81–145 (góc "vanhoa")
const BAI_DAU_VAN_HOA = 81;
const phanOf = m => (!m.on && m.so >= BAI_DAU_VAN_HOA) ? 'van-hoa' : 'tieng-viet';
const lessons = readdirSync(ROOT)
  .filter(d => /^(bai|on-tap)-\d{2,3}$/.test(d) && existsSync(join(ROOT, d, 'bai.json')))
  .map(d => ({ dir: d, meta: JSON.parse(read(join(d, 'bai.json'))) }))
  .sort((a, b) => a.meta.so - b.meta.so);

// Website thật (TU_TIM_VIDEO=1, đặt trong .github/workflows/dang-web.yml): bài nào chưa ghi "video" trong bai.json
// thì tự hỏi Cloudflare R2 xem đã có bai-N/bai-hoc.mp4 chưa; có thì gắn luôn, khỏi phải sửa bai.json mỗi lần có video mới.
const R2 = 'https://pub-f10d5d0124a3402a9705e80939aba1da.r2.dev/';
if (process.env.TU_TIM_VIDEO) {
  await Promise.all(lessons.filter(l => !l.meta.video).map(async ({ meta }) => {
    const url = R2 + slugOf(meta) + '/bai-hoc.mp4';
    try {
      const r = await fetch(url, { method: 'HEAD' });
      if (r.ok) { meta.video = url; meta.poster = meta.poster || R2 + slugOf(meta) + '/bai-hoc.jpg'; console.log('Video R2:', slugOf(meta)); }
    } catch { /* mạng lỗi: bỏ qua, lần đăng sau sẽ thử lại */ }
  }));
}

// Phần chung
const KHUNG = read('chung/khung.html');
const CSS_CHUNG = read('chung/giao-dien.css') + '\n' + read('chung/tho-le-nghia.css') + '\n' + read('chung/vong-hoc.css') + '\n' + read('chung/nghe-noi.css') + '\n' + read('chung/khung-ontario.css') + '\n' + read('chung/doc-ca-doan.css');
// Phông tập đọc (Andika) cho chữ, tiếng, từ: ghép sau cùng để thắng phông trong mau/*.css và bai-NN/bai.css
const CSS_TAP_DOC = read('chung/tap-doc.css');
// Bộ mẫu chung "Làng Trâu Con": hai dòng này luôn là link ngoài (không gộp, không bỏ) trong mọi trang đóng gói
const BO_MAU = '<link rel="stylesheet" href="https://mau.cvcec.org/v1/cvcec-chung.css">\n<script src="https://mau.cvcec.org/v1/cvcec-chung.js" defer></script>';
if (!KHUNG.includes(BO_MAU)) throw new Error('chung/khung.html thiếu hai dòng nạp bộ mẫu chung mau.cvcec.org/v1');
const JS_CHUNG = read('chung/chu-viet.js').replace(/^'use strict';\n/, '') + '\n' + read('chung/dong-co.js') + '\n' + read('chung/vong-hoc.js') + '\n' + read('chung/nghe-noi.js') + '\n' + read('chung/doc-ca-doan.js') + '\n' + read('chung/tho-le-nghia.js');
// Thơ lễ nghĩa: mỗi bài một đoạn thơ (chung/tho-le-nghia.json, mục "bai")
const THO_LN = JSON.parse(read('chung/tho-le-nghia.json'));
const thoLnOf = meta => { const m = !meta.on && THO_LN.bai[String(meta.so)]; if (!m) return null; const d = THO_LN.doan[m.doan - 1]; return { ...d, on: !!m.on }; };
// Hành trình (đợt H, 04-12-2026): 80 trạm xe buýt (Bài 1–80) và 64 làng văn hoá (Bài 81–145)
const TRAM = JSON.parse(read('chung/tram.json')), LANG = JSON.parse(read('chung/lang.json'));
const HT_REC = so => TRAM.tram.find(t => t.so === so) || LANG.lang.find(l => l.so === so) || null;
const CSS_HT = read('chung/hanh-trinh-the.css') + '\n' + read('chung/hanh-trinh.css');
const CSS_HT_THE = read('chung/hanh-trinh-the.css');
// Trang bài 1–145 (không gồm ôn tập): trạm / làng của bài + phần tặng bưu thiếp, tem ở màn hoàn thành
const htBaiOf = meta => { if (meta.on) return null; const rec = HT_REC(meta.so); if (!rec) return null;
  const lang = !!rec.nghe, phan = phanOf(meta);
  // ds: [số bài, tên trạm/làng] của cả con đường – để khoá trang bài chưa tới trạm (CVCEC 04-12-2026)
  const ds = lessons.filter(l => !l.meta.on && phanOf(l.meta) === phan).map(l => [l.meta.so, (HT_REC(l.meta.so) || {}).ten || '']);
  return { loai: lang ? 'lang' : 'tram', rec, mien: (lang ? LANG : TRAM).mien[rec.mien], phan, ds }; };
const JS_HT_BAI = read('chung/hanh-trinh-luu.js') + '\n' + read('chung/hanh-trinh-tranh.js') + '\n' + read('chung/hanh-trinh-the.js') + '\n' + read('chung/hanh-trinh-bai.js');
const jsHanhTrinh = meta => { const b = htBaiOf(meta); return b ? `const HT_BAI = ${JSON.stringify(b)};\n` + JS_HT_BAI + '\n' : ''; };
// Khung tham chiếu Ontario (03-12-2026): dữ liệu 80 bài (chung/khung-ontario.js) + phần hiển thị, chỉ ghép vào Bài 1–80
const JS_KHUNG = read('chung/khung-ontario.js') + '\n' + read('chung/khung-ontario-hien.js');
const KHUNG_ON = (() => { const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(read('chung/khung-ontario.js'), ctx); return ctx.window.TTV_KHUNG_ONTARIO; })();
const coKhung = meta => !meta.on && !!KHUNG_ON.bai[meta.so];
// Tệp ghi âm cũ đọc sai, đang chờ thu lại: vẫn giữ trong kho (không xoá) nhưng không đưa vào manifest, để trang dùng giọng máy
// đọc đúng chữ qua bộ mẫu. Thu lại xong (đè đúng tên tệp) thì bỏ tên khỏi danh sách này. Xem giong-ai/thu-tay.md.
// Danh sách: giong-ai/can-thu-lai.json (vd. chung/audio/chu-q.mp3 đọc "quy"; CVCEC quyết 03-12-2026 chữ q đọc là "quờ").
const CAN_THU_LAI = Object.keys(JSON.parse(read('giong-ai/can-thu-lai.json')).tep);
const sharedAudio = listMp3(join(ROOT, 'chung/audio')).filter(f => !CAN_THU_LAI.includes('chung/audio/' + f));
const MAU = {
  'bo-am': { js: read('chung/tranh.js') + '\n' + read('chung/net-chu.js') + '\n' + read('chung/tro-on.js') + '\n' + read('chung/mau/bo-am.js'), css: read('chung/mau/bo-am.css') + '\n' + read('chung/mau/tro-on.css'), body: '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><path id="measurePath" d="M0 0"/></svg>' },
  // Bài tập đọc (71–80) và văn hóa truyền thống (81–145): bộ 10 trò chơi đọc hiểu, dùng lại khung giao diện của bo-am.css
  'bo-doc': { js: read('chung/tranh.js') + '\n' + read('chung/net-chu.js') + '\n' + read('chung/tro-on.js') + '\n' + read('chung/mau/bo-doc.js'), css: read('chung/mau/bo-am.css') + '\n' + read('chung/mau/bo-doc.css') + '\n' + read('chung/mau/tro-on.css'), body: '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><path id="measurePath" d="M0 0"/></svg>' }
};
// Phiếu bài tập dựng tự động theo mẫu của bài
const PHIEU_MAU = { 'bo-am': 'phieu-am', 'bo-doc': 'phieu-doc' };

// Những gì tranh.js và bai.js cần khi chạy trong phiếu bài tập (không có bộ máy trò chơi)
const PHIEU_STUB = `const SV = (inner, vb = '0 0 100 100') => '<svg viewBox="' + vb + '" fill="none" stroke="#3A3B3C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
const SKIN = '#F6D2B8', HAND = '#F2C2A2', HAIR = '#3A3B3C';
const TONES = ['ngang', 'sac', 'huyen', 'hoi', 'nga', 'nang'];
const PHRASES = {}; const amSetup = () => {}; const docSetup = () => {};`;
// Từ có tranh của từng bài (để trò "Ôn từ vựng" ôn lại từ của các bài trước)
const TU_BAI = (() => {
  const base = PHIEU_STUB + '\n' + read('chung/chu-viet.js').replace(/^'use strict';\n/, '') + '\n' + read('chung/tranh.js');
  const out = [];
  for (const { dir, meta } of lessons) {
    if (!meta.mau) continue;
    try {
      const ctx = {}; vm.createContext(ctx);
      vm.runInContext(base + '\n' + read(join(dir, 'bai.js')) + `\n;this.R = (() => { const T = TRANH, ds = [];
        if (typeof AM !== 'undefined') { AM.khoa.forEach(k => ds.push([k.tu, k.tu])); Object.values(AM.tu).flat().forEach(w => ds.push([w, w])); }
        if (typeof DOC !== 'undefined' && DOC.khoi) DOC.khoi.forEach(k => ds.push([k.tu, k.tranh || k.tu]));
        return ds.filter(([w, k]) => T[k] && !/[A-ZĐ]/.test(w.charAt(0))); })();`, ctx);
      out.push({ so: meta.so, ds: ctx.R });
    } catch (e) { console.log(`(bỏ qua từ vựng của ${dir}: ${e.message})`); }
  }
  return out;
})();
const tuCuOf = so => { const m = new Map(); TU_BAI.filter(x => x.so < so).forEach(x => x.ds.forEach(([w, k]) => { m.delete(w); m.set(w, k); })); return [...m]; };

if (!only.length) rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, 'chung/img'), join(OUT, 'chung/img'), { recursive: true });
cpSync(join(ROOT, 'chung/video/tap-viet'), join(OUT, 'chung/video/tap-viet'), { recursive: true });
if (sharedAudio.length) cpSync(join(ROOT, 'chung/audio'), join(OUT, 'chung/audio'), { recursive: true });

for (const { dir, meta } of lessons) {
  const slug = slugOf(meta), nhan = nhanOf(meta);
  if (only.length && !only.includes(String(meta.so)) && !only.includes(slug)) continue;
  const out = join(OUT, slug);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, 'audio'), { recursive: true });

  const lesson = { so: meta.so, nhan, nhanEn: nhanEnOf(meta), on: meta.on || 0, slug, ten: meta.ten, tenEn: tenEnOf(meta), shortClips: meta.shortClips || [] };
  const mau = meta.mau ? MAU[meta.mau] : { js: '', css: '', body: '' };
  if (!mau) throw new Error(`Bài ${meta.so}: không có mẫu "${meta.mau}"`);
  const js = "'use strict';\n" +
    `const LESSON = ${JSON.stringify(lesson)};\nconst ASSET = '../chung/';\nconst TU_CU = ${JSON.stringify(meta.mau ? tuCuOf(meta.so) : [])};\nconst THO_LN = ${JSON.stringify(thoLnOf(meta))};\n` +
    JS_CHUNG + '\n' + jsHanhTrinh(meta) + (coKhung(meta) ? JS_KHUNG + '\n' : '') + mau.js + '\n' + read(join(dir, 'bai.js')) + '\nApp.init();';
  const css = CSS_CHUNG + '\n' + (htBaiOf(meta) ? CSS_HT_THE + '\n' : '') + mau.css + '\n' + (existsSync(join(ROOT, dir, 'bai.css')) ? read(join(dir, 'bai.css')) : '') + '\n' + CSS_TAP_DOC;
  const coPhieu = !!PHIEU_MAU[meta.mau] || existsSync(join(ROOT, dir, 'phieu-bai-tap.html')) || existsSync(join(ROOT, dir, 'phieu-bai-tap.pdf'));
  const phieuHref = existsSync(join(ROOT, dir, 'phieu-bai-tap.pdf')) && !existsSync(join(ROOT, dir, 'phieu-bai-tap.html')) && !PHIEU_MAU[meta.mau] ? 'phieu-bai-tap.pdf' : 'phieu-bai-tap.html';
  const NUT_PHIEU = coPhieu ? `<a class="btn ghost small" id="btnPhieu" href="${phieuHref}" data-en="Homework sheet">Phiếu bài tập</a>` : '';
    // video bài giảng: bai-NN/video/* (không đưa vào git) được chép sang site/<slug>/
  // Website thật: video + ảnh bìa trên Cloudflare R2 (link tuyệt đối trong bai.json).
  // Bản xem trước trên claude.ai (XEM_TRUOC=1) không mở được r2.dev, nên dùng "videoXemTruoc" (/_blob/… trong kho tệp
  // của bản xem trước) và ảnh bìa chép từ bai-NN/video/bai-hoc.jpg.
  const XEM = !!process.env.XEM_TRUOC;
  const vSrc = XEM ? (meta.videoXemTruoc || meta.video) : meta.video;
  const vPoster = XEM && meta.videoXemTruoc ? 'bai-hoc.jpg' : meta.poster;
  if (XEM && existsSync(join(ROOT, dir, 'video'))) cpSync(join(ROOT, dir, 'video'), out, { recursive: true, filter: f => !f.endsWith('.mp4') });
  const coVideo = vSrc && (XEM || !String(vSrc).startsWith('/_blob/'));
  const VIDEO = coVideo ? `<section class="bai-hoc" aria-labelledby="baiHocTitle"><h2 class="menu-title" id="baiHocTitle" data-en="Today\'s lesson video">Bài học hôm nay</h2>` +
    `<video class="bai-hoc-video" controls playsinline preload="metadata"${vPoster ? ` poster="${esc(vPoster)}"` : ''} src="${esc(vSrc)}"></video></section>` +
    `<script>document.addEventListener('click', e => { if (e.target.closest('#cards, #btnStart')) document.querySelectorAll('video.bai-hoc-video').forEach(v => v.pause()); });</script>` : '';
  const tenEn = tenEnOf(meta);
  // Tiêu đề trang chính ở EN: "Lesson 12: Sound gi" + tên tiếng Việt (lang="vi") ở dòng dưới
  const H1_EN = esc(`<span class="so-bai">${nhanEnOf(meta)}:</span> ` + (tenEn ? esc(tenEn) + ` <span class="ten-vi" lang="vi">${esc(meta.ten)}</span>` : `<span lang="vi">${esc(meta.ten)}</span>`));
  // Dải chữ dưới tiêu đề: nhãn "Văn hóa truyền thống" là giao diện (dịch); âm, vần là chữ bài học (giữ, lang="vi")
  const heroThem = (meta.heroThem || '')
    .replace('>Văn hóa truyền thống</p>', ' data-en="Traditional Culture">Văn hóa truyền thống</p>')
    .replace('>Tập đọc</p>', ' data-en="Reading practice">Tập đọc</p>')
    .replace('aria-label="Tập đọc"', 'aria-label="Tập đọc" data-en-aria-label="Reading practice"')
    .replace('aria-label="11 phụ âm ghép"', 'aria-label="11 phụ âm ghép" data-en-aria-label="11 consonant clusters"')
    .replace('>nguyên âm · phụ âm · phụ âm ghép · 6 thanh</p>', ' data-en="vowels · consonants · consonant clusters · 6 tones">nguyên âm · phụ âm · phụ âm ghép · 6 thanh</p>')
    .replace(/aria-label="(Âm|Vần) ([^"]*)"/, (_, l, x) => { const y = x.replace(/ và (âm|vần) /g, ' and '); const nhieu = /,| and /.test(y);
      return `aria-label="${l} ${x}" data-en-aria-label="${l === 'Âm' ? (nhieu ? 'Sounds' : 'Sound') : (nhieu ? 'Rhymes' : 'Rhyme')} ${y}"`; })
    .replace('aria-label="Văn hóa truyền thống"', 'aria-label="Văn hóa truyền thống" data-en-aria-label="Traditional Culture"')
    .replace(/aria-label="Ôn (Bài [^"]*)"/, (_, x) => `aria-label="Ôn ${x}" data-en-aria-label="Review of ${x.replace('Bài', 'Lessons')}"`)
    .replace(/<p class="digraph-strip"(?![^>]*data-en=)/, '<p class="digraph-strip" lang="vi"');
  const fill = { VIDEO, PHAN: phanOf(meta), TRAM: Math.floor(meta.so), SO: meta.so, NHAN: nhan, NHAN_EN: nhanEnOf(meta), H1_EN, TEN: esc(meta.ten), MO_TA: esc(meta.moTa || ''), ASSET: '../chung/', HERO_THEM: heroThem, BODY_TRUOC: mau.body + (meta.bodyTruoc || ''), NUT_PHIEU, CSS: css, JS: js };
  // Thay CSS và JS sau cùng, để chữ {{…}} trong mã không bị thay nhầm
  let html = KHUNG;
  for (const k of ['PHAN', 'TRAM', 'NHAN_EN', 'H1_EN', 'NHAN', 'SO', 'TEN', 'MO_TA', 'ASSET', 'HERO_THEM', 'BODY_TRUOC', 'NUT_PHIEU', 'VIDEO']) html = html.split('{{' + k + '}}').join(String(fill[k]));
  html = html.replace('{{CSS}}', () => css).replace('{{JS}}', () => js);
  writeFileSync(join(out, 'index.html'), html);

  // File ghi âm riêng của bài + manifest tự tạo (không cần sửa tay)
  const own = listMp3(join(ROOT, dir, 'audio')).filter(f => !CAN_THU_LAI.includes(dir + '/audio/' + f));
  own.forEach(f => cpSync(join(ROOT, dir, 'audio', f), join(out, 'audio', f)));
  writeFileSync(join(out, 'audio/manifest.json'), JSON.stringify({ files: own, chung: sharedAudio }, null, 2) + '\n');
  // Phiếu bài tập về nhà dùng chung cho bài dạy âm (dựng từ dữ liệu AM); bài có file phiếu riêng thì dùng file riêng
  if (PHIEU_MAU[meta.mau] && !existsSync(join(ROOT, dir, 'phieu-bai-tap.html'))) {
    const pm = 'chung/mau/' + PHIEU_MAU[meta.mau];
    const qr = qrcode(0, 'M'); qr.addData(SITE_URL + slug + '/'); qr.make();
    const pjs = "'use strict';\n" + `const LESSON = ${JSON.stringify(lesson)};\n` +
      read('chung/chu-viet.js').replace(/^'use strict';\n/, '') + '\n' + read('chung/net-chu.js') + '\n' + PHIEU_STUB + '\n' +
      `const QR_SVG = ${JSON.stringify(qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true }))};\n` +
      read('chung/tranh.js') + '\n' + read(join(dir, 'bai.js')) + '\n' + read(pm + '.js');
    let ph = read(pm + '.html').split('{{NHAN}}').join(nhan).split('{{SO}}').join(String(meta.so));
    writeFileSync(join(out, 'phieu-bai-tap.html'), ph.replace('{{JS}}', () => pjs));
  }
  for (const extra of ['phieu-bai-tap.html', 'phieu-bai-tap.pdf']) if (existsSync(join(ROOT, dir, extra))) cpSync(join(ROOT, dir, extra), join(out, extra));
  console.log(`${nhan}: site/${slug}/index.html (${(statSync(join(out, 'index.html')).size / 1024).toFixed(0)} KB, ${own.length} file ghi âm riêng)`);
}

// Trang chủ: HÀNH TRÌNH (đợt H, CVCEC 04-12-2026) thay cho danh sách bài
//   "/" và ?phan=tieng-viet: xe buýt 80 trạm Cao Bằng → Cà Mau (chung/tram.json, Bài N = trạm N); bài ôn tập là "trạm nghỉ"
//   ?phan=van-hoa: thăm 64 làng văn hoá ba miền (chung/lang.json, Bài 81–145)
// Mã trang: chung/hanh-trinh*.js, chung/hanh-trinh*.css. Khoá lưu mới duy nhất: 'ttvce-hanh-trinh' (chung/hanh-trinh-luu.js).
const duLieuHT = phan => {
  const ds = lessons.filter(l => !l.meta.on && phanOf(l.meta) === phan).map(({ meta }) => ({ so: meta.so, slug: slugOf(meta), ten: meta.ten, tenEn: tenEnOf(meta), rec: HT_REC(meta.so) }));
  const thieu = ds.filter(b => !b.rec); if (thieu.length) throw new Error('Hành trình thiếu trạm/làng cho bài ' + thieu.map(b => b.so).join(', '));
  lessons.filter(l => l.meta.on && phanOf(l.meta) === phan).forEach(({ meta }) => {
    const b = ds.filter(x => x.so < meta.so).pop(); if (b) (b.on = b.on || []).push({ slug: slugOf(meta) });
  });
  ds.forEach(b => { b.rec = { ...b.rec }; delete b.rec.so; });
  return phan === 'van-hoa'
    ? { phan, loai: 'lang', mien: LANG.mien, ds, thu: 'bai-81' }
    : { phan, loai: 'tram', mien: TRAM.mien, ds, thu: 'bai-1', sang: { href: '?phan=van-hoa', vi: '🏮 Đi tiếp: thăm các làng văn hoá (Văn hoá truyền thống)', en: '🏮 Next: visit the culture villages (Traditional Culture)' } };
};
const HT_DATA = { 'tieng-viet': duLieuHT('tieng-viet'), 'van-hoa': duLieuHT('van-hoa') };
const JS_HT = read('chung/hanh-trinh-luu.js') + '\n' + read('chung/hanh-trinh-tranh.js') + '\n' + read('chung/hanh-trinh-the.js') + '\n' + read('chung/hanh-trinh.js');
writeFileSync(join(OUT, 'index.html'), `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Trường Tiếng Việt Của Em</title>
<meta name="description" content="Hành trình học tiếng Việt cùng Trâu Con: 80 trạm xe buýt từ Cao Bằng đến Cà Mau và 64 làng văn hoá ba miền.">
<link rel="icon" type="image/png" href="chung/img/trau-con.png">
${BO_MAU}
<style>
${CSS_CHUNG}
${CSS_HT}
.phan-mo-ta{margin:4px 0 10px; font-weight:700}
.menu-dau{display:flex; align-items:center; justify-content:space-between; gap:10px 16px; flex-wrap:wrap; margin:8px 0 6px}
.menu-dau .menu-title{margin:0}
.menu-dau .ttv-nut-phu{text-decoration:none}
</style>
</head>
<body>
<div class="app">
  <main>
    <section class="screen" aria-labelledby="homeTitle">
      <!-- Banner: ảnh Trâu Con của bộ mẫu (data-ttv-banner đặt theo ?phan, CVCEC 14-12-2026); dự phòng: tranh 2D (HTT.banner) + Trâu Con ảnh chính thức (CVCEC 04-12-2026) -->
      <div class="ht-banner" id="htBanner"><img class="ht-banner-trau" id="trauGoc" alt="Trâu Con" data-en-alt="Trâu Con, the little buffalo" width="292" height="353"></div>
      <div class="ht-tieu-de">
        <p class="eyebrow" lang="vi">Trường Tiếng Việt Của Em</p>
        <h1 id="homeTitle" data-en="Basic Vietnamese">Tiếng Việt cơ bản</h1>
        <p class="phan-mo-ta" id="phanMoTa"></p>
      </div>
      <!-- Lời chào của Trâu Con chuyển sang Sổ tay hướng dẫn của cổng (CVCEC duyệt 30-11-2026); script dưới đổi #goc-… theo phần -->
      <div class="menu-dau">
        <h2 class="menu-title" id="menuTitle">Hành trình</h2>
        <a class="ttv-nut-phu ttv-nut-nho" id="soTay" href="https://vietclass.cvcec.org/guide-book/#goc-baihoc" data-ttv-so-tay="baihoc" data-en="Guide book">Sổ tay hướng dẫn</a>
      </div>
      <div id="hanhTrinh" class="hanh-trinh"></div>
      <noscript><p>Trang hành trình cần bật JavaScript.</p></noscript>
    </section>
  </main>
</div>
<script>
var HT_DU_LIEU = ${JSON.stringify(HT_DATA)};
${JS_HT}
// Phần đang mở (?phan=tieng-viet | van-hoa); "/" là Tiếng Việt cơ bản
var PHAN = { 'tieng-viet': { goc: 'baihoc', ten: 'Tiếng Việt cơ bản', moTa: 'Lên xe buýt cùng Trâu Con: 80 trạm từ Cao Bằng đến Cà Mau. Học xong mỗi trạm, các bạn nhận một tấm bưu thiếp.',
                              tenEn: 'Basic Vietnamese', moTaEn: 'Hop on the bus with <span lang="vi">Trâu Con</span>: 80 stops from <span lang="vi">Cao Bằng</span> to <span lang="vi">Cà Mau</span>. Finish each stop to get a postcard.',
                              menu: 'Hành trình xe buýt', menuEn: 'Bus journey' },
             'van-hoa': { goc: 'vanhoa', ten: 'Văn hoá truyền thống', moTa: 'Đi thăm 64 làng văn hoá ba miền Bắc – Trung – Nam. Học xong mỗi làng, các bạn nhận một con tem kèm lời chúc.',
                          tenEn: 'Traditional Culture', moTaEn: 'Visit 64 culture villages across the North, Centre and South. Finish each village to get a stamp with a wish.',
                          menu: 'Thăm làng văn hoá', menuEn: 'Village journey' } };
var phan = (new URLSearchParams(location.search).get('phan') || '');
if (!PHAN[phan]) phan = 'tieng-viet';
var ph = PHAN[phan];
// Song ngữ VI/EN theo bộ mẫu chung (TTV.ngonNgu(), sự kiện "ttv-ngon-ngu"); trước khi bộ mẫu chạy thì đọc khoá "ttv-ngon-ngu" của bộ mẫu (chỉ đọc)
function laEn() {
  try { if (window.TTV && window.TTV.ngonNgu) return window.TTV.ngonNgu() === 'en'; } catch (e) {}
  try { return localStorage.getItem('ttv-ngon-ngu') === 'en'; } catch (e) { return false; }
}
function dichTrang() {
  var en = laEn();
  document.documentElement.lang = en ? 'en' : 'vi';
  document.querySelectorAll('[data-en]').forEach(function (el) {
    if (!el.hasAttribute('data-vi')) el.setAttribute('data-vi', el.textContent);
    el.textContent = en ? el.getAttribute('data-en') : el.getAttribute('data-vi');
  });
  ['aria-label', 'alt'].forEach(function (a) { document.querySelectorAll('[data-en-' + a + ']').forEach(function (el) {
    if (!el.hasAttribute('data-vi-' + a)) el.setAttribute('data-vi-' + a, el.getAttribute(a) || '');
    el.setAttribute(a, en ? el.getAttribute('data-en-' + a) : el.getAttribute('data-vi-' + a));
  }); });
  document.getElementById('homeTitle').textContent = en ? ph.tenEn : ph.ten;
  document.getElementById('phanMoTa').innerHTML = en ? ph.moTaEn : ph.moTa; // moTaEn có tên riêng tiếng Việt gắn lang="vi" (chuỗi cố định trong trang)
  document.getElementById('menuTitle').textContent = en ? ph.menuEn : ph.menu;
  document.title = (en ? ph.tenEn : ph.ten) + ' – Trường Tiếng Việt Của Em';
}
// Nút "Sổ tay hướng dẫn": mở đúng mục của góc trong Guide book của cổng (bộ mẫu chung bắt sự kiện bấm theo data-ttv-so-tay)
var soTay = document.getElementById('soTay'); soTay.href = 'https://vietclass.cvcec.org/guide-book/#goc-' + ph.goc; soTay.setAttribute('data-ttv-so-tay', ph.goc);
dichTrang();
var DU = HT_DU_LIEU[phan];
document.getElementById('htBanner').insertAdjacentHTML('afterbegin', HTT.banner(DU.loai));
// Banner ảnh Trâu Con của bộ mẫu (CVCEC duyệt 14-12-2026): ảnh theo phần đang mở. Bộ mẫu (defer) tự chèn ảnh khi khởi động;
// ảnh lỗi thì bộ mẫu gỡ ảnh, tranh 2D ở trên vẫn hiện.
document.getElementById('htBanner').setAttribute('data-ttv-banner', phan === 'van-hoa' ? 'van-hoa' : 'xe-buyt');
if (window.TTV && TTV.veBannerAnh) TTV.veBannerAnh();
DU.dangNhap = 'https://vietclass.cvcec.org/dang-nhap/?ve=%2F'; DU.dangKy = 'https://vietclass.cvcec.org/dang-nhap/?che-do=ky&ve=%2F';
HTDuong.bat(DU, document.getElementById('hanhTrinh'));
document.addEventListener('ttv-ngon-ngu', function () { dichTrang(); HTDuong.ve(); });
document.addEventListener('DOMContentLoaded', function () { dichTrang(); if (laEn() !== (document.documentElement.lang === 'en')) HTDuong.ve(); });
// Học thử: cổng báo chế độ qua bộ mẫu chung (TTV.cheDoHoc(), sự kiện "ttv-che-do"). Khách chỉ học bài thử của phần
// (Bài 1 hoặc Bài 81); các trạm khác mở trang đăng nhập của cổng (cùng tab), kèm lời mời đăng nhập.
function hocThu() {
  var T = window.TTV; if (!T || !T.cheDoHoc) return;
  var dn = function (ky) { return T.duongDangNhap ? T.duongDangNhap(ky) : null; };
  HTDuong.datThu(T.cheDoHoc() === 'thu', dn(false), dn(true));
}
document.addEventListener('ttv-che-do', hocThu);
document.addEventListener('DOMContentLoaded', hocThu);
// Màu và ảnh Trâu Con của góc lấy từ TTV_DANH_SACH của bộ mẫu (cả khi mở ở tên miền khác).
// Ảnh chính thức tải từ bộ mẫu (nhẹ); không có bộ mẫu thì dùng ảnh trong kho (chung/img/trau-con.png).
document.addEventListener('DOMContentLoaded', function () {
  var T = window.TTV, m = T && T.goc && (T.goc(ph.goc) || T.goc('baihoc')), img = document.getElementById('trauGoc');
  img.onerror = function () { img.onerror = null; img.src = 'chung/img/trau-con.png'; };
  if (!m) { img.src = 'chung/img/trau-con.png'; return; }
  if (!T.gocHienTai()) { var s = document.documentElement.style; s.setProperty('--ttv-goc', m.mau); s.setProperty('--ttv-goc-dam', m.mau_dam); s.setProperty('--ttv-goc-nhat', m.mau_nhat); }
  img.src = T.anh(m.trau);
});
</script>
</body>
</html>
`);
console.log(`Trang hành trình: site/index.html (${(statSync(join(OUT, 'index.html')).size / 1024).toFixed(0)} KB; ${HT_DATA['tieng-viet'].ds.length} trạm, ${HT_DATA['van-hoa'].ds.length} làng)`);
