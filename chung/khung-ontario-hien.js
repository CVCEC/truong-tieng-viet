/* =====================================================================
   HIỂN THỊ KHUNG THAM CHIẾU ONTARIO (03-12-2026) – dữ liệu: chung/khung-ontario.js (window.TTV_KHUNG_ONTARIO)
   tools/build.mjs chỉ ghép tệp này vào Bài 1–80 (Tiếng Việt cơ bản, không gồm bài ôn tập).
   - Trang chính: thẻ "Hôm nay mình học:" + 1–3 vế (nút loa đọc câu tiếng Việt) và biểu tượng các mạch bài luyện.
     (CVCEC 04-12-2026: thay câu "Mình làm được…" / "I can…".)
   - Màn kết thúc: mức 1–4 cạnh sao (không thay sao). Không thêm khoá localStorage: mức tính từ điểm lượt vừa chơi
     và sao đã lưu (ttvce-bN-stars). Với trẻ không hiện nhãn bậc, số chặng hay mã tham chiếu.
   Song ngữ theo TTV.ngonNgu() (NgonNgu trong dong-co.js); câu English có {…} là chữ tiếng Việt (lang="vi").
   ===================================================================== */
const KhungOn = (() => {
  const K = (typeof window !== 'undefined' && window.TTV_KHUNG_ONTARIO) || null;
  const B = K && !LESSON.on && K.bai[LESSON.so];
  if (!B) return null;
  // Câu Trâu Con đọc (cột 3 nếu có: chữ cái đọc theo âm); mã 's:kn-b<số bài>-<thứ tự>' → tệp loi-kn-b3-1.mp3 …
  // (AM-THANH.md, giong-ai/can-doc.tsv). Tên tệp riêng từng bài để câu giống nhau ở Bài 71–80 không thành tệp dùng chung
  // (tệp dùng chung cùng tên sẽ phát nhầm câu ở bài chưa có tệp riêng).
  // Vế đầu đọc kèm "Hôm nay mình học:" (một tệp loi-kn-b<N>-1.mp3 cho cả câu mở đầu).
  const ids = B.homNayHoc.map((c, i) => {
    const k = 'kn-b' + LESSON.so + '-' + (i + 1);
    PHRASES[k] = (i ? '' : 'Hôm nay mình học: ') + (c[2] || c[0]);
    PHRASES_EN[k] = (i ? '' : 'Today’s lesson: ') + c[1].replace(/[{}]/g, '');
    return 's:' + k;
  });
  const chuEn = s => s.split(/\{([^}]*)\}/).map((x, i) => (i % 2 ? h('span', { lang: 'vi' }, x) : x));
  const cau = c => (NgonNgu.en ? h('li', { lang: 'en' }, chuEn(c[1])) : h('li', { lang: 'vi' }, c[0]));
  const tenMach = m => tt(K.mach[m].vi, K.mach[m].en);

  /* Thẻ "Hôm nay mình học:" ở trang chính, ngay dưới phần đầu trang (vẽ lại khi đổi ngôn ngữ) */
  function veTrangChinh() {
    let the = $('#khungMucTieu');
    if (!the) {
      the = h('section', { id: 'khungMucTieu', class: 'kn-the' });
      const dau = $('#home .hero-canh'); if (!dau) return;
      dau.after(the);
    }
    the.setAttribute('aria-label', tt('Hôm nay mình học', 'Today’s lesson'));
    the.replaceChildren(
      h('button', { class: 'kn-loa', type: 'button', 'aria-label': tt('Nghe: hôm nay mình học gì', 'Listen: today’s lesson'), html: SPEAKER,
        onclick: e => { App.unlockAudio(); bounce(e.currentTarget, 'speaking', 1600); Speech.say(ids); } }),
      h('div', { class: 'kn-chu' },
        h('p', { class: 'kn-nhan', lang: NgonNgu.en ? 'en' : 'vi' }, tt('Hôm nay mình học:', 'Today’s lesson:')),
        h('ul', { class: 'kn-cau' }, B.homNayHoc.map(cau)),
        h('ul', { class: 'kn-mach', 'aria-label': tt('Bài này luyện', 'This lesson practises') },
          B.mach.map(m => h('li', { title: tenMach(m) },
            h('span', { class: 'kn-bt', 'aria-hidden': 'true' }, K.mach[m].bieuTuong), h('span', { class: 'kn-ten' }, tenMach(m)))))));
  }

  /* Mức 1–4 của một lượt chơi: tiLe = đúng / tổng (<50% 🌱, 50–79% 🌿, 80–84% 🌳, ≥85% ⭐ – CVCEC 03-12-2026).
     Chỉ theo tỉ lệ; không còn cần 3 sao từ trước. */
  function tinhMuc(tiLe) {
    let m = K.muc[0];
    for (const x of K.muc) if (tiLe >= x.tu - 1e-9) m = x;
    return m.muc;
  }
  function veMuc(el, muc) {
    const x = muc && K.muc.find(y => y.muc === muc);
    el.hidden = !x; if (!x) return;
    el.replaceChildren(h('span', { 'aria-hidden': 'true' }, x.bieuTuong), ' ', h('span', null, tt(x.vi, x.en)));
    el.setAttribute('aria-label', tt('Mức: ', 'Progress: ') + tt(x.vi, x.en));
    el.dataset.muc = String(x.muc);
  }
  return { bai: B, veTrangChinh, tinhMuc, veMuc };
})();
