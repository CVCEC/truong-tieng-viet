/* =====================================================================
   TRANG HÀNH TRÌNH (đợt H, CVCEC 04-12-2026) – thay danh sách bài khô ở trang chủ baihoc.cvcec.org
   - Tiếng Việt cơ bản ("/" và ?phan=tieng-viet): xe buýt Trâu Con đi 80 trạm từ Cao Bằng đến Cà Mau, Bài N = trạm N.
     Xong một bài → bưu thiếp của trạm. Bài ôn tập là "trạm nghỉ" gắn sau trạm của nó (không nằm trong khoá).
   - Văn hoá truyền thống (?phan=van-hoa): đi thăm 64 làng văn hoá ba miền (Bài 81–145). Xong một bài → tem của làng.
   Khoá tuần tự: trạm sau chỉ mở khi xong trạm trước (chung/hanh-trinh-luu.js). Trạm khoá vẫn thấy (mờ, ổ khoá);
   chạm vào thì Trâu Con nhắc học xong trạm trước. Biển trạm có số bài (CVCEC yêu cầu); không hiện bậc hay mã chương trình.
   Dữ liệu: HT_DU_LIEU do tools/build.mjs dựng từ chung/tram.json, chung/lang.json và bai.json của từng bài.
   Bố cục BẢN ĐỒ (CVCEC góp ý 04-12-2026): nền tranh 2D liền mạch đổi cảnh theo vùng, con đường uốn lượn, mỗi trạm là
   một biển dừng xe tròn (số bài + tên ngắn); trạm đã qua có ✓, trạm hiện tại có Trâu Con + xe buýt, trạm sau khoá.
   Bấm biển → thẻ nhỏ (bottom sheet ở điện thoại, popover ở iPad): tranh, bài học, "Vào học", "Xem bưu thiếp/tem".
   ===================================================================== */
var HTDuong = (function () {
  var D = null, root = null, en = false, thu = false, veLaiHen = 0, nhacHen = 0;
  var TRAU = 'https://mau.cvcec.org/assets/';
  function t(vi, e) { return en ? e : vi; }
  function e(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function anh(ten) { try { if (window.TTV && TTV.anh) return TTV.anh(ten); } catch (x) {} return TRAU + ten; }
  function mienCua(rec) { return D.mien[rec.mien] || ['', '']; }
  var laLang = function () { return D.loai === 'lang'; };
  var SO = function () { return D.ds.map(function (b) { return b.so; }); };

  // ---------- Vẽ ----------
  var BIEN = '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="M19 22v16" stroke="var(--ht-net)" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="19" cy="13" r="11" fill="var(--ttv-goc-dam,#1F5FA8)" stroke="var(--ht-net)" stroke-width="1.5"/>' +
    '<rect x="13" y="8" width="12" height="9" rx="2" fill="#FFFFFF"/><circle cx="15.5" cy="18" r="1.4" fill="#FFFFFF"/><circle cx="22.5" cy="18" r="1.4" fill="#FFFFFF"/></svg>';
  var KHOA = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="var(--ttv-chu,#003060)"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="var(--ttv-chu,#003060)" stroke-width="2.4"/><circle cx="12" cy="15.5" r="1.6" fill="#FFFFFF"/></svg>';
  var TICK = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="11" fill="var(--ok,#316F3A)"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function trangThai(i, moDen) {
    var b = D.ds[i];
    if (thu) return b.slug === D.thu ? 'mo' : 'khoa';
    if (HTLuu.laXong(b.so)) return 'xong';
    return i < moDen ? 'mo' : 'khoa';
  }
  function nhanTT(tt, nay) { return tt === 'xong' ? t('Đã xong', 'Done') : tt === 'khoa' ? (thu ? t('Đăng nhập để học', 'Log in to learn') : t('Chưa mở', 'Locked')) : nay ? t('Trạm đang học', 'You are here') : t('Đang mở', 'Open'); }
  // Tên bài tiếng Anh: âm, vần trong tên là chữ bài học (lang="vi"), vd. "Sounds <vi>d, đ</vi>"
  function tenBai(b) {
    var tenEn = b.tenEn ? e(b.tenEn).replace(/^(Sounds?|Rhymes?) (.+)$/, function (_, a, x) { return a + ' <span lang="vi">' + x + '</span>'; }) : '';
    // các từ tiếng Việt còn lại trong tên tiếng Anh (vd. "Hùng Kings'") cũng gắn lang="vi"
    if (tenEn) tenEn = tenEn.split(/(<[^>]+>)/).map(function (x, k) { return k % 2 ? x : x.replace(/[^\s,.;:()'’]*[À-ỹĐđ][^\s,.;:()'’]*/g, function (w) { return '<span lang="vi">' + w + '</span>'; }); }).join('');
    return en && tenEn ? tenEn : '<span lang="vi">' + e(b.ten) + '</span>';
  }

  // ---------- Bố cục bản đồ ----------
  // Điện thoại (khung < 700px): đường chạy dọc, trạm so le trái/phải. Máy rộng (iPad): đường uốn hình rắn, 4–5 trạm một hàng.
  // Đổi vùng (Bắc → Trung → Nam) thì xuống hàng mới, chừa chỗ cho nhãn vùng.
  function boCuc(W) {
    var hep = W < 700, n = hep ? 1 : W >= 980 ? 5 : 4, pad = hep ? 0 : Math.max(64, W * .09), cot = hep ? 0 : (W - 2 * pad) / (n - 1);
    var rowH = hep ? 128 : 186, GAP = hep ? 100 : 80, y = 132, hang = -1, vt = n, chieu = -1, mienTruoc = '', pts = [], vung = [];
    D.ds.forEach(function (b, i) {
      var doi = b.rec.mien !== mienTruoc;
      if (doi || vt >= n) {
        if (i) y += rowH;
        if (doi) { if (vung.length) vung[vung.length - 1].y1 = y - 40; if (i) y += GAP - 30; vung.push({ mien: b.rec.mien, y0: y - 84, nhanY: y - 74 }); mienTruoc = b.rec.mien; }
        hang++; vt = 0; chieu = -chieu;
      }
      var x = hep ? W * (i % 2 ? .7 : .3) : pad + cot * (chieu === 1 ? vt : n - 1 - vt);
      pts.push({ x: x, y: y + (hep ? 0 : (vt % 2 ? 26 : 0)), hang: hang });
      vt++;
    });
    var H = y + (hep ? 150 : 170);
    vung[vung.length - 1].y1 = H;
    // con đường: đường cong qua mọi trạm
    var f = function (v) { return v.toFixed(1); }, d = 'M' + f(pts[0].x) + ' -4L' + f(pts[0].x) + ' ' + f(pts[0].y);
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], q = pts[i];
      if (a.hang === q.hang) { var mx = (a.x + q.x) / 2; d += 'C' + f(mx) + ' ' + f(a.y) + ' ' + f(mx) + ' ' + f(q.y) + ' ' + f(q.x) + ' ' + f(q.y); }
      else if (!hep && Math.abs(a.x - q.x) < 10) { var dx = (a.x > W / 2 ? 1 : -1) * Math.min(pad * .8, 80); d += 'C' + f(a.x + dx) + ' ' + f(a.y) + ' ' + f(q.x + dx) + ' ' + f(q.y) + ' ' + f(q.x) + ' ' + f(q.y); }
      else { var k = (q.y - a.y) * .55; d += 'C' + f(a.x) + ' ' + f(a.y + k) + ' ' + f(q.x) + ' ' + f(q.y - k) + ' ' + f(q.x) + ' ' + f(q.y); }
    }
    var z = pts[pts.length - 1]; d += 'L' + f(z.x) + ' ' + f(H - 50);
    // vật trang trí: điện thoại đặt ở phía trống bên cạnh trạm; máy rộng đặt giữa các hàng
    var tt = [], dem = {};
    var lay = function (mien) { var bo = HTT.boTrangTri(D.loai, mien); dem[mien] = (dem[mien] || 0) + 1; return bo[dem[mien] % bo.length]; };
    if (hep) pts.forEach(function (p, i) { if (i === nayI) return; tt.push({ k: lay(D.ds[i].rec.mien), x: W * (i % 2 ? .17 : .83), y: p.y + 14, s: 1.05 }); });
    else pts.forEach(function (p, i) {
      var sau = pts[i + 1]; if (!sau || sau.hang !== p.hang || i === nayI || i + 1 === nayI) return;
      tt.push({ k: lay(D.ds[i].rec.mien), x: (p.x + sau.x) / 2, y: Math.max(p.y, sau.y) + rowH * .58, s: 1.2 });
    });
    return { W: W, H: H, hep: hep, pts: pts, vung: vung, duong: d, tt: tt };
  }

  var nayI = -1, L = null, moI = -1;
  function bien(b, i, tt, p) {
    var nay = i === nayI, ten = e(b.rec.ten);
    var dau = tt === 'xong' ? '<span class="ht-huy ht-huy-xong">' + TICK + '</span>' : tt === 'khoa' ? '<span class="ht-huy ht-huy-khoa">' + KHOA + '</span>' : '';
    var nghi = (b.on || []).length && tt !== 'khoa' ? '<span class="ht-huy ht-huy-nghi" aria-hidden="true">☕</span>' : '';
    var o = '<button type="button" class="ht-bien st-' + tt + (nay ? ' st-nay' : '') + (thu && b.slug === D.thu ? ' st-thu' : '') + '" id="tram-' + b.so + '" data-i="' + i + '"' +
      (tt === 'khoa' && !thu ? ' data-khoa="' + i + '"' : ' data-mo="' + i + '"') +
      ' style="left:' + p.x.toFixed(1) + 'px;top:' + p.y.toFixed(1) + 'px">' +
      '<span class="ht-tron" aria-hidden="true"><span class="ht-so">' + b.so + '</span></span>' + dau + nghi +
      '<span class="ht-sr">' + t('Bài ', 'Lesson ') + b.so + ' · </span><span class="ht-nhan" lang="vi">' + ten + '</span><span class="ht-sr"> · ' + e(nhanTT(tt, nay)) + '</span></button>';
    if (nay) {
      // Điện thoại: Trâu Con đứng phía mép ngoài (chỗ trống), xe buýt phía trong trên đường; máy rộng: Trâu Con quay vào giữa
      var trai = L.hep ? p.x < L.W / 2 : p.x > L.W / 2;
      var mep = !L.hep && (p.x > L.W - 130 || p.x < 130); // máy rộng, trạm sát mép: xe đỗ cạnh Trâu Con về phía trong
      o += '<span class="ht-nay' + (trai ? ' trai' : '') + (mep ? ' mep' : '') + '" style="left:' + p.x.toFixed(1) + 'px;top:' + p.y.toFixed(1) + 'px" aria-hidden="true">' +
        '<img class="ht-trau" src="' + e(anh('trau-hiking.png')) + '" alt="" width="292" height="353"><span class="ht-xe-o">' + HTT.xe() + '</span></span>';
    }
    return o;
  }

  function ve() {
    if (!root) return;
    en = laEn(); dongTram(true);
    var kc = khungCuon(), cu = kc.scrollTop;
    var so = SO(), moDen = HTLuu.moDen(so), xong = 0;
    so.forEach(function (n) { if (HTLuu.laXong(n)) xong++; });
    nayI = thu ? D.ds.map(function (b) { return b.slug; }).indexOf(D.thu) : Math.min(moDen, so.length) - 1;
    if (!thu && nayI >= 0 && HTLuu.laXong(so[nayI]) && nayI === so.length - 1) nayI = -1; // về đích
    var dau = D.ds[0].rec, cuoi = D.ds[D.ds.length - 1].rec;
    root.innerHTML =
      '<div class="ht-dau-trang">' +
        '<div class="ht-tien-do"><p class="ht-tien-do-chu">' + (laLang() ? t('Đã thăm ', 'Villages visited: ') : t('Đã đến ', 'Stops reached: ')) + '<b>' + xong + '</b> / ' + so.length + (laLang() ? t(' làng', '') : t(' trạm', '')) + '</p>' +
          '<span class="ht-thanh" role="progressbar" aria-valuemin="0" aria-valuemax="' + so.length + '" aria-valuenow="' + xong + '" aria-label="' + e(t('Tiến độ hành trình', 'Journey progress')) + '"><span style="width:' + (100 * xong / so.length).toFixed(1) + '%"></span></span></div>' +
        '<button class="btn ghost small ht-nut-bst" type="button" data-bst="1">' + (laLang() ? t('🏮 Bộ sưu tập tem', '🏮 Stamp collection') : t('💌 Bộ sưu tập bưu thiếp', '💌 Postcard collection')) + ' (' + xong + ')</button>' +
      '</div>' +
      '<div class="ht-bando" data-loai="' + D.loai + '"></div>' +
      (thu ? '<div class="ht-moi-o">' + moiDangNhap() + '</div>' : '') +
      (D.sang ? '<a class="ht-sang" href="' + e(D.sang.href) + '"><span>' + t(D.sang.vi, D.sang.en) + '</span> ›</a>' : '');
    var bd = root.querySelector('.ht-bando'), W = Math.round(bd.clientWidth) || 360;
    L = boCuc(W);
    var o = HTT.banDo({ W: W, H: L.H, loai: D.loai, vung: L.vung, tt: L.tt, duong: L.duong, hep: L.hep });
    L.vung.forEach(function (v) { o += '<span class="ht-mien" style="top:' + v.nhanY + 'px"><span>' + e((D.mien[v.mien] || ['', ''])[en ? 1 : 0]) + '</span></span>'; });
    var p0 = L.pts[0], pz = L.pts[L.pts.length - 1];
    o += '<span class="ht-bang ht-bang-dau" style="top:10px"><span aria-hidden="true">🚩</span> ' + t('Xuất phát', 'Start') + ': <b lang="vi">' + e(dau.ten) + '</b></span>';
    D.ds.forEach(function (b, i) { o += bien(b, i, trangThai(i, moDen), L.pts[i]); });
    o += '<span class="ht-bang ht-bang-cuoi" style="top:' + (L.H - 54) + 'px"><span aria-hidden="true">🏁</span> ' + t('Đích', 'Finish') + ': <b lang="vi">' + e(cuoi.ten) + '</b></span>';
    bd.style.height = L.H + 'px';
    bd.innerHTML = o;
    bd.setAttribute('data-hep', L.hep ? '1' : '0');
    if (cu) kc.scrollTop = cu;
  }

  // ---------- Thẻ trạm (bấm biển trạm): bottom sheet trên điện thoại, popover cạnh biển trên iPad ----------
  function moTram(i) {
    var b = D.ds[i], bd = root.querySelector('.ht-bando'); if (!b || !bd) return;
    var tt = trangThai(i, HTLuu.moDen(SO())), nay = i === nayI, lang = laLang(), mien = mienCua(b.rec);
    dongTram(true); moI = i;
    var vao = tt === 'khoa' && thu
      ? '<a class="btn ht-vao" target="_top" href="' + e(D.dangNhap) + '">' + t('Đăng nhập để học ›', 'Log in to learn ›') + '</a>'
      : '<a class="btn ht-vao" href="' + b.slug + '/">' + (tt === 'xong' ? t('Học lại ›', 'Learn again ›') : t('Vào học ›', 'Start lesson ›')) + '</a>';
    var xem = tt === 'xong'
      ? '<button class="btn ghost small ht-xem" type="button" data-xem="' + i + '">' + (lang ? t('🏮 Xem tem', '🏮 See stamp') : t('💌 Xem bưu thiếp', '💌 See postcard')) + '</button>'
      : '<button class="btn ghost small ht-xem" type="button" disabled>' + (lang ? t('🏮 Tem: học xong để nhận', '🏮 Stamp: finish to get it') : t('💌 Bưu thiếp: học xong để nhận', '💌 Postcard: finish to get it')) + '</button>';
    var nghi = tt !== 'khoa' ? (b.on || []).map(function (q) { return '<a class="ht-nut-nho ht-nghi" href="' + q.slug + '/">' + t('☕ Trạm nghỉ · Ôn tập', '☕ Rest stop · Review') + '</a>'; }).join('') : '';
    var s = document.createElement('div');
    s.id = 'htTram'; s.className = 'ht-tram-the'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-labelledby', 'htTramTen'); s.setAttribute('data-ttv-nen', 'don-gian');
    s.innerHTML = '<button class="ht-dong" type="button" data-dong="1" aria-label="' + t('Đóng', 'Close') + '">×</button>' +
      '<div class="ht-tt-tranh">' + HTThe.tranh(b.rec, '') + '</div>' +
      '<div class="ht-tt-chu"><p class="ht-tt-so">' + (lang ? t('Làng', 'Village') : t('Trạm', 'Stop')) + ' · ' + t('Bài ', 'Lesson ') + b.so + ' · ' + e(nhanTT(tt, nay)) + '</p>' +
        '<h3 id="htTramTen" lang="vi">' + e(b.rec.ten) + '</h3>' +
        '<p class="ht-tt-tinh"><span lang="vi">' + e(b.rec.tinh) + '</span> · ' + e(mien[en ? 1 : 0]) + '</p>' +
        '<p class="ht-tt-bai"><b>' + t('Học: ', 'Learn: ') + '</b>' + tenBai(b) + '</p></div>' +
      '<div class="ht-hang ht-tt-nut">' + vao + xem + nghi + '</div>';
    if (L.hep) { document.body.appendChild(s); s.classList.add('ht-sheet'); }
    else {
      var p = L.pts[i], wP = Math.min(340, L.W - 24);
      var x = p.x < L.W / 2 ? p.x + 44 : p.x - 44 - wP; x = Math.max(12, Math.min(L.W - wP - 12, x));
      s.style.left = x + 'px'; s.style.width = wP + 'px'; s.style.top = Math.max(8, Math.min(L.H - 420, p.y - 90)) + 'px';
      bd.appendChild(s); s.classList.add('ht-pop');
    }
    var bt = document.getElementById('tram-' + b.so); if (bt) bt.setAttribute('aria-expanded', 'true');
    var v = s.querySelector('.ht-vao'); if (v) v.focus({ preventScroll: true });
    if (!L.hep) { var r = s.getBoundingClientRect(); if (r.bottom > window.innerHeight || r.top < 0) try { s.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (x2) {} }
  }
  function dongTram(imLang) {
    var s = document.getElementById('htTram'); if (!s) return;
    s.parentNode.removeChild(s);
    var bt = moI >= 0 && D.ds[moI] && document.getElementById('tram-' + D.ds[moI].so);
    if (bt) { bt.removeAttribute('aria-expanded'); if (!imLang) bt.focus({ preventScroll: true }); }
    moI = -1;
  }
  // Lời mời đăng nhập (học thử, khách chưa đăng nhập mở trong cổng)
  function moiDangNhap() {
    var vh = D.phan === 'van-hoa';
    return '<section class="moi-dn" aria-label="' + t('Mời đăng nhập', 'Invitation to log in') + '"><img src="' + e(anh('trau-wave.png')) + '" alt="" width="84" height="100"><div>' +
      '<p class="bubble">' + t('Các bạn học thử bài này nhé! Muốn học tiếp các bài sau, các bạn nhờ bố mẹ đăng nhập giúp, mình sẽ cất sao cho các bạn.', 'Try this lesson for free! To continue with the next lessons, log in (younger learners: ask a parent to help) and I will keep your stars for you.') + '</p>' +
      '<h2>' + t('🌟 Học trọn ' + (vh ? 'Văn hoá truyền thống' : 'Tiếng Việt cơ bản') + '?', '🌟 Want the full ' + (vh ? 'Traditional Culture' : 'Basic Vietnamese') + ' course?') + '</h2>' +
      '<p>' + t('Đây là một phần của Trường Tiếng Việt Của Em – dự án phi lợi nhuận của CVCEC. Đăng nhập một lần để mở các bài tiếp theo và lưu sao, tiến độ của bé.', 'This is part of Trường Tiếng Việt Của Em, a non-profit project of CVCEC. Log in once to open the next lessons and save your stars and progress.') + '</p>' +
      '<div class="hang"><a class="btn" target="_top" href="' + e(D.dangNhap) + '">' + t('Đăng nhập để học tiếp', 'Log in to continue') + '</a><a class="btn ghost" target="_top" href="' + e(D.dangKy) + '">' + t('Tạo tài khoản', 'Create an account') + '</a></div></div></section>';
  }

  // ---------- Trâu Con nhắc (trạm khoá) ----------
  function nhac(i) {
    var truoc = D.ds[Math.max(0, HTLuu.moDen(SO()) - 1)], b = D.ds[i];
    var vi = 'Trạm “' + b.rec.ten + '” chưa mở. Các bạn học xong trạm “' + truoc.rec.ten + '” trước nhé!';
    if (laLang()) vi = 'Làng “' + b.rec.ten + '” chưa mở. Các bạn học xong làng “' + truoc.rec.ten + '” trước nhé!';
    var enS = (laLang() ? 'This village is not open yet. Finish ' : 'This stop is not open yet. Finish ') + '“' + truoc.rec.ten + '” first!';
    var o = document.getElementById('htNhac');
    if (!o) { o = document.createElement('div'); o.id = 'htNhac'; o.className = 'ht-nhac'; o.setAttribute('role', 'status'); document.body.appendChild(o); }
    o.innerHTML = '<img src="' + e(anh('trau-pointing.png')) + '" alt="" width="60" height="72"><p class="bubble"><span' + (en ? '' : ' lang="vi"') + '>' + e(en ? enS : vi) + '</span></p>' +
      '<button class="btn small" type="button" data-di="' + truoc.so + '">' + t('Đến trạm đó ›', 'Go there ›') + '</button><button class="ht-dong" type="button" aria-label="' + t('Đóng', 'Close') + '">×</button>';
    o.hidden = false;
    o.querySelector('.ht-dong').onclick = function () { o.hidden = true; };
    o.querySelector('[data-di]').onclick = function () { o.hidden = true; var el = document.getElementById('tram-' + truoc.so); if (el) { cuon(el); moTram(+el.getAttribute('data-i')); } };
    clearTimeout(nhacHen); nhacHen = setTimeout(function () { o.hidden = true; }, 7000);
    // Lời Trâu Con: chưa có tệp giọng của trường thì bộ mẫu tạm đọc bằng giọng máy (quy tắc 7)
    try { if (!en && window.TTV && TTV.phat) TTV.phat({ chu: vi }); } catch (x) {}
  }
  // Phần tử cuộn của trang (bộ mẫu có thể để body tự cuộn thay cho cửa sổ)
  function khungCuon() {
    var b = document.body, se = document.scrollingElement || document.documentElement;
    if (b && b.scrollHeight > b.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(b).overflowY)) return b;
    return se;
  }
  function cuon(el, ngay) { var k = khungCuon(), y = el.getBoundingClientRect().top + k.scrollTop - Math.max(80, window.innerHeight / 3);
    try { k.scrollTo({ top: Math.max(0, y), behavior: ngay ? 'auto' : 'smooth' }); } catch (x) { k.scrollTop = Math.max(0, y); } }

  // ---------- Hộp bưu thiếp / tem và bộ sưu tập ----------
  var truocHop = null;
  function moHop(noi, tieuDe) {
    var h = document.getElementById('htHop');
    if (!h) { h = document.createElement('div'); h.id = 'htHop'; h.className = 'ht-hop'; h.setAttribute('role', 'dialog'); h.setAttribute('aria-modal', 'true'); h.setAttribute('aria-labelledby', 'htHopTen'); document.body.appendChild(h);
      h.addEventListener('click', function (ev) { if (ev.target === h) dongHop(); }); }
    if (h.hidden !== false) truocHop = document.activeElement;
    h.innerHTML = '<div class="ht-hop-the" data-ttv-nen="don-gian"><div class="ht-hop-dau"><h2 id="htHopTen">' + e(tieuDe) + '</h2><button class="btn ghost small ht-hop-dong" type="button">' + t('Đóng', 'Close') + '</button></div>' + noi + '</div>';
    h.hidden = false;
    h.querySelector('.ht-hop-dong').onclick = dongHop;
    h.querySelector('.ht-hop-dong').focus({ preventScroll: true });
  }
  function dongHop() { var h = document.getElementById('htHop'); if (h) { h.hidden = true; h.innerHTML = ''; } if (truocHop && truocHop.focus) truocHop.focus({ preventScroll: true }); }
  function moThe(i, tuBst) {
    var b = D.ds[i]; HTLuu.daXem(b.so);
    moHop(HTThe.the(b.rec, mienCua(b.rec), en) + (tuBst ? '<div class="ht-hop-hang"><button class="btn ghost small" type="button" data-bst="1">' + t('‹ Bộ sưu tập', '‹ Collection') + '</button></div>' : ''),
      laLang() ? t('Tem làng', 'Village stamp') : t('Bưu thiếp', 'Postcard'));
  }
  function moBst() {
    var o = '';
    D.ds.forEach(function (b, i) {
      var co = !thu && HTLuu.laXong(b.so);
      o += co ? '<button class="ht-bst-o" type="button" data-xem="' + i + '" data-bst-tu="1"><span class="ht-bst-tranh">' + HTThe.tranh(b.rec, '') + '</span><span class="ht-bst-ten" lang="vi">' + e(b.rec.ten) + '</span></button>'
        : '<span class="ht-bst-o trong" aria-hidden="true"><span class="ht-bst-tranh">?</span><span class="ht-bst-ten">·</span></span>';
    });
    var n = SO().filter(function (s) { return !thu && HTLuu.laXong(s); }).length;
    moHop('<p class="ht-bst-dem">' + (laLang() ? t('Các bạn đã có ', 'You have ') + n + ' / ' + D.ds.length + t(' con tem.', ' stamps.') : t('Các bạn đã có ', 'You have ') + n + ' / ' + D.ds.length + t(' tấm bưu thiếp.', ' postcards.')) +
      (n ? '' : ' ' + t('Học xong một bài để nhận tấm đầu tiên nhé!', 'Finish a lesson to get your first one!')) + '</p><div class="ht-bst">' + o + '</div>',
      laLang() ? t('Bộ sưu tập tem', 'Stamp collection') : t('Bộ sưu tập bưu thiếp', 'Postcard collection'));
  }

  function laEn() {
    try { if (window.TTV && window.TTV.ngonNgu) return window.TTV.ngonNgu() === 'en'; } catch (x) {}
    try { return localStorage.getItem('ttv-ngon-ngu') === 'en'; } catch (x) { return false; }
  }
  function henVeLai() { clearTimeout(veLaiHen); veLaiHen = setTimeout(function () { if (!root || !L) return; var bd = root.querySelector('.ht-bando'); if (bd && Math.abs(Math.round(bd.clientWidth) - L.W) > 2) ve(); }, 150); }

  return {
    // du: HT_DU_LIEU; el: nơi vẽ
    bat: function (du, el) {
      D = du; root = el; HTLuu.dam();
      root.addEventListener('click', function (ev) {
        var k = ev.target.closest('[data-khoa]'); if (k) { ev.preventDefault(); dongTram(true); nhac(+k.getAttribute('data-khoa')); return; }
        var m = ev.target.closest('[data-mo]'); if (m) { var mi = +m.getAttribute('data-mo'); if (mi === moI) dongTram(); else moTram(mi); return; }
        if (ev.target.closest('[data-bst]')) { dongTram(true); moBst(); }
      });
      // Thẻ trạm (có thể nằm ngoài root khi là bottom sheet)
      document.addEventListener('click', function (ev) {
        var s = document.getElementById('htTram'); if (!s) return;
        if (!s.contains(ev.target)) { if (!ev.target.closest('[data-mo],[data-khoa]')) dongTram(true); return; }
        if (ev.target.closest('[data-dong]')) { dongTram(); return; }
        var x = ev.target.closest('[data-xem]'); if (x) moThe(+x.getAttribute('data-xem'));
      });
      document.addEventListener('click', function (ev) {
        var h = document.getElementById('htHop'); if (!h || h.hidden || !h.contains(ev.target)) return;
        var x = ev.target.closest('[data-xem]'); if (x) { moThe(+x.getAttribute('data-xem'), true); return; }
        if (ev.target.closest('[data-bst]')) moBst();
      });
      document.addEventListener('keydown', function (ev) { if (ev.key !== 'Escape') return; var h = document.getElementById('htHop'); if (h && !h.hidden) dongHop(); else dongTram(); });
      window.addEventListener('resize', henVeLai);
      if (window.ResizeObserver) new ResizeObserver(henVeLai).observe(root);
      ve();
      // Mở trang với #tram-N (nút "‹ Hành trình" của bài) hoặc đã đi xa: cuộn tới trạm đó
      var dich = /^#tram-(\d+)$/.exec(location.hash), daCuon = false;
      var cuonDau = function () {
        if (daCuon) return; var el2 = dich ? document.getElementById('tram-' + dich[1]) : root.querySelector('.st-nay');
        if (el2 && (dich || +el2.getAttribute('data-i') > 1)) { daCuon = true; cuon(el2, true); }
      };
      if (document.readyState === 'complete') setTimeout(cuonDau, 60); else window.addEventListener('load', function () { setTimeout(cuonDau, 60); });
    },
    ve: ve,
    datThu: function (v, dn, dk) { if (dn) D.dangNhap = dn; if (dk) D.dangKy = dk; if (thu === v) return; thu = v; ve(); }
  };
})();
