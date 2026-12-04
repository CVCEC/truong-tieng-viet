/* =====================================================================
   ĐỌC CẢ KHỔ (đợt H, CVCEC 04-12-2026) – thay cách "đọc tiếp sức từng câu" bằng:
     1) Nghe cả khổ (Trâu Con / cô Hà đọc liền cả khổ, câu đang đọc sáng lên)
     2) Đọc cả khổ: có micro thì GHI ÂM cả khổ rồi nghe lại; không có micro thì "Tự đọc to" (không ghi âm).
   Ghi âm (MediaRecorder): bản ghi CHỈ nằm trong bộ nhớ của trình duyệt, nghe lại được; không lưu, không gửi đi;
   xoá khi rời trò, đổi vòng, rời bài (Runner.clear → DocCaDoan.don(), sự kiện pagehide). Không dùng nhận dạng giọng nói.
   Micro (Chính sách bảo mật 2026-12-04): chỉ bật khi bộ mẫu báo được phép – TTV.choMicro() === true (cổng tính:
   đã đăng nhập, người học không cần cha mẹ đồng ý, hoặc cha mẹ đã đồng ý dongYMicro). Bộ mẫu chưa có hàm này,
   chưa đăng nhập hoặc không rõ → KHÔNG micro, chỉ có nút "Tự đọc to".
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
  function coGhiAm() { return choMicro() && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && typeof MediaRecorder !== 'undefined'; }
  function don() {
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
    function buoc2() {
      if (my !== Runner.seq) return;
      if (coGhiAm()) { ghiAm(); UI.guide(['s:dcd-ghi' + ma]); }
      else { tuDocTo(); UI.guide(['s:dcd-to' + ma]); }
      try { hangSau.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
    }
    uiText(trangThai, 'Bước 1: nghe cả ' + ten[0] + '. Bước 2: các bạn đọc cả ' + ten[0] + '.', 'Step 1: listen to the whole ' + ten[1] + '. Step 2: read the whole ' + ten[1] + ' yourself.');
    UI.guide(['s:dcd-nghe' + ma]);
    return thanh;
  }
  return { tao, don, coGhiAm, choMicro };
})();
