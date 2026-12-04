/* =====================================================================
   HÀNH TRÌNH – phần trong trang bài (Bài 1–145, không gồm ôn tập). tools/build.mjs gắn hằng HT_BAI:
     { loai: 'tram'|'lang', rec: mục của chung/tram.json hoặc chung/lang.json, mien: [vi, en], phan }
   Học xong bài = mọi trò chính (GAME_ORDER) có ít nhất 1 sao (như cổng tính "xong bài" theo soTroChoi).
   Lần đầu học xong: màn hoàn thành tặng bưu thiếp của trạm (1–80) hoặc tem của làng (81–145), kèm nút về hành trình.
   Khoá mới duy nhất: 'ttvce-hanh-trinh' (chung/hanh-trinh-luu.js). Sao vẫn lưu ở 'ttvce-b<N>-stars' như cũ.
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
