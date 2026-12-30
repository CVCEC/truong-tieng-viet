/* Bài 89 · Làng nghề Việt Nam — chỉ có dữ liệu; trò chơi ở chung/mau/bo-doc.js
   Trâu Con soạn theo chủ đề: làng nghề truyền thống (lụa Vạn Phúc, gốm Bát Tràng, nón làng Chuông). Thơ mở đầu: Lên Tám (Tản Đà). */
const DOC = {
  y: 'Em quý những đôi tay khéo léo giữ nghề.',
  khoi: [{ tu: 'con tằm' }, { tu: 'dệt vải' }, { tu: 'nón lá' }, { tu: 'cái trống' }, { tu: 'cái thúng' }],
  tuMoi: [['làng nghề', 'làng có nhiều nhà cùng làm một nghề'], ['truyền thống', 'có từ xưa, được giữ đến nay'], ['thợ', 'người làm nghề bằng tay'], ['tơ tằm', 'sợi mềm do con tằm nhả ra'],
    ['lụa', 'vải mềm và mịn, dệt từ tơ'], ['gốm', 'đồ làm bằng đất, nung trong lò'], ['nặn', 'dùng tay làm đất thành hình'], ['khéo léo', 'làm việc bằng tay rất đẹp']],
  tuKho: ['làng nghề', 'truyền thống', 'tơ tằm', 'dệt lụa', 'nặn', 'khéo léo'],
  doan: [
    { text: 'Việt Nam có nhiều làng nghề truyền thống. Ở đó, nhiều nhà trong làng cùng làm một nghề. Ông bà dạy cha mẹ, cha mẹ dạy con cháu.',
      hoi: [{ q: 'Ở làng nghề, nhiều nhà làm gì?', dung: 'Cùng làm một nghề.', sai: ['Cùng đi du lịch.', 'Mỗi nhà nuôi một con voi.'] },
            { q: 'Ai dạy nghề cho con cháu?', dung: 'Cha mẹ.', sai: ['Các bạn nhỏ.', 'Khách du lịch.'] }] },
    { text: 'Làng Vạn Phúc dệt lụa từ tơ tằm. Làng Bát Tràng làm gốm: cái bát, cái đĩa, ấm trà. Làng Chuông làm nón lá trắng tinh.',
      hoi: [{ q: 'Làng Vạn Phúc làm gì?', dung: 'Dệt lụa từ tơ tằm.', sai: ['Làm bánh mì.', 'Đóng tàu thủy.'] },
            { q: 'Làng nào làm gốm?', dung: 'Làng Bát Tràng.', sai: ['Làng Chuông.', 'Làng Vạn Phúc.'] }] },
    { text: 'Mẹ đưa em đến Bát Tràng. Cô thợ khéo léo dạy em nặn một cái bát nhỏ. Cái bát hơi méo, nhưng em rất vui. Em biết làm ra một cái bát đẹp thật không dễ.',
      hoi: [{ q: 'Cô thợ dạy em làm gì?', dung: 'Nặn một cái bát nhỏ.', sai: ['Dệt một tấm lụa.', 'Nấu một nồi canh.'] },
            { q: 'Cái bát của em thế nào?', dung: 'Hơi méo.', sai: ['Rất to.', 'Bị vỡ.'] }] }
  ],
  hieu: [
    { q: 'Vì sao nghề của làng còn đến ngày nay?', dung: 'Vì người lớn dạy lại cho con cháu.', sai: ['Vì có máy bay.', 'Vì không ai làm nữa.'] },
    { q: 'Nón lá làm ở làng nào?', dung: 'Làng Chuông.', sai: ['Làng Bát Tràng.', 'Làng Vạn Phúc.'] },
    { q: 'Sau chuyến đi, em hiểu điều gì?', dung: 'Làm ra một cái bát đẹp không dễ.', sai: ['Nặn bát rất chán.', 'Bát mọc ở trên cây.'] }
  ],
  thuTu: ['Mẹ đưa em đến Bát Tràng.', 'Cô thợ dạy em nặn bát.', 'Em nặn một cái bát nhỏ.', 'Cái bát hơi méo, nhưng em rất vui.'],
  cau: { mau: 'Ai làm gì?', nhan: ['Ai?', 'làm', 'gì?'], ds: ['Cô thợ|dệt|lụa.', 'Em|nặn|cái bát.', 'Bà|làm|nón lá.', 'Cha mẹ|dạy|con cháu.'] },
  dien: [
    { cau: 'Việt Nam có nhiều làng ___ truyền thống.', dung: 'nghề', sai: ['biển', 'xe'] },
    { cau: 'Làng Vạn Phúc dệt lụa từ tơ ___.', dung: 'tằm', sai: ['cá', 'mèo'] },
    { cau: 'Làng Bát Tràng làm ___: cái bát, cái đĩa, ấm trà.', dung: 'gốm', sai: ['nón', 'lụa'] },
    { cau: 'Làng Chuông làm nón ___ trắng tinh.', dung: 'lá', sai: ['len', 'nỉ'] },
    { cau: 'Cô thợ khéo léo dạy em ___ một cái bát nhỏ.', dung: 'nặn', sai: ['ăn', 'hát'] }
  ],
  to: ['làng nghề', 'nón lá', 'tơ tằm'],
  noi: ['Em thích làng nghề nào? Vì sao?', 'Nếu nặn một món đồ, em sẽ nặn gì?', 'Nhà em có món đồ nào làm bằng tay?'],
  viet: ['Làng nghề', 'Cô thợ', 'Em nặn', 'Em thích']
};
docSetup();
