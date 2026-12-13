# Nguồn dữ liệu cho app: lấy từ vựng, bài đọc, âm thanh ở đâu?

> **Nguyên tắc vàng:** chỉ dùng nguồn có **giấy phép cho phép dùng lại**, và **ghi nguồn** (attribution) trong app (ví dụ trang "Giới thiệu / Nguồn dữ liệu").
> ⚠️ Thông tin giấy phép dưới đây được tổng hợp tháng 12/2026 — **trước khi kinh doanh thương mại, hãy mở trang gốc của từng nguồn để kiểm tra lại.**

---

## 1. Danh sách từ vựng theo trình độ (A1 → C2)

Đây là câu hỏi quan trọng nhất: *"Làm sao biết từ nào là A1, từ nào là B2?"* → dùng các **danh sách từ đã được giới nghiên cứu phân cấp CEFR**.

| Nguồn | Có gì | Giấy phép | Dùng được không? |
|---|---|---|---|
| **CEFR-J Wordlist** (ĐH Ngoại ngữ Tokyo – Tono Lab) | ~7.800 từ, gắn cấp **A1 → B2**, có từ loại, có chủ đề | Miễn phí cho nghiên cứu **và thương mại**, điều kiện: **trích dẫn nguồn** | ✅ **Nguồn chính khuyến nghị** cho A1–B2 |
| **Octanove Vocabulary Profile C1/C2** | Bổ sung từ cấp **C1, C2** (cùng định dạng CEFR-J) | CC BY-SA 4.0 | ✅ Dùng cho C1–C2 (ghi nguồn + chia sẻ dữ liệu phái sinh cùng giấy phép) |
| **NGSL – New General Service List** | ~2.800 từ thông dụng nhất (phủ ~92% văn bản thường gặp); có thêm NGSL-Spoken, NAWL (học thuật), TSL (TOEIC), BSL (kinh doanh) | CC BY-SA 4.0, cho phép thương mại | ✅ Dùng để **xếp thứ tự ưu tiên** học (từ hay gặp học trước) và làm bộ **TOEIC / Business** |
| **Oxford 3000 / 5000** | Danh sách nổi tiếng, có cấp A1–C1 | Bản quyền của Oxford University Press | ⚠️ **Chỉ tham khảo**, không sao chép nguyên danh sách vào app |
| **English Vocabulary Profile** (Cambridge) | Phân cấp theo từng **nghĩa** của từ, rất chi tiết | Bản quyền Cambridge, chỉ tra cứu online | ⚠️ Chỉ tham khảo |

**Cách làm đề xuất:**
1. Tải CEFR-J + Octanove (cùng nằm trong kho GitHub `openlanguageprofiles/olp-en-cefrj`) → được **danh sách từ A1–C2**.
2. Đối chiếu với NGSL để sắp xếp: trong cùng một cấp, từ thông dụng hơn học trước.
3. Chia **chủ đề** (Gia đình, Du lịch, Công việc…): CEFR-J có sẵn cột chủ đề cho một phần từ; phần còn lại dùng AI phân loại rồi người duyệt lại.

---

## 2. Nghĩa tiếng Việt

Không có bộ từ điển Anh–Việt mở nào vừa đầy đủ vừa sạch, nên đề xuất kết hợp:

| Cách | Ưu | Nhược |
|---|---|---|
| **Wiktionary** (qua bản trích xuất `kaikki.org` / `wiktextract`) — mục "Translations → Vietnamese" | Miễn phí, CC BY-SA | Không phải từ nào cũng có nghĩa tiếng Việt |
| **FreeDict** (bộ từ điển song ngữ mở) | Miễn phí | Cần kiểm tra có cặp Anh–Việt và giấy phép riêng của cặp đó |
| **AI dịch + người duyệt** (khuyến nghị) | Nhanh, chọn được **nghĩa phổ biến nhất ở đúng trình độ**, viết thêm ví dụ | Bắt buộc có người kiểm tra lại |
| Tự biên soạn | Chất lượng cao nhất, thuộc quyền của bạn | Tốn công |

> ❌ Không sao chép nghĩa từ app/từ điển thương mại (Laban, Cambridge Dictionary, Oxford, Mochi…).

---

## 3. Phiên âm IPA

| Nguồn | Giấy phép |
|---|---|
| **ipa-dict** (`open-dict-data/ipa-dict` trên GitHub) – phiên âm IPA Anh-Mỹ & Anh-Anh | MIT (dùng tự do) |
| **CMU Pronouncing Dictionary** – phiên âm Anh-Mỹ (ký hiệu ARPAbet, chuyển sang IPA được) | Giấy phép kiểu BSD (dùng tự do) |
| **Wiktionary** | CC BY-SA |

---

## 4. Câu ví dụ

| Nguồn | Có gì | Giấy phép |
|---|---|---|
| **Tatoeba** | Hàng triệu câu, **có sẵn cặp câu Anh – Việt**; tải được theo cặp ngôn ngữ, cập nhật hằng tuần | CC BY 2.0 FR (một phần CC0) → ghi nguồn "Tatoeba" + link |
| **AI tạo câu theo trình độ** | Câu ngắn, đúng cấp A1/A2… | Của bạn, cần duyệt |

Mẹo: với mỗi từ, chọn câu Tatoeba **ngắn nhất mà toàn bộ các từ khác trong câu đều ở cấp thấp hơn hoặc bằng** → câu dễ hiểu đúng trình độ.

---

## 5. Âm thanh (Nghe – Phát âm)

| Cách | Chi phí | Ghi chú |
|---|---|---|
| **Web Speech API** (giọng đọc có sẵn của trình duyệt/điện thoại) | **0 đồng** | Đề xuất cho bản đầu tiên; đọc được mọi từ, câu, cả bài |
| **TTS đám mây tạo sẵn file mp3** (Google Cloud TTS, Azure, Amazon Polly) | Có hạn mức miễn phí hằng tháng, sau đó rất rẻ | Tạo **một lần**, lưu file, giọng đồng nhất trên mọi máy |
| **Audio Tatoeba** | Miễn phí | ⚠️ Mỗi người thu âm chọn giấy phép riêng (có cái cấm thương mại) → phải lọc theo giấy phép |
| **VOA Learning English** | Miễn phí | Nội dung của chính phủ Mỹ, thường thuộc phạm vi công cộng; ghi nguồn VOA. Một số ảnh/bài lấy từ hãng tin khác thì **không** dùng được |

---

## 6. Bài đọc theo chủ đề

| Nguồn | Giấy phép | Ghi chú |
|---|---|---|
| **Tự viết / AI tạo theo chủ đề + trình độ + từ mục tiêu** | Của bạn | ✅ Khuyến nghị chính — kiểm soát được độ khó và chèn đúng từ cần học. Mẫu: [`../vi-du/readings.js`](../vi-du/readings.js) |
| **Simple English Wikipedia** | CC BY-SA 4.0 | Câu đơn giản, hợp B1+; ghi nguồn + giữ giấy phép |
| **VOA Learning English** | Phạm vi công cộng (kiểm tra từng bài) | Có cả audio → làm bài Nghe + Đọc |
| **Project Gutenberg** | Truyện hết bản quyền (tại Mỹ) | Ngôn ngữ cổ, hợp B2–C1; xoá nhãn "Project Gutenberg" nếu dùng thương mại |
| **NGSL Graded Reader list** | CC BY-SA | Danh sách từ để **viết** truyện phân cấp, không phải truyện có sẵn |

**Cách đo độ khó bài đọc tự động:** đếm % số từ trong bài thuộc cấp ≤ trình độ người học (dựa trên danh sách CEFR-J ở mục 1). Bài có ≥ 95% từ đã biết → "Vừa sức"; 90–95% → "Thử thách"; < 90% → "Khó".

---

## 7. Hình ảnh minh họa cho thẻ từ

| Nguồn | Giấy phép |
|---|---|
| **Emoji hệ thống** (như bản mẫu) | Miễn phí, hiển thị khác nhau tùy máy |
| **Twemoji** | CC BY 4.0 |
| **OpenMoji** | CC BY-SA 4.0 |
| **Unsplash / Pixabay** | Giấy phép riêng, cho dùng miễn phí cả thương mại (đọc điều khoản) |
| **AI tạo ảnh** | Của bạn (kiểm tra điều khoản công cụ) |

---

## 8. Quy trình xây kho dữ liệu đề xuất

```
CEFR-J + Octanove  ──►  danh sách từ A1–C2 + cấp độ
        │
        ├─► ipa-dict           ──► phiên âm
        ├─► Wiktionary / AI    ──► nghĩa tiếng Việt  ──► NGƯỜI DUYỆT
        ├─► Tatoeba / AI       ──► câu ví dụ Anh–Việt ──► NGƯỜI DUYỆT
        └─► AI phân loại       ──► chủ đề
                │
                ▼
        vocab.json (có cột "source" ghi nguồn từng trường)
                │
                ▼
AI viết bài đọc theo chủ đề + cấp độ + từ mục tiêu ──► NGƯỜI DUYỆT ──► readings.json
```

Ước lượng ban đầu: **A1–B1 khoảng 3.000 từ** là đủ cho người mới; mở rộng B2–C2 sau.

---

## Tài liệu tham khảo
- CEFR-J & Octanove (Open Language Profiles): https://github.com/openlanguageprofiles/olp-en-cefrj
- NGSL: https://www.newgeneralservicelist.com/
- Oxford 3000/5000 (chỉ tham khảo): https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000
- Tatoeba – tải dữ liệu & giấy phép: https://tatoeba.org/downloads
- ipa-dict: https://github.com/open-dict-data/ipa-dict
- FreeDict: https://freedict.org/
- Wiktionary trích xuất: https://kaikki.org/
- VOA Learning English: https://learningenglish.voanews.com/
- Simple English Wikipedia: https://simple.wikipedia.org/
