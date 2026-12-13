// Spaced Repetition — biến thể của thuật toán SM-2 (SuperMemo 2, dùng trong Anki/Mochi-style apps)
// Mỗi thẻ có trạng thái: { reps, interval (ngày), ease, due (ms), lapses }
// Đánh giá: 0 = Quên, 1 = Khó, 2 = Nhớ, 3 = Dễ
// Có thể thay bằng FSRS (thư viện ts-fsrs) ở giai đoạn sau mà không đổi giao diện.

const SRS = (() => {
  const DAY = 24 * 60 * 60 * 1000;
  const MIN = 60 * 1000;
  const MIN_EASE = 1.3;

  function newCard(now = Date.now()) {
    return { reps: 0, interval: 0, ease: 2.5, due: now, lapses: 0, added: now };
  }

  // Trả về trạng thái mới (không sửa object cũ)
  function schedule(card, rating, now = Date.now()) {
    const c = { ...card };
    if (rating === 0) {
      // Quên: học lại sau 1 phút, giảm độ dễ
      c.reps = 0;
      c.lapses += 1;
      c.interval = 0;
      c.ease = Math.max(MIN_EASE, c.ease - 0.2);
      c.due = now + MIN;
      return c;
    }

    let interval;
    if (rating === 1) {
      interval = c.reps === 0 ? 1 : Math.max(1, Math.round(c.interval * 1.2));
      c.ease = Math.max(MIN_EASE, c.ease - 0.15);
    } else if (rating === 2) {
      interval = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(c.interval * c.ease);
    } else {
      interval = c.reps === 0 ? 4 : Math.round(c.interval * c.ease * 1.3);
      c.ease += 0.15;
    }

    c.interval = Math.max(1, interval);
    c.reps += 1;
    c.due = now + c.interval * DAY;
    return c;
  }

  function isDue(card, now = Date.now()) {
    return card && card.due <= now;
  }

  // Thẻ coi là "đã thuộc" khi khoảng ôn >= 21 ngày (giống Anki: mature)
  function isMature(card) {
    return card && card.interval >= 21;
  }

  function label(card, rating) {
    const next = schedule(card, rating);
    if (next.interval === 0) return "1 phút";
    if (next.interval < 30) return next.interval + " ngày";
    if (next.interval < 365) return Math.round(next.interval / 30) + " tháng";
    return (next.interval / 365).toFixed(1) + " năm";
  }

  return { newCard, schedule, isDue, isMature, label, DAY };
})();
