/* =====================================================================
   HÀNH TRÌNH – phần lưu tiến độ (đợt H, CVCEC 04-12-2026). Dùng chung cho trang hành trình (site/index.html) và trang bài.
   Không đổi khoá cũ: sao vẫn ở 'ttvce-b<N>-stars' (dong-co.js). Thêm MỘT khoá mới, tên riêng:
     'ttvce-hanh-trinh' = { v: 1, cu: [số bài], xong: [số bài], xem: [số bài] }
       cu   – bài đã có sao TRƯỚC khi có hành trình (chụp một lần ở lần mở đầu tiên): người học cũ không phải học lại
       xong – bài học xong từ khi có hành trình: mọi trò chính (GAME_ORDER) đều có ít nhất 1 sao
       xem  – bài đã mở bưu thiếp / tem lần đầu (để chỉ tặng một lần)
   Một bài "đã xong" khi nằm trong cu hoặc xong. Trạm N mở khi N = 1 hoặc N ≤ (trạm xa nhất đã xong) + 1.
   Máy không cho dùng localStorage (cửa sổ riêng tư…): coi bài có sao là đã xong, như cách cũ.
   ===================================================================== */
var HTLuu = (function () {
  var KHOA = 'ttvce-hanh-trinh';
  var mem = null, khongLuu = false;
  function saoCua(so) {
    try { var v = localStorage.getItem('ttvce-b' + so + '-stars'); if (!v) return 0; var o = JSON.parse(v), t = 0;
      for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) t += +o[k] || 0; return t; } catch (e) { return 0; }
  }
  // Chụp một lần: mọi bài 1–145 (không gồm ôn tập) đã có sao
  function chup() {
    var cu = [];
    for (var n = 1; n <= 145; n++) if (saoCua(n) > 0) cu.push(n);
    return { v: 1, cu: cu, xong: [], xem: [] };
  }
  function dam() {
    if (mem) return mem;
    try {
      var s = localStorage.getItem(KHOA);
      if (s) { mem = JSON.parse(s); ['cu', 'xong', 'xem'].forEach(function (k) { if (!Array.isArray(mem[k])) mem[k] = []; }); return mem; }
      mem = chup(); localStorage.setItem(KHOA, JSON.stringify(mem));
    } catch (e) { khongLuu = true; mem = { v: 1, cu: [], xong: [], xem: [] }; }
    return mem;
  }
  function ghi() { if (khongLuu) return; try { localStorage.setItem(KHOA, JSON.stringify(mem)); } catch (e) { /* bỏ qua */ } }
  function co(ds, so) { return ds.indexOf(so) >= 0; }
  function laXong(so) { var d = dam(); return co(d.cu, so) || co(d.xong, so) || (khongLuu && saoCua(so) > 0); }
  // ds: mảng số bài của một con đường (vd. 1…80); trả về số bài được mở xa nhất
  function moDen(ds) {
    var xa = 0;
    ds.forEach(function (so, i) { if (laXong(so)) xa = i + 1; });
    return Math.min(ds.length, xa + 1);
  }
  return {
    dam: dam, laXong: laXong, moDen: moDen, saoCua: saoCua,
    // Trang bài: đánh dấu xong; trả về true nếu là lần đầu (để tặng bưu thiếp / tem)
    danhDauXong: function (so) {
      var d = dam(); if (co(d.xong, so)) return false;
      d.xong.push(so); ghi();
      return true;
    },
    daXem: function (so) { var d = dam(); if (!co(d.xem, so)) { d.xem.push(so); ghi(); } },
    laCu: function (so) { return co(dam().cu, so); },
    khongLuu: function () { dam(); return khongLuu; }
  };
})();
