/* Bài 90 · Cây tre làng em — chỉ có dữ liệu; trò chơi ở chung/mau/bo-doc.js
   Trâu Con soạn theo chủ đề: cây tre trong đời sống ở làng quê. Thơ mở đầu: Lên Tám (Tản Đà). */
const DOC = {
  y: 'Em yêu cây tre và làng quê xanh mát.',
  khoi: [{ tu: 'khóm tre' }, { tu: 'măng tre' }, { tu: 'con diều' }, { tu: 'đũa' }, { tu: 'lũy tre' }],
  tuMoi: [['lũy tre', 'hàng tre mọc dày quanh làng'], ['đốt tre', 'từng khúc ngắn trên thân tre'], ['xào xạc', 'tiếng lá cọ vào nhau'], ['măng', 'cây tre non mới mọc'],
    ['vót', 'dùng dao làm cho nhẵn và nhỏ'], ['đan', 'luồn các nan qua lại với nhau'], ['bóng mát', 'chỗ có cây che nắng'], ['mát rượi', 'rất mát, rất dễ chịu']],
  tuKho: ['lũy tre', 'thân tre', 'xào xạc', 'vót', 'đan rổ', 'mát rượi'],
  doan: [
    { text: 'Đầu làng em có một lũy tre xanh. Thân tre cao và thẳng, có nhiều đốt. Khi gió thổi, lá tre kêu xào xạc.',
      hoi: [{ q: 'Lũy tre ở đâu?', dung: 'Ở đầu làng.', sai: ['Ở trong lớp học.', 'Ở ngoài biển.'] },
            { q: 'Khi gió thổi, lá tre thế nào?', dung: 'Kêu xào xạc.', sai: ['Kêu leng keng.', 'Đứng im.'] }] },
    { text: 'Ông em vót tre làm đũa. Ông còn đan rổ và làm khung diều cho em. Em dán giấy lên khung rồi thả diều trên đê. Bà em hái măng non về nấu canh.',
      hoi: [{ q: 'Ông làm gì cho em?', dung: 'Khung diều.', sai: ['Cái cặp da.', 'Đôi dép.'] },
            { q: 'Bà hái gì về nấu canh?', dung: 'Măng non.', sai: ['Lá tre khô.', 'Quả bưởi.'] }] },
    { text: 'Trưa hè, chúng em ngồi dưới bóng tre mát rượi. Bà kể chuyện Cây tre trăm đốt. Mùa xuân đến, cả làng lại trồng thêm tre.',
      hoi: [{ q: 'Trưa hè, chúng em ngồi ở đâu?', dung: 'Dưới bóng tre.', sai: ['Trên mái nhà.', 'Trong xe buýt.'] },
            { q: 'Mùa xuân, cả làng làm gì?', dung: 'Trồng thêm tre.', sai: ['Chặt hết tre.', 'Đi ngủ sớm.'] }] }
  ],
  hieu: [
    { q: 'Cây tre giúp người làm ra những gì?', dung: 'Đũa, rổ và khung diều.', sai: ['Áo len và mũ.', 'Bút chì và vở.'] },
    { q: 'Bà kể chuyện gì?', dung: 'Cây tre trăm đốt.', sai: ['Rùa và thỏ.', 'Con cáo và chùm nho.'] },
    { q: 'Vì sao làng luôn xanh?', dung: 'Vì cả làng trồng thêm tre.', sai: ['Vì làng ở gần chợ.', 'Vì ông sơn nhà màu xanh.'] }
  ],
  thuTu: ['Ông vót tre thật nhẵn.', 'Ông làm khung diều.', 'Em dán giấy lên khung.', 'Em thả diều trên đê.'],
  cau: { mau: 'Ai làm gì?', nhan: ['Ai?', 'làm', 'gì?'], ds: ['Ông|đan|rổ.', 'Bà|hái|măng non.', 'Em|thả|diều.', 'Cả làng|trồng|tre.'] },
  dien: [
    { cau: 'Đầu làng em có một lũy ___ xanh.', dung: 'tre', sai: ['cá', 'xe'] },
    { cau: 'Khi gió thổi, lá tre kêu xào ___.', dung: 'xạc', sai: ['rau', 'nấu'] },
    { cau: 'Ông em ___ tre làm đũa.', dung: 'vót', sai: ['uống', 'hát'] },
    { cau: 'Bà em hái ___ non về nấu canh.', dung: 'măng', sai: ['đá', 'giấy'] },
    { cau: 'Trưa hè, chúng em ngồi dưới ___ tre mát rượi.', dung: 'bóng', sai: ['ghế', 'nước'] }
  ],
  to: ['lũy tre', 'măng non', 'bóng mát'],
  noi: ['Ở nhà em có đồ vật nào làm bằng tre?', 'Em thích ngồi chơi dưới cây gì?', 'Em hãy kể một việc giúp cây luôn xanh.'],
  viet: ['Đầu làng em', 'Ông em', 'Trưa hè', 'Em thích cây tre vì']
};
docSetup();
