"""Phân giọng cho robot VieNeu (CVCEC 13-12-2026): ghi giong-ai/giong.tsv và giong-ai/giu-co-ha.txt.

Theo tiền tố tên tệp (clipFile trong chung/dong-co.js):
- loi-  (mã 's:', lời Trâu Con: chào, hướng dẫn, khen, động viên, "Hôm nay mình học…") → Hải Đăng.
- chu-, ghep-, thanh-, tu-, cau-, mau-, net-, x- (chữ cái, vần, đánh vần, từ, câu, mẫu, nét) → Ngọc Huyền.
- tho-  (câu thơ Lên Sáu / Lên Tám, Thơ lễ nghĩa) là giọng cô Hà (người thật, cắt từ bản ghi của Bài học cuộc sống)
        hoặc chờ cô Hà thu: KHÔNG đọc bằng máy, ghi vào giu-co-ha.txt (robot đọc qua biến GIU trong chay.txt).
"""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
ra, giu = ['tep\tgiong\tly_do'], []
for l in (ROOT / 'giong-ai/can-doc.tsv').read_text(encoding='utf-8').splitlines()[1:]:
    tep = l.split('\t')[0]
    if not tep:
        continue
    ten = tep.rsplit('/', 1)[-1]
    if ten.startswith('tho-'):
        giu.append(tep)
    elif ten.startswith('loi-'):
        ra.append(f'{tep}\thai-dang\tlời Trâu Con (loi-)')
    else:
        ra.append(f'{tep}\tngoc-huyen\tbài ({ten.split("-")[0]}-)')
(ROOT / 'giong-ai/giong.tsv').write_text('\n'.join(ra) + '\n', encoding='utf-8')
(ROOT / 'giong-ai/giu-co-ha.txt').write_text(
    '# Câu thơ giọng cô Hà (người thật) hoặc chờ cô Hà thu – robot VieNeu không tạo, không ghi đè. Do tools/phan_giong.py ghi.\n'
    + '\n'.join(giu) + '\n', encoding='utf-8')
print('giong.tsv:', sum('\thai-dang\t' in x for x in ra), 'Hải Đăng ·', sum('\tngoc-huyen\t' in x for x in ra),
      'Ngọc Huyền · giữ giọng cô Hà:', len(giu))
