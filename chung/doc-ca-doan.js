/* =====================================================================
   ĐỌC CẢ KHỔ (đợt H, CVCEC 04-12-2026) – thay cách "đọc tiếp sức từng câu" bằng:
     1) Nghe cả khổ (Trâu Con / cô Hà đọc liền cả khổ, câu đang đọc sáng lên)
     2) Đọc cả khổ: có micro thì GHI ÂM cả khổ rồi nghe lại; không có micro thì "Tự đọc to" (không ghi âm).
   Ghi âm (MediaRecorder): bản ghi CHỈ nằm trong bộ nhớ của trình duyệt, nghe lại được; không lưu, không gửi đi;
   xoá khi rời trò, đổi vòng, rời bài (Runner.clear → DocCaDoan.don(), sự kiện pagehide). Không dùng nhận dạng giọng nói.
   Micro (Chính sách bảo mật 2026-12-04): chỉ bật khi bộ mẫu báo được phép – TTV.choMicro() === true (cổng tính:
   đã đăng nhập, người học không cần cha mẹ đồng ý, hoặc cha mẹ đã đồng ý dongYMicro). Bộ mẫu chưa có hàm này,
   chưa đăng nhập hoặc không rõ → KHÔNG micro, chỉ có nút "Tự đọc to".
   ĐỌC THƠ CÓ MICRO (07-12-2026, CVCEC – chị Trang: "có để micro ở phần đọc thơ nhé"): với THƠ (ma === '': Thơ lễ nghĩa
   Lên Sáu/Lên Tám, thơ của bộ âm, bộ đọc), khi TTV.choMicro() === true và trình duyệt có nhận dạng giọng nói
   (TTV.nhanDang.hoTro()), bước 2 có nút chính "🎤 Đọc thơ": người học đọc cả khổ, đọc xong bấm lại; trang tô xanh tiếng
   đúng, tô nhẹ tiếng sai/thiếu, phản hồi "Đúng rồi!" (≥ 80% tiếng đúng) / "Thử lại nhé". Dùng nhận dạng giọng nói của
   trình duyệt như Luyện từ/câu của cổng (trình duyệt gửi giọng tới Google/Apple để đổi thành chữ; trang không lưu, không
   gửi đi đâu). Nút ghi âm nghe lại vẫn còn (nút phụ). Điểm đọc không gửi TTV.ghiKetQua (trò thơ Bài 1–70 là tuỳ chọn;
   "Xong" của trò vẫn tính như cũ), không thêm khoá localStorage. Đoạn văn (-doan) và bộ từ (-tu) giữ như cũ.
   DocCaDoan.tao({ dong, ids, truoc, xong, ten }) trả về thanh nút đặt dưới bài thơ:
     dong  – các phần tử dòng thơ (để tô sáng câu đang nghe)   ids – mã câu nói của từng dòng (Speech.say)
     truoc – mã câu đọc trước (tên bài, không bắt buộc)         xong – hàm gọi khi người học bấm "Xong"
     ten   – [vi, en] tên phần đọc ("khổ thơ", "đoạn văn", "các từ"…)
     ma    – hậu tố câu Trâu Con: '' (khổ thơ), '-doan' (đoạn văn), '-tu' (các từ). Dùng cho g1 thơ, g5 đọc cả đoạn (bo-doc),
             g17 Nghe – nói lại (chung/nghe-noi.js).
   ===================================================================== */
Object.assign(PHRASES, {
  'dcd-nghe': 'Các bạn nghe cả khổ thơ trước nhé!',
  'dcd-ghi': 'Bây giờ các bạn ghi âm, đọc cả khổ thơ nhé!',
  'dcd-to': 'Bây giờ các bạn tự đọc to cả khổ thơ nhé!',
  'dcd-nghe-lai': 'Các bạn nghe lại giọng mình nhé!',
  'dcd-mic': 'Bây giờ các bạn bấm nút micro, đọc cả khổ thơ nhé!',
  'dcd-nghe-doan': 'Các bạn nghe cả đoạn văn trước nhé!',
  'dcd-ghi-doan': 'Bây giờ các bạn ghi âm, đọc cả đoạn văn nhé!',
  'dcd-to-doan': 'Bây giờ các bạn tự đọc to cả đoạn văn nhé!',
  'dcd-nghe-tu': 'Các bạn nghe tất cả các từ trước nhé!',
  'dcd-ghi-tu': 'Bây giờ các bạn ghi âm, đọc tất cả các từ nhé!',
  'dcd-to-tu': 'Bây giờ các bạn tự đọc to tất cả các từ nhé!'
});
Object.assign(PHRASES_EN, {
  'dcd-nghe': 'First, listen to the whole verse!',
  'dcd-ghi': 'Now record yourself reading the whole verse!',
  'dcd-to': 'Now read the whole verse aloud by yourself!',
  'dcd-nghe-lai': 'Listen back to your own voice!',
  'dcd-mic': 'Now tap the microphone and read the whole verse!',
  'dcd-nghe-doan': 'First, listen to the whole passage!',
  'dcd-ghi-doan': 'Now record yourself reading the whole passage!',
  'dcd-to-doan': 'Now read the whole passage aloud by yourself!',
  'dcd-nghe-tu': 'First, listen to all the words!',
  'dcd-ghi-tu': 'Now record yourself reading all the words!',
  'dcd-to-tu': 'Now read all the words aloud by yourself!'
});

const DocCaDoan = (() => {
  let ghi = null; // { rec, stream, url, audio, hen }
  const GIAY_TOI_DA = 90;
  function choMicro() { try { return !!(window.TTV && typeof window.TTV.choMicro === 'function' && window.TTV.choMicro() === true); } catch (e) { return false; } }
  function coNhanDang() { try { return choMicro() && !!(window.TTV && TTV.nhanDang && typeof TTV.nhanDang.hoTro === 'function' && TTV.nhanDang.hoTro()); } catch (e) { return false; } }
  function huyNhanDang() { try { if (window.TTV && TTV.nhanDang) TTV.nhanDang.huy(); } catch (e) {} }
  function coGhiAm() { return choMicro() && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && typeof MediaRecorder !== 'undefined'; }
  function don() {
    huyNhanDang();
    if (!ghi) return;
    const g = ghi; ghi = null;
    clearTimeout(g.hen);
    try { if (g.rec && g.rec.state !== 'inactive') { g.rec.ondataavailable = null; g.rec.onstop = null; g.rec.stop(); } } catch (e) {}
    try { if (g.stream) g.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
    try { if (g.audio) { g.audio.pause(); g.audio.removeAttribute('src'); g.audio.load(); } } catch (e) {}
    if (g.url) try { URL.revokeObjectURL(g.url); } catch (e) {}
  }
  window.addEventListener('pagehide', don);

  function tao(cfg) {
    const my = Runner.seq, ten = cfg.ten || ['khổ thơ', 'verse'], ma = cfg.ma || '';
    let daNghe = false, dangNghe = false;
    const nut = (cls, vi, en, fn) => h('button', { class: cls, type: 'button', onclick: e => { App.unlockAudio(); fn(e); } }, ui(vi, en));
    const sang = i => cfg.dong.forEach((d, k) => d.classList.toggle('dcd-sang', k === i));
    const trangThai = h('p', { class: 'dcd-tt', 'aria-live': 'polite' });
    const hangSau = h('div', { class: 'dcd-hang', hidden: true });
    const ghiChu = h('p', { class: 'dcd-ghi-chu', hidden: true });
    const btnNghe = nut('btn dcd-nghe', '🔊 Nghe cả ' + ten[0], '🔊 Hear the whole ' + ten[1], async () => {
      if (dangNghe) return; dangNghe = true; btnNghe.disabled = true; UI.mascot('nod');
      if (cfg.truoc && cfg.truoc.length) await Speech.say(cfg.truoc);
      for (let i = 0; i < cfg.ids.length; i++) {
        if (my !== Runner.seq) return;
        sang(i); UI.progress((i + 1) + ' / ' + cfg.ids.length);
        await Speech.say([cfg.ids[i]]);
        if (my !== Runner.seq) return;
        await wait(250);
      }
      if (my !== Runner.seq) return;
      sang(-1); UI.progress(''); dangNghe = false; btnNghe.disabled = false;
      btnNghe.className = 'btn ghost small dcd-nghe'; uiText(btnNghe, '🔊 Nghe lại cả ' + ten[0], '🔊 Hear it again');
      if (!daNghe) { daNghe = true; buoc2(); }
    });
    const thanh = h('div', { class: 'dcd' }, h('div', { class: 'dcd-hang' }, btnNghe), trangThai, hangSau, ghiChu);

    // Bước 2a: không micro – tự đọc to (không ghi âm)
    function tuDocTo() {
      ghiChu.hidden = true;
      hangSau.replaceChildren(nut('btn dcd-to', '📖 Tự đọc to', '📖 Read it aloud myself', () => {
        cfg.dong.forEach(d => d.classList.add('dcd-doc'));
        uiText(trangThai, 'Các bạn đọc to cả ' + ten[0] + ', đọc xong thì bấm nút nhé.', 'Read the whole ' + ten[1] + ' aloud, then tap the button.');
        hangSau.replaceChildren(nut('btn dcd-xong', 'Mình đọc xong ›', 'I have read it ›', () => { Sfx.ok(); cfg.xong(); }));
        UI.guide(['s:dcd-to' + ma]);
      }));
      hangSau.hidden = false;
    }
    // Bước 2b: có micro – ghi âm cả khổ, nghe lại; bản ghi chỉ trong bộ nhớ
    function ghiAm() {
      uiText(ghiChu, 'Bản ghi chỉ ở trên máy này để các bạn nghe lại: không lưu, không gửi đi, rời bài là xoá.', 'Your recording stays on this device only so you can listen back: it is not saved or sent, and it is deleted when you leave.');
      ghiChu.hidden = false;
      const batDau = nut('btn dcd-ghi', '🎙️ Ghi âm cả ' + ten[0], '🎙️ Record the whole ' + ten[1], async () => {
        don(); batDau.disabled = true;
        let stream;
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
        catch (e) { if (my !== Runner.seq) return; uiText(trangThai, 'Không mở được micro. Các bạn tự đọc to nhé.', 'The microphone could not be opened. Please read aloud by yourself.'); tuDocTo(); return; }
        if (my !== Runner.seq) { stream.getTracks().forEach(t => t.stop()); return; }
        const chunks = [], rec = new MediaRecorder(stream);
        ghi = { rec, stream, url: null, audio: null, hen: 0 };
        const g = ghi;
        rec.ondataavailable = ev => { if (ev.data && ev.data.size) chunks.push(ev.data); };
        rec.onstop = () => {
          try { stream.getTracks().forEach(t => t.stop()); } catch (e) {}
          if (ghi !== g || my !== Runner.seq) return;
          g.url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
          g.audio = new Audio(g.url);
          daGhi();
        };
        rec.start();
        cfg.dong.forEach(d => d.classList.add('dcd-doc'));
        uiText(trangThai, '● Đang ghi âm… Các bạn đọc cả ' + ten[0] + ' nhé.', '● Recording… Read the whole ' + ten[1] + '.');
        trangThai.classList.add('dang-ghi');
        hangSau.replaceChildren(nut('btn dcd-dung', '⏹ Dừng ghi', '⏹ Stop', () => { try { rec.stop(); } catch (e) {} }));
        g.hen = setTimeout(() => { try { if (rec.state !== 'inactive') rec.stop(); } catch (e) {} }, GIAY_TOI_DA * 1000);
      });
      hangSau.replaceChildren(batDau);
      hangSau.hidden = false;
    }
    function daGhi() {
      trangThai.classList.remove('dang-ghi');
      uiText(trangThai, 'Ghi xong rồi! Các bạn nghe lại giọng mình nhé.', 'Done! Listen back to your voice.');
      const nghe = nut('btn ghost small dcd-nghe-lai', '▶ Nghe lại giọng mình', '▶ Play my recording', () => {
        if (!ghi || !ghi.audio) return; Speech.stop(); try { ghi.audio.currentTime = 0; ghi.audio.play(); } catch (e) {}
      });
      hangSau.replaceChildren(nghe,
        nut('btn ghost small dcd-ghi-lai', '🎙️ Ghi lại', '🎙️ Record again', () => { don(); ghiAm(); }),
        nut('btn dcd-xong', 'Xong ›', 'Done ›', () => { Sfx.ok(); don(); cfg.xong(); }));
      UI.guide(['s:dcd-nghe-lai']);
    }
    // Bước 2c (07-12-2026): thơ + được dùng micro + có nhận dạng giọng nói – đọc cả khổ, tô màu từng tiếng
    let tieng = null;   // các <span> tiếng của bài thơ, theo thứ tự
    function tachTieng() {
      if (tieng) return tieng;
      tieng = [];
      cfg.dong.forEach(d => {
        const el = d.querySelector('.ltxt') || d, chu = (el.textContent || '').normalize('NFC');
        el.textContent = '';
        chu.split(/([0-9A-Za-zÀ-ỹđĐ]+)/).forEach((p, i) => {
          if (!p) return;
          if (i % 2) { const t = h('span', { class: 'dcd-tieng' }, p); el.appendChild(t); tieng.push(t); } else el.appendChild(document.createTextNode(p));
        });
      });
      return tieng;
    }
    const xoaMau = () => (tieng || []).forEach(t => t.classList.remove('dung', 'sai', 'thieu'));
    const LOI_MIC = {
      'not-allowed': ['Máy chưa cho dùng micro. Các bạn nhờ bố mẹ bật quyền micro cho trang này rồi bấm lại nhé.', 'The microphone isn\'t allowed yet. Ask a parent to allow the microphone for this page, then try again.'],
      'no-speech': ['Mình chưa nghe thấy gì. Các bạn đọc to hơn, gần micro hơn nhé.', 'I didn\'t hear anything. Please read louder and closer to the microphone.'],
      'audio-capture': ['Mình không tìm thấy micro. Các bạn kiểm tra micro rồi thử lại nhé.', 'I can\'t find a microphone. Check it and try again.'],
      'network': ['Mạng chập chờn nên máy chưa nghe được. Các bạn thử lại nhé.', 'The connection is weak, so I couldn\'t listen. Please try again.'],
      'chung': ['Máy chưa nghe được. Các bạn thử lại nhé.', 'I couldn\'t listen this time. Please try again.']
    };
    function phanHoi(dung, vi, en) {
      trangThai.replaceChildren(h('span', { class: 'dcd-nhan ' + (dung ? 'dung' : 'sai') }, ui(dung ? 'Đúng rồi!' : 'Thử lại nhé', dung ? 'Correct!' : 'Try again')), ' ', ui(vi, en));
    }
    function docMic() {
      uiText(ghiChu, 'Bấm 🎤 rồi đọc cả ' + ten[0] + ', đọc xong bấm lại. Tiếng đúng tô xanh. Trình duyệt gửi giọng tới Google hoặc Apple để đổi thành chữ; CVCEC không nhận, không lưu âm thanh.',
        'Tap 🎤 and read the whole ' + ten[1] + ', then tap again. Correct words turn green. Your browser sends your voice to Google or Apple to turn it into text; CVCEC does not receive or keep any audio.');
      ghiChu.hidden = false;
      const tam = h('p', { class: 'dcd-tam', lang: 'vi', 'aria-live': 'off' });
      let dangDoc = false;
      const btnDoc = nut('btn dcd-mic', '🎤 Đọc thơ', '🎤 Read the poem', () => {
        if (dangDoc) { TTV.nhanDang.dung(); return; }
        Speech.stop(); don();
        const ds = tachTieng(); xoaMau(); sang(-1); tam.textContent = '';
        dangDoc = true; btnDoc.classList.add('dang-nghe'); uiText(btnDoc, '⏹ Mình đọc xong', '⏹ I\'m done');
        trangThai.classList.add('dang-ghi');
        uiText(trangThai, '● Mình đang nghe… Các bạn đọc cả ' + ten[0] + ' nhé.', '● Listening… Read the whole ' + ten[1] + '.');
        const mau = cfg.dong.map(d => (d.querySelector('.ltxt') || d).textContent).join(' ');
        TTV.nhanDang.nghe({ soTieng: ds.length, lienTuc: true, moiLuc: c => { tam.textContent = c; } }).then(kq => {
          if (my !== Runner.seq) return;
          const ch = TTV.nhanDang.cham(mau, kq.cacCach);
          if (ch.tieng.length === ds.length) ch.tieng.forEach((t, i) => ds[i].classList.add(t.kq));
          const dat = ch.diem >= 80;
          if (dat) Sfx.ok(); else Sfx.no();
          phanHoi(dat, 'Đọc đúng ' + ch.dung + '/' + ch.tong + ' tiếng.' + (dat ? '' : ' Các bạn đọc lại các chữ tô cam nhé.'),
            ch.dung + '/' + ch.tong + ' words right.' + (dat ? '' : ' Read the orange words again.'));
          UI.mascot(dat ? 'nod' : 'tilt');
          if (!hangSau.contains(btnXong)) hangSau.append(btnXong);
        }, e => {
          if (my !== Runner.seq) return;
          if (e && e.ma === 'aborted') { uiText(trangThai, '', ''); return; }
          if (e && (e.ma === 'khong-cho' || e.ma === 'khong-ho-tro')) { tuDocTo(); return; }
          const l = LOI_MIC[(e && e.ma) || 'chung'] || LOI_MIC.chung; phanHoi(false, l[0], l[1]);
        }).then(() => {
          dangDoc = false; trangThai.classList.remove('dang-ghi');
          if (my !== Runner.seq) return;
          btnDoc.classList.remove('dang-nghe'); uiText(btnDoc, '🎤 Đọc lại', '🎤 Read again');
        });
      });
      const btnXong = nut('btn ghost small dcd-xong', 'Xong ›', 'Done ›', () => { Sfx.ok(); don(); cfg.xong(); });
      const hang = [btnDoc];
      if (coGhiAm()) hang.push(nut('btn ghost small dcd-ghi', '🎙️ Ghi âm nghe lại', '🎙️ Record and listen back', () => { don(); xoaMau(); tam.textContent = ''; ghiAm(); }));
      hang.push(nut('btn ghost small dcd-to', '📖 Tự đọc to', '📖 Read it aloud myself', () => { don(); xoaMau(); tam.textContent = ''; tuDocTo(); }));
      hangSau.replaceChildren(...hang);
      hangSau.hidden = false;
      if (!thanh.contains(tam)) thanh.insertBefore(tam, ghiChu);
    }
    function buoc2() {
      if (my !== Runner.seq) return;
      if (ma === '' && coNhanDang()) { docMic(); UI.guide(['s:dcd-mic']); }
      else if (coGhiAm()) { ghiAm(); UI.guide(['s:dcd-ghi' + ma]); }
      else { tuDocTo(); UI.guide(['s:dcd-to' + ma]); }
      try { hangSau.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
    }
    uiText(trangThai, 'Bước 1: nghe cả ' + ten[0] + '. Bước 2: các bạn đọc cả ' + ten[0] + '.', 'Step 1: listen to the whole ' + ten[1] + '. Step 2: read the whole ' + ten[1] + ' yourself.');
    UI.guide(['s:dcd-nghe' + ma]);
    return thanh;
  }
  return { tao, don, coGhiAm, coNhanDang, choMicro };
})();
