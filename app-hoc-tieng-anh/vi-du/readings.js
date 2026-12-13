// Bài đọc mẫu (nội dung tự biên soạn). Mỗi bài: id, title, level, topic, text, questions
// Gợi ý: dùng AI tạo bài theo chủ đề + trình độ + danh sách từ mục tiêu, rồi duyệt lại trước khi thêm.
window.READINGS = [
  {
    id: "r-a1-family",
    title: "My Family",
    level: "A1",
    topic: "Gia đình",
    text: `My name is Lan. I live in Hue with my family. There are five people in my family: my father, my mother, my brother, my sister and me.

My father is a teacher. My mother cooks delicious food. My brother is ten years old and he likes football. My sister likes music.

On Sunday, we visit my grandmother. She tells funny stories and we are very happy. I love my family.`,
    questions: [
      { q: "Where does Lan live?", options: ["Hanoi", "Hue", "Da Nang"], answer: 1 },
      { q: "How many people are in her family?", options: ["Four", "Five", "Six"], answer: 1 },
      { q: "What does the family do on Sunday?", options: ["Visit the grandmother", "Play football", "Go to school"], answer: 0 },
    ],
  },
  {
    id: "r-a1-breakfast",
    title: "A Good Breakfast",
    level: "A1",
    topic: "Đồ ăn",
    text: `I wake up at six every day. I am always hungry in the morning. For breakfast, I eat bread and two eggs. Sometimes I eat an apple too.

My friend Minh does not eat breakfast. At ten o'clock he is tired and hungry. I tell him: "Breakfast is important! Eat something and drink a glass of water."

Now Minh eats rice and eggs every morning. He is happy and not tired at school.`,
    questions: [
      { q: "What time does the writer wake up?", options: ["At five", "At six", "At seven"], answer: 1 },
      { q: "Why is Minh tired at ten o'clock?", options: ["He doesn't eat breakfast", "He sleeps late", "He runs to school"], answer: 0 },
    ],
  },
  {
    id: "r-a2-travel",
    title: "My First Trip Abroad",
    level: "A2",
    topic: "Du lịch",
    text: `Last summer, I travelled abroad for the first time. I went to Singapore with my cousin. We booked our flight and hotel two months before the trip.

On the day of departure, I almost forgot my passport! Luckily, my mother found it on the table. At the airport, my luggage was too heavy, so I had to take out some clothes.

The journey was short, only two hours. In Singapore, we went sightseeing every day. We visited beautiful gardens and tried many kinds of food. Before we went home, I bought a small souvenir for my mother to say thank you.`,
    questions: [
      { q: "Who did the writer travel with?", options: ["Her mother", "Her cousin", "Her friend"], answer: 1 },
      { q: "What problem did the writer have at the airport?", options: ["She lost her ticket", "Her luggage was too heavy", "The flight was late"], answer: 1 },
      { q: "How long was the flight?", options: ["Two hours", "Six hours", "One day"], answer: 0 },
    ],
  },
  {
    id: "r-a2-health",
    title: "Small Habits, Big Health",
    level: "A2",
    topic: "Sức khỏe",
    text: `Many people think that being healthy is difficult. In fact, small habits can make a big difference.

First, sleep well. Adults need about eight hours of sleep every night. If you don't sleep enough, you may have a headache the next day.

Second, do some exercise. You don't need to go to the gym. A thirty-minute walk every day is a good start.

Finally, eat healthy food like vegetables and fruit, and drink a lot of water. If you feel sick, make an appointment with a doctor and don't take medicine without advice.`,
    questions: [
      { q: "How many hours of sleep do adults need?", options: ["Six", "Eight", "Ten"], answer: 1 },
      { q: "What is 'a good start' for exercise?", options: ["Going to the gym", "A thirty-minute walk", "Playing football"], answer: 1 },
    ],
  },
  {
    id: "r-b1-work",
    title: "Working From Home: Pros and Cons",
    level: "B1",
    topic: "Công việc",
    text: `Since 2020, many companies have allowed their employees to work from home. For some people, this is a dream; for others, it is a challenge.

One advantage is that you save time because you don't have to travel to the office. You can also organise your day in your own way. However, working alone can be lonely. You don't see your colleagues, and it can be harder to ask for help.

Another problem is that the line between work and home life becomes unclear. Some people keep answering emails late at night, especially when there is a deadline. Experts say that if you work from home, you should be responsible for your own schedule: start and finish at the same time every day and take regular breaks.

Before you apply for a remote job, think carefully about your experience and personality. Not everyone enjoys working alone.`,
    questions: [
      { q: "What is one advantage of working from home?", options: ["You earn a higher salary", "You save travel time", "You meet more colleagues"], answer: 1 },
      { q: "What do experts recommend?", options: ["Work late at night", "Never take breaks", "Start and finish at the same time every day"], answer: 2 },
    ],
  },
  {
    id: "r-b1-env",
    title: "What Can One Person Do for the Planet?",
    level: "B1",
    topic: "Môi trường",
    text: `When we hear about climate change and pollution, it is easy to feel that one person cannot make a difference. But our daily choices really matter.

Start with waste. Every year, millions of tonnes of plastic end up in the ocean. If you recycle bottles and bring your own bag when shopping, you reduce this problem.

Next, think about energy. Turning off lights and devices when you don't use them saves electricity and money. In many countries, families now install solar panels to produce clean energy at home.

Finally, protect nature around you. Plant a tree, join a clean-up day in your neighbourhood, or simply teach children to love the environment. Small actions, repeated by millions of people, can protect our planet for the next generation.`,
    questions: [
      { q: "What is one way to reduce plastic waste?", options: ["Bring your own bag", "Buy more bottles", "Use more devices"], answer: 0 },
      { q: "What is the main idea of the text?", options: ["Only governments can help", "Small personal actions matter", "Solar panels are expensive"], answer: 1 },
    ],
  },
  {
    id: "r-b1-tech",
    title: "Are We Too Connected?",
    level: "B1",
    topic: "Công nghệ",
    text: `Today, the average person checks their phone more than ninety times a day. Smartphones and other devices make our lives easier: we can download books, pay bills and talk to friends on the other side of the world.

However, many experts are worried about screen time. Looking at a screen late at night can make it harder to sleep. Some studies also show that teenagers who spend many hours on social media feel more anxious.

Artificial intelligence is now part of many apps, and it often decides what we see next. This keeps us scrolling for longer. To stay in control, try simple rules: turn off notifications you don't need, keep your phone out of the bedroom, and update your privacy settings regularly. And of course, never share your password with anyone.`,
    questions: [
      { q: "How often does the average person check their phone?", options: ["About 9 times a day", "More than 90 times a day", "Once an hour"], answer: 1 },
      { q: "Which is NOT a suggested rule?", options: ["Keep your phone out of the bedroom", "Turn off unnecessary notifications", "Share your password with friends"], answer: 2 },
    ],
  },
];
