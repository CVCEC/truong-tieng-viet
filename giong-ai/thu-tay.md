# Câu cần thu tay – Tiếng Việt cơ bản

Trước đây (robot Gemini) ba câu "sen", "tô", "tôm" bị chặn nhầm nên ghi ở `bo.txt`; sau đó robot đã tạo được nhưng đọc sai ("sinh", "Đô"). Từ 13-12-2026 đã bỏ ba dòng này khỏi `bo.txt` để robot VieNeu đọc lại. Câu nào cần thu bằng giọng người thật thì lưu MP3 đúng đường dẫn và xoá dòng của tệp trong `vieneu.tsv` (hoặc ghi vào `bo.txt`).

## Tệp cần thu lại (tệp cũ đọc sai)

Từ 13-12-2026 robot VieNeu tạo lại các tệp dưới đây theo chữ đúng (cột "Đọc đúng"); nghe thấy đúng thì xoá dòng trong `can-thu-lai.json`, hoặc thu tay đè lên. Danh sách máy đọc: `can-thu-lai.json` – tệp có tên trong đó không vào `audio/manifest.json`, trang tạm đọc bằng giọng máy. Thu xong thì xoá dòng trong `can-thu-lai.json`.

| Tệp | Đọc đúng | Tệp cũ đọc | Ghi chú |
|---|---|---|---|
| `chung/audio/chu-q.mp3` | quờ | quy | CVCEC quyết 03-12-2026: chữ q đọc là "quờ" (tên chữ cái theo âm, như bờ, cờ) |

## Câu thơ chờ cô Hà thu (không dùng giọng máy, kể cả VieNeu)

Câu thơ "Lên Sáu", "Lên Tám" trong bài dùng giọng cô Hà, cắt từ bản ghi của Bài học cuộc sống (cuocsong.cvcec.org; nguồn từng tệp ghi ở `tho-co-ha.tsv`).
Các câu dưới đây chưa có trong bản ghi (khổ cô Hà chưa thu), nên đã ghi vào `bo.txt` để robot không đọc thay (mọi tệp `tho-` còn nằm trong `giu-co-ha.txt`, robot VieNeu không tạo, không ghi đè). Khi có bản ghi mới thì cắt tệp đúng tên và xoá dòng trong `bo.txt`.

| Tệp | Câu thơ | Bài |
|---|---|---|
| `chung/audio/tho-17-1.mp3` | Đầu trị nước, | bai-33 |
| `chung/audio/tho-17-2.mp3` | Đức Kinh Dương. | bai-33 |
| `chung/audio/tho-17-3.mp3` | Truyện Hùng Vương, | bai-33 |
| `chung/audio/tho-17-4.mp3` | Mười tám chúa. | bai-33 |
| `chung/audio/tho-17-5.mp3` | Qua mấy họ, | bai-33 |
| `chung/audio/tho-17-6.mp3` | Quân Tàu sang. | bai-33 |
| `chung/audio/tho-17-7.mp3` | Vua Đinh Hoàng, | bai-33 |
| `chung/audio/tho-17-8.mp3` | Khai nghiệp đế. | bai-33 |
| `chung/audio/tho-17-9.mp3` | Trải Đinh, Lý, | bai-33 |
| `chung/audio/tho-17-10.mp3` | Đến Trần, Lê, | bai-33 |
| `chung/audio/tho-17-11.mp3` | Nay nước ta, | bai-33 |
| `chung/audio/tho-17-12.mp3` | Là nước Việt. | bai-33 |
| `chung/audio/tho-tam-1.mp3` | Cuộc đời buổi đầu chen, | bai-71 |
| `chung/audio/tho-tam-2.mp3` | Người hơn giúp người hèn, | bai-71 |
| `chung/audio/tho-tam-3.mp3` | Đặt nhau lên Đài miếu, | bai-71 |
| `chung/audio/tho-tam-4.mp3` | Ơn người, ta chớ quên. | bai-71 |
| `chung/audio/tho-tam-5.mp3` | Ta ơn người dắt ta, | bai-71 |
| `chung/audio/tho-tam-6.mp3` | Ta thương nòi giống nhà, | bai-71 |
| `chung/audio/tho-tam-7.mp3` | Đoàn kết cùng tiến bước, | bai-71 |
| `chung/audio/tho-tam-8.mp3` | Văn minh đường không xa. | bai-71 |
