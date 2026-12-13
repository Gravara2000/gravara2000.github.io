# Phân tích các app học tiếng Anh & Đề xuất xây dựng app riêng

> Tài liệu định hướng cho dự án **Học Tiếng Anh** (web trước → app điện thoại/máy tính sau).

---

## 1. Phân tích đối thủ

| Tiêu chí | **Duolingo** | **Mochi (MochiMochi)** | **ELSA Speak** | **4English** |
|---|---|---|---|---|
| Thế mạnh chính | Gamification, thói quen học hằng ngày | Từ vựng + Spaced Repetition | Phát âm bằng AI nhận diện giọng nói | Đọc/nghe theo chủ đề, tra từ trong bài |
| Cách giữ chân người dùng | Streak, XP, giải đấu (league), linh vật nhắc nhở | "Thời điểm vàng" nhắc ôn đúng lúc sắp quên | Điểm phát âm %, lộ trình cá nhân | Nội dung phong phú, chọn chủ đề yêu thích |
| Từ vựng | Lồng ghép trong bài, không chuyên sâu | **Rất mạnh**: flashcard, hình ảnh, âm thanh, ôn theo đường cong quên lãng | Ít | Học từ trong ngữ cảnh bài đọc |
| Đọc / Nghe | Câu ngắn, ít bài dài | Ít | Hội thoại ngắn | **Mạnh**: bài đọc chia theo chủ đề & trình độ |
| Phát âm | Cơ bản | Cơ bản (nghe mẫu) | **Rất mạnh** (chấm từng âm IPA) | Nghe mẫu |
| Mô hình kiếm tiền | Freemium + Super/Max | Freemium, gói trọn đời | Subscription khá đắt | Freemium |
| Điểm yếu | Học "vui" nhưng khó lên trình cao; ít ngữ cảnh thực tế | Nội dung ngoài từ vựng còn mỏng | Chi phí cao, ít kỹ năng đọc/viết | Phần ôn tập từ vựng không chặt chẽ bằng Mochi |

### Bài học rút ra
1. **Thói quen quan trọng hơn nội dung** (Duolingo): streak + nhắc nhở + phiên học ngắn 5–10 phút.
2. **Ôn đúng lúc sắp quên** (Mochi): đây chính là Spaced Repetition — lõi của app bạn.
3. **Phản hồi tức thì** (ELSA): người học cần biết mình đúng/sai ngay.
4. **Học từ trong ngữ cảnh** (4English): đọc bài → chạm vào từ → thêm vào bộ thẻ → ôn bằng SRS.
   ⇒ **Khoảng trống thị trường**: kết hợp *Đọc theo chủ đề (4English)* + *SRS chặt chẽ (Mochi)* trong một vòng lặp khép kín.

---

## 2. Các phương pháp ghi nhớ từ vựng nên áp dụng

| Phương pháp | Ý tưởng | Áp dụng trong app |
|---|---|---|
| **Spaced Repetition (lặp lại ngắt quãng)** | Ôn ngay trước thời điểm sắp quên → khoảng cách ôn giãn dần (1 → 3 → 7 → 16 ngày…) | Thuật toán **SM-2** (bản MVP) → nâng lên **FSRS** (chính xác hơn, mã nguồn mở, có thư viện `ts-fsrs`) |
| **Active Recall (chủ động nhớ lại)** | Tự nhớ trước khi xem đáp án, hiệu quả hơn đọc lại | Lật thẻ: thấy từ → tự nghĩ nghĩa → lật → tự chấm "Quên/Khó/Nhớ/Dễ" |
| **Dual Coding (mã hoá kép)** | Chữ + hình + âm thanh giúp nhớ lâu hơn | Mỗi thẻ có emoji/ảnh, phát âm (TTS), phiên âm IPA |
| **Học trong ngữ cảnh** | Từ gắn với câu/bài đọc dễ nhớ hơn từ đơn lẻ | Câu ví dụ trên thẻ; từ được thêm từ bài đọc giữ lại câu gốc |
| **Leitner Box** | Thẻ chia hộp, trả lời đúng lên hộp, sai về hộp 1 | Hiển thị "cấp độ thuộc" trực quan cho người dùng |
| **Kỹ thuật liên tưởng (Mnemonics)** | Tạo hình ảnh/câu chuyện buồn cười để nhớ | Cho người dùng tự ghi "mẹo nhớ" trên thẻ |
| **Đọc mở rộng (Extensive Reading)** | Đọc nhiều bài dễ, biết ~95–98% từ → tiếp thu tự nhiên (Comprehensible Input – Krashen) | Bài đọc phân cấp A1→C1, đánh dấu bài phù hợp với số từ người dùng đã biết |
| **Shadowing** | Nghe và nhại lại ngay | Giai đoạn sau: TTS đọc từng câu, người dùng nhại lại, dùng nhận diện giọng nói để so sánh |
| **Interleaving (học xen kẽ)** | Trộn từ của nhiều chủ đề khi ôn | Phiên ôn tập trộn thẻ đến hạn từ mọi chủ đề |

---

## 3. Giải quyết bài toán **Nghe** mà không tốn phí

Bạn lo đúng: thuê người đọc hay mua kho audio rất tốn kém. Các cách miễn phí/rẻ:

1. **Web Speech API (`speechSynthesis`) – MIỄN PHÍ 100%**
   Có sẵn trong trình duyệt (Chrome, Edge, Safari) và điện thoại. Đọc được mọi từ/câu/bài đọc, chọn giọng Anh-Mỹ / Anh-Anh, chỉnh tốc độ (0.7x để luyện nghe chậm).
   → **Đề xuất dùng cách này cho bản web đầu tiên.** Nhược điểm: giọng đọc khác nhau tùy máy/trình duyệt.
2. **Web Speech API (`SpeechRecognition`)** – nhận diện giọng nói miễn phí trên Chrome → làm tính năng luyện phát âm đơn giản (kiểu ELSA "mini").
3. **Tạo trước file audio bằng TTS giá rẻ** khi cần chất lượng cao, đồng nhất trên mọi máy: Google Cloud TTS / Azure TTS / Amazon Polly đều có hạn mức miễn phí hằng tháng. Tạo 1 lần, lưu file `.mp3`, không phát sinh chi phí cho mỗi lượt nghe.
4. **Nguồn audio có giấy phép mở**:
   - **VOA Learning English** – bài đọc + audio tiếng Anh chậm, nội dung của chính phủ Mỹ (thuộc phạm vi công cộng; vẫn nên ghi nguồn).
   - **Tatoeba** – hàng trăm nghìn câu ví dụ, nhiều câu có audio (giấy phép CC BY).
   - **Wiktionary / Free Dictionary API** – phát âm từ đơn lẻ.

---

## 4. Tính năng **Đọc theo chủ đề** (kiểu 4English) – cách làm

### Nguồn bài đọc
| Nguồn | Ưu điểm | Lưu ý |
|---|---|---|
| **Tự viết / dùng AI tạo bài đọc phân cấp** | Kiểm soát trình độ (A1…C1), chủ đề, chèn đúng từ vựng mục tiêu | Cần người duyệt lại nội dung; đây là cách **khuyến nghị** |
| **Simple English Wikipedia** | Câu ngắn, từ đơn giản, hàng trăm nghìn bài | Giấy phép CC BY-SA → phải ghi nguồn |
| **VOA Learning English** | Bài báo cho người học, có audio | Ghi nguồn |
| **Project Gutenberg** | Truyện cổ điển miễn phí bản quyền | Ngôn ngữ cũ, hợp trình độ B2+ |

> ⚠️ Không sao chép bài từ báo/app thương mại (kể cả 4English) – vi phạm bản quyền.

### Quy trình tạo bài đọc bằng AI (rẻ, chủ động)
1. Chọn **chủ đề** (Du lịch, Công nghệ, Ẩm thực…) + **trình độ** (A1/A2/B1…) + **10 từ mục tiêu**.
2. Prompt cho AI: *"Viết bài 150 từ trình độ A2 về chủ đề X, dùng các từ: …, câu ngắn, thì hiện tại đơn/quá khứ đơn."*
3. Người duyệt kiểm tra → lưu thành JSON (`title, level, topic, text, vocab[], questions[]`).
4. Kèm 3–5 câu hỏi đọc hiểu.

### Trải nghiệm đọc
- Bộ lọc **Chủ đề** + **Trình độ**.
- **Chạm vào từ bất kỳ** → xem nghĩa, phát âm → nút **"+ Thêm vào thẻ học"** (giữ lại câu gốc làm ví dụ) → từ đi vào lịch SRS.
- Nút **🔊 Nghe cả bài** (TTS) → biến tính năng Đọc thành luyện Nghe miễn phí.
- Câu hỏi trắc nghiệm cuối bài.

---

## 5. Nhắc người dùng ôn từ vựng

| Kênh | Cách làm | Ghi chú |
|---|---|---|
| **Thông báo trình duyệt (Web Push)** | Biến web thành **PWA** + Service Worker + Push API, server gửi thông báo theo giờ người dùng chọn | iPhone cần iOS 16.4+ và phải "Thêm vào Màn hình chính" |
| **Thông báo khi mở web** | `Notification API` hiển thị "Bạn có 12 thẻ cần ôn" | MVP đã có |
| **Email hằng ngày** | Cron job + dịch vụ email (Resend, Brevo – có gói free) | Hiệu quả cho người ít mở app |
| **Thông báo app điện thoại** | Khi đóng gói bằng Capacitor: Local Notifications (không cần server) | Giai đoạn 3 |
| **Yếu tố giữ chân** | Streak 🔥, mục tiêu hằng ngày, thống kê số từ đã thuộc | Học từ Duolingo |

Gợi ý nội dung thông báo: *"🔥 Giữ chuỗi 7 ngày! Có 12 từ sắp quên — chỉ mất 3 phút."*

---

## 6. Bộ từ vựng theo trình độ CEFR (A1 → C2)

A1, A2, B1 chỉ là ví dụ — app nên hỗ trợ đủ 6 cấp **A1, A2, B1, B2, C1, C2** (chuẩn khung tham chiếu châu Âu CEFR).
Chi tiết **lấy từ vựng, nghĩa, phiên âm, câu ví dụ, âm thanh, hình ảnh từ đâu** và giấy phép của từng nguồn:
👉 xem [02-nguon-du-lieu.md](02-nguon-du-lieu.md).

Cấu trúc mỗi từ: `word, ipa, type, meaning_vi, example_en, example_vi, level, topic, emoji/image, source`.
Dữ liệu mẫu: [`../vi-du/vocab.js`](../vi-du/vocab.js).

---

## 7. Kiến trúc kỹ thuật & lộ trình

### Giai đoạn 1 — MVP Website (chưa làm, chờ duyệt đề xuất)
- HTML/CSS/JavaScript thuần, chạy trên **GitHub Pages** (miễn phí).
- Lưu tiến độ học trong `localStorage` của trình duyệt.
- Phạm vi đề xuất: Flashcard theo trình độ & chủ đề, SRS (SM-2 — bản nháp thuật toán ở [`../vi-du/srs.js`](../vi-du/srs.js)), phát âm TTS, Đọc theo chủ đề, tra từ & thêm thẻ, streak, nhắc ôn khi mở web, PWA cơ bản.

### Giai đoạn 2 — Website hoàn chỉnh
- Chuyển sang **React + Vite** (hoặc Next.js) khi giao diện phức tạp hơn.
- Backend **Supabase** hoặc **Firebase** (có gói miễn phí): đăng nhập Google, đồng bộ tiến độ nhiều thiết bị, lưu kho từ vựng/bài đọc.
- Nâng SRS lên **FSRS** (`ts-fsrs`).
- Web Push nhắc ôn theo giờ, email hằng ngày.
- Mở rộng kho: 3.000+ từ A1–B2, 100+ bài đọc.

### Giai đoạn 3 — App điện thoại & máy tính
- **Capacitor**: bọc chính code web thành app **Android/iOS** (tái sử dụng ~95% code).
- **Tauri** hoặc **Electron**: app **Windows/macOS**. Hoặc đơn giản: PWA cài được trên máy tính.
- Thông báo cục bộ, học offline.

### Giai đoạn 4 — Tính năng nâng cao
- Luyện phát âm (SpeechRecognition / API chấm phát âm).
- Gia sư AI hội thoại, giải thích ngữ pháp trong bài đọc.
- Bảng xếp hạng, thử thách với bạn bè.

### Mô hình dữ liệu cốt lõi
```
Word        { id, word, ipa, type, meaning, example, level, topic, emoji }
Reading     { id, title, level, topic, text, questions[] }
UserCard    { wordId, ease, interval, reps, due, lapses }   ← trạng thái SRS
UserStats   { streak, lastStudyDate, reviewsToday, dailyGoal }
```

---

## 8. Đề xuất ưu tiên (tóm tắt)

1. **Lõi = Flashcard + SRS + nhắc ôn** → làm thật tốt trước (giống Mochi).
2. **Điểm khác biệt = Đọc theo chủ đề → chạm từ → thêm thẻ** (vòng lặp Đọc ↔ Ôn).
3. **Nghe miễn phí bằng TTS của trình duyệt** — không cần mua kho audio ở giai đoạn đầu.
4. **Nội dung tự tạo bằng AI + người duyệt** để tránh vấn đề bản quyền.
5. **Web (PWA) trước → Capacitor cho mobile** để chỉ duy trì một codebase.
