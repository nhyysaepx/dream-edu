// Unit 3 exercises (Ex 1 - Ex 8, Questions 64 - 110) for pre-ielts-extra-session-2

const UNIT_3_GROUP = 'B - Unit 3: Money, Trade & Finance';
const AUDIO_BASE = '/audio/homework/pre_ielts/extra_session_2';

export const UNIT_3_PASSAGES = [
  // ===========================================================================
  // EXERCISE 1 - Finance Vocabulary (No audio)
  // ===========================================================================
  {
    id: 'u3_ex1',
    number: 10,
    exNumber: 1,
    group: UNIT_3_GROUP,
    tabLabel: 'Ex 1 (Vocab)',
    title: 'Exercise 1: Finance Vocabulary',
    shortTitle: 'Ex 1: Finance Vocabulary',
    hasAudio: false,
    wordBox: [
      'cash',
      'trade',
      'coin',
      'financial',
      'valuable',
      'exchange',
      'payment',
      'worth',
    ],
    wordBoxNote: 'Mỗi từ sử dụng 1 lần',
    instruction:
      'Match the words in the box with the definitions below. Type the exact word into each blank.',
    questions: [
      {
        id: 'u3_ex1_q1',
        number: 64,
        question:
          '1. to give something to someone and receive something else from that person: __________',
        placeholder: 'Điền từ từ Word Box...',
        primaryAnswer: 'exchange',
        acceptedAnswers: ['exchange'],
        evidence: 'exchange (v): trao đổi (vật này lấy vật khác).',
        explanation:
          '"exchange" là đưa cho ai đó một thứ và nhận lại một thứ khác từ họ (trao đổi).',
      },
      {
        id: 'u3_ex1_q2',
        number: 65,
        question: '2. a small, round piece of metal that is used as money: __________',
        placeholder: 'Điền từ từ Word Box...',
        primaryAnswer: 'coin',
        acceptedAnswers: ['coin'],
        evidence: 'coin (n): đồng xu.',
        explanation:
          '"coin" là một mảnh kim loại nhỏ, hình tròn được dùng làm tiền tệ (tiền xu).',
      },
      {
        id: 'u3_ex1_q3',
        number: 66,
        question: '3. relating to money or how money is managed: __________',
        placeholder: 'Điền tính từ từ Word Box...',
        primaryAnswer: 'financial',
        acceptedAnswers: ['financial'],
        evidence: 'financial (adj): thuộc về tài chính.',
        explanation:
          '"financial" là tính từ mang nghĩa liên quan đến tiền bạc hoặc cách quản lý tiền (tài chính).',
      },
      {
        id: 'u3_ex1_q4',
        number: 67,
        question: '4. having a particular value, especially in money: __________',
        placeholder: 'Điền tính từ từ Word Box...',
        primaryAnswer: 'worth',
        acceptedAnswers: ['worth'],
        evidence: 'worth (adj): có giá trị bao nhiêu.',
        explanation:
          '"worth" nghĩa là có một mức giá trị nhất định, đặc biệt tính bằng tiền (trị giá).',
      },
      {
        id: 'u3_ex1_q5',
        number: 68,
        question:
          '5. an amount of money you give to someone, often for a product or service: __________',
        placeholder: 'Điền danh từ từ Word Box...',
        primaryAnswer: 'payment',
        acceptedAnswers: ['payment'],
        evidence: 'payment (n): khoản thanh toán.',
        explanation:
          '"payment" là khoản tiền bạn trả cho ai đó để mua sản phẩm hoặc sử dụng dịch vụ.',
      },
      {
        id: 'u3_ex1_q6',
        number: 69,
        question:
          '6. the activity of buying and selling products or services between people or countries: __________',
        placeholder: 'Điền danh từ từ Word Box...',
        primaryAnswer: 'trade',
        acceptedAnswers: ['trade'],
        evidence: 'trade (n): thương mại, hoạt động mua bán.',
        explanation:
          '"trade" là hoạt động mua bán, giao thương hàng hóa hoặc dịch vụ giữa các cá nhân hay quốc gia.',
      },
      {
        id: 'u3_ex1_q7',
        number: 70,
        question: '7. to be worth a lot of money: __________',
        placeholder: 'Điền tính từ từ Word Box...',
        primaryAnswer: 'valuable',
        acceptedAnswers: ['valuable'],
        evidence: 'valuable (adj): quý giá, có giá trị cao.',
        explanation:
          '"valuable" nghĩa là đáng giá rất nhiều tiền, có giá trị lớn (quý giá).',
      },
      {
        id: 'u3_ex1_q8',
        number: 71,
        question:
          '8. money in the form of notes and coins, rather than a credit card: __________',
        placeholder: 'Điền danh từ từ Word Box...',
        primaryAnswer: 'cash',
        acceptedAnswers: ['cash'],
        evidence: 'cash (n): tiền mặt.',
        explanation:
          '"cash" là tiền mặt dưới dạng tiền giấy và tiền xu (phân biệt với thẻ tín dụng / thanh toán điện tử).',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 2 - Complete the sentences (No audio)
  // ===========================================================================
  {
    id: 'u3_ex2',
    number: 11,
    exNumber: 2,
    group: UNIT_3_GROUP,
    tabLabel: 'Ex 2 (Context)',
    title: 'Exercise 2: Complete the Sentences with Finance Vocabulary',
    shortTitle: 'Ex 2: Finance Context',
    hasAudio: false,
    wordBox: [
      'cash',
      'coin',
      'exchange',
      'financial',
      'payments',
      'trade',
      'valuable',
      'worth',
    ],
    wordBoxNote: 'Mỗi từ sử dụng 1 lần',
    instruction: 'Complete the sentences below using the words in the box.',
    questions: [
      {
        id: 'u3_ex2_q1',
        number: 72,
        question:
          '1. Historians believe that the first __________ was invented over 2,800 years ago and was made of bronze.',
        placeholder: 'Điền danh từ số ít...',
        primaryAnswer: 'coin',
        acceptedAnswers: ['coin'],
        evidence: 'the first ... was invented ... and was made of bronze (chỉ một vật làm bằng đồng).',
        explanation:
          'Danh từ số ít phù hợp sau "the first" và động từ chia số ít "was invented" là "coin" (đồng xu đầu tiên được đúc bằng đồng).',
      },
      {
        id: 'u3_ex2_q2',
        number: 73,
        question:
          '2. The Mona Lisa painting is believed to be __________ over $780 million.',
        placeholder: 'Điền tính từ...',
        primaryAnswer: 'worth',
        acceptedAnswers: ['worth'],
        evidence: 'be worth + số tiền (trị giá).',
        explanation:
          'Cấu trúc "be worth + [giá tiền]" diễn đạt bức tranh Mona Lisa được ước tính trị giá hơn 780 triệu đô la.',
      },
      {
        id: 'u3_ex2_q3',
        number: 74,
        question:
          '3. Fewer people carry __________ nowadays as more payments are being made electronically.',
        placeholder: 'Điền danh từ không đếm được...',
        primaryAnswer: 'cash',
        acceptedAnswers: ['cash'],
        evidence: 'carry ... as more payments are being made electronically.',
        explanation:
          'Ngày càng ít người mang theo tiền mặt ("carry cash") vì việc thanh toán điện tử trở nên phổ biến hơn.',
      },
      {
        id: 'u3_ex2_q4',
        number: 75,
        question:
          '4. Before money, many people used to __________ food, like fruits and vegetables, for tools.',
        placeholder: 'Điền động từ nguyên mẫu...',
        primaryAnswer: 'exchange',
        acceptedAnswers: ['exchange'],
        evidence: 'used to [V] ... for tools (cấu trúc exchange A for B).',
        explanation:
          'Sau "used to" cần động từ nguyên mẫu, kết hợp cụm giới từ "exchange A for B" (đổi thức ăn lấy công cụ).',
      },
      {
        id: 'u3_ex2_q5',
        number: 76,
        question:
          '5. A lot of antiques, like paintings and furniture, are extremely __________ nowadays.',
        placeholder: 'Điền tính từ...',
        primaryAnswer: 'valuable',
        acceptedAnswers: ['valuable'],
        evidence: 'are extremely [adj] (đứng sau trạng từ mức độ extremely).',
        explanation:
          'Đồ cổ (tranh vẽ, nội thất xưa) hiện nay cực kỳ có giá trị -> tính từ "valuable".',
      },
      {
        id: 'u3_ex2_q6',
        number: 77,
        question:
          '6. Many students receive __________ support from their families while studying at university.',
        placeholder: 'Điền tính từ...',
        primaryAnswer: 'financial',
        acceptedAnswers: ['financial'],
        evidence: '[adj] support (hỗ trợ tài chính).',
        explanation:
          'Collocation chuẩn: "financial support" (sự hỗ trợ về mặt tài chính) từ gia đình cho sinh viên đại học.',
      },
      {
        id: 'u3_ex2_q7',
        number: 78,
        question:
          '7. The number of people making __________ online is increasing every year.',
        placeholder: 'Điền danh từ số nhiều...',
        primaryAnswer: 'payments',
        acceptedAnswers: ['payments', 'payment'],
        evidence: 'making ... online (collocation make payments).',
        explanation:
          'Collocation chuẩn: "make payments online" (thực hiện các giao dịch thanh toán trực tuyến).',
      },
      {
        id: 'u3_ex2_q8',
        number: 79,
        question:
          '8. In the past, as groups of people began to explore new areas, __________ between different cultures became more common.',
        placeholder: 'Điền danh từ...',
        primaryAnswer: 'trade',
        acceptedAnswers: ['trade'],
        evidence: '[subject] between different cultures became more common.',
        explanation:
          'Hoạt động giao thương giữa các nền văn hóa trở nên phổ biến hơn -> danh từ "trade".',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 3 (Track 3.1) - History of Finance Preparation (ONE WORD)
  // ===========================================================================
  {
    id: 'u3_ex3',
    number: 12,
    exNumber: 3,
    group: UNIT_3_GROUP,
    tabLabel: 'Ex 3 (3.1)',
    title: 'Exercise 3: History of Finance Preparation (Track 3.1)',
    shortTitle: 'Ex 3: Finance Prep',
    audioSrc: `${AUDIO_BASE}/track_3_1.mp3`,
    trackLabel: 'Track 3.1',
    hasAudio: true,
    wordLimit: 'ONE WORD ONLY',
    maxWords: 1,
    instruction:
      'Listen to two students, Greg and Penny, talking about the topic of finance in preparation for a lecture. Write ONE WORD to complete each sentence.',
    questions: [
      {
        id: 'u3_ex3_q1',
        number: 80,
        question: '1. Greg and Penny agree to do some background reading on the history of __________.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'money',
        acceptedAnswers: ['money'],
        evidence: 'background reading on money... not money in general, only on its history.',
        explanation:
          'Penny nhắc giảng viên bảo đọc tài liệu nền về tiền, và Greg làm rõ không phải về tiền nói chung mà chỉ về lịch sử của nó ("only on its history") -> "history of money".',
      },
      {
        id: 'u3_ex3_q2',
        number: 81,
        question: '2. Greg says that before money, __________ was very common.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'trade',
        acceptedAnswers: ['trade'],
        evidence: 'before money, I think it was all about trade.',
        explanation:
          'Greg nói trước khi tiền ra đời, mọi hoạt động xoay quanh trao đổi hàng hóa ("before money, I think it was all about trade").',
      },
      {
        id: 'u3_ex3_q3',
        number: 82,
        question: '3. Greg says that in the past, bronze was probably used to make __________.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'coins',
        acceptedAnswers: ['coins', 'coin'],
        evidence: 'maybe people used bronze to make their coins...',
        explanation:
          'Greg suy đoán khi bắt đầu dùng tiền, người xưa có thể đã dùng đồng (bronze) để đúc tiền xu: "used bronze to make their coins".',
      },
      {
        id: 'u3_ex3_q4',
        number: 83,
        question: '4. The book Greg and Penny should read is called ‘The __________ World’.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'Financial',
        acceptedAnswers: ['Financial', 'financial'],
        evidence: "'The Financial...' — 'The Financial World.'",
        explanation:
          'Penny nhớ nửa đầu tên sách là "The Financial..." và Greg bổ sung đầy đủ tên sách là "The Financial World".',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 4 - Match Words with Synonyms (No audio)
  // ===========================================================================
  {
    id: 'u3_ex4',
    number: 13,
    exNumber: 4,
    group: UNIT_3_GROUP,
    tabLabel: 'Ex 4 (Synonyms)',
    title: 'Exercise 4: Match Words with Synonyms',
    shortTitle: 'Ex 4: Synonym Match',
    hasAudio: false,
    wordBox: [
      'began to use',
      'circle',
      'were made for',
      'mostly',
      'had the idea',
      'produce',
      'very small',
      'images',
    ],
    wordBoxNote: 'Cặp từ đồng nghĩa dùng cho bài nghe Track 3.2',
    instruction:
      'Match each word/phrase on the left with its synonym from the box. Type the exact synonym into each blank.',
    questions: [
      {
        id: 'u3_ex4_q1',
        number: 84,
        question: '1. introduced = __________',
        placeholder: 'Điền từ đồng nghĩa từ Word Box...',
        primaryAnswer: 'began to use',
        acceptedAnswers: ['began to use'],
        evidence: 'introduced (đưa vào sử dụng) = began to use.',
        explanation: '"introduced" (giới thiệu, đưa vào dùng) đồng nghĩa với "began to use" (bắt đầu sử dụng).',
      },
      {
        id: 'u3_ex4_q2',
        number: 85,
        question: '2. mainly = __________',
        placeholder: 'Điền từ đồng nghĩa từ Word Box...',
        primaryAnswer: 'mostly',
        acceptedAnswers: ['mostly'],
        evidence: 'mainly (chủ yếu) = mostly.',
        explanation: '"mainly" đồng nghĩa với "mostly" (phần lớn, chủ yếu).',
      },
      {
        id: 'u3_ex4_q3',
        number: 86,
        question: '3. make = __________',
        placeholder: 'Điền từ đồng nghĩa từ Word Box...',
        primaryAnswer: 'produce',
        acceptedAnswers: ['produce'],
        evidence: 'make (tạo ra, chế tác) = produce.',
        explanation: '"make" đồng nghĩa với "produce" (sản xuất, chế tạo).',
      },
      {
        id: 'u3_ex4_q4',
        number: 87,
        question: '4. pictures = __________',
        placeholder: 'Điền từ đồng nghĩa từ Word Box...',
        primaryAnswer: 'images',
        acceptedAnswers: ['images'],
        evidence: 'pictures (hình ảnh) = images.',
        explanation: '"pictures" đồng nghĩa với "images" (hình ảnh, biểu tượng khắc trên đồng xu).',
      },
      {
        id: 'u3_ex4_q5',
        number: 88,
        question: '5. round = __________',
        placeholder: 'Điền từ đồng nghĩa từ Word Box...',
        primaryAnswer: 'circle',
        acceptedAnswers: ['circle'],
        evidence: 'round (hình tròn) = circle.',
        explanation: '"round" tương ứng với "circle" (hình tròn, vòng tròn).',
      },
      {
        id: 'u3_ex4_q6',
        number: 89,
        question: '6. thought = __________',
        placeholder: 'Điền từ đồng nghĩa từ Word Box...',
        primaryAnswer: 'had the idea',
        acceptedAnswers: ['had the idea'],
        evidence: 'thought (nghĩ ra, cho rằng) = had the idea.',
        explanation: '"thought" trong ngữ cảnh nảy ra sáng kiến đồng nghĩa với "had the idea" (có ý tưởng).',
      },
      {
        id: 'u3_ex4_q7',
        number: 90,
        question: '7. tiny = __________',
        placeholder: 'Điền từ đồng nghĩa từ Word Box...',
        primaryAnswer: 'very small',
        acceptedAnswers: ['very small'],
        evidence: 'tiny (nhỏ xíu) = very small.',
        explanation: '"tiny" đồng nghĩa với "very small" (rất nhỏ).',
      },
      {
        id: 'u3_ex4_q8',
        number: 91,
        question: '8. were designed for = __________',
        placeholder: 'Điền từ đồng nghĩa từ Word Box...',
        primaryAnswer: 'were made for',
        acceptedAnswers: ['were made for'],
        evidence: 'were designed for (được thiết kế cho) = were made for.',
        explanation: '"were designed for" đồng nghĩa với "were made for" (được chế tạo nhằm mục đích gì).',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 5 - Choose the Correct Synonym (No audio)
  // ===========================================================================
  {
    id: 'u3_ex5',
    number: 14,
    exNumber: 5,
    group: UNIT_3_GROUP,
    tabLabel: 'Ex 5 (Synonyms)',
    title: 'Exercise 5: Choose the Correct Synonym',
    shortTitle: 'Ex 5: Synonym Choice',
    hasAudio: false,
    instruction:
      'Read the sentences carefully and choose the correct synonym for the underlined words and phrases.',
    questions: [
      {
        id: 'u3_ex5_q1',
        number: 92,
        question: '1. The UK <u>introduced</u> the two-pound coin in 1998.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'began to use' },
          { letter: 'B', text: 'created' },
          { letter: 'C', text: 'made' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'introduced = began to use (đưa vào lưu hành/sử dụng).',
        explanation:
          '"introduce" một loại tiền tệ mới đồng nghĩa với "began to use" (bắt đầu đưa vào sử dụng); "created" và "made" chỉ việc chế tạo vật lý. Đáp án đúng là A.',
      },
      {
        id: 'u3_ex5_q2',
        number: 93,
        question:
          '2. Before money, it was <u>common</u> for people to use food, such as rice, in exchange for tools.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'Easy' },
          { letter: 'B', text: 'Difficult' },
          { letter: 'C', text: 'normal' },
        ],
        primaryAnswer: 'C',
        acceptedAnswers: ['C', 'c'],
        evidence: 'common (phổ biến, thông thường) = normal.',
        explanation:
          '"common" nghĩa là phổ biến, diễn ra thường xuyên, đồng nghĩa với "normal" (bình thường, phổ thông). Đáp án đúng là C.',
      },
      {
        id: 'u3_ex5_q3',
        number: 94,
        question:
          '3. The line graph <u>shows</u> the number of people who worked in finance in the years between 1990 and 2015.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'Displays' },
          { letter: 'B', text: 'Explains' },
          { letter: 'C', text: 'includes' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'The line graph shows = displays (biểu đồ thể hiện/hiển thị).',
        explanation:
          'Với chủ ngữ là biểu đồ ("line graph"), "shows" đồng nghĩa trực tiếp với "Displays" (hiển thị, trình bày số liệu). Đáp án đúng là A.',
      },
      {
        id: 'u3_ex5_q4',
        number: 95,
        question:
          '4. According to recent figures, the company was <u>valued at</u> £25 million in 2015.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'sold for' },
          { letter: 'B', text: 'offered' },
          { letter: 'C', text: 'worth' },
        ],
        primaryAnswer: 'C',
        acceptedAnswers: ['C', 'c'],
        evidence: 'was valued at £25 million = was worth £25 million.',
        explanation:
          '"be valued at [số tiền]" (được định giá ở mức...) đồng nghĩa với "worth" (trị giá), khác với "sold for" (đã bán với giá). Đáp án đúng là C.',
      },
      {
        id: 'u3_ex5_q5',
        number: 96,
        question:
          '5. Many countries in Europe <u>started to produce</u> paper money in the 17th century.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'began to make' },
          { letter: 'B', text: 'changed to' },
          { letter: 'C', text: 'decided to use' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'started to produce = began to make (bắt đầu sản xuất/tạo ra).',
        explanation:
          '"started" = "began" và "produce" = "make", do đó "started to produce" đồng nghĩa hoàn toàn với "began to make". Đáp án đúng là A.',
      },
      {
        id: 'u3_ex5_q6',
        number: 97,
        question:
          '6. The five-yen coin, used in Japan, is round with a <u>very small</u> hole in the middle.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'square' },
          { letter: 'B', text: 'tiny' },
          { letter: 'C', text: 'very big' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'very small = tiny.',
        explanation:
          '"very small" (rất nhỏ) đồng nghĩa với "tiny" (nhỏ xíu). Đáp án đúng là B.',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 6 - Signaling Phrases in Lectures (Choose FIVE)
  // ===========================================================================
  {
    id: 'u3_ex6',
    number: 15,
    exNumber: 6,
    group: UNIT_3_GROUP,
    tabLabel: 'Ex 6 (Signaling)',
    title: 'Exercise 6: Signaling Phrases in Lectures',
    shortTitle: 'Ex 6: Signaling Phrases',
    hasAudio: false,
    tip:
      'Cues help you find the part of the recording you need to answer the questions and complete sentences, but you also need to follow the ideas the speakers talk about. You can do this by listening for signaling phrases:\n• introduce a new point or topic (e.g. "We’ll start by …", "But that wasn’t the only…")\n• make a point about the current topic (e.g. "It should be noted that …")\n• give a definition or an explanation (e.g. "In other words, …").',
    instruction:
      'Read the extracts from a lecture on the history of money and choose the FIVE phrases that signal the introduction of a new topic.',
    questions: [
      {
        id: 'u3_ex6_q1',
        number: 98,
        maxChoices: 5,
        question:
          'Choose the FIVE extracts (A–H) that signal the introduction of a new topic:',
        options: [
          {
            letter: 'A',
            text: 'Well, we’ll start by thinking about the situation in prehistoric times.',
          },
          {
            letter: 'B',
            text: 'It was in western Turkey, however, that the system of producing coins became more organized.',
          },
          {
            letter: 'C',
            text: 'The only problem with these little tools is that they looked just like the real ones.',
          },
          {
            letter: 'D',
            text: 'Now, about 3,000 years ago, there was an interesting development, and this happened in China.',
          },
          {
            letter: 'E',
            text: 'This is a metal which is quite easy to use and to make large tools from.',
          },
          {
            letter: 'F',
            text: 'It’s something that’s so easy to buy in the supermarket nowadays.',
          },
          {
            letter: 'G',
            text: 'But that wasn’t the only big development in China.',
          },
          {
            letter: 'H',
            text: 'What else was used instead of money in the distant past?',
          },
        ],
        primaryAnswer: 'A, B, D, G, H',
        acceptedAnswers: ['A, B, D, G, H'],
        evidence:
          '5 câu báo hiệu chuyển/mở chủ đề mới: "we’ll start by...", "It was in western Turkey, however...", "Now, about 3,000 years ago...", "But that wasn’t the only...", "What else was used...?"',
        explanation:
          'Các phương án đúng là A, B, D, G, H:\n• A ("we\'ll start by thinking about...") mở đầu luận điểm thứ nhất (thời tiền sử).\n• B ("It was in western Turkey, however...") chuyển sang bối cảnh/giai đoạn mới tại Thổ Nhĩ Kỳ.\n• D ("Now, about 3,000 years ago, there was an interesting development...") dùng từ nối "Now" mở ra bước phát triển mới tại Trung Quốc.\n• G ("But that wasn\'t the only big development...") khớp trực tiếp với mẫu "But that wasn\'t the only..." chuyển sang phát minh tiền xu.\n• H ("What else was used...?") dùng câu hỏi tu từ dẫn dắt sang ví dụ trao đổi hàng hóa tiếp theo.\nLoại trừ: C, E, F chỉ bổ sung/giải thích chi tiết cho chủ đề đang nói hiện tại (muối, đồng, dụng cụ nhỏ).',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 7 (Track 3.2) - History of Money Lecture (ONE WORD ONLY)
  // ===========================================================================
  {
    id: 'u3_ex7',
    number: 16,
    exNumber: 7,
    group: UNIT_3_GROUP,
    tabLabel: 'Ex 7 (3.2)',
    title: 'Exercise 7: History of Money Lecture (Track 3.2)',
    shortTitle: 'Ex 7: History of Money',
    audioSrc: `${AUDIO_BASE}/track_3_2.mp3`,
    trackLabel: 'Track 3.2',
    hasAudio: true,
    wordLimit: 'ONE WORD ONLY',
    maxWords: 1,
    instruction:
      'Listen to a lecture on the history of money and complete the sentences. Write ONE WORD ONLY in each gap.',
    questions: [
      {
        id: 'u3_ex7_q1',
        number: 99,
        question: '1. People often exchanged vegetables for __________ in prehistoric times.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'salt',
        acceptedAnswers: ['salt'],
        evidence: 'maybe some animal fur or some vegetables perhaps... one very common thing that people offered was salt.',
        explanation:
          'Trong Track 3.2, giảng viên lấy ví dụ thời tiền sử người ta dùng một thứ rất phổ biến và quý giá lúc bấy giờ để trao đổi lấy da thú hoặc rau củ là muối: "salt".',
      },
      {
        id: 'u3_ex7_q2',
        number: 100,
        question:
          '2. In Ancient European cultures, tools that were used for __________ were most important.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'fighting',
        acceptedAnswers: ['fighting'],
        evidence: 'more rarely, they would trade weapons of war and other tools needed for fighting. These were the most important items for trade.',
        explanation:
          'Bẫy IELTS điển hình: Người nói nhắc tới công cụ săn bắn ("designed for hunting") trước như thứ phổ biến hơn, nhưng ngay sau đó nhấn mạnh: hiếm hơn nhưng họ trao đổi vũ khí chiến tranh và công cụ dùng cho chiến đấu ("tools needed for fighting"), và khẳng định "These were the most important items for trade". Đáp án đúng là "fighting".',
      },
      {
        id: 'u3_ex7_q3',
        number: 101,
        question:
          '3. Around 3,000 years ago, the Chinese began to make tiny __________ of tools from bronze.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'models',
        acceptedAnswers: ['models'],
        evidence: 'started to produce very small models of some typical tools, in bronze.',
        explanation:
          'Paraphrase từ Bài 4: "started to produce" = "began to make", "very small" = "tiny". Danh từ trong băng là "models" (các mô hình công cụ thu nhỏ bằng đồng).',
      },
      {
        id: 'u3_ex7_q4',
        number: 102,
        question:
          '4. China introduced coins that were round with a __________ hole in the middle 2,800 years ago.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'square',
        acceptedAnswers: ['square'],
        evidence: 'small, flat circles of bronze, but with a square shape cut out of the centre.',
        explanation:
          'Khoảng 2.800 năm trước, Trung Quốc tạo ra tiền xu hình tròn ("circles" = "round") có lỗ hình vuông cắt ở chính giữa ("a square shape cut out of the centre") -> "square".',
      },
      {
        id: 'u3_ex7_q5',
        number: 103,
        question: '5. Coins were made mostly from __________ in western Turkey.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'silver',
        acceptedAnswers: ['silver'],
        evidence: 'They were made partly of gold, but mainly of silver.',
        explanation:
          'Bẫy: Giảng viên nhắc tới vàng ("gold") trước nhưng chỉ là một phần ("partly of gold"), còn chủ yếu ("mainly" = "mostly") được làm bằng bạc -> "silver".',
      },
      {
        id: 'u3_ex7_q6',
        number: 104,
        question:
          '6. King Alyattes had the idea of putting pictures of birds and __________ on coins.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'snakes',
        acceptedAnswers: ['snakes', 'snake'],
        evidence: 'some of the coins had images of birds, and that others... had an image of a snake on them.',
        explanation:
          'Vua Alyattes cho in hình ảnh ("images" = "pictures") của loài chim ("birds") và hình con rắn ("an image of a snake" -> "snakes" / "snake") lên đồng xu.',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 8 (Track 3.3) - Exam Practice (ONE WORD ONLY)
  // ===========================================================================
  {
    id: 'u3_ex8',
    number: 17,
    exNumber: 8,
    group: UNIT_3_GROUP,
    tabLabel: 'Ex 8 (3.3)',
    title: 'Exercise 8: Exam Practice — Consumer Habits (Track 3.3)',
    shortTitle: 'Ex 8: Exam Practice',
    audioSrc: `${AUDIO_BASE}/track_3_3.mp3`,
    trackLabel: 'Track 3.3',
    hasAudio: true,
    wordLimit: 'ONE WORD ONLY',
    maxWords: 1,
    instruction:
      'Listen to an interview with Joe about his attitude to buying new electrical products and complete Questions 1–6. Write ONE WORD for each answer.',
    questions: [
      {
        id: 'u3_ex8_q1',
        number: 105,
        question: '1. Joe’s low __________ doesn’t allow him to buy many electronic goods.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'salary',
        acceptedAnswers: ['salary'],
        evidence: "I don't earn a lot... maybe 10% of my monthly salary.",
        explanation:
          'Joe nói thu nhập của mình không cao ("I don\'t earn a lot"), nên sau khi trả tiền thuê nhà, hóa đơn và ăn uống chỉ còn lại 5–10% tiền lương hàng tháng ("monthly salary") -> "salary".',
      },
      {
        id: 'u3_ex8_q2',
        number: 106,
        question: '2. He’s often influenced by his __________ when he buys electronic items.',
        placeholder: 'Điền 1 từ...',
        primaryAnswer: 'friends',
        acceptedAnswers: ['friends'],
        evidence: "I'll ask my friends what they think. In fact, their opinions are probably more important than anything.",
        explanation:
          'Sau khi xem đánh giá trên mạng, Joe hỏi ý kiến bạn bè ("ask my friends") và khẳng định ý kiến của họ quan trọng hơn bất cứ thứ gì -> "friends".',
      },
      {
        id: 'u3_ex8_q3',
        number: 107,
        question:
          '3. Advertisements featuring somebody __________ sometimes help him decide which product to buy.',
        placeholder: 'Điền 1 tính từ...',
        primaryAnswer: 'famous',
        acceptedAnswers: ['famous'],
        evidence: "if it's someone I respect, you know, like a famous sportsman or actor, that can certainly make a difference.",
        explanation:
          'Khi được hỏi về quảng cáo, Joe nói nếu có sự góp mặt của người anh ấy ngưỡng mộ như vận động viên hoặc diễn viên nổi tiếng ("famous sportsman or actor") thì sẽ tạo ra sự khác biệt -> "famous" (somebody famous).',
      },
      {
        id: 'u3_ex8_q4',
        number: 108,
        question: '4. Joe prefers to get new products from __________.',
        placeholder: 'Điền 1 danh từ...',
        primaryAnswer: 'shops',
        acceptedAnswers: ['shops', 'shop'],
        evidence: "Most people seem to avoid shops these days... But I find that if you say to a shop assistant... So that's where I go.",
        explanation:
          'Bẫy: Joe nhắc rằng đa số mọi người hiện nay tránh các cửa hàng và mua trên mạng ("internet"), nhưng riêng anh vẫn đến cửa hàng ("shops") vì nhân viên bán hàng thường chấp nhận khớp giá online -> "shops".',
      },
      {
        id: 'u3_ex8_q5',
        number: 109,
        question: '5. He doesn’t like waiting for a long time after __________ something.',
        placeholder: 'Điền 1 danh động từ (V-ing)...',
        primaryAnswer: 'ordering',
        acceptedAnswers: ['ordering'],
        evidence: "Ordering online means you have to wait, sometimes for ages, to get the things you've just bought.",
        explanation:
          'Joe giải thích mua trên mạng khiến anh phải chờ rất lâu sau khi đặt hàng ("Ordering online means you have to wait, sometimes for ages..."). Sau giới từ "after" là V-ing -> "ordering".',
      },
      {
        id: 'u3_ex8_q6',
        number: 110,
        question:
          '6. He finds it hard to resist buying electronic products if they are new and __________.',
        placeholder: 'Điền 1 tính từ...',
        primaryAnswer: 'unusual',
        acceptedAnswers: ['unusual'],
        evidence: "if I see a new electronic item in the window, especially if it's unusual, you know, something I've never seen before.",
        explanation:
          'Cuối bài nghe, Joe thừa nhận khi thấy sản phẩm điện tử mới ngoài cửa kính, đặc biệt nếu nó mới lạ, độc đáo ("especially if it\'s unusual"), anh rất khó kiềm chế được ("takes a lot of willpower" = hard to resist) -> "unusual".',
      },
    ],
  },
];
