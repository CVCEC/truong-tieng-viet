/* =====================================================================
   TRANH HÀNH TRÌNH (CVCEC yêu cầu 04-12-2026) – hình SVG tự vẽ, kiểu sách tranh phẳng "Làng Trâu Con"
   - HTT.canh(ma)  : cảnh một trạm xe buýt (Tiếng Việt cơ bản, Bài 1–80) – chung/tram.json, trường "canh"
   - HTT.nghe(ma)  : cảnh một làng nghề / làng văn hoá (Văn hoá truyền thống, Bài 81–145) – chung/lang.json, trường "nghe"
   - HTT.xe()      : xe buýt của Trâu Con
   - HTT.banDo(cfg): nền bản đồ hành trình liền mạch (đổi cảnh theo vùng) + con đường; HTT.banner(loai): tranh đầu trang
   Khung hình 160 × 100. Màu: biến --ttv-* của bộ mẫu và màu góc (--ttv-goc…); màu riêng của tranh (nước, đá, cát…)
   là biến --ht-* khai báo ở trang (chung/hanh-trinh.css), có màu dự phòng. Không có ảnh Trâu Con trong tranh:
   Trâu Con luôn là ảnh chính thức (thẻ <img>), đặt ngoài tranh.
   Chạy được cả ở trang chủ (ES5, không cần dong-co.js) và trong bài.
   ===================================================================== */
var HTT = (function () {
  var V = 'stroke="var(--ht-net,#3A3B3C)" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"';
  var C = {
    troi: 'var(--ttv-troi,#BDE5F8)', may: 'var(--ttv-may,#FFF)', nang: 'var(--ttv-mat-troi,#FCE6A4)', sao: 'var(--ttv-sao,#F0B050)',
    lua: 'var(--ttv-lua,#8CC63F)', luaDam: 'var(--ttv-lua-dam,#6FAE35)', luaSang: 'var(--ttv-lua-sang,#A9D86E)', rom: 'var(--ttv-kem-rom,#F8E3B0)',
    son: 'var(--ttv-chinh,#C83818)', sonDam: 'var(--ttv-chinh-dam,#8E2810)', muc: 'var(--ttv-chu,#003060)', nen: 'var(--ttv-nen,#FFF8EC)',
    goc: 'var(--ttv-goc,#3A86D4)', gocDam: 'var(--ttv-goc-dam,#1F5FA8)', gocNhat: 'var(--ttv-goc-nhat,#DEEBF9)',
    nuoc: 'var(--ht-nuoc,#5BB7E0)', nuocDam: 'var(--ht-nuoc-dam,#2F86B8)', da: 'var(--ht-da,#9AA5A8)', daDam: 'var(--ht-da-dam,#6E7B80)',
    cat: 'var(--ht-cat,#F2D49B)', dat: 'var(--ht-dat,#C9733F)', go: 'var(--ht-go,#A9774A)', hong: 'var(--ht-hong,#F29BB8)', tim: 'var(--ht-tim,#B27CD6)'
  };
  var p = function (d, f, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '" ' + V + (x || '') + '/>'; };
  var r = function (x, y, w, hh, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + f + '" ' + V + '/>'; };
  var c = function (x, y, rr, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + rr + '" fill="' + f + '" ' + V + '/>'; };
  var e = function (x, y, rx, ry, f) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" ' + V + '/>'; };
  var ln = function (d, m, w, x) { return '<path d="' + d + '" fill="none" stroke="' + (m || 'var(--ht-net,#3A3B3C)') + '" stroke-width="' + (w || 1.2) + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>'; };
  var khong = function (s) { return s.replace(new RegExp(V.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), 'stroke="none"'); };

  // ---- Nền ----
  function troi(mau) { return '<rect width="160" height="100" fill="' + (mau || C.troi) + '"/>'; }
  function matTroi(x, y) { return khong(c(x || 132, y || 20, 9, C.nang)); }
  function may(x, y, s) { s = s || 1; return khong(p('M' + x + ' ' + y + 'h' + 22 * s + 'a' + 6 * s + ' ' + 6 * s + ' 0 0 0-6-' + 7 * s + 'a' + 8 * s + ' ' + 8 * s + ' 0 0 0-14 0a' + 5 * s + ' ' + 5 * s + ' 0 0 0-2 ' + 7 * s + 'z', C.may)); }
  function dat(y, mau) { return p('M-2 ' + y + 'C40 ' + (y - 6) + ' 110 ' + (y + 5) + ' 162 ' + (y - 3) + 'V102H-2Z', mau || C.lua); }
  function nuoc(y, mau) { return p('M-2 ' + y + 'H162V102H-2Z', mau || C.nuoc) + ln('M14 ' + (y + 8) + 'q6-3 12 0M60 ' + (y + 14) + 'q6-3 12 0M110 ' + (y + 6) + 'q6-3 12 0M128 ' + (y + 18) + 'q6-3 12 0', C.may, 1.6); }
  function song(y) { return p('M-2 ' + y + 'C40 ' + (y + 10) + ' 90 ' + (y - 6) + ' 162 ' + (y + 4) + 'V' + (y + 16) + 'C100 ' + (y + 8) + ' 50 ' + (y + 22) + ' -2 ' + (y + 14) + 'Z', C.nuoc); }
  function nuiDa(x, y, w, hh, mau) { return p('M' + x + ' ' + y + 'C' + (x + 2) + ' ' + (y - hh * .7) + ' ' + (x + w * .2) + ' ' + (y - hh) + ' ' + (x + w * .5) + ' ' + (y - hh) + 'S' + (x + w - 2) + ' ' + (y - hh * .6) + ' ' + (x + w) + ' ' + y + 'Z', mau || C.luaDam); }
  function nui(x, y, w, hh, mau, tuyet) { var d = 'M' + x + ' ' + y + 'L' + (x + w / 2) + ' ' + (y - hh) + 'L' + (x + w) + ' ' + y + 'Z'; return p(d, mau || C.da) + (tuyet ? p('M' + (x + w * .38) + ' ' + (y - hh * .76) + 'L' + (x + w / 2) + ' ' + (y - hh) + 'L' + (x + w * .62) + ' ' + (y - hh * .76) + 'l-4 3-3-3-4 3z', C.may) : ''); }
  function doi(y, mau) { return p('M-2 ' + y + 'C30 ' + (y - 22) + ' 60 ' + (y - 22) + ' 90 ' + (y - 4) + 'S140 ' + (y - 20) + ' 162 ' + (y - 10) + 'V102H-2Z', mau || C.luaDam); }

  // ---- Vật ----
  function cay(x, y, s, mau) { s = s || 1; return r(x - 1.5 * s, y - 8 * s, 3 * s, 8 * s, C.go) + c(x, y - 13 * s, 7 * s, mau || C.luaDam); }
  function thong(x, y, s) { s = s || 1; return r(x - 1.2 * s, y - 5 * s, 2.4 * s, 5 * s, C.go) + p('M' + x + ' ' + (y - 26 * s) + 'l' + 8 * s + ' ' + 12 * s + 'h-' + 3 * s + 'l' + 5 * s + ' ' + 9 * s + 'h-' + 20 * s + 'l' + 5 * s + '-' + 9 * s + 'h-' + 3 * s + 'z', C.luaDam); }
  function dua(x, y, s) { s = s || 1; return ln('M' + x + ' ' + y + 'q' + 3 * s + '-' + 14 * s + ' ' + 1 * s + '-' + 28 * s, null, 3 * s) + p('M' + (x + s) + ' ' + (y - 28 * s) + 'q-' + 10 * s + '-' + 4 * s + '-' + 15 * s + ' ' + 4 * s + 'q' + 8 * s + '-' + 6 * s + ' ' + 15 * s + '-' + 4 * s + 'zM' + (x + s) + ' ' + (y - 28 * s) + 'q' + 10 * s + '-' + 5 * s + ' ' + 15 * s + ' ' + 3 * s + 'q-' + 8 * s + '-' + 5 * s + '-' + 15 * s + '-' + 3 * s + 'zM' + (x + s) + ' ' + (y - 28 * s) + 'q-' + 3 * s + '-' + 9 * s + ' ' + 4 * s + '-' + 11 * s + 'q-' + 2 * s + ' ' + 5 * s + '-' + 4 * s + ' ' + 11 * s + 'z', C.lua) + c(x + 2 * s, y - 25 * s, 2 * s, C.go); }
  function duoc(x, y, s) { s = s || 1; return ln('M' + (x - 6 * s) + ' ' + y + 'q' + 4 * s + '-' + 8 * s + ' ' + 6 * s + '-' + 10 * s + 'M' + (x + 6 * s) + ' ' + y + 'q-' + 4 * s + '-' + 8 * s + '-' + 6 * s + '-' + 10 * s + 'M' + x + ' ' + y + 'v-' + 18 * s, null, 1.8 * s) + e(x, y - 22 * s, 10 * s, 7 * s, C.luaDam); }
  function tram(x, y, s) { s = s || 1; return ln('M' + x + ' ' + y + 'v-' + 22 * s, C.rom, 2 * s) + e(x, y - 25 * s, 5 * s, 9 * s, C.lua); }
  function thuyen(x, y, s, mau) { s = s || 1; return p('M' + (x - 14 * s) + ' ' + y + 'h' + 28 * s + 'l-' + 5 * s + ' ' + 6 * s + 'h-' + 18 * s + 'z', mau || C.go); }
  function buom(x, y, s) { s = s || 1; return p('M' + x + ' ' + y + 'v-' + 18 * s, 'none') + p('M' + (x + 1) + ' ' + (y - 17 * s) + 'q' + 10 * s + ' ' + 6 * s + ' ' + 2 * s + ' ' + 15 * s + 'z', C.rom); }
  function nha(x, y, w, mau, mai) { return r(x, y - 12, w, 12, mau || C.nen) + p('M' + (x - 3) + ' ' + (y - 11) + 'L' + (x + w / 2) + ' ' + (y - 22) + 'L' + (x + w + 3) + ' ' + (y - 11) + 'Z', mai || C.son) + r(x + w / 2 - 2.5, y - 7, 5, 7, C.go); }
  function chim(x, y) { return p('M' + x + ' ' + y + 'q3-3 5 0q2-3 5 0', 'none'); }
  function hoa(x, y, mau) { return khong(c(x - 2, y, 2.2, mau) + c(x + 2, y, 2.2, mau) + c(x, y - 2, 2.2, mau) + c(x, y + 2, 2.2, mau)) + c(x, y, 1.3, C.sao); }
  function maiCong(x, y, w, mau) { return p('M' + (x - 6) + ' ' + y + 'q4 0 6-4h' + w + 'q2 4 6 4l-4 3H' + (x - 2) + 'z', mau || C.son); }
  function thap(x, y, s, mau) { s = s || 1; return p('M' + (x - 10 * s) + ' ' + y + 'v-' + 20 * s + 'h' + 20 * s + 'v' + 20 * s + 'zM' + (x - 8 * s) + ' ' + (y - 20 * s) + 'l' + 2 * s + '-' + 8 * s + 'h' + 12 * s + 'l' + 2 * s + ' ' + 8 * s + 'zM' + (x - 5 * s) + ' ' + (y - 28 * s) + 'l' + 5 * s + '-' + 9 * s + 'l' + 5 * s + ' ' + 9 * s + 'z', mau || C.dat) + r(x - 3 * s, y - 12 * s, 6 * s, 12 * s, C.sonDam); }
  function haiDang(x, y) { return p('M' + (x - 6) + ' ' + y + 'l2-34h8l2 34z', C.may) + ln('M' + (x - 5) + ' ' + (y - 12) + 'h10M' + (x - 4.5) + ' ' + (y - 24) + 'h9', C.son, 3) + r(x - 5, y - 40, 10, 6, C.nang) + p('M' + (x - 6) + ' ' + (y - 40) + 'l6-5 6 5z', C.son); }
  function denLong(x, y, mau) { return p('M' + x + ' ' + (y - 8) + 'v-4', 'none') + e(x, y, 4.5, 7, mau || C.son) + p('M' + (x - 2) + ' ' + (y + 7) + 'h4', 'none'); }
  function caPhe(x, y) { return c(x, y - 8, 9, C.luaDam) + khong(c(x - 3, y - 9, 1.6, C.son) + c(x + 3, y - 6, 1.6, C.son) + c(x + 1, y - 12, 1.6, C.son)) + r(x - 1, y - 2, 2, 4, C.go); }
  function dienGio(x, y, s) { s = s || 1; return p('M' + x + ' ' + y + 'l1-' + 40 * s + 'h1l1 ' + 40 * s + 'z', C.may) + ln('M' + (x + 1.5) + ' ' + (y - 40 * s) + 'l-1-' + 16 * s + 'M' + (x + 1.5) + ' ' + (y - 40 * s) + 'l' + 14 * s + ' ' + 8 * s + 'M' + (x + 1.5) + ' ' + (y - 40 * s) + 'l-' + 13 * s + ' ' + 9 * s, null, 2) + c(x + 1.5, y - 40 * s, 1.8, C.may); }

  // ---- Cảnh các trạm ----
  var CANH = {
    'thac': function () { return troi() + nui(-10, 80, 90, 60, C.luaDam) + nui(70, 80, 100, 55, C.luaDam) + r(66, 22, 22, 58, C.nuoc) + ln('M70 26v50M76 24v54M83 26v50', C.may, 2) + nuoc(78) + e(77, 80, 18, 4, C.may) + cay(20, 82) + cay(140, 82); },
    'nui-da': function () { return troi() + matTroi() + nuiDa(4, 80, 34, 52) + nuiDa(30, 80, 30, 38, C.lua) + nuiDa(96, 80, 40, 58) + nuiDa(128, 80, 30, 40, C.lua) + song(76) + dat(90) + cay(70, 92, .8); },
    'ho': function () { return troi() + may(20, 22) + nuiDa(-4, 64, 50, 34) + nuiDa(100, 64, 66, 30) + nuoc(60) + thuyen(80, 76, 1, C.go) + p('M80 76l6-12', 'none') + cay(14, 66, .7) + cay(150, 66, .7); },
    'deo': function () { return troi() + may(100, 18) + nui(-20, 100, 110, 80, C.luaDam) + nui(60, 100, 120, 70, C.lua) + ln('M20 100C50 80 30 66 70 58S120 40 110 28', C.rom, 5) + ln('M20 100C50 80 30 66 70 58S120 40 110 28', null, 1.2, ' stroke-dasharray=\"3 4\"'); },
    'ruong-bac-thang': function () { return troi() + matTroi(24, 18) + p('M-2 40C40 30 120 34 162 26V102H-2Z', C.luaDam) + p('M-2 52C40 42 120 46 162 38', 'none') + p('M-2 52C40 42 120 46 162 38V102H-2Z', C.sao) + p('M-2 64C40 54 120 58 162 50V102H-2Z', C.lua) + p('M-2 76C40 66 120 70 162 62V102H-2Z', C.sao) + p('M-2 88C40 78 120 82 162 74V102H-2Z', C.luaSang) + nha(118, 36, 14, C.rom, C.go); },
    'nui': function () { return troi() + may(14, 20) + nui(10, 86, 90, 66, C.daDam, 1) + nui(70, 86, 90, 50, C.da, 1) + doi(92) + thong(30, 94) + thong(130, 92, .8); },
    'doi-che': function () { return troi() + matTroi() + doi(60, C.luaDam) + p('M-2 74C40 54 100 56 162 70V102H-2Z', C.lua) + ln('M0 82q20-14 40-12M50 78q30-16 60-10M110 78q24-10 50-4M0 92q30-14 60-10M70 90q40-14 90-8', C.luaDam, 3) + cay(140, 62, .7); },
    'nha-san': function () { return troi() + nuiDa(-4, 60, 60, 30) + nuiDa(100, 60, 64, 34) + dat(60, C.lua) + r(52, 46, 46, 14, C.go) + ln('M56 60v14M70 60v14M84 60v14M94 60v14', null, 2) + p('M44 47L60 30H90L106 47Z', C.rom) + ln('M0 86q40-6 80 0t80 0', C.luaDam, 2); },
    'den': function () { return troi() + may(110, 18) + dat(80, C.lua) + r(40, 52, 80, 28, C.nen) + maiCong(44, 52, 72, C.sonDam) + r(50, 36, 60, 13, C.son) + maiCong(54, 36, 52, C.sonDam) + r(72, 62, 16, 18, C.go) + cay(20, 84) + cay(140, 84); },
    'pho': function () { return troi() + may(20, 16) + r(6, 38, 22, 42, C.gocNhat) + r(30, 28, 20, 52, C.rom) + r(112, 34, 24, 46, C.gocNhat) + r(138, 44, 18, 36, C.rom) + nuoc(70) + ln('M56 70q24-20 48 0', C.son, 4) + p('M56 70q24-20 48 0', 'none') + cay(64, 70, .7) + nha(80, 64, 10, C.son, C.sonDam); },
    'song': function () { return troi() + matTroi() + doi(56) + p('M-2 60C40 66 110 56 162 62V102H-2Z', C.nuoc) + thuyen(60, 74) + buom(60, 74) + thuyen(118, 86, .8) + cay(150, 62, .7) + cay(12, 60, .7) + p('M0 98C50 90 110 96 162 92V102H0Z', C.lua); },
    'vinh': function () { return troi() + may(100, 18) + nuoc(56) + nuiDa(4, 70, 26, 46) + nuiDa(40, 66, 18, 30) + nuiDa(94, 72, 30, 50) + nuiDa(132, 68, 20, 34) + thuyen(70, 84) + buom(70, 84); },
    'bien': function () { return troi() + matTroi(30, 20) + may(90, 22) + nuoc(50) + p('M-2 78C40 70 110 84 162 74V102H-2Z', C.cat) + dua(140, 84) + thuyen(70, 62, .8) + buom(70, 62, .8); },
    'ruong': function () { return troi() + matTroi() + may(20, 20) + p('M-2 50H162V102H-2Z', C.lua) + ln('M-2 62H162M-2 76H162M-2 90H162M40 50L20 102M90 50L100 102M140 50L160 102', C.luaDam) + chim(60, 30) + chim(74, 24) + chim(90, 32) + nha(118, 50, 16, C.rom, C.go); },
    'song-nui': function () { return troi() + nuiDa(-6, 70, 40, 50) + nuiDa(28, 70, 30, 36, C.lua) + nuiDa(104, 70, 40, 54) + nuiDa(136, 70, 28, 40, C.lua) + p('M-2 66H162V102H-2Z', C.nuoc) + p('M60 70q20-26 40 0z', C.daDam) + thuyen(40, 84, .9) + ln('M-2 92H50M110 94H162', C.lua, 5); },
    'sen': function () { return troi() + matTroi() + p('M-2 52H162V102H-2Z', C.nuoc) + [[20, 68], [52, 80], [84, 66], [118, 82], [144, 64]].map(function (q) { return e(q[0], q[1], 12, 4, C.luaDam) + p('M' + q[0] + ' ' + (q[1] - 2) + 'c-6-6-2-12 0-14c2 2 6 8 0 14z', C.hong); }).join('') + nha(70, 52, 16, C.rom, C.go); },
    'hang': function () { return troi('var(--ht-hang,#5A6E73)') + p('M0 0H160V100H0Z', C.daDam) + p('M30 100C30 40 130 40 130 100Z', 'var(--ht-hang-trong,#2E3D42)') + p('M40 0l4 14 4-14M70 0l3 10 3-10M100 0l4 16 4-16M120 0l3 8 3-8', C.da) + p('M30 100C60 88 100 92 130 100Z', C.nuoc) + thuyen(80, 92, .8, C.go); },
    'pho-co': function () { return troi('var(--ht-dem,#26375E)') + c(130, 18, 8, C.nang) + r(4, 42, 46, 38, C.sao) + r(52, 46, 40, 34, C.rom) + r(94, 40, 60, 40, C.sao) + p('M0 42L27 30L54 42ZM50 46L72 34L94 46ZM90 40L124 28L158 40Z', C.son) + r(16, 58, 10, 22, C.go) + r(66, 58, 10, 22, C.go) + r(118, 56, 12, 24, C.go) + denLong(36, 56) + denLong(86, 58, C.sao) + denLong(104, 52) + denLong(144, 54, C.goc) + p('M-2 82H162V102H-2Z', C.nuocDam); },
    'thap': function () { return troi() + matTroi(30, 20) + doi(82, C.lua) + thap(64, 82, 1.3) + thap(108, 82, 1) + cay(20, 86) + cay(146, 86, .8); },
    'dao': function () { return troi() + may(20, 18) + nuoc(56) + p('M20 76C30 50 60 44 80 46S136 60 146 76Z', C.lua) + p('M20 76C60 70 110 72 146 76', 'none') + cay(60, 60, .8) + cay(86, 56, .8) + nha(104, 62, 12, C.rom, C.son) + thuyen(30, 88, .8); },
    'hai-dang': function () { return troi() + may(20, 20) + nuoc(66) + p('M60 102C70 70 110 60 162 62V102Z', C.daDam) + haiDang(120, 64) + thuyen(30, 80, .8) + buom(30, 80, .8); },
    'ca-phe': function () { return troi() + matTroi() + doi(60, C.lua) + p('M-2 70C50 60 110 68 162 62V102H-2Z', C.dat) + caPhe(20, 82) + caPhe(52, 88) + caPhe(86, 80) + caPhe(118, 90) + caPhe(146, 80); },
    'hoa': function () { return troi() + thong(20, 60) + thong(36, 56, .8) + thong(140, 58) + doi(64, C.lua) + [[14, 80, C.hong], [30, 88, C.son], [48, 78, C.sao], [64, 90, C.tim], [82, 82, C.hong], [98, 92, C.sao], [116, 80, C.son], [132, 90, C.tim], [150, 82, C.hong]].map(function (q) { return hoa(q[0], q[1], q[2]); }).join('') + nha(70, 62, 14, C.nen, C.goc); },
    'nho': function () { return troi() + matTroi() + p('M-2 70H162V102H-2Z', C.cat) + ln('M10 40H150', C.go, 3) + ln('M20 40v40M60 40v40M100 40v40M140 40v40', C.go, 2) + ln('M10 40q20 10 40 0t40 0t40 0t30 0', C.luaDam, 5) + [30, 76, 118].map(function (x) { return khong(c(x, 50, 3, C.tim) + c(x + 5, 50, 3, C.tim) + c(x + 2.5, 55, 3, C.tim) + c(x - 2.5, 55, 3, C.tim) + c(x + 1, 60, 3, C.tim)); }).join(''); },
    'cat': function () { return troi() + matTroi(40, 22) + p('M-2 64C30 40 70 44 100 62S150 50 162 56V102H-2Z', C.cat) + p('M-2 80C40 62 100 66 162 78V102H-2Z', 'var(--ht-cat-dam,#E3A86B)') + p('M20 74q10-4 20 0M90 70q10-4 20 0', 'none') + dua(140, 72, .7); },
    'rung': function () { return troi() + p('M-2 60H162V102H-2Z', C.lua) + cay(14, 70, 1.2) + cay(40, 76, 1.4) + cay(70, 66, 1.1) + cay(96, 78, 1.5) + cay(126, 68, 1.2) + cay(150, 78, 1.3) + chim(60, 22) + chim(80, 30) + chim(110, 20); },
    'rung-duoc': function () { return troi() + may(100, 16) + p('M-2 70H162V102H-2Z', C.nuoc) + duoc(16, 74) + duoc(44, 70, .9) + duoc(76, 76, 1.1) + duoc(110, 70) + duoc(142, 74, 1.1) + thuyen(92, 90, .8); },
    'rung-tram': function () { return troi() + matTroi() + p('M-2 66H162V102H-2Z', C.luaSang) + tram(12, 76) + tram(28, 72, .9) + tram(46, 78, 1.1) + tram(66, 70) + tram(98, 76, 1.1) + tram(116, 70, .9) + tram(134, 78) + tram(150, 72) + p('M0 88q20-4 40 0t40 0t40 0t40 0V102H0Z', C.nuoc); },
    'dua': function () { return troi() + matTroi(30, 20) + p('M-2 70C40 76 110 64 162 72V102H-2Z', C.nuoc) + p('M-2 60H162V72C110 64 40 76 -2 70Z', C.lua) + dua(20, 70) + dua(50, 66, 1.2) + dua(90, 70, .9) + dua(122, 64, 1.2) + dua(150, 70) + thuyen(80, 88, .8); },
    'chua': function () { return troi() + may(20, 18) + dat(82, C.lua) + r(46, 56, 68, 26, C.sao) + p('M40 58L80 30L120 58Z', C.son) + p('M56 44L80 18L104 44Z', C.sao) + ln('M80 18v-10', null, 2) + ln('M40 58l-6-6M120 58l6-6M56 44l-6-6M104 44l6-6', C.sonDam, 2) + r(72, 64, 16, 18, C.go) + dua(18, 86, .8) + dua(144, 86, .8); },
    'dien-gio': function () { return troi() + may(30, 18) + nuoc(70) + dienGio(30, 80, .9) + dienGio(70, 76) + dienGio(110, 82, .8) + dienGio(140, 78, .9) + p('M-2 92H162V102H-2Z', C.cat); },
    'mui': function () { return troi() + matTroi(130, 22) + nuoc(56) + p('M-2 70C40 60 90 64 120 76L140 102H-2Z', C.lua) + duoc(20, 70, .8) + duoc(44, 66, .8) + ln('M84 72v-26', null, 2) + r(76, 40, 16, 8, C.son) + p('M80 44h8', 'none') + p('M66 74h36l-4 6H70z', C.da); }
  };
  // ---- Làng nghề, làng văn hoá: nền làng + vật đặc trưng ----
  function nenLang(mien) {
    var maiMau = mien === 'nam' ? C.go : mien === 'trung' ? C.sonDam : C.son;
    return troi() + may(14, 16, .9) + (mien === 'bac' ? nuiDa(100, 56, 50, 26, C.lua) : mien === 'trung' ? nui(96, 58, 70, 30, C.luaDam) : '') + dat(58, C.luaSang) + nha(8, 56, 16, C.rom, maiMau) + (mien === 'nam' ? dua(146, 62, .8) : cay(146, 62, .9));
  }
  var VAT = {
    gom: function () { return p('M66 92c-14-4-14-26 0-30v-8h-4v-4h36v4h-4v8c14 4 14 26 0 30z', C.dat) + ln('M60 72h40M62 80h36', C.rom, 2) + p('M112 92c-6-2-6-14 0-16h8c6 2 6 14 0 16z', C.gocNhat); },
    tranh: function () { return r(50, 46, 60, 46, C.rom) + r(56, 52, 48, 34, C.nen) + e(78, 72, 14, 9, C.hong) + p('M66 68l-4-4M90 68l4-4M70 81v4M86 81v4', 'none') + c(72, 70, 1.2, C.muc) + c(84, 70, 1.2, C.muc) + e(78, 75, 3, 2, C.son); },
    lua: function () { return r(46, 56, 10, 36, C.go) + r(104, 56, 10, 36, C.go) + r(46, 52, 68, 6, C.go) + p('M56 60h48v26H56z', C.son) + ln('M60 66h40M60 72h40M60 78h40', C.sao) + e(124, 88, 12, 5, C.tim); },
    non: function () { return p('M44 86L80 50L116 86Z', C.rom) + ln('M56 74h48M66 64h28', C.go) + ln('M44 86q36 10 72 0', C.son, 2); },
    huong: function () { return [C.son, C.sao, C.tim, C.hong, C.son, C.sao, C.goc].map(function (m, i) { var a = -60 + i * 20; return '<g transform="rotate(' + a + ' 80 92)">' + ln('M80 92V50', m, 5) + '</g>'; }).join('') + c(80, 92, 5, C.go); },
    chieu: function () { return p('M40 70h70v20H40z', C.rom) + ln('M40 74h70M40 80h70M40 86h70', C.son) + e(112, 80, 8, 10, C.rom) + e(112, 80, 4, 6, C.sao); },
    hoa: function () { return [[54, 78, C.hong], [66, 70, C.son], [80, 80, C.sao], [94, 70, C.tim], [106, 80, C.hong], [70, 88, C.sao], [92, 88, C.son]].map(function (q) { return ln('M' + q[0] + ' ' + q[1] + 'v12', C.luaDam, 2) + hoa(q[0], q[1], q[2]); }).join('') + r(46, 90, 68, 6, C.go); },
    'banh-chung': function () { return r(56, 58, 40, 34, C.luaDam, 3) + ln('M69 58v34M83 58v34M56 70h40M56 80h40', C.rom, 2) + r(104, 76, 18, 16, C.lua, 2); },
    ren: function () { return p('M58 92v-10h-8v-8h50c4 0 8 4 0 8h-10v10z', C.daDam) + ln('M96 50l14 10', C.go, 4) + r(88, 44, 12, 9, C.da) + khong(c(78, 66, 2, C.sao) + c(86, 62, 1.6, C.son) + c(70, 64, 1.6, C.sao)); },
    dong: function () { return e(80, 66, 30, 8, C.sao) + p('M50 66v20c0 4 60 4 60 0V66', C.sao) + e(80, 66, 18, 4.5, 'none') + p('M80 66l-4-4h8z', C.go) + ln('M54 76h52', C.go); },
    xoan: function () { return r(48, 66, 64, 26, C.nen) + maiCong(52, 66, 56, C.sonDam) + r(72, 74, 16, 18, C.go) + p('M108 88c0-10 12-10 12 0z', C.son) + p('M40 88c0-10 12-10 12 0z', C.goc); },
    'cong-lang': function () { return r(50, 58, 12, 34, C.rom) + r(98, 58, 12, 34, C.rom) + r(60, 66, 40, 26, C.rom) + p('M72 92V76a8 8 0 0 1 16 0v16z', C.go) + maiCong(52, 64, 56, C.sonDam) + c(124, 86, 6, C.da); },
    den: function () { return r(48, 64, 64, 28, C.nen) + maiCong(52, 64, 56, C.son) + r(74, 72, 12, 20, C.go) + p('M116 72h14v18h-14z', C.rom) + p('M118 76h10M118 80h10M118 84h8', 'none'); },
    roi: function () { return p('M30 78H130V96H30Z', C.nuoc) + r(56, 52, 48, 22, C.son) + maiCong(60, 52, 40, C.sonDam) + c(70, 74, 5, C.sao) + c(92, 74, 5, C.goc) + e(70, 82, 6, 4, C.son) + e(92, 82, 6, 4, C.luaDam); },
    sen: function () { return e(70, 86, 22, 6, C.luaDam) + p('M70 82c-10-8-4-20 0-24c4 4 10 16 0 24zM70 82c-14-2-16-12-14-16c4 0 12 6 14 16zM70 82c14-2 16-12 14-16c-4 0-12 6-14 16z', C.hong) + p('M104 74h20v10c0 6-20 6-20 0z', C.nen) + p('M124 77c5 0 5 6 0 6', 'none'); },
    'may-tre': function () { return p('M54 64h52l-6 28H60z', C.rom) + ln('M56 72h48M58 80h44M60 88h40M66 64l2 28M80 64v28M94 64l-2 28', C.go) + ln('M60 64c0-18 40-18 40 0', C.go, 3); },
    com: function () { return e(80, 84, 26, 9, C.luaDam) + e(80, 80, 18, 7, C.luaSang) + khong(c(74, 78, 2, C.lua) + c(84, 80, 2, C.lua) + c(80, 76, 2, C.lua)) + ln('M80 75v-8', C.go, 2); },
    'son-mai': function () { return r(52, 50, 56, 42, 'var(--ht-son-mai,#2A2420)', 2) + c(80, 68, 8, C.sao) + ln('M60 84q20-14 40 0', C.sao, 2) + khong(c(98, 58, 2, C.nang) + c(64, 58, 1.5, C.nang)); },
    theu: function () { return c(80, 72, 22, C.nen) + c(80, 72, 22, 'none') + p('M80 58c-6 6-6 12 0 16c6-4 6-10 0-16z', C.hong) + ln('M70 82q10-6 20 0', C.luaDam, 2) + ln('M104 56l14-10', C.da, 1.5); },
    da: function () { return r(56, 82, 48, 10, C.da) + p('M64 82c-2-16 6-26 16-26s18 10 16 26z', C.da) + c(80, 56, 8, C.da) + c(77, 55, 1.2, C.muc) + c(83, 55, 1.2, C.muc) + p('M110 92l6-14h8l6 14z', C.daDam); },
    dao: function () { return ln('M44 92C60 80 70 70 90 60S120 52 124 46', C.go, 3) + [[58, 82], [72, 72], [86, 64], [100, 58], [116, 50], [66, 66], [94, 52]].map(function (q) { return hoa(q[0], q[1], C.hong); }).join(''); },
    trong: function () { return e(80, 62, 24, 7, C.rom) + p('M56 62v24c0 9 48 9 48 0V62', C.son) + e(80, 62, 24, 7, C.rom) + c(80, 62, 3, C.son) + ln('M108 50l10 12M52 50l-10 12', C.go, 3); },
    bun: function () { return p('M52 70h56c0 22-56 22-56 0z', C.nen) + p('M56 70q6-6 12 0t12 0t12 0t12 0', 'none') + ln('M60 74q20 4 40 0', C.rom, 2) + khong(c(70, 68, 3, C.lua) + c(88, 68, 3, C.son)) + ln('M98 50l-14 22M106 52l-16 20', C.go, 2); },
    'hoa-giay': function () { return p('M80 88c-14-6-18-18-16-26c6 2 12 10 16 26zM80 88c14-6 18-18 16-26c-6 2-12 10-16 26zM80 88c-6-12-4-26 0-30c4 4 6 18 0 30z', C.hong) + p('M80 88c-20 0-24-8-24-12c6 0 18 4 24 12zM80 88c20 0 24-8 24-12c-6 0-18 4-24 12z', C.sao) + r(68, 88, 24, 4, C.luaDam); },
    mam: function () { return p('M58 92c-8-6-8-24 2-28h40c10 4 10 22 2 28z', C.go) + ln('M58 72h44M58 82h44', C.sonDam, 2) + e(80, 64, 20, 3, C.rom) + p('M112 76q8-8 16 0q-8 8-16 0zM112 76l-6-4v8z', C.goc); },
    rau: function () { return [44, 62, 80, 98, 116].map(function (x) { return p('M' + x + ' 90c-6-8-4-14 0-18c4 4 6 10 0 18z', C.luaDam) + p('M' + (x + 6) + ' 90c-4-6-2-12 2-14c2 4 2 10-2 14z', C.lua); }).join('') + ln('M36 92H130', C.dat, 4); },
    moc: function () { return p('M44 76h72l-10 12H54z', C.go) + p('M50 76q30-10 60 0', 'none') + c(58, 82, 2, C.son) + ln('M56 88v6M104 88v6', null, 3) + ln('M118 92l12-16', C.da, 3); },
    vo: function () { return ln('M60 92l40-46', C.go, 4) + p('M100 46l14 4-10 8z', C.son) + c(66, 70, 6, C.sao) + p('M110 92h20v-6h-20z', C.son); },
    'nha-rong': function () { return p('M80 34L60 70H100Z', C.go) + p('M80 34L66 62H94Z', C.rom) + r(62, 70, 36, 10, C.go) + ln('M66 80v12M80 80v12M94 80v12', null, 2) + p('M80 34v-6', 'none'); },
    'tho-cam': function () { return r(48, 54, 64, 38, C.son) + ln('M48 62h64M48 84h64', C.muc, 3) + p('M52 73l6-6 6 6-6 6zM68 73l6-6 6 6-6 6zM84 73l6-6 6 6-6 6zM100 73l6-6 6 6-6 6z', C.sao); },
    thuyen: function () { return p('M24 78H136V100H24Z', C.nuoc) + e(64, 82, 14, 6, C.go) + e(64, 81, 10, 3, C.rom) + thuyen(108, 82, 1, C.goc) + buom(108, 82); },
    chum: function () { return p('M60 92c-10-6-10-28 2-32h36c12 4 12 26 2 32z', C.dat) + e(80, 60, 18, 4, C.go) + ln('M66 40v8M80 36v8M94 40v8', C.nuoc, 2) + p('M110 92c-4-4-4-12 2-14h8c6 2 6 10 2 14z', C.dat); },
    'banh-trang': function () { return ln('M40 92l10-36h60l10 36', C.go, 2) + [[62, 66], [86, 66], [74, 80], [98, 80]].map(function (q) { return c(q[0], q[1], 10, C.nen) + c(q[0], q[1], 6, 'none'); }).join(''); },
    'nha-co': function () { return r(48, 66, 64, 26, C.go) + p('M42 67L58 50H102L118 67Z', C.sonDam) + r(56, 72, 10, 20, C.rom) + r(75, 72, 10, 20, C.rom) + r(94, 72, 10, 20, C.rom); },
    'cho-noi': function () { return p('M-2 70H162V102H-2Z', C.nuoc) + thuyen(50, 84, 1.2) + thuyen(112, 90, 1.1) + ln('M50 84V44M112 90V50', C.go, 2) + khong(c(50, 46, 4, C.sao) + c(50, 54, 4, C.luaDam) + c(112, 52, 4, C.son) + c(112, 60, 4, C.sao)) + e(70, 80, 6, 4, C.luaDam) + c(130, 84, 3, C.son); },
    vuon: function () { return cay(60, 92, 1.8) + khong(c(54, 64, 2.5, C.sao) + c(64, 58, 2.5, C.son) + c(68, 68, 2.5, C.sao)) + ln('M90 80q20-10 40 0', C.go, 3) + ln('M90 80v12M130 80v12', C.go, 2); },
    'banh-pia': function () { return e(66, 84, 18, 7, C.sao) + e(66, 80, 18, 7, C.rom) + c(66, 80, 2.5, C.son) + e(104, 84, 14, 6, C.sao) + e(104, 81, 14, 6, C.rom) + ln('M50 92H122', C.go, 2); },
    'ghe-ngo': function () { return p('M-2 74H162V102H-2Z', C.nuoc) + p('M20 82h120l-10 8H30z', C.son) + ln('M20 82l-8-8M140 82l8-8', C.son, 3) + ln('M40 82l-4-10M56 82l-4-10M72 82l-4-10M88 82l-4-10M104 82l-4-10M120 82l-4-10', C.go, 2) + ln('M30 86h100', C.sao, 2); },
    muoi: function () { return p('M-2 70H162V102H-2Z', 'var(--ht-ruong-muoi,#CFE6EE)') + p('M30 90l14-18 14 18zM64 90l12-14 12 14zM96 90l16-20 16 20z', C.may) + ln('M-2 80H162', C.da); },
    ong: function () { return p('M70 50h20v6c8 2 8 10 0 12v6c8 2 8 10 0 12v4H70v-4c-8-2-8-10 0-12v-6c-8-2-8-10 0-12z', C.sao) + ln('M80 46v4', null, 2) + r(76, 78, 8, 6, C.go) + [[104, 60], [114, 72], [52, 66]].map(function (q) { return e(q[0], q[1], 4, 3, C.sao) + e(q[0] - 1, q[1] - 4, 3, 2, C.may); }).join(''); },
    'ca-kho': function () { return ln('M40 60H120M40 72H120', C.go, 2) + [52, 72, 92, 112].map(function (x) { return p('M' + x + ' 60l-6 6 6 6 6-6zM' + x + ' 72l-5 5 5 6 5-6z', C.rom).replace(/l-6 6 6 6 6-6z/, 'q10 6 0 12q-10-6 0-12z'); }).join('') + ln('M44 72v20M116 72v20', C.go, 2); }
  };
  // ---- BẢN ĐỒ HÀNH TRÌNH và BANNER (CVCEC góp ý 04-12-2026): tranh 2D phẳng, nền liền mạch đổi cảnh theo vùng ----
  // Vật trang trí nhỏ, gốc toạ độ (0,0) = chân vật, cao khoảng 45
  var TT = {
    karst: function () { return nuiDa(-34, 0, 34, 46) + nuiDa(-8, 0, 40, 32, C.lua); },
    ruong: function () { return p('M-38 0C-30-30 30-30 38 0Z', C.luaDam) + p('M-30-8C-20-26 20-26 30-8', 'none') + p('M-24-16C-14-30 14-30 24-16', 'none') + p('M-34-2C-22-10 22-10 34-2', 'none') + ln('M-30-8C-20-26 20-26 30-8', C.luaSang, 2) + ln('M-34-2C-22-10 22-10 34-2', C.sao, 2); },
    thong: function () { return thong(-10, 0, 1.1) + thong(12, 0, .85); },
    nhaSan: function () { return ln('M-12 0v-12M-4 0v-12M4 0v-12M12 0v-12', C.go, 2) + r(-15, -20, 30, 8, C.go) + p('M-22-19L-12-34H12L22-19Z', C.rom) + cay(26, 0, .7); },
    nha: function () { return nha(-26, 0, 20, C.nen, C.son) + cay(14, 0, .9) + hoa(-34, -2, C.hong); },
    tre: function () { return tram(-8, 0, 1) + tram(2, 0, 1.2) + tram(12, 0, .9); },
    dua: function () { return dua(-10, 0, 1.15) + dua(12, 0, .9); },
    thuyen: function () { return e(0, -3, 34, 7, C.nuoc) + thuyen(0, -5, 1, C.go) + buom(0, -5) + ln('M-26-1q5-3 10 0M14 0q5-3 10 0', C.may, 1.4); },
    haiDang: function () { return e(4, -2, 22, 5, C.da) + haiDang(0, -3) + chim(16, -36); },
    thap: function () { return thap(0, 0, 1.1) + cay(-22, 0, .7); },
    caPhe: function () { return caPhe(-14, 0) + caPhe(6, 2) + caPhe(22, -2); },
    doi: function () { return p('M-38 0C-26-30-6-30 2-12S24-24 38 0Z', C.luaDam) + cay(-14, -14, .6, C.lua); },
    duoc: function () { return e(0, -2, 34, 6, C.nuoc) + duoc(-12, -2, .9) + duoc(10, -2, .8); },
    lua: function () { return e(0, -4, 32, 8, C.luaSang) + ln('M-20-4v-8M-12-2v-10M-4-4v-8M4-2v-10M12-4v-8M20-2v-9', C.luaDam, 2) + khong(c(-12, -13, 2, C.sao) + c(4, -13, 2, C.sao) + c(20, -12, 2, C.sao)); },
    denLong: function () { return ln('M-24-30q24 12 48 0', C.go, 1.4) + ln('M-14-25v4M0-24v4M14-25v4', null, 1) + denLong(-14, -14) + denLong(0, -13, C.sao) + denLong(14, -14) + cay(-30, 0, .6) + cay(30, 0, .6); },
    hoa: function () { return ln('M-20 0v-10M-6 0v-12M8 0v-10M20 0v-12', C.luaDam, 1.5) + hoa(-20, -12, C.hong) + hoa(-6, -14, C.sao) + hoa(8, -12, C.son) + hoa(20, -14, C.tim); }
  };
  var BO_TT = {
    tram: { bac: ['karst', 'ruong', 'thong', 'nhaSan', 'tre', 'ruong'], trung: ['thuyen', 'dua', 'haiDang', 'thap', 'doi', 'thuyen'], 'tay-nguyen': ['caPhe', 'doi', 'nhaSan', 'thong', 'caPhe'], nam: ['dua', 'duoc', 'thuyen', 'lua', 'nha', 'dua'] },
    lang: { bac: ['nha', 'tre', 'ruong', 'denLong', 'karst', 'hoa'], trung: ['thap', 'dua', 'denLong', 'thuyen', 'doi', 'nha'], nam: ['dua', 'thuyen', 'nha', 'duoc', 'lua', 'denLong'] }
  };
  var NEN_VUNG = { bac: 'var(--ht-nen-bac,#E3F1D0)', trung: 'var(--ht-nen-trung,#FBEFD3)', 'tay-nguyen': 'var(--ht-nen-tn,#F6E2CF)', nam: 'var(--ht-nen-nam,#DCF0E3)' };
  function vat(k, x, y, s) { return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (s || 1) + ')">' + (TT[k] || TT.cay)() + '</g>'; }
  function songCua(x0, w, y0, y1, trai) { // dải nước dọc mép (biển miền Trung bên phải, sông miền Nam bên trái)
    var d = '', i, n = Math.max(2, Math.round((y1 - y0) / 90)), st = (y1 - y0) / n, xe = trai ? x0 + w : x0;
    d = 'M' + (trai ? -2 : x0 + w + 2) + ' ' + y0 + 'L' + xe + ' ' + y0;
    for (i = 0; i < n; i++) { var a = y0 + i * st, b = a + st, q = (i % 2 ? 1 : -1) * 14 * (trai ? 1 : -1); d += 'Q' + (xe + q).toFixed(1) + ' ' + (a + st / 2).toFixed(1) + ' ' + xe + ' ' + b.toFixed(1); }
    d += 'L' + (trai ? -2 : x0 + w + 2) + ' ' + y1 + 'Z';
    var song2 = '';
    for (i = 0; i < n; i++) { var yy = y0 + i * st + st / 2, xx = trai ? x0 + w * .3 : x0 + w * .45; song2 += 'M' + xx.toFixed(1) + ' ' + yy.toFixed(1) + 'q6-4 12 0'; }
    return '<path d="' + d + '" fill="' + C.nuoc + '" stroke="none"/>' + ln(song2, C.may, 1.6);
  }
  // cfg: { W, H, loai, vung:[{mien,y0,y1}], tt:[{k,x,y,s}], duong:'d', hep }
  function banDo(cfg) {
    var W = cfg.W, H = cfg.H, o = '';
    cfg.vung.forEach(function (v, i) {
      var y0 = i ? v.y0 : -2, y1 = i === cfg.vung.length - 1 ? H + 2 : v.y1 + 30, m = NEN_VUNG[v.mien] || NEN_VUNG.bac;
      o += '<path d="M-2 ' + (y0 + 14) + 'C' + (W * .3) + ' ' + (y0 - 10) + ' ' + (W * .6) + ' ' + (y0 + 30) + ' ' + (W + 2) + ' ' + y0 + 'V' + y1 + 'H-2Z" fill="' + m + '" stroke="none"/>';
      // cảnh mép theo vùng
      var bw = cfg.hep ? W * .1 : Math.min(70, W * .06), y, k = 0;
      if (v.mien === 'trung') o += songCua(W - bw, bw, v.y0 + 40, v.y1, false);
      else if (v.mien === 'nam') o += songCua(0, bw, v.y0 + 40, v.y1, true);
      else for (y = v.y0 + 150; y < v.y1 - 20; y += 230, k++) {
        var mt = v.mien === 'tay-nguyen' ? C.dat : C.luaDam, op = ' opacity=".55"';
        o += '<g' + op + '>' + (v.mien === 'tay-nguyen'
          ? p('M-4 ' + y + 'q' + bw * .6 + '-' + 40 + ' ' + bw * 1.4 + ' 0Z', mt) + p('M' + (W + 4) + ' ' + (y + 110) + 'q-' + bw * .6 + '-' + 40 + '-' + bw * 1.4 + ' 0Z', mt)
          : nuiDa(-bw * .4, y, bw * 1.3, 70) + nuiDa(W - bw * .9, y + 110, bw * 1.3, 64)) + '</g>';
      }
    });
    cfg.tt.forEach(function (q) { o += vat(q.k, q.x, q.y, q.s); });
    o += '<path class="ht-ve-le" d="' + cfg.duong + '"/><path class="ht-ve-mat" d="' + cfg.duong + '"/><path class="ht-ve-vach" d="' + cfg.duong + '"/>';
    return '<svg class="ht-nen" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true" focusable="false">' + o + '</svg>';
  }
  // Banner đầu trang (800 × 260): xe buýt trên đường quê, núi, ruộng bậc thang / cổng làng, đèn lồng. Trâu Con là ảnh chính thức đặt lên trên (HTML).
  function banner(loai) {
    var o = '<rect width="800" height="260" fill="' + C.troi + '"/>' + c(690, 54, 26, C.nang).replace(V, 'stroke="none"') + may(80, 50, 2) + may(330, 34, 1.6) + may(560, 70, 1.4);
    if (loai === 'lang') {
      o += nui(-20, 170, 260, 110, C.lua) + nui(150, 170, 240, 90, C.luaDam) + nui(560, 170, 280, 100, C.lua) +
        p('M-2 160C200 140 600 175 802 150V262H-2Z', C.luaSang) +
        '<g transform="translate(70 168) scale(2.2)">' + nha(0, 0, 22, C.nen, C.son) + '</g>' + '<g transform="translate(150 166) scale(1.7)">' + nha(0, 0, 20, C.rom, C.sonDam) + '</g>' +
        '<g transform="translate(620 170) scale(2.3)">' + nha(0, 0, 22, C.nen, C.son) + '</g>' +
        '<g transform="translate(560 162) scale(2)">' + TT.tre() + '</g>' + '<g transform="translate(740 172) scale(2)">' + TT.tre() + '</g>' +
        ln('M30 96q120 40 240 0', C.go, 2) + '<g>' + denLong(70, 120) + denLong(130, 128, C.sao) + denLong(190, 124) + denLong(240, 108, C.sao) + '</g>' +
        ln('M540 92q120 40 240 0', C.go, 2) + denLong(580, 112, C.sao) + denLong(640, 124) + denLong(700, 124, C.sao) + denLong(756, 108) +
        '<g transform="translate(240 190) scale(1.6)">' + TT.hoa() + '</g>';
    } else {
      o += nui(380, 160, 260, 120, C.da, true) + nuiDa(-20, 170, 150, 120) + nuiDa(90, 170, 120, 90, C.lua) + nuiDa(640, 170, 180, 110) +
        p('M-2 150C200 130 600 165 802 140V262H-2Z', C.lua) +
        // ruộng bậc thang bên phải
        p('M500 262C520 200 640 150 802 146V262Z', C.luaDam) + ln('M530 236C560 196 660 166 802 160M560 214C600 186 680 172 802 176M600 196C640 180 720 182 802 196', C.sao, 3) +
        '<g transform="translate(60 196) scale(1.6)">' + TT.thong() + '</g>' + '<g transform="translate(150 186) scale(1.4)">' + TT.nhaSan() + '</g>';
    }
    // đường quê và xe buýt (giữa tranh)
    o += p('M-2 236C200 214 420 226 560 214S760 196 802 200V246C700 240 600 254 440 256S120 262 -2 262Z', C.da) +
      ln('M-2 249C200 230 420 242 560 230S760 214 802 222', C.may, 3, ' stroke-dasharray="14 14"') +
      '<g transform="translate(410 168) scale(2.1)">' + this_xe() + '</g>';
    return '<svg class="ht-banner-svg" viewBox="0 0 800 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' + o + '</svg>';
  }
  function this_xe() { return r(4, 6, 54, 26, C.sao, 6) + r(4, 22, 54, 4, C.son) + r(9, 10, 10, 9, C.gocNhat, 2) + r(22, 10, 10, 9, C.gocNhat, 2) + r(35, 10, 10, 9, C.gocNhat, 2) + r(48, 10, 8, 14, C.gocNhat, 2) +
    c(16, 32, 5, C.muc) + c(46, 32, 5, C.muc) + c(16, 32, 2, C.rom) + c(46, 32, 2, C.rom) + c(57, 27, 1.6, C.nang); }
  var BO = BO_TT;
  function svg(noi, nhan) {
    return '<svg class="ht-tranh" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" role="img"' + (nhan ? ' aria-label="' + String(nhan).replace(/"/g, '&quot;') + '"' : ' aria-hidden="true"') + ' focusable="false">' + noi + '</svg>';
  }
  return {
    // so chẵn: lật ngang cảnh để hai trạm cùng loại cảnh không giống hệt nhau
    canh: function (ma, nhan, so) { var n = (CANH[ma] || CANH['ruong'])(); return svg(so % 2 === 0 ? '<g transform="translate(160 0) scale(-1 1)">' + n + '</g>' : n, nhan); },
    nghe: function (ma, mien, nhan) { return svg(nenLang(mien) + '<g transform="translate(80 80) scale(1.25) translate(-80 -80)">' + (VAT[ma] || VAT['cong-lang'])() + '</g>', nhan); },
    banDo: banDo, banner: banner, boTrangTri: function (loai, mien) { var b = BO[loai] || BO.tram; return b[mien] || b.bac; },
    coCanh: function (ma) { return !!CANH[ma]; },
    coNghe: function (ma) { return !!VAT[ma]; },
    xe: function () {
      return '<svg class="ht-xe" viewBox="0 0 64 40" aria-hidden="true" focusable="false">' +
        r(4, 6, 54, 26, C.sao, 6) + r(4, 22, 54, 4, C.son) + r(9, 10, 10, 9, C.gocNhat, 2) + r(22, 10, 10, 9, C.gocNhat, 2) + r(35, 10, 10, 9, C.gocNhat, 2) + r(48, 10, 8, 14, C.gocNhat, 2) +
        c(16, 32, 5, C.muc) + c(46, 32, 5, C.muc) + c(16, 32, 2, C.rom) + c(46, 32, 2, C.rom) + c(57, 27, 1.6, C.nang) + '</svg>';
    }
  };
})();
