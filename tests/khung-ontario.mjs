// Kiểm khung tham chiếu Ontario (chung/khung-ontario.js) cho Tiếng Việt cơ bản, Bài 1–80.
//   node tests/khung-ontario.mjs            → kiểm dữ liệu (không cần trình duyệt)
//   node tools/build.mjs && node tests/khung-ontario.mjs --trang
//                                            → kiểm thêm: mạch của mỗi bài khớp GAME_ORDER + GAME_BUOC thật, mạch tuỳ chọn khớp "Chơi thêm" (cần Playwright)
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(join(ROOT, 'chung/khung-ontario.js'), 'utf8'), ctx);
const K = ctx.window.TTV_KHUNG_ONTARIO;
let loi = 0;
const sai = m => { loi++; console.log('✗ ' + m); };
const MACH = ['N0', 'N1', 'N2', 'N3', 'N4', 'N5'];

if (Object.keys(K.mach).join() !== MACH.join()) sai('mạch phải là N0–N5');
const so = Object.keys(K.bai).map(Number).sort((a, b) => a - b);
if (so.length !== 80 || so[0] !== 1 || so[79] !== 80) sai(`cần đủ Bài 1–80, đang có ${so.length} bài`);
// Lời tuyên bố: chỉ tham chiếu, không ghi "đạt chuẩn"/"được công nhận" (trừ câu phủ định "không được Bộ công nhận")
const txt = JSON.stringify(K.bai) + JSON.stringify(K.mach) + JSON.stringify(K.muc);
if (/đạt chuẩn|công nhận|certif|accredit|recogni[sz]ed|chứng chỉ|Bậc \d|level \d/i.test(txt)) sai('dữ liệu hiện cho người học có chữ "đạt chuẩn/công nhận/chứng chỉ/bậc"');
if (!/không được Bộ công nhận/.test(K.ghiChu.vi) || !/not recognized/.test(K.ghiChu.en)) sai('thiếu lời "không được Bộ công nhận" trong ghiChu');
// Thang 4 mức: mức 3 bắt đầu đúng ở 80%
if (K.muc.length !== 4 || K.muc[2].tu !== 0.8) sai('thang 4 mức: mức 3 phải bắt đầu ở 80%');
// CVCEC 03-12-2026: <50% 🌱 · 50–79% 🌿 · 80–84% 🌳 · ≥85% ⭐; chỉ theo tỉ lệ, không còn điều kiện 3 sao
if (K.muc[0].tu !== 0 || K.muc[1].tu !== 0.5 || K.muc[3].tu !== 0.85) sai('thang 4 mức: ngưỡng phải là 0 / 50% / 80% / 85%');
if (K.muc.some(x => 'canBaSao' in x)) sai('thang 4 mức: đã bỏ điều kiện canBaSao (mức chỉ theo tỉ lệ đúng)');
if (K.muc.map(x => x.bieuTuong).join('') !== '🌱🌿🌳⭐') sai('thang 4 mức: biểu tượng phải là 🌱 🌿 🌳 ⭐');

for (const n of so) {
  const b = K.bai[n], t = `Bài ${n}`;
  const ch = K.chang[b.chang];
  if (!ch || n < ch.tu || n > ch.den) sai(`${t}: chặng ${b.chang} không khớp số bài`);
  if (!b.mach.length || b.mach.some(m => !MACH.includes(m))) sai(`${t}: mạch không hợp lệ ${b.mach}`);
  if (b.mach.join() !== MACH.filter(m => b.mach.includes(m)).join()) sai(`${t}: mạch chưa xếp theo thứ tự N0–N5`);
  if (b.tuyChon.some(m => b.mach.includes(m))) sai(`${t}: mạch tuỳ chọn trùng mạch chính`);
  if (!K.troMach[b.mau]) sai(`${t}: không có troMach["${b.mau}"]`);
  b.thamChieu.forEach(c => { if (!K.thamChieu[c]) sai(`${t}: mã tham chiếu "${c}" không có trong danh sách`); });
  // CVCEC 04-12-2026: thẻ đầu bài là "Hôm nay mình học: …" / "Today’s lesson: …" (bỏ "Mình làm được…" / "I can…")
  if (!b.homNayHoc || b.homNayHoc.length < 1 || b.homNayHoc.length > 3) sai(`${t}: cần 1–3 vế "Hôm nay mình học: …"`);
  (b.homNayHoc || []).forEach(c => {
    if (!/^\p{Ll}/u.test(c[0]) || (c[2] && !/^\p{Ll}/u.test(c[2]))) sai(`${t}: vế phải viết thường (nối sau "Hôm nay mình học:"): ${c[0]}`);
    if (/^Mình |làm được|(^|\s)được(\s|[.,]|$)/.test(c[0]) || (c[2] && /làm được|(^|\s)được(\s|[.,]|$)/.test(c[2]))) sai(`${t}: vế không dùng "Mình…được": ${c[0]}`);
    if (!/^\p{Ll}/u.test(c[1]) || /\bI can\b/.test(c[1])) sai(`${t}: vế English viết thường, không "I can": ${c[1]}`);
    if (c[0].split(/\s+/).length > 14) sai(`${t}: câu quá dài: ${c[0]}`);
    if (c[0].normalize('NFC') !== c[0] || c[1].normalize('NFC') !== c[1]) sai(`${t}: chữ chưa chuẩn NFC`);
    if ((c[1].match(/\{/g) || []).length !== (c[1].match(/\}/g) || []).length) sai(`${t}: dấu {…} không khép: ${c[1]}`);
  });
}
const dem = Object.fromEntries(MACH.map(m => [m, so.filter(n => K.bai[n].mach.includes(m)).length]));
console.log('Số bài mỗi mạch:', JSON.stringify(dem));

// Mạch phải đúng bằng hợp mạch của các trò trong GAME_ORDER thật (đọc từ trang đã dựng)
if (process.argv.includes('--trang')) {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch(); const page = await browser.newPage();
  await page.route(/^https?:\/\//, r => r.abort());
  for (const n of so) {
    const f = join(ROOT, 'site', 'bai-' + n, 'index.html');
    if (!existsSync(f)) { sai(`Bài ${n}: chưa dựng site/bai-${n}/ (chạy node tools/build.mjs)`); continue; }
    await page.goto('file://' + f);
    const r = await page.evaluate(() => ({ order: GAME_ORDER.slice(), buoc: GAME_BUOC.map(x => x.id), them: GAME_THEM.slice(), tc: Object.keys(GAMES).filter(id => GAMES[id].tuyChon), co: typeof KhungOn !== 'undefined' && !!KhungOn }));
    const b = K.bai[n], tro = K.troMach[b.mau], troTC = K.troTuyChon[b.mau] || {};
    if (!r.co) sai(`Bài ${n}: trang không có KhungOn`);
    // Mạch chính = trò tính tiến độ (GAME_ORDER) + bước không tính điểm trong vòng học (GAME_BUOC, vd. Nghe – nói lại)
    const chinh = [...r.order, ...r.buoc];
    const thieu = chinh.filter(id => !tro[id]);
    if (thieu.length) { sai(`Bài ${n}: trò ${thieu} chưa có trong troMach["${b.mau}"]`); continue; }
    const m = MACH.filter(x => chinh.some(id => tro[id].includes(x)));
    if (m.join() !== b.mach.join()) sai(`Bài ${n}: mạch ghi ${b.mach} nhưng trò thật luyện ${m}`);
    // Mạch tuỳ chọn = mạch của "Chơi thêm" + trò tuỳ chọn (thơ), trừ mạch chính
    const phu = [...r.them, ...r.tc];
    const khongCo = phu.filter(id => !troTC[id] && !tro[id]);
    if (khongCo.length) sai(`Bài ${n}: trò tuỳ chọn ${khongCo} chưa có trong troTuyChon/troMach["${b.mau}"]`);
    const mt = MACH.filter(x => !m.includes(x) && phu.some(id => (troTC[id] || tro[id] || []).includes(x)));
    if (mt.join() !== b.tuyChon.join()) sai(`Bài ${n}: mạch tuỳ chọn ghi ${b.tuyChon} nhưng trò tuỳ chọn thật luyện ${mt}`);
  }
  // Bài ngoài 1–80 không ghép khung
  for (const s of ['bai-81', 'on-tap-1']) {
    const f = join(ROOT, 'site', s, 'index.html'); if (!existsSync(f)) continue;
    await page.goto('file://' + f);
    if (await page.evaluate(() => typeof KhungOn !== 'undefined')) sai(`${s}: không được ghép khung Ontario`);
  }
  await browser.close();
}
console.log(loi ? `${loi} lỗi` : '✓ Khung Ontario hợp lệ');
process.exit(loi ? 1 : 0);
