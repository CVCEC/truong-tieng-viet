/* Bài 85 · Ngày của Cha — chỉ có dữ liệu; trò chơi ở chung/mau/bo-doc.js
   Ngày của Cha là Chủ nhật tuần thứ ba tháng Sáu; chuyện người bố lái xe buýt do Trâu Con soạn (Chủ tịch duyệt 30-12-2026).
   Thơ mở đầu: Lên Tám (Tản Đà). */
const DOC = {
  y: 'Bố yêu em, em yêu bố.',
  khoi: [{ tu: 'bố đi làm' }, { tu: 'xe buýt' }, { tu: 'bố bế bé' }, { tu: 'vẽ tranh' }, { tu: 'thiệp mời', cau: 'Em làm thiệp tặng bố.' }],
  tuMoi: [['trụ cột', 'người chống đỡ, lo cho cả nhà'], ['lặng lẽ', 'im lặng, không nói ra'], ['hi sinh', 'chịu vất vả vì người khác'], ['cảm ơn', 'nói lời biết ơn'],
    ['lái xe', 'điều khiển xe chạy'], ['ghế lái', 'chỗ ngồi của người lái xe'], ['bức tranh', 'hình được vẽ trên giấy'], ['chuyến xe', 'một lần xe chạy từ đầu tới cuối']],
  tuKho: ['trụ cột', 'lặng lẽ', 'hi sinh', 'xe buýt', 'bức tranh', 'chuyến xe'],
  doan: [
    { text: 'Ngày của Cha là Chủ nhật tuần thứ ba của tháng Sáu. Đây là dịp các con cảm ơn bố. Bố là trụ cột, lặng lẽ hi sinh cho cả nhà.',
      hoi: [{ q: 'Ngày của Cha là ngày nào?', dung: 'Chủ nhật tuần thứ ba tháng Sáu.', sai: ['Ngày 20 tháng 11.', 'Mùng một Tết.'] },
            { q: 'Ngày của Cha là dịp để làm gì?', dung: 'Để các con cảm ơn bố.', sai: ['Để đi xem xiếc.', 'Để nghỉ học.'] }] },
    { text: 'Bố em lái xe buýt. Trời còn tối, bố đã đi làm. Tối về, bố vẫn đọc truyện cho em nghe.',
      hoi: [{ q: 'Bố em làm nghề gì?', dung: 'Lái xe buýt.', sai: ['Bác sĩ.', 'Thợ xây.'] },
            { q: 'Tối về, bố làm gì?', dung: 'Đọc truyện cho em nghe.', sai: ['Đi ngủ ngay.', 'Đi chợ.'] }] },
    { text: 'Năm nay, em tự làm quà tặng bố. Em vẽ chiếc xe buýt và viết: “Con yêu bố!”. Bố dán bức tranh cạnh ghế lái. Chuyến xe nào của bố cũng có quà của em.',
      hoi: [{ q: 'Em tặng bố món quà gì?', dung: 'Bức tranh chiếc xe buýt.', sai: ['Xe đạp mới.', 'Bánh kẹo.'] },
            { q: 'Bố dán bức tranh ở đâu?', dung: 'Cạnh ghế lái.', sai: ['Ở trường học.', 'Ngoài cổng nhà.'] }] }
  ],
  hieu: [
    { q: 'Vì sao bố đi làm khi trời còn tối?', dung: 'Vì bố chăm lo cho cả nhà.', sai: ['Vì bố thích trời tối.', 'Vì bố đi chơi.'] },
    { q: 'Vì sao bố dán bức tranh cạnh ghế lái?', dung: 'Vì bố rất quý món quà của em.', sai: ['Vì xe bị hỏng.', 'Vì bố không thích tranh.'] },
    { q: 'Em có thể làm gì vào Ngày của Cha?', dung: 'Làm thiệp và nói “Con yêu bố”.', sai: ['Không nói gì cả.', 'Đòi bố mua đồ chơi.'] }
  ],
  thuTu: ['Em vẽ chiếc xe buýt.', 'Em viết: “Con yêu bố!”', 'Em tặng bố bức tranh.', 'Bố dán bức tranh cạnh ghế lái.'],
  cau: { mau: 'Ai làm gì?', nhan: ['Ai?', 'làm', 'gì?'], ds: ['Bố|lái|xe buýt.', 'Em|vẽ|bức tranh.', 'Bố|đọc|truyện.', 'Em|ôm|bố thật chặt.'] },
  dien: [
    { cau: 'Bố là trụ ___, lặng lẽ hi sinh cho cả nhà.', dung: 'cột', sai: ['cây', 'nhà'] },
    { cau: 'Bố em ___ xe buýt.', dung: 'lái', sai: ['ăn', 'hát'] },
    { cau: 'Trời còn ___, bố đã đi làm.', dung: 'tối', sai: ['nóng', 'xa'] },
    { cau: 'Tối về, bố vẫn đọc ___ cho em nghe.', dung: 'truyện', sai: ['bánh', 'kẹo'] },
    { cau: 'Bố dán bức ___ cạnh ghế lái.', dung: 'tranh', sai: ['bàn', 'giường'] }
  ],
  to: ['bố', 'xe buýt', 'yêu bố'],
  noi: ['Kể về bố của em cho các bạn nghe.', 'Bố thường làm gì cho em?', 'Em sẽ tặng bố món quà gì?'],
  viet: ['Bố của em', 'Bố thường', 'Em yêu bố vì', 'Ngày của Cha, em sẽ']
};
docSetup();
