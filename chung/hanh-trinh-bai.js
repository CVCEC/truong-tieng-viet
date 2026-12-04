/* =====================================================================
   HÀNH TRÌNH – phần trong trang bài (Bài 1–145, không gồm ôn tập). tools/build.mjs gắn hằng HT_BAI:
     { loai: 'tram'|'lang', rec: mục của chung/tram.json hoặc chung/lang.json, mien: [vi, en], phan }
   Học xong bài = mọi trò chính (GAME_ORDER) có ít nhất 1 sao (như cổng tính "xong bài" theo soTroChoi).
   Lần đầu học xong: màn hoàn thành tặng bưu thiếp của trạm (1–80) hoặc tem của làng (81–145), kèm nút về hành trình.
   Khoá mới duy nhất: 'ttvce-hanh-trinh' (chung/hanh-trinh-luu.js). Sao vẫn lưu ở 'ttvce-b<N>-stars' như cũ.
   KHOÁ CẢ TRANG BÀI (CVCEC 04-12-2026: nền tảng miễn phí chỉ dành cho học sinh, không để mở lớp thu phí bằng cách gửi
   link bài): bài chưa tới trạm (theo HT_BAI.ds và cùng luật mở khoá của bản đồ) mở bằng đường dẫn trực tiếp thì không vào
   trò chơi; App.route() hiện thẻ "Trạm này chưa mở" (HTBai.veKhoa). Bài đã xong / đã có sao cũ vẫn vào được.
   Máy không cho dùng localStorage thì không khoá (không lưu được tiến độ). Không đổi nội dung bài.
   ===================================================================== */
const HTBai = (() => {
  if (typeof HT_BAI === 'undefined' || !HT_BAI) return null;
  HTLuu.dam(); // chụp sao cũ ngay khi mở bài (trước khi chơi), để người học cũ không phải học lại
  return {
    // Gọi sau khi lưu sao của một trò; trả về phần thưởng khi bài vừa xong lần đầu
    kiem(best) {
      if (!GAME_ORDER.length || !GAME_ORDER.every(id => (best[id] || 0) >= 1)) return null;
      return HTLuu.danhDauXong(LESSON.so) ? HT_BAI : null;
    },
    // Bài chưa tới trạm? (bài đầu của con đường luôn mở – học thử vẫn như cũ)
    khoa() {
      try {
        if (HTLuu.khongLuu() || HTLuu.laXong(LESSON.so)) return false;
        const so = HT_BAI.ds.map(x => x[0]), i = so.indexOf(LESSON.so);
        return i > 0 && i >= HTLuu.moDen(so);
      } catch (e) { return false; }
    },
    // Thẻ "Trạm này chưa mở": Trâu Con nhắc học xong trạm đang học trước; nút về bản đồ và nút tới trạm đang học
    veKhoa() {
      const so = HT_BAI.ds.map(x => x[0]), nay = HT_BAI.ds[HTLuu.moDen(so) - 1], lang = HT_BAI.loai === 'lang';
      const ten = HT_BAI.rec.ten, tenNay = nay[1];
      const vi = (lang ? 'Làng “' : 'Trạm “') + ten + '” chưa mở. Các bạn học xong ' + (lang ? 'làng “' : 'trạm “') + tenNay + '” trước nhé!';
      const en = (lang ? 'This village is not open yet. Finish ' : 'This stop is not open yet. Finish ') + '“' + tenNay + '” first!';
      ['#home', '#game', '#finish'].forEach(q => { const el = $(q); if (el) el.hidden = true; });
      let k = $('#htKhoa');
      if (!k) { k = h('section', { id: 'htKhoa', class: 'ht-khoa screen', 'data-ttv-nen': 'don-gian' }); const home = $('#home'); home.parentNode.insertBefore(k, home); }
      const T = window.TTV, thu = !!(T && T.cheDoHoc && T.cheDoHoc() === 'thu');
      const dn = thu && T.duongDangNhap ? T.duongDangNhap(false) : null;
      const loi = h('p', { class: 'bubble' }, NgonNgu.en ? h('span', { html: en.replace(/“([^”]+)”/g, '“<span lang="vi">$1</span>”') }) : h('span', { lang: 'vi' }, vi));
      k.replaceChildren(h('div', { class: 'ht-khoa-the' },
        h('div', { class: 'ht-khoa-trau', html: trauImg('wave') }),
        h('div', { class: 'ht-khoa-chu' },
          h('p', { class: 'ht-khoa-nhan' }, '🔒 ', nhanBai()),
          h('h1', null, lang ? tt('Làng này chưa mở', 'This village is not open yet') : tt('Trạm này chưa mở', 'This stop is not open yet')),
          loi,
          NgonNgu.en ? null : h('button', { class: 'btn ghost small', type: 'button', onclick: () => { App.unlockAudio(); Speech.say(['k:' + vi]); } }, '🔊 ', tt('Nghe Trâu Con', 'Listen')),
          h('div', { class: 'ht-khoa-hang' },
            h('a', { class: 'btn', href: '../bai-' + nay[0] + '/' }, lang ? tt('Tới làng đang học ›', 'Go to my current village ›') : tt('Tới trạm đang học ›', 'Go to my current stop ›')),
            h('a', { class: 'btn ghost', href: '../?phan=' + HT_BAI.phan + '#tram-' + LESSON.so }, tt('‹ Về bản đồ hành trình', '‹ Back to the journey map')),
            dn ? h('a', { class: 'btn ghost', href: dn, target: '_top' }, tt('Đăng nhập để học tiếp', 'Log in to continue')) : null))));
      k.hidden = false;
      document.title = 'Trường Tiếng Việt Của Em · ' + nhanBai();
    },
    // Khối phần thưởng trong màn hoàn thành (vẽ lại được khi đổi ngôn ngữ)
    khoi() {
      HTLuu.daXem(LESSON.so);
      const lang = HT_BAI.loai === 'lang';
      const k = h('div', { class: 'fin-thuong', id: 'finThuong' },
        h('p', { class: 'fin-thuong-nhan' }, lang ? tt('🏮 Các bạn nhận được một con tem!', '🏮 You got a village stamp!') : tt('💌 Các bạn nhận được một tấm bưu thiếp!', '💌 You got a postcard!')),
        h('div', { html: HTThe.the(HT_BAI.rec, HT_BAI.mien, NgonNgu.en) }),
        h('div', { class: 'fin-thuong-hang' },
          h('a', { class: 'btn ghost small', href: '../?phan=' + HT_BAI.phan + '#tram-' + LESSON.so }, lang ? tt('Xem hành trình làng ›', 'See the village journey ›') : tt('Xem hành trình ›', 'See the journey ›'))));
      return k;
    }
  };
})();
