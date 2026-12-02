// Unit 2 exercises (Ex 1 - Ex 9, Questions 1 - 63) for pre-ielts-extra-session-2

const UNIT_2_GROUP = 'A - Unit 2: Names, Food & Eating Habits';
const AUDIO_BASE = '/audio/homework/pre_ielts/extra_session_2';

export const UNIT_2_PASSAGES = [
  // ===========================================================================
  // EXERCISE 1 (Track 2.1) - Listening for sound differences
  // ===========================================================================
  {
    id: 'u2_ex1',
    number: 1,
    exNumber: 1,
    group: UNIT_2_GROUP,
    tabLabel: 'Ex 1 (2.1)',
    title: 'Exercise 1: Listening for sound differences (Track 2.1)',
    shortTitle: 'Ex 1: Sound Differences',
    audioSrc: `${AUDIO_BASE}/track_2_1.mp3`,
    trackLabel: 'Track 2.1',
    hasAudio: true,
    instruction:
      'The sentences below contain sounds which students often find hard to pick out. Listen carefully and choose the sentence (a or b) that you hear for each item.',
    questions: [
      {
        id: 'u2_ex1_q1',
        number: 1,
        groupHeader: 'Item 1 — Speaker 1 (Name & Address)',
        question: '1a. Listen and choose the name sentence you hear:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'My name is Steve Newly.' },
          { letter: 'B', text: 'My name is Steve Mewly.' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'My name is Steve Mewly.',
        explanation:
          'Trong Track 2.1 (Question 1), người nói phát âm rõ âm mũi đôi môi /m/ trong họ "Mewly" (không phải /n/ "Newly"). Đáp án đúng là B.',
      },
      {
        id: 'u2_ex1_q2',
        number: 2,
        question: '1b. Listen and choose the address sentence you hear:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'I live at 10, Thanes Close.' },
          { letter: 'B', text: 'I live at 10, Staines Close.' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'I live at 10, Staines Close.',
        explanation:
          'Người nói đọc rõ cụm phụ âm đầu /st/ trong "Staines Close" (không phải âm /θ/ "Thanes"). Đáp án đúng là B.',
      },
      {
        id: 'u2_ex1_q3',
        number: 3,
        groupHeader: 'Item 2 — Speaker 2 (Name & Address)',
        question: '2a. Listen and choose the name sentence you hear:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'That’s Mrs. Melanie Ridgely.' },
          { letter: 'B', text: 'That’s Mrs. Melanie Bridgely.' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: "That's Mrs. Melanie Bridgely",
        explanation:
          'Trong Track 2.1 (Question 2), người nói đọc rõ âm /b/ ở đầu họ "Bridgely" (không phải "Ridgely"). Đáp án đúng là B.',
      },
      {
        id: 'u2_ex1_q4',
        number: 4,
        question: '2b. Listen and choose the address sentence you hear:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'And the address is Charwood Crescent.' },
          { letter: 'B', text: 'And the address is Sharwood Crescent.' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'and the address is Charwood Crescent.',
        explanation:
          'Người nói phát âm âm tắc-xát /tʃ/ ở đầu "Charwood Crescent" (khác với âm xát /ʃ/ của "Sharwood"). Đáp án đúng là A.',
      },
      {
        id: 'u2_ex1_q5',
        number: 5,
        groupHeader: 'Item 3 — Speaker 3 (Name & Address)',
        question: '3a. Listen and choose the name sentence you hear:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'You’ll need to speak to Jane Price.' },
          { letter: 'B', text: 'You’ll need to speak to Joan Price.' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: "You'll need to speak to Joan Price.",
        explanation:
          'Trong Track 2.1 (Question 3), nguyên âm đôi trong tên là /əʊ/ ("Joan"), không phải /eɪ/ ("Jane"). Đáp án đúng là B.',
      },
      {
        id: 'u2_ex1_q6',
        number: 6,
        question: '3b. Listen and choose the address sentence you hear:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'You can find us at the end of Beachcroft Road.' },
          { letter: 'B', text: 'You can find us at the end of Beachcross Road.' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'You can find us at the end of Beachcroft Road.',
        explanation:
          'Âm cuối của tên đường kết thúc bằng /ft/ ("Beachcroft"), không phải /s/ ("Beachcross"). Đáp án đúng là A.',
      },
      {
        id: 'u2_ex1_q7',
        number: 7,
        groupHeader: 'Item 4 — Speaker 4 (Name & Address)',
        question: '4a. Listen and choose the name sentence you hear:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'It’s Catherine – Catherine Millwell.' },
          { letter: 'B', text: 'It’s Catherine – Catherine Meilwell.' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: "It's Catherine – Catherine Millwell.",
        explanation:
          'Trong Track 2.1 (Question 4), họ được đọc với nguyên âm ngắn /ɪ/ ("Millwell"), không phải /eɪ/ hay /aɪ/. Đáp án đúng là A.',
      },
      {
        id: 'u2_ex1_q8',
        number: 8,
        question: '4b. Listen and choose the address sentence you hear:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'My address is Ditchfield Way.' },
          { letter: 'B', text: 'My address is Tichfield Way.' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'My address is Ditchfield Way.',
        explanation:
          'Âm đầu tên đường là âm hữu thanh /d/ ("Ditchfield Way"), không phải âm vô thanh /t/ ("Tichfield"). Đáp án đúng là A.',
      },
      {
        id: 'u2_ex1_q9',
        number: 9,
        groupHeader: 'Item 5 — Speaker 5 (Name & Address)',
        question: '5a. Listen and choose the name sentence you hear:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'The name is Darren Knight.' },
          { letter: 'B', text: 'The name is Daryl Knight.' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'The name is Daryl Knight.',
        explanation:
          'Trong Track 2.1 (Question 5), tên kết thúc bằng âm /l/ ("Daryl"), không phải âm mũi /n/ ("Darren"). Đáp án đúng là B.',
      },
      {
        id: 'u2_ex1_q10',
        number: 10,
        question: '5b. Listen and choose the address sentence you hear:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'This is it – 102, Pine Court Place.' },
          { letter: 'B', text: 'This is it – 102, Vine Court Place.' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: '102, Vine Court Place.',
        explanation:
          'Âm đầu tên đường là âm xát môi-răng hữu thanh /v/ ("Vine Court Place"), không phải âm bật /p/ ("Pine"). Đáp án đúng là B.',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 2 (Tracks 2.2, 2.3, 2.4) - Dialogues & Spellings
  // ===========================================================================
  {
    id: 'u2_ex2',
    number: 2,
    exNumber: 2,
    group: UNIT_2_GROUP,
    tabLabel: 'Ex 2 (2.2–2.4)',
    title: 'Exercise 2: Spelling Practice (Tracks 2.2 – 2.4)',
    shortTitle: 'Ex 2: Spellings',
    trackLabel: 'Tracks 2.2 – 2.4',
    hasAudio: true,
    wordLimit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
    maxWords: 2,
    instruction:
      'Listen to dialogues A, B, and C and write the exact spellings in the blanks. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
    questions: [
      {
        id: 'u2_ex2_q1',
        number: 11,
        groupHeader: 'Dialogue A — Edinburgh Address',
        groupAudioSrc: `${AUDIO_BASE}/track_2_2.mp3`,
        groupAudioLabel: 'Track 2.2',
        groupContext:
          'Name: Martin (1) __________________\nAddress: 263 (2) __________________ Avenue, Newington, Edinburgh\nPostcode: (3) __________________',
        question: '(1) Name: Martin __________',
        placeholder: 'Điền họ (nghe đánh vần)...',
        primaryAnswer: 'MacAddams',
        acceptedAnswers: ['MacAddams', 'macaddams'],
        evidence: "that's Martin MacAddams... It's M-A-C, capital A, D-D-A-M-S.",
        explanation:
          'Trong Track 2.2, người đàn ông đánh vần rõ họ của mình: M-A-C, chữ A viết hoa (capital A), rồi D-D-A-M-S -> "MacAddams" (chú ý có 2 chữ d).',
      },
      {
        id: 'u2_ex2_q2',
        number: 12,
        question: '(2) Address: 263 __________ Avenue, Newington, Edinburgh',
        placeholder: 'Điền tên đường...',
        primaryAnswer: 'Braithwaite',
        acceptedAnswers: ['Braithwaite'],
        evidence: "It's 263 Braithwaite Avenue... B-R-A-I-T-H-W-A-I-T-E.",
        explanation:
          'Người đàn ông đánh vần tên đại lộ: B-R-A-I-T-H-W-A-I-T-E -> "Braithwaite".',
      },
      {
        id: 'u2_ex2_q3',
        number: 13,
        question: '(3) Postcode: __________',
        placeholder: 'Điền mã bưu chính (VD: AB12 3CD)...',
        primaryAnswer: 'EH10 6PZ',
        acceptedAnswers: ['EH10 6PZ', 'EH106PZ', 'EH 10 6PZ'],
        evidence: 'Newington, Edinburgh, E-H-10-6-P-Z.',
        explanation:
          'Mã bưu chính vùng Edinburgh được đọc từng ký tự: E-H-10-6-P-Z -> "EH10 6PZ".',
      },
      {
        id: 'u2_ex2_q4',
        number: 14,
        groupHeader: 'Dialogue B — Preston Technical College',
        groupAudioSrc: `${AUDIO_BASE}/track_2_3.mp3`,
        groupAudioLabel: 'Track 2.3',
        groupContext:
          'Address: Preston Technical College, (4) __________________ Road, Preston\nPostcode: (5) __________________\nHead of the Admissions Department: (6) __________________ Winters',
        question: '(4) Address: Preston Technical College, __________ Road, Preston',
        placeholder: 'Điền tên đường...',
        primaryAnswer: 'Cloughborough',
        acceptedAnswers: ['Cloughborough'],
        evidence: "It's Cloughborough... C-L-O-U-G-H-B-O-R-O-U-G-H.",
        explanation:
          'Trong Track 2.3, nhân viên đánh vần rất rõ tên đường: C-L-O-U-G-H-B-O-R-O-U-G-H -> "Cloughborough".',
      },
      {
        id: 'u2_ex2_q5',
        number: 15,
        question: '(5) Postcode: __________',
        placeholder: 'Điền mã bưu chính...',
        primaryAnswer: 'C23 XAE',
        acceptedAnswers: ['C23 XAE', 'C23XAE', 'C 23 XAE'],
        evidence: 'And the postcode is C-2-3 X-A-E.',
        explanation:
          'Nhân viên đọc mã bưu chính: C-23 X-A-E -> "C23 XAE".',
      },
      {
        id: 'u2_ex2_q6',
        number: 16,
        question: '(6) Head of the Admissions Department: __________ Winters',
        placeholder: 'Điền tên riêng...',
        primaryAnswer: 'Priscilla',
        acceptedAnswers: ['Priscilla'],
        evidence: "It's Priscilla Winters... P-R-I-S-C-I-L-L-A.",
        explanation:
          'Tên trưởng phòng tuyển sinh được đánh vần: P-R-I-S-C-I-L-L-A -> "Priscilla" (chú ý 2 chữ l).',
      },
      {
        id: 'u2_ex2_q7',
        number: 17,
        groupHeader: 'Dialogue C — Stepton, Brisbane',
        groupAudioSrc: `${AUDIO_BASE}/track_2_4.mp3`,
        groupAudioLabel: 'Track 2.4',
        groupContext:
          'Address: (7) __________________ Lodge, (8) __________________ Drive, Stepton, Brisbane\nPostcode: (9) __________________',
        question: '(7) Address: __________ Lodge',
        placeholder: 'Điền tên khu nhà...',
        primaryAnswer: 'Whyalla',
        acceptedAnswers: ['Whyalla'],
        evidence: "It's Whyalla Lodge... W-H-Y-A-L-L-A.",
        explanation:
          'Trong Track 2.4, Rob giải thích đây là tên gốc thổ dân và đánh vần: W-H-Y-A-L-L-A -> "Whyalla".',
      },
      {
        id: 'u2_ex2_q8',
        number: 18,
        question: '(8) __________ Drive, Stepton, Brisbane',
        placeholder: 'Điền tên đường...',
        primaryAnswer: 'Cairns',
        acceptedAnswers: ['Cairns'],
        evidence: 'Cairns — is that spelt with a K? No, it isn’t. You spell it C-A-I-R-N-S.',
        explanation:
          'Bẫy âm đầu /k/: người hỏi đoán bắt đầu bằng chữ K, nhưng Rob đính chính và đánh vần: C-A-I-R-N-S -> "Cairns".',
      },
      {
        id: 'u2_ex2_q9',
        number: 19,
        question: '(9) Postcode: __________',
        placeholder: 'Điền mã bưu chính...',
        primaryAnswer: 'BRS 329',
        acceptedAnswers: ['BRS 329', 'BRS329', 'BRS 3 2 9'],
        evidence: "It's B-R-S 3-2-9.",
        explanation:
          'Rob đọc rõ mã bưu chính ở Brisbane: B-R-S 3-2-9 -> "BRS 329".',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 3 (Track 2.5) - Correct or Incorrect Spellings & Numbers
  // ===========================================================================
  {
    id: 'u2_ex3',
    number: 3,
    exNumber: 3,
    group: UNIT_2_GROUP,
    tabLabel: 'Ex 3 (2.5)',
    title: 'Exercise 3: Verify Spellings & Numbers (Track 2.5)',
    shortTitle: 'Ex 3: Spelling Check',
    audioSrc: `${AUDIO_BASE}/track_2_5.mp3`,
    trackLabel: 'Track 2.5',
    hasAudio: true,
    instruction:
      'Listen to eight speakers spelling out names and numbers. Decide which names and numbers have been written down correctly (CORRECT) or incorrectly (INCORRECT).',
    questions: [
      {
        id: 'u2_ex3_q1',
        number: 20,
        question: '1. HEBBURN',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'CORRECT' },
          { letter: 'B', text: 'INCORRECT' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'my surname is Hepburn... H-E-P-B-U-R-N.',
        explanation:
          'Trong băng đọc là H-E-P-B-U-R-N (Hepburn, chữ P), nhưng bảng viết sai thành HEBBURN (2 chữ B). Do đó là INCORRECT (B).',
      },
      {
        id: 'u2_ex3_q2',
        number: 21,
        question: '2. EASTWOOD',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'CORRECT' },
          { letter: 'B', text: 'INCORRECT' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: "It's E-A-S-T-W-double O-D.",
        explanation:
          'Người nói đánh vần E-A-S-T-W-O-O-D (double O), khớp hoàn toàn với EASTWOOD. Đáp án là CORRECT (A).',
      },
      {
        id: 'u2_ex3_q3',
        number: 22,
        question: '3. BRAMPTON',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'CORRECT' },
          { letter: 'B', text: 'INCORRECT' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: "So it's Brampton Avenue: B-R-A-M-P-T-O-N.",
        explanation:
          'Người nói đánh vần B-R-A-M-P-T-O-N, khớp hoàn toàn với BRAMPTON. Đáp án là CORRECT (A).',
      },
      {
        id: 'u2_ex3_q4',
        number: 23,
        question: '4. WORROW',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'CORRECT' },
          { letter: 'B', text: 'INCORRECT' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'Worrall Road. That’s W-O-double R-A-double L.',
        explanation:
          'Người nói đánh vần W-O-R-R-A-L-L (Worrall), khác với cách viết sai WORROW. Đáp án là INCORRECT (B).',
      },
      {
        id: 'u2_ex3_q5',
        number: 24,
        question: '5. MIDDLEDOM',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'CORRECT' },
          { letter: 'B', text: 'INCORRECT' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: "Middleton: M-I-double D-L-E-T-O-N.",
        explanation:
          'Tên tác giả là Middleton (M-I-D-D-L-E-T-O-N), không phải MIDDLEDOM. Đáp án là INCORRECT (B).',
      },
      {
        id: 'u2_ex3_q6',
        number: 25,
        question: '6. KIMBERLEY',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'CORRECT' },
          { letter: 'B', text: 'INCORRECT' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: "Kimberley Street... K-I-M-B-E-R-L-E-Y.",
        explanation:
          'Người nói đánh vần K-I-M-B-E-R-L-E-Y (có chữ E trước Y), khớp hoàn toàn với KIMBERLEY. Đáp án là CORRECT (A).',
      },
      {
        id: 'u2_ex3_q7',
        number: 26,
        question: '7. 0141 768 112',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'CORRECT' },
          { letter: 'B', text: 'INCORRECT' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: "It's 0141 76-double 8-12.",
        explanation:
          'Trong băng đọc là 0141 768812 ("seven six double eight one two"), nhưng trên phiếu ghi nhầm double 8 thành double 1 (768 112). Đáp án là INCORRECT (B).',
      },
      {
        id: 'u2_ex3_q8',
        number: 27,
        question: '8. £ 948.75',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'CORRECT' },
          { letter: 'B', text: 'INCORRECT' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: '948 pounds and 75 pence.',
        explanation:
          'Người nói đọc rõ "948 pounds and 75 pence", khớp hoàn toàn với £948.75. Đáp án là CORRECT (A).',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 4 - Food and Drink Vocabulary (No audio)
  // ===========================================================================
  {
    id: 'u2_ex4',
    number: 4,
    exNumber: 4,
    group: UNIT_2_GROUP,
    tabLabel: 'Ex 4 (Vocab)',
    title: 'Exercise 4: Food and Drink Vocabulary',
    shortTitle: 'Ex 4: Food Vocabulary',
    hasAudio: false,
    wordBox: [
      'diet',
      'eat in',
      'eat out',
      'habit',
      'prepare',
      'ready-made meal',
      'takeaway',
      'unhealthy',
    ],
    wordBoxNote: 'Mỗi từ/cụm từ sử dụng 1 lần',
    instruction:
      'Match the words in the box with their definitions below. Type the exact word or phrase into each blank.',
    questions: [
      {
        id: 'u2_ex4_q1',
        number: 28,
        question: '1. the food and drink usually eaten or drunk by a person or group: __________',
        placeholder: 'Điền từ từ Word Box...',
        primaryAnswer: 'diet',
        acceptedAnswers: ['diet'],
        evidence: 'diet (n): chế độ ăn uống thường ngày.',
        explanation:
          '"diet" nghĩa là chế độ ăn uống (thức ăn và đồ uống thường xuyên tiêu thụ của một người hay nhóm người).',
      },
      {
        id: 'u2_ex4_q2',
        number: 29,
        question: '2. to have a meal at home rather than in a restaurant: __________',
        placeholder: 'Điền cụm từ từ Word Box...',
        primaryAnswer: 'eat in',
        acceptedAnswers: ['eat in'],
        evidence: 'eat in (phr.v): ăn ở nhà.',
        explanation:
          '"eat in" nghĩa là dùng bữa tại nhà thay vì ra nhà hàng (trái nghĩa với "eat out").',
      },
      {
        id: 'u2_ex4_q3',
        number: 30,
        question:
          '3. food that has already been prepared and can be eaten after it has been heated in an oven or microwave: __________',
        placeholder: 'Điền cụm từ từ Word Box...',
        primaryAnswer: 'ready-made meal',
        acceptedAnswers: ['ready-made meal', 'ready made meal'],
        evidence: 'ready-made meal (n): bữa ăn chế biến sẵn.',
        explanation:
          '"ready-made meal" là thức ăn đã được chế biến sẵn (thường mua ở siêu thị), chỉ cần hâm nóng trong lò nướng hoặc lò vi sóng là ăn được.',
      },
      {
        id: 'u2_ex4_q4',
        number: 31,
        question:
          '4. a meal cooked and bought at a shop or restaurant but eaten somewhere else, often at home: __________',
        placeholder: 'Điền từ từ Word Box...',
        primaryAnswer: 'takeaway',
        acceptedAnswers: ['takeaway', 'take-away', 'take away'],
        evidence: 'takeaway (n): đồ ăn mua mang về.',
        explanation:
          '"takeaway" là bữa ăn được nấu và mua ở cửa hàng hoặc nhà hàng nhưng mang đi nơi khác ăn (thường mang về nhà).',
      },
      {
        id: 'u2_ex4_q5',
        number: 32,
        question: '5. a type of food or drink that isn’t good for you: __________',
        placeholder: 'Điền tính từ từ Word Box...',
        primaryAnswer: 'unhealthy',
        acceptedAnswers: ['unhealthy'],
        evidence: 'unhealthy (adj): không lành mạnh, có hại cho sức khỏe.',
        explanation:
          '"unhealthy" nghĩa là không tốt cho sức khỏe (isn\'t good for you).',
      },
      {
        id: 'u2_ex4_q6',
        number: 33,
        question: '6. to have a meal in a restaurant rather than at home: __________',
        placeholder: 'Điền cụm từ từ Word Box...',
        primaryAnswer: 'eat out',
        acceptedAnswers: ['eat out'],
        evidence: 'eat out (phr.v): đi ăn ngoài (tại nhà hàng).',
        explanation:
          '"eat out" nghĩa là ăn ở ngoài nhà hàng thay vì ăn tại nhà.',
      },
      {
        id: 'u2_ex4_q7',
        number: 34,
        question:
          '7. to get something ready, for example to cut vegetables, before you cook: __________',
        placeholder: 'Điền động từ từ Word Box...',
        primaryAnswer: 'prepare',
        acceptedAnswers: ['prepare'],
        evidence: 'prepare (v): chuẩn bị, sơ chế.',
        explanation:
          '"prepare" nghĩa là chuẩn bị, sơ chế nguyên liệu (như cắt gọt rau củ) trước khi nấu nướng.',
      },
      {
        id: 'u2_ex4_q8',
        number: 35,
        question: '8. something that you do often and regularly: __________',
        placeholder: 'Điền danh từ từ Word Box...',
        primaryAnswer: 'habit',
        acceptedAnswers: ['habit'],
        evidence: 'habit (n): thói quen.',
        explanation:
          '"habit" nghĩa là thói quen — việc bạn làm thường xuyên và đều đặn.',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 5 (Track 2.6) - Diet and Eating Habits Over Time
  // ===========================================================================
  {
    id: 'u2_ex5',
    number: 5,
    exNumber: 5,
    group: UNIT_2_GROUP,
    tabLabel: 'Ex 5 (2.6)',
    title: 'Exercise 5: Diet and Eating Habits Over Time (Track 2.6)',
    shortTitle: 'Ex 5: Eating Habits',
    audioSrc: `${AUDIO_BASE}/track_2_6.mp3`,
    trackLabel: 'Track 2.6',
    hasAudio: true,
    instruction:
      'Listen to part of a conversation about how the diet and eating habits of people in the UK have changed over time. Choose the correct period (1960s, 1970s, 1990s, or Now) for each habit.',
    questions: [
      {
        id: 'u2_ex5_q1',
        number: 36,
        question: '1. Watching cooking on TV and rarely cooking at home',
        optionsLayout: 'grid-4',
        options: [
          { letter: 'A', text: '1960s' },
          { letter: 'B', text: '1970s' },
          { letter: 'C', text: '1990s' },
          { letter: 'D', text: 'Now' },
        ],
        primaryAnswer: 'D',
        acceptedAnswers: ['D', 'd'],
        evidence: 'these days people hardly ever do any cooking at home. They just watch it on TV.',
        explanation:
          'Người đàn ông nói "these days" (hiện nay / Now), mọi người hầu như không tự nấu ở nhà mà chỉ xem các chương trình nấu ăn trên TV. Đáp án đúng là D (Now).',
      },
      {
        id: 'u2_ex5_q2',
        number: 37,
        question: '2. Staying at home and eating the same food every week',
        optionsLayout: 'grid-4',
        options: [
          { letter: 'A', text: '1960s' },
          { letter: 'B', text: '1970s' },
          { letter: 'C', text: '1990s' },
          { letter: 'D', text: 'Now' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'goes back to the 1960s. At that time, people usually stayed at home... had the same types of meal every week.',
        explanation:
          'Người nói nhắc về thập niên 1960s: mọi người thường ở nhà cùng con cái và ăn cùng một thực đơn lặp lại hàng tuần (Chủ nhật ăn thịt bò/gà nướng, thứ Sáu ăn cá và khoai tây chiên). Đáp án đúng là A (1960s).',
      },
      {
        id: 'u2_ex5_q3',
        number: 38,
        question: '3. Buying more frozen foods such as fish and vegetable',
        optionsLayout: 'grid-4',
        options: [
          { letter: 'A', text: '1960s' },
          { letter: 'B', text: '1970s' },
          { letter: 'C', text: '1990s' },
          { letter: 'D', text: 'Now' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'in the 1970s, the price of fridges went down... frozen fish and peas became very popular.',
        explanation:
          'Vào thập niên 1970s, giá tủ lạnh giảm mạnh khiến thực phẩm đông lạnh như cá và đậu Hà Lan (peas) trở nên rất phổ biến. Đáp án đúng là B (1970s).',
      },
      {
        id: 'u2_ex5_q4',
        number: 39,
        question: '4. Eating out in restaurants',
        optionsLayout: 'grid-4',
        options: [
          { letter: 'A', text: '1960s' },
          { letter: 'B', text: '1970s' },
          { letter: 'C', text: '1990s' },
          { letter: 'D', text: 'Now' },
        ],
        primaryAnswer: 'C',
        acceptedAnswers: ['C', 'c'],
        evidence: 'by the 1990s, lots of people were choosing to go out for dinner. There were more restaurants...',
        explanation:
          'Đến thập niên 1990s, nhiều nhà hàng mọc lên, giá giảm xuống nên rất đông người chọn đi ăn tối bên ngoài ("go out for dinner" = eating out). Đáp án đúng là C (1990s).',
      },
      {
        id: 'u2_ex5_q5',
        number: 40,
        question: '5. Sitting at home and eating takeaway food',
        optionsLayout: 'grid-4',
        options: [
          { letter: 'A', text: '1960s' },
          { letter: 'B', text: '1970s' },
          { letter: 'C', text: '1990s' },
          { letter: 'D', text: 'Now' },
        ],
        primaryAnswer: 'D',
        acceptedAnswers: ['D', 'd'],
        evidence: 'And so now we sit at home with our favourite takeaway meal while we watch professional chefs cooking on TV.',
        explanation:
          'Ở cuối đoạn hội thoại, người đàn ông kết luận: "And so now we sit at home with our favourite takeaway meal..." -> thói quen hiện tại (Now). Đáp án đúng là D (Now).',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 6 - Choose the Word That Does Not Belong (No audio)
  // ===========================================================================
  {
    id: 'u2_ex6',
    number: 6,
    exNumber: 6,
    group: UNIT_2_GROUP,
    tabLabel: 'Ex 6 (Odd Word)',
    title: 'Exercise 6: Choose the Word That Does Not Belong',
    shortTitle: 'Ex 6: Odd One Out',
    hasAudio: false,
    example: 'takeaway  •  fast-food  •  ready-made meal  •  unhealthy',
    instruction:
      'Choose the one word/phrase in each list that does not belong / does not have the same meaning as the others.',
    questions: [
      {
        id: 'u2_ex6_q1',
        number: 41,
        question: '1. Choose the word that does NOT belong:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'fall' },
          { letter: 'B', text: 'go down' },
          { letter: 'C', text: 'decrease' },
          { letter: 'D', text: 'rise' },
        ],
        primaryAnswer: 'D',
        acceptedAnswers: ['D', 'd'],
        evidence: 'fall = go down = decrease (giảm xuống) ≠ rise (tăng lên).',
        explanation:
          '"fall", "go down", và "decrease" đều mang nghĩa giảm xuống; chỉ có "rise" mang nghĩa tăng lên. Đáp án đúng là D.',
      },
      {
        id: 'u2_ex6_q2',
        number: 42,
        question: '2. Choose the word that does NOT belong:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'increase' },
          { letter: 'B', text: 'drop' },
          { letter: 'C', text: 'grow' },
          { letter: 'D', text: 'go up' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'increase = grow = go up (tăng lên) ≠ drop (giảm xuống).',
        explanation:
          '"increase", "grow", và "go up" đều mang nghĩa tăng lên; chỉ có "drop" mang nghĩa giảm xuống. Đáp án đúng là B.',
      },
      {
        id: 'u2_ex6_q3',
        number: 43,
        question: '3. Choose the word that does NOT belong:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'sugar' },
          { letter: 'B', text: 'water' },
          { letter: 'C', text: 'fizzy drink' },
          { letter: 'D', text: 'fruit juice' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'water, fizzy drink, fruit juice đều là đồ uống (drinks); sugar là nguyên liệu/chất tạo ngọt.',
        explanation:
          '"water" (nước lọc), "fizzy drink" (nước ngọt có ga) và "fruit juice" (nước ép trái cây) đều là các loại đồ uống (beverages), trong khi "sugar" (đường) là gia vị/nguyên liệu không phải đồ uống. Đáp án đúng là A.',
      },
      {
        id: 'u2_ex6_q4',
        number: 44,
        question: '4. Choose the word that does NOT belong:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'nowadays' },
          { letter: 'B', text: 'at the present time' },
          { letter: 'C', text: 'these days' },
          { letter: 'D', text: 'previously' },
        ],
        primaryAnswer: 'D',
        acceptedAnswers: ['D', 'd'],
        evidence: 'nowadays = at the present time = these days (hiện nay) ≠ previously (trước đây).',
        explanation:
          '"nowadays", "at the present time", và "these days" đều chỉ thời điểm hiện tại; chỉ có "previously" mang nghĩa trước đây (quá khứ). Đáp án đúng là D.',
      },
      {
        id: 'u2_ex6_q5',
        number: 45,
        question: '5. Choose the word that does NOT belong:',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'development' },
          { letter: 'B', text: 'introduction' },
          { letter: 'C', text: 'change' },
          { letter: 'D', text: 'trend' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'development, change, trend đều chỉ sự chuyển biến/xu hướng theo thời gian ≠ introduction (sự đưa vào lần đầu).',
        explanation:
          '"development" (sự phát triển), "change" (sự thay đổi), và "trend" (xu hướng) đều chỉ sự biến đổi theo thời gian, còn "introduction" là sự giới thiệu / đưa vào sử dụng lần đầu tiên. Đáp án đúng là B.',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 7 - Choose the correct words (No audio)
  // ===========================================================================
  {
    id: 'u2_ex7',
    number: 7,
    exNumber: 7,
    group: UNIT_2_GROUP,
    tabLabel: 'Ex 7 (Context)',
    title: 'Exercise 7: Choose the Correct Words to Complete the Sentences',
    shortTitle: 'Ex 7: Sentence Context',
    hasAudio: false,
    instruction: 'Choose the best word/phrase to complete each sentence.',
    questions: [
      {
        id: 'u2_ex7_q1',
        number: 46,
        question:
          '1. The number of customers __________ from 45 people a day in 2011 to 105 in 2016.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'decreased' },
          { letter: 'B', text: 'dropped' },
          { letter: 'C', text: 'increased' },
        ],
        primaryAnswer: 'C',
        acceptedAnswers: ['C', 'c'],
        evidence: 'from 45 people a day in 2011 to 105 in 2016 (số liệu tăng từ 45 lên 105).',
        explanation:
          'Số lượng khách tăng từ 45 lên 105 nên phải chọn động từ mang nghĩa tăng là "increased" ("decreased" và "dropped" đều nghĩa là giảm). Đáp án đúng là C.',
      },
      {
        id: 'u2_ex7_q2',
        number: 47,
        question:
          '2. Fizzy drinks are unhealthy because of the very large __________ of sugar in every bottle.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'amount' },
          { letter: 'B', text: 'data' },
          { letter: 'C', text: 'figure' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'the very large amount of sugar (cấu trúc "amount of + danh từ không đếm được").',
        explanation:
          '"sugar" (đường) là danh từ không đếm được, ta dùng "a large amount of sugar" (lượng đường lớn); không dùng "data" hay "figure". Đáp án đúng là A.',
      },
      {
        id: 'u2_ex7_q3',
        number: 48,
        question:
          '3. __________ you could only buy British food at this café, but now the food is more international.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'Nowadays' },
          { letter: 'B', text: 'Previously' },
          { letter: 'C', text: 'These days' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'you could only buy... but now... (thì quá khứ đối lập với hiện tại).',
        explanation:
          'Mệnh đề dùng động từ quá khứ "could" và đối lập với "but now" (nhưng hiện nay), nên trạng từ chỉ quá khứ "Previously" (trước đây) là chính xác. Đáp án đúng là B.',
      },
      {
        id: 'u2_ex7_q4',
        number: 49,
        question:
          '4. There was a big __________ in the way people shopped for food in the 1980s.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'change' },
          { letter: 'B', text: 'introduction' },
          { letter: 'C', text: 'trend' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'a big change in the way people shopped (cụm từ "a change in...").',
        explanation:
          'Cấu trúc tự nhiên và chính xác về nghĩa là "a big change in the way..." (một sự thay đổi lớn trong cách mọi người mua sắm thực phẩm). Đáp án đúng là A.',
      },
      {
        id: 'u2_ex7_q5',
        number: 50,
        question:
          '5. Although the number of burgers we sold last year __________, sales of sandwiches rose.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'dropped' },
          { letter: 'B', text: 'went up' },
          { letter: 'C', text: 'will decrease' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'Although ... last year ..., sales of sandwiches rose (tương phản + quá khứ).',
        explanation:
          'Liên từ "Although" (mặc dù) chỉ sự tương phản với "rose" (tăng), kết hợp trạng từ "last year" (quá khứ đơn) -> chọn "dropped" (giảm xuống). Đáp án đúng là A.',
      },
      {
        id: 'u2_ex7_q6',
        number: 51,
        question:
          '6. Eating sushi became popular in Britain in the 1990s and this __________ continues today.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'figure' },
          { letter: 'B', text: 'trend' },
          { letter: 'C', text: 'rise' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'Eating sushi became popular ... and this trend continues today.',
        explanation:
          'Việc ăn sushi trở nên thịnh hành là một xu hướng ("this trend continues today"). Không dùng "figure" (số liệu) hay "rise" (sự tăng lên về con số). Đáp án đúng là B.',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 8 (Track 2.7) - Sentence Completion Multiple Choice
  // ===========================================================================
  {
    id: 'u2_ex8',
    number: 8,
    exNumber: 8,
    group: UNIT_2_GROUP,
    tabLabel: 'Ex 8 (2.7)',
    title: 'Exercise 8: Listening for Exact Words (Track 2.7)',
    shortTitle: 'Ex 8: Exact Words',
    audioSrc: `${AUDIO_BASE}/track_2_7.mp3`,
    trackLabel: 'Track 2.7',
    hasAudio: true,
    instruction:
      'Listen carefully to each sentence in the recording and choose the exact word or phrase you hear.',
    questions: [
      {
        id: 'u2_ex8_q1',
        number: 52,
        question: '1. The problem is that many people __________ have an unhealthy diet.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'nowadays' },
          { letter: 'B', text: 'these days' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'The problem is that many people nowadays have an unhealthy diet.',
        explanation:
          'Trong câu 1 của Track 2.7, người nói dùng từ "nowadays" (không phải "these days"). Đáp án đúng là A.',
      },
      {
        id: 'u2_ex8_q2',
        number: 53,
        question: '2. The trend for buying Indian takeaways has risen by __________ since 2016.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: '16%' },
          { letter: 'B', text: '6%' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'has risen by 6% since 2016.',
        explanation:
          'Trong câu 2 của Track 2.7, số phần trăm được đọc là "6%" (six percent), không phải 16%. Đáp án đúng là B.',
      },
      {
        id: 'u2_ex8_q3',
        number: 54,
        question: '3. Doctors are worried about the increase in heart disease among __________ and over.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'men aged 35' },
          { letter: 'B', text: 'men aged 45' },
        ],
        primaryAnswer: 'B',
        acceptedAnswers: ['B', 'b'],
        evidence: 'among men aged 45 and over.',
        explanation:
          'Trong câu 3 của Track 2.7, độ tuổi được nhắc đến là "men aged 45 and over". Đáp án đúng là B.',
      },
      {
        id: 'u2_ex8_q4',
        number: 55,
        question: '4. Good-quality food can be found in many of the city’s __________',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'fine hotel restaurants.' },
          { letter: 'B', text: 'five hotel restaurants.' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: "in many of the city's fine hotel restaurants.",
        explanation:
          'Trong câu 4 của Track 2.7, người nói dùng tính từ "fine" (fine hotel restaurants = các nhà hàng khách sạn sang trọng/chất lượng cao), không phải số đếm "five". Đáp án đúng là A.',
      },
      {
        id: 'u2_ex8_q5',
        number: 56,
        question: '5. Sales of our __________ pies have fallen over the last three months.',
        optionsLayout: 'grid-2',
        options: [
          { letter: 'A', text: 'ready-made fish' },
          { letter: 'B', text: 'already-made fish' },
        ],
        primaryAnswer: 'A',
        acceptedAnswers: ['A', 'a'],
        evidence: 'Sales of our ready-made fish pies have fallen over the last three months.',
        explanation:
          'Trong câu 5 của Track 2.7, cụm tính từ chuẩn là "ready-made fish" (ready-made fish pies). Đáp án đúng là A.',
      },
    ],
  },

  // ===========================================================================
  // EXERCISE 9 (Track 2.8) - Questions 1–7 (NO MORE THAN TWO WORDS)
  // ===========================================================================
  {
    id: 'u2_ex9',
    number: 9,
    exNumber: 9,
    group: UNIT_2_GROUP,
    tabLabel: 'Ex 9 (2.8)',
    title: 'Exercise 9: Presentation on Changing Eating Habits (Track 2.8)',
    shortTitle: 'Ex 9: Eating Habits Talk',
    audioSrc: `${AUDIO_BASE}/track_2_8.mp3`,
    trackLabel: 'Track 2.8',
    hasAudio: true,
    wordLimit: 'NO MORE THAN TWO WORDS',
    maxWords: 2,
    instruction:
      'Listen to two health studies students, Sarah and Joe, talking about their presentation on changing eating habits. Write NO MORE THAN TWO WORDS for each answer.',
    questions: [
      {
        id: 'u2_ex9_q1',
        number: 57,
        question: '1. What is the surname of the writer that Sarah likes?',
        placeholder: 'Điền họ tác giả (tối đa 2 từ)...',
        primaryAnswer: 'MacKenzie',
        acceptedAnswers: ['MacKenzie', 'Mackenzie'],
        evidence: 'the book by Joanne MacKenzie... M-A-C-K-E-N-Z-I-E.',
        explanation:
          'Bẫy: Sarah nhắc đến Anne Robertson trước nhưng chê sách cô ấy không thú vị ("didn\'t find her style very interesting"). Tác giả mà Sarah thích là Joanne MacKenzie, được đánh vần M-A-C-K-E-N-Z-I-E -> họ là "MacKenzie".',
      },
      {
        id: 'u2_ex9_q2',
        number: 58,
        question: '2. What is the password for the university library website?',
        placeholder: 'Điền mật khẩu (chữ và số)...',
        primaryAnswer: 'OTALIB2016',
        acceptedAnswers: ['OTALIB2016', 'OTALIB 2016'],
        evidence: "It's O-T-A-L-I-B-2-0-1-6.",
        explanation:
          'Sarah đọc từng ký tự mật khẩu lưu trên điện thoại: O-T-A-L-I-B-2-0-1-6 -> "OTALIB2016".',
      },
      {
        id: 'u2_ex9_q3',
        number: 59,
        question: '3. Which drink does Joe say people should stop drinking?',
        placeholder: 'Điền tên đồ uống (tối đa 2 từ)...',
        primaryAnswer: 'fruit juice',
        acceptedAnswers: ['fruit juice'],
        evidence: "fruit juice is also really bad for you... it's not something that people should buy anymore.",
        explanation:
          'Bẫy: Cả hai nhắc đến "fizzy drinks" trước (ai cũng biết là có hại), nhưng điều nhiều người không nhận ra và Joe khuyên mọi người nên ngừng mua/uống là "fruit juice" vì nó chứa rất nhiều đường.',
      },
      {
        id: 'u2_ex9_q4',
        number: 60,
        question: '4. Where are many families getting their meals from?',
        placeholder: 'Điền nơi mua (tối đa 2 từ)...',
        primaryAnswer: 'supermarkets',
        acceptedAnswers: ['supermarkets', 'supermarket', 'from supermarkets'],
        evidence: "Nowadays, it's ready-made meals they buy from supermarkets.",
        explanation:
          'Sarah nói hiện nay nhiều gia đình ăn tại nhà nhưng không tự nấu mà mua bữa ăn làm sẵn từ siêu thị ("buy from supermarkets"), không phải từ tiệm "takeaways".',
      },
      {
        id: 'u2_ex9_q5',
        number: 61,
        question: '5. What problem does Sarah say is increasing because of unhealthy eating?',
        placeholder: 'Điền tên vấn đề sức khỏe (tối đa 2 từ)...',
        primaryAnswer: 'heart disease',
        acceptedAnswers: ['heart disease'],
        evidence: "the one that's getting worse and worse in this country is heart disease.",
        explanation:
          'Khi Joe hỏi về hệ quả do ăn uống không lành mạnh, Sarah trả lời vấn đề ngày càng nghiêm trọng là bệnh tim: "heart disease" (and the figure\'s going up all the time).',
      },
      {
        id: 'u2_ex9_q6',
        number: 62,
        question: '6. Which kind of fast food is most popular with other university students?',
        placeholder: 'Điền loại đồ ăn nhanh (tối đa 2 từ)...',
        primaryAnswer: 'pizza',
        acceptedAnswers: ['pizza', 'pizzas'],
        evidence: 'the one that is busiest, that most of the students go to, is the one selling pizza.',
        explanation:
          'Bẫy: Sarah thích món Trung Hoa ("Chinese place"), còn Joe ban đầu đoán quán sushi đông nhất. Nhưng kết quả khảo sát cho thấy phần lớn sinh viên chọn quán bán "pizza".',
      },
      {
        id: 'u2_ex9_q7',
        number: 63,
        question: '7. In which street is the sushi café?',
        placeholder: 'Điền tên đường (tối đa 2 từ)...',
        primaryAnswer: 'Wellesley',
        acceptedAnswers: ['Wellesley', 'Wellesley Street', 'Wellesley St'],
        evidence: "It's on Wellesley... W-E-double L-E-S-L-E-Y.",
        explanation:
          'Joe cho biết quán sushi nằm trên đường Wellesley và đánh vần rõ: W-E-L-L-E-S-L-E-Y -> "Wellesley".',
      },
    ],
  },
];
