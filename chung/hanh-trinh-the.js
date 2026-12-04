/* =====================================================================
   HÀNH TRÌNH – bưu thiếp (trạm xe buýt, Bài 1–80) và tem làng (Văn hoá truyền thống, Bài 81–145).
   Dùng chung cho trang hành trình và màn hoàn thành của bài. Trả về chuỗi HTML (ES5, không cần dong-co.js).
   rec: một mục của chung/tram.json (có "canh") hoặc chung/lang.json (có "nghe"); mien: [vi, en]; en: true khi chọn English.
   Tên trạm, tên làng, câu tiếng Việt luôn gắn lang="vi"; ở English hiện thêm câu tiếng Anh (lang="en").
   ===================================================================== */
var HTThe = (function () {
  function e(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function laLang(rec) { return !!rec.nghe; }
  function tranh(rec, nhan) { return laLang(rec) ? HTT.nghe(rec.nghe, rec.mien, nhan) : HTT.canh(rec.canh, nhan, rec.so); }
  // Bưu thiếp của một trạm
  function buuThiep(rec, mien, en) {
    return '<div class="ht-bt">' +
      '<div class="ht-bt-tranh">' + tranh(rec, rec.ten) + '</div>' +
      '<div class="ht-bt-chu">' +
        '<p class="ht-bt-dau"><span>' + (en ? 'Postcard' : 'Bưu thiếp') + '</span><span class="ht-bt-dau-tem" aria-hidden="true">' + HTT.xe() + '</span></p>' +
        '<h3 lang="vi">' + e(rec.ten) + '</h3>' +
        '<p class="ht-bt-noi"><span lang="vi">' + e(rec.tinh) + '</span> · <span' + (en ? ' lang="en"' : '') + '>' + e(mien[en ? 1 : 0]) + '</span></p>' +
        '<p class="ht-bt-dac" lang="vi">' + e(rec.dac) + '</p>' +
        (en && rec.dacEn ? '<p class="ht-bt-en" lang="en">' + e(rec.dacEn) + '</p>' : '') +
        '<p class="ht-bt-ky">' + (en ? 'From your friend, ' : 'Thân mến, ') + '<span lang="vi">Trâu Con</span></p>' +
      '</div></div>';
  }
  // Tem của một làng, kèm lời chúc
  function tem(rec, mien, en) {
    return '<div class="ht-tem">' +
      '<div class="ht-tem-vien"><div class="ht-tem-tranh">' + tranh(rec, rec.ten) + '</div>' +
        '<p class="ht-tem-ten" lang="vi">' + e(rec.ten) + '</p></div>' +
      '<div class="ht-tem-chu">' +
        '<p class="ht-bt-dau"><span>' + (en ? 'Village stamp' : 'Tem làng') + '</span></p>' +
        '<h3 lang="vi">' + e(rec.ten) + '</h3>' +
        '<p class="ht-bt-noi"><span lang="vi">' + e(rec.tinh) + '</span> · <span' + (en ? ' lang="en"' : '') + '>' + e(mien[en ? 1 : 0]) + '</span></p>' +
        '<p class="ht-bt-dac" lang="vi">' + e(rec.dac) + '</p>' +
        (en && rec.dacEn ? '<p class="ht-bt-en" lang="en">' + e(rec.dacEn) + '</p>' : '') +
        '<p class="ht-tem-chuc" lang="vi">“' + e(rec.chuc) + '”</p>' +
        (en && rec.chucEn ? '<p class="ht-bt-en" lang="en">“' + e(rec.chucEn) + '”</p>' : '') +
      '</div></div>';
  }
  return { buuThiep: buuThiep, tem: tem, tranh: tranh, laLang: laLang,
    the: function (rec, mien, en) { return laLang(rec) ? tem(rec, mien, en) : buuThiep(rec, mien, en); } };
})();
