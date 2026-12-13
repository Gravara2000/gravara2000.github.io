// Kho từ vựng mẫu. Mỗi từ: id, word, ipa, type, meaning (tiếng Việt), example, level (CEFR), topic, emoji
// Thêm từ mới: chỉ cần thêm object vào mảng này.
window.VOCAB = [
  // ===== A1 — Gia đình =====
  { id: "a1-fam-1", word: "mother", ipa: "/ˈmʌð.ər/", type: "n", meaning: "mẹ", example: "My mother cooks dinner every day.", level: "A1", topic: "Gia đình", emoji: "👩" },
  { id: "a1-fam-2", word: "father", ipa: "/ˈfɑː.ðər/", type: "n", meaning: "bố", example: "His father works in a bank.", level: "A1", topic: "Gia đình", emoji: "👨" },
  { id: "a1-fam-3", word: "brother", ipa: "/ˈbrʌð.ər/", type: "n", meaning: "anh/em trai", example: "I have one older brother.", level: "A1", topic: "Gia đình", emoji: "👦" },
  { id: "a1-fam-4", word: "sister", ipa: "/ˈsɪs.tər/", type: "n", meaning: "chị/em gái", example: "My sister likes music.", level: "A1", topic: "Gia đình", emoji: "👧" },
  { id: "a1-fam-5", word: "child", ipa: "/tʃaɪld/", type: "n", meaning: "đứa trẻ, con", example: "The child is playing in the garden.", level: "A1", topic: "Gia đình", emoji: "🧒" },
  { id: "a1-fam-6", word: "grandmother", ipa: "/ˈɡræn.mʌð.ər/", type: "n", meaning: "bà", example: "My grandmother tells funny stories.", level: "A1", topic: "Gia đình", emoji: "👵" },
  { id: "a1-fam-7", word: "family", ipa: "/ˈfæm.əl.i/", type: "n", meaning: "gia đình", example: "We are a big family.", level: "A1", topic: "Gia đình", emoji: "👨‍👩‍👧" },
  { id: "a1-fam-8", word: "home", ipa: "/həʊm/", type: "n", meaning: "nhà, tổ ấm", example: "I go home at five o'clock.", level: "A1", topic: "Gia đình", emoji: "🏠" },

  // ===== A1 — Đồ ăn =====
  { id: "a1-food-1", word: "apple", ipa: "/ˈæp.əl/", type: "n", meaning: "quả táo", example: "I eat an apple every morning.", level: "A1", topic: "Đồ ăn", emoji: "🍎" },
  { id: "a1-food-2", word: "bread", ipa: "/bred/", type: "n", meaning: "bánh mì", example: "She buys bread at the shop.", level: "A1", topic: "Đồ ăn", emoji: "🍞" },
  { id: "a1-food-3", word: "rice", ipa: "/raɪs/", type: "n", meaning: "cơm, gạo", example: "We eat rice for lunch.", level: "A1", topic: "Đồ ăn", emoji: "🍚" },
  { id: "a1-food-4", word: "water", ipa: "/ˈwɔː.tər/", type: "n", meaning: "nước", example: "Can I have a glass of water?", level: "A1", topic: "Đồ ăn", emoji: "💧" },
  { id: "a1-food-5", word: "egg", ipa: "/eɡ/", type: "n", meaning: "quả trứng", example: "He has two eggs for breakfast.", level: "A1", topic: "Đồ ăn", emoji: "🥚" },
  { id: "a1-food-6", word: "hungry", ipa: "/ˈhʌŋ.ɡri/", type: "adj", meaning: "đói", example: "I am hungry. Let's eat!", level: "A1", topic: "Đồ ăn", emoji: "😋" },
  { id: "a1-food-7", word: "breakfast", ipa: "/ˈbrek.fəst/", type: "n", meaning: "bữa sáng", example: "Breakfast is at seven.", level: "A1", topic: "Đồ ăn", emoji: "🍳" },
  { id: "a1-food-8", word: "delicious", ipa: "/dɪˈlɪʃ.əs/", type: "adj", meaning: "ngon", example: "This soup is delicious.", level: "A1", topic: "Đồ ăn", emoji: "😍" },

  // ===== A1 — Hằng ngày =====
  { id: "a1-day-1", word: "wake up", ipa: "/weɪk ʌp/", type: "v", meaning: "thức dậy", example: "I wake up at six every day.", level: "A1", topic: "Hằng ngày", emoji: "⏰" },
  { id: "a1-day-2", word: "school", ipa: "/skuːl/", type: "n", meaning: "trường học", example: "The children walk to school.", level: "A1", topic: "Hằng ngày", emoji: "🏫" },
  { id: "a1-day-3", word: "read", ipa: "/riːd/", type: "v", meaning: "đọc", example: "I read a book before bed.", level: "A1", topic: "Hằng ngày", emoji: "📖" },
  { id: "a1-day-4", word: "friend", ipa: "/frend/", type: "n", meaning: "bạn bè", example: "She meets her friend at the park.", level: "A1", topic: "Hằng ngày", emoji: "🤝" },
  { id: "a1-day-5", word: "happy", ipa: "/ˈhæp.i/", type: "adj", meaning: "vui vẻ, hạnh phúc", example: "We are happy today.", level: "A1", topic: "Hằng ngày", emoji: "😊" },
  { id: "a1-day-6", word: "tired", ipa: "/taɪəd/", type: "adj", meaning: "mệt", example: "He is tired after work.", level: "A1", topic: "Hằng ngày", emoji: "😴" },

  // ===== A2 — Du lịch =====
  { id: "a2-trav-1", word: "journey", ipa: "/ˈdʒɜː.ni/", type: "n", meaning: "chuyến đi, hành trình", example: "The journey to Da Lat took six hours.", level: "A2", topic: "Du lịch", emoji: "🛣️" },
  { id: "a2-trav-2", word: "passport", ipa: "/ˈpɑːs.pɔːt/", type: "n", meaning: "hộ chiếu", example: "Don't forget your passport!", level: "A2", topic: "Du lịch", emoji: "🛂" },
  { id: "a2-trav-3", word: "luggage", ipa: "/ˈlʌɡ.ɪdʒ/", type: "n", meaning: "hành lý", example: "My luggage is too heavy.", level: "A2", topic: "Du lịch", emoji: "🧳" },
  { id: "a2-trav-4", word: "book", ipa: "/bʊk/", type: "v", meaning: "đặt (phòng, vé)", example: "We booked a hotel near the beach.", level: "A2", topic: "Du lịch", emoji: "📅" },
  { id: "a2-trav-5", word: "abroad", ipa: "/əˈbrɔːd/", type: "adv", meaning: "ở/ra nước ngoài", example: "She wants to study abroad.", level: "A2", topic: "Du lịch", emoji: "🌍" },
  { id: "a2-trav-6", word: "sightseeing", ipa: "/ˈsaɪtˌsiː.ɪŋ/", type: "n", meaning: "tham quan", example: "We went sightseeing in Hanoi.", level: "A2", topic: "Du lịch", emoji: "📸" },
  { id: "a2-trav-7", word: "departure", ipa: "/dɪˈpɑː.tʃər/", type: "n", meaning: "sự khởi hành", example: "The departure time is 9 a.m.", level: "A2", topic: "Du lịch", emoji: "🛫" },
  { id: "a2-trav-8", word: "souvenir", ipa: "/ˌsuː.vənˈɪər/", type: "n", meaning: "quà lưu niệm", example: "I bought a souvenir for my mother.", level: "A2", topic: "Du lịch", emoji: "🎁" },

  // ===== A2 — Mua sắm =====
  { id: "a2-shop-1", word: "cheap", ipa: "/tʃiːp/", type: "adj", meaning: "rẻ", example: "These shoes are very cheap.", level: "A2", topic: "Mua sắm", emoji: "🏷️" },
  { id: "a2-shop-2", word: "expensive", ipa: "/ɪkˈspen.sɪv/", type: "adj", meaning: "đắt", example: "That phone is too expensive.", level: "A2", topic: "Mua sắm", emoji: "💎" },
  { id: "a2-shop-3", word: "discount", ipa: "/ˈdɪs.kaʊnt/", type: "n", meaning: "giảm giá", example: "There is a 20% discount today.", level: "A2", topic: "Mua sắm", emoji: "💸" },
  { id: "a2-shop-4", word: "receipt", ipa: "/rɪˈsiːt/", type: "n", meaning: "hoá đơn, biên lai", example: "Can I have the receipt, please?", level: "A2", topic: "Mua sắm", emoji: "🧾" },
  { id: "a2-shop-5", word: "customer", ipa: "/ˈkʌs.tə.mər/", type: "n", meaning: "khách hàng", example: "The shop has many customers.", level: "A2", topic: "Mua sắm", emoji: "🧍" },
  { id: "a2-shop-6", word: "try on", ipa: "/traɪ ɒn/", type: "v", meaning: "mặc thử", example: "Can I try on this jacket?", level: "A2", topic: "Mua sắm", emoji: "👕" },

  // ===== A2 — Sức khỏe =====
  { id: "a2-heal-1", word: "headache", ipa: "/ˈhed.eɪk/", type: "n", meaning: "đau đầu", example: "I have a terrible headache.", level: "A2", topic: "Sức khỏe", emoji: "🤕" },
  { id: "a2-heal-2", word: "medicine", ipa: "/ˈmed.ɪ.sən/", type: "n", meaning: "thuốc", example: "Take this medicine after meals.", level: "A2", topic: "Sức khỏe", emoji: "💊" },
  { id: "a2-heal-3", word: "exercise", ipa: "/ˈek.sə.saɪz/", type: "n/v", meaning: "tập thể dục", example: "Exercise is good for your heart.", level: "A2", topic: "Sức khỏe", emoji: "🏃" },
  { id: "a2-heal-4", word: "healthy", ipa: "/ˈhel.θi/", type: "adj", meaning: "khỏe mạnh, lành mạnh", example: "Vegetables are healthy food.", level: "A2", topic: "Sức khỏe", emoji: "🥦" },
  { id: "a2-heal-5", word: "appointment", ipa: "/əˈpɔɪnt.mənt/", type: "n", meaning: "cuộc hẹn", example: "I have a doctor's appointment at 3.", level: "A2", topic: "Sức khỏe", emoji: "🩺" },
  { id: "a2-heal-6", word: "sleep", ipa: "/sliːp/", type: "v/n", meaning: "ngủ, giấc ngủ", example: "Adults need eight hours of sleep.", level: "A2", topic: "Sức khỏe", emoji: "🛌" },

  // ===== B1 — Công việc =====
  { id: "b1-work-1", word: "colleague", ipa: "/ˈkɒl.iːɡ/", type: "n", meaning: "đồng nghiệp", example: "My colleagues are very helpful.", level: "B1", topic: "Công việc", emoji: "👥" },
  { id: "b1-work-2", word: "deadline", ipa: "/ˈded.laɪn/", type: "n", meaning: "hạn chót", example: "The deadline for the report is Friday.", level: "B1", topic: "Công việc", emoji: "⏳" },
  { id: "b1-work-3", word: "salary", ipa: "/ˈsæl.ər.i/", type: "n", meaning: "lương", example: "She asked for a higher salary.", level: "B1", topic: "Công việc", emoji: "💰" },
  { id: "b1-work-4", word: "responsible", ipa: "/rɪˈspɒn.sə.bəl/", type: "adj", meaning: "chịu trách nhiệm", example: "He is responsible for the sales team.", level: "B1", topic: "Công việc", emoji: "🧑‍💼" },
  { id: "b1-work-5", word: "experience", ipa: "/ɪkˈspɪə.ri.əns/", type: "n", meaning: "kinh nghiệm", example: "Do you have any experience in marketing?", level: "B1", topic: "Công việc", emoji: "📈" },
  { id: "b1-work-6", word: "apply", ipa: "/əˈplaɪ/", type: "v", meaning: "nộp đơn, ứng tuyển", example: "I applied for a job at a bank.", level: "B1", topic: "Công việc", emoji: "📝" },

  // ===== B1 — Công nghệ =====
  { id: "b1-tech-1", word: "device", ipa: "/dɪˈvaɪs/", type: "n", meaning: "thiết bị", example: "Turn off all electronic devices.", level: "B1", topic: "Công nghệ", emoji: "📱" },
  { id: "b1-tech-2", word: "download", ipa: "/ˌdaʊnˈləʊd/", type: "v", meaning: "tải xuống", example: "You can download the app for free.", level: "B1", topic: "Công nghệ", emoji: "⬇️" },
  { id: "b1-tech-3", word: "password", ipa: "/ˈpɑːs.wɜːd/", type: "n", meaning: "mật khẩu", example: "Never share your password.", level: "B1", topic: "Công nghệ", emoji: "🔑" },
  { id: "b1-tech-4", word: "artificial", ipa: "/ˌɑː.tɪˈfɪʃ.əl/", type: "adj", meaning: "nhân tạo", example: "Artificial intelligence is changing our lives.", level: "B1", topic: "Công nghệ", emoji: "🤖" },
  { id: "b1-tech-5", word: "screen", ipa: "/skriːn/", type: "n", meaning: "màn hình", example: "Children spend too much time looking at screens.", level: "B1", topic: "Công nghệ", emoji: "🖥️" },
  { id: "b1-tech-6", word: "update", ipa: "/ʌpˈdeɪt/", type: "v", meaning: "cập nhật", example: "Please update your software.", level: "B1", topic: "Công nghệ", emoji: "🔄" },

  // ===== B1 — Môi trường =====
  { id: "b1-env-1", word: "pollution", ipa: "/pəˈluː.ʃən/", type: "n", meaning: "sự ô nhiễm", example: "Air pollution is a big problem in cities.", level: "B1", topic: "Môi trường", emoji: "🏭" },
  { id: "b1-env-2", word: "recycle", ipa: "/ˌriːˈsaɪ.kəl/", type: "v", meaning: "tái chế", example: "We recycle plastic bottles.", level: "B1", topic: "Môi trường", emoji: "♻️" },
  { id: "b1-env-3", word: "climate", ipa: "/ˈklaɪ.mət/", type: "n", meaning: "khí hậu", example: "The climate is getting warmer.", level: "B1", topic: "Môi trường", emoji: "🌡️" },
  { id: "b1-env-4", word: "protect", ipa: "/prəˈtekt/", type: "v", meaning: "bảo vệ", example: "We must protect the forests.", level: "B1", topic: "Môi trường", emoji: "🛡️" },
  { id: "b1-env-5", word: "waste", ipa: "/weɪst/", type: "n/v", meaning: "rác thải; lãng phí", example: "Don't waste water.", level: "B1", topic: "Môi trường", emoji: "🗑️" },
  { id: "b1-env-6", word: "energy", ipa: "/ˈen.ə.dʒi/", type: "n", meaning: "năng lượng", example: "Solar energy is clean and cheap.", level: "B1", topic: "Môi trường", emoji: "⚡" },
];
