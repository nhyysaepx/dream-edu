// Pre-IELTS Test 1: Combined Listening, Reading & Writing Practice Test
// Detail data for practice assignment pre-ielts-test-1
// Stage 1: Listening (20 questions: Part 1 Q1–10 & Part 2 Q11–20)
// Stage 2: Reading (13 questions: Passage 1 "The Impact of the Potato" Q1–13)
// Stage 3: Writing Task 1 (Science Park 2008 & Today)

const LISTENING_PART_1_TRANSCRIPT = `**Narrator** [00:00] Section one. You will hear a telephone conversation between the accommodation officer at a university and a student. First, you have some time to look at questions 1 to 3.

**Narrator** [00:32] Now we shall begin. You should answer the questions as you listen, because you will not hear the recording a second time. Listen carefully and answer questions 1 to 3.

**Rosemary (Accommodation Officer)** [00:46] Good morning. National University accommodation office, Rosemary speaking, how can I help you?

**Daniel (Student)** [00:53] Hi. I'm coming to do a short course at the university this summer, and I'd like to book some accommodation, please.

**Rosemary** [01:00] Okay. Have you seen the online booking form on our website?

**Daniel** [01:05] Oh, no. Sorry, I didn't realise.

**Rosemary** [01:08] Don't worry. I can fill it in for you now if you like, then I can email it to you so you can check it and submit it online. Will that be okay?

**Daniel** [01:17] Oh yes, thanks.

**Rosemary** [01:19] Okay. First of all, what's your surname?

**Daniel** [01:22] Blake. That's B-L-A-K-E.

**Rosemary** [01:28] Okay. And your first name?

**Daniel** [01:31] Daniel.

**Rosemary** [01:32] Is that D-A-N-I-E-L?

**Daniel** [01:36] Yes, that's right.

**Rosemary** [01:37] Thank you. And have you studied with us before?

**Daniel** [01:41] Yes, I have.

**Rosemary** [01:42] Great. Then you'll have an ID document with a number. Have you got that to hand?

**Daniel** [01:48] Yes, er... oh, here we are. The number is 410 623.

**Rosemary** [01:57] Thank you. And I'm putting male for gender.

**Daniel** [02:01] That's correct.

**Rosemary** [02:03] Could I take an email address, please?

**Daniel** [02:05] Sure. It's d.blake@internet.com, all lowercase.

**Rosemary** [02:14] Okay. So that's d.blake@internet.com.

**Daniel** [02:20] That's correct.

**Rosemary** [02:22] And do you have a phone number where you can be reached if there's a problem?

**Daniel** [02:26] Yes, that's 0779 435 354.

**Rosemary** [02:34] 453 354?

**Daniel** [02:37] No, 435 354.

**Rosemary** [02:42] Okay, I've got it.

**Narrator** [02:45] Before you listen to the rest of the conversation, you have some time to read questions 4 to 10.

**Narrator** [03:12] Now listen and answer questions 4 to 10.

**Rosemary** [03:20] So, you said you're going to be studying with us in the summer. What course are you doing?

**Daniel** [03:26] I've enrolled to do Art History.

**Rosemary** [03:29] And which start date have you selected? The 1st of July?

**Daniel** [03:33] No, the later one. Um...

**Rosemary** [03:36] The 4th of August.

**Daniel** [03:37] That's it.

**Rosemary** [03:38] And what type of accommodation would you like to book? Was it full board, half board, bed and breakfast or self-catering?

**Daniel** [03:46] Self-catering, please.

**Rosemary** [03:48] Okay. And did you want a single room or a shared room?

**Daniel** [03:53] Oh, I hadn't thought about that really. Is there a difference in price?

**Rosemary** [03:58] Yes. The shared room is much cheaper, but I can't guarantee who you'd be sharing with at this stage.

**Daniel** [04:05] I see. No, I don't want to share. Let's say single. I can see the prices here in the prospectus. It's not too expensive.

**Rosemary** [04:15] Good. And you'll see you can also pay extra for a private bathroom if you want.

**Daniel** [04:20] Ah, yes. That sounds like a good idea.

**Rosemary** [04:23] So shall I put private? You can always change it before you send the form in if you have second thoughts.

**Daniel** [04:29] Yes, okay. Let's do that.

**Rosemary** [04:33] And finally, Daniel, will you need a parking place?

**Daniel** [04:36] Oh yes, please.

**Rosemary** [04:38] I need to put here the type of vehicle, just whether it's a bicycle, a motorbike, or a car, you know.

**Daniel** [04:45] Yes, it's for a car.

**Rosemary** [04:47] Okay. Well, that's all. I'll email you this now and you can check it and send it in with your deposit.

**Daniel** [04:54] Thanks.

**Rosemary** [04:55] Did you want to pay £50 or £100 as your initial deposit?

**Daniel** [05:00] Oh, 100, please.

**Rosemary** [05:02] Thank you. A credit card payment will be prompted when you submit the form.

**Daniel** [05:06] Okay.

**Rosemary** [05:07] Is there anything else I can help you with?

**Daniel** [05:10] No, that's all. Thank you very much.

**Rosemary** [05:13] My pleasure. Goodbye!`;

const LISTENING_PART_2_TRANSCRIPT = `**Narrator** [00:00] Section two. You will hear a lecture about a famous natural resort in England. First, you will have some time to look at questions 11 to 15.

**Narrator** [00:37] Now listen carefully and answer questions 11 to 15.

**Speaker** [00:43] Welcome, everybody, to the guide for the Peak District. Situated in the heart of England and covering parts of six counties, the Peak District is a place of outstanding natural beauty. It is just five miles from the Sheffield city centre.

A short break or longer holiday will allow you to explore some of England's most spectacular scenery, and in the towns, villages, and hamlets, amongst the prettiest in the country, you will find a warm and genuine welcome wherever you go. Every taste is catered for, and many exciting activities are available. Here are some highlights of the most popular places to visit.

For the most active people, the following areas offer you excellent opportunities for walking, strolling, rock climbing, caving, cycling, and hang gliding.

The first place I'd like to introduce you to is Bakewell. This beautiful little town is renowned for a certain local delicacy: the famous Bakewell pudding. It's very delicious. And steeped in history, Bakewell's oldest building dates back to Henry the Eighth's reign. Just south of the town is the medieval Haddon Hall, a magnificent Tudor manor house complete with gardens, heralded as the most romantic in England.

On Sheffield's doorstep lies the "Palace of the Peak". Chatsworth is quite possibly the UK's most stunning country house, and a must-see for any visitor. The magnificent grounds alone, with their formal gardens, fountains and maze, are worth a visit.

At the heart of the Peak District lies the Peak District National Park, the first of Britain's national parks, established in 1951 to safeguard and preserve this beautiful region, not only for future generations, but also for visitors to enjoy in the present. Whether you're exploring, getting out in the great outdoors or simply relaxing, experience the Peak District and the Peak District National Park, you will be taking home wonderful memories.

A regular train service from Sheffield travels through the scenic Hope Valley, home to the charming villages of Hathersage, Edale and Castleton. Hathersage is the final resting place of Little John, while Edale marks the official start of the Pennine Way. Castleton has some of the greatest show caverns in Europe and the only surviving Norman keep in Derbyshire. The most famous cavern is Blue John Cavern. The natural water-worn caverns are home to eight of the 14 known varieties of stunning Blue John stone, which can be seen in its natural state among stalactites and stalagmites.

**Narrator** [04:27] Now, look at questions 16 to 20.

**Narrator** [05:02] Now listen carefully and answer questions 16 to 20.

**Speaker** [05:08] Further south, the craggy gritstone edges and limestone valleys of the Derbyshire Dales offer endless opportunities for walking and cycling. Please be aware that all children must be accompanied by an adult.

There, many charming villages and larger market towns are famous for specialist shops offering everything from handmade chocolates and ceramics to antiques, designer clothing, and equipment to tackle the great outdoors. You could pick up some wonderful souvenirs for your friends.

Perhaps the most magnificent, and certainly the best-known stately home in England, Chatsworth is home to a private art collection which represents 4,000 years of European culture and craftsmanship, from Ancient Greece to modern works by British artists. Everything about Chatsworth is on an impressive scale, from the sumptuous interiors to the breathtaking gardens, and the 1,000-acre Capability Brown-designed estate is one of the most beautiful and historic man-made landscapes in Britain.

The last resort I hope to recommend you is the beautiful village of Eyam, where there is a tragic tale. In 1665, a tailor in this small village received some cloth ridden with infected fleas from London. The village decided to quarantine itself, but a third of the villagers died. That is known as the famous "Plague Village". There are several reminders of this dramatic event, and Eyam Hall tells a vivid story of those fearful months. Eyam Hall is a small but charming 17th-century manor house with a café and craft workshops in the centre of Eyam.

It has been over 50 years since Britain's first national park was established in 1951. Every year, lots of visitors from all over the world come here to relax and enjoy the natural beauty. So if you feel tired, bored about your work, study, or even the city life, why not visit the Peak District? You will find what you need there.

**Narrator** [07:55] This is the end of section two. You now have half a minute to check your answers.`;

export const PRE_IELTS_TEST_1_PRACTICE_DETAIL = {
  id: 'pre-ielts-test-1',
  requireVersionedStorage: true,
  isCombinedTest: true,
  layout: 'combined-test',
  category: 'ielts',
  levelId: 'pre-ielts',
  levelLabel: 'Pre IELTS',
  level: 'Pre IELTS',
  session: 'Test Lần 1 - Đánh giá 3 kỹ năng',
  skill: 'Listening • Reading • Writing',
  skills: ['Listening', 'Reading', 'Writing'],
  skillBadge: 'DE – IELTS PRE – TEST #1',
  title: 'DE - IELTS PRE - TEST #1 (Listening • Reading • Writing)',
  description:
    'Bài kiểm tra tổng hợp Pre-IELTS Test #1 gồm 3 kỹ năng liên hoàn theo thứ tự: Listening (20 câu — Accommodation Form & Guide for Peak District), Reading (13 câu — The Impact of the Potato) và Writing Task 1 (Science Park 2008 & Today). Học sinh hoàn thành tuần tự và nộp bài tại màn hình cuối phần Writing.',
  totalQuestions: 33,
  questionsLabel: '33 câu + 1 Writing',
  duration: '60 - 75 phút',
  audioTracksCount: 2,
  exercisesCount: 3,
  passagesCount: 3,
  passages: [
    // =========================================================================
    // STAGE 1 — LISTENING PART 1 (QUESTIONS 1–10)
    // =========================================================================
    {
      id: 'l_p1',
      skill: 'Listening',
      number: 1,
      title: 'Part 1: National University Accommodation Request Form (Questions 1–10)',
      shortTitle: 'Part 1 (Q1–10)',
      hasAudio: true,
      audioSrc: '/audio/practice/pre_ielts_test_1/part1.mp3',
      trackLabel: 'Listening Part 1',
      wordLimit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
      maxWords: 2,
      instruction:
        'Complete the form below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
      formTitle: 'NATIONAL UNIVERSITY — ACCOMMODATION REQUEST FORM',
      formRows: [
        { label: 'Surname:', staticValue: 'Blake' },
        { label: 'First name:', questionId: 'l1_q1' },
        { label: 'ID number:', questionId: 'l1_q2' },
        { label: 'Gender:', staticValue: 'Male' },
        { label: 'Email address:', staticValue: 'd.blake@internet.com' },
        { label: 'Telephone number:', questionId: 'l1_q3' },
        { label: 'Course attending:', questionId: 'l1_q4' },
        { label: 'Start date:', questionId: 'l1_q5' },
        { label: 'Accommodation type:', questionId: 'l1_q6' },
        { label: 'Room type:', questionId: 'l1_q7' },
        { label: 'Type of bathroom:', questionId: 'l1_q8' },
        { label: 'Vehicle:', questionId: 'l1_q9' },
        { label: 'Amount of deposit:', prefix: '£', questionId: 'l1_q10' }
      ],
      transcript: LISTENING_PART_1_TRANSCRIPT,
      questions: [
        {
          id: 'l1_q1',
          number: 1,
          skill: 'Listening',
          question: 'First name: (1) _______',
          placeholder: 'Điền tên riêng...',
          primaryAnswer: 'Daniel',
          acceptedAnswers: ['Daniel'],
          evidence: "Rosemary: 'Okay. And your first name?' Daniel: 'Daniel.' Rosemary: 'Is that D-A-N-I-E-L?' Daniel: 'Yes, that's right.'",
          explanation:
            'Nhân viên phòng ở hỏi tên riêng ("first name"), sinh viên trả lời là "Daniel" và xác nhận lại cách đánh vần từng chữ cái D-A-N-I-E-L.'
        },
        {
          id: 'l1_q2',
          number: 2,
          skill: 'Listening',
          question: 'ID number: (2) _______',
          placeholder: 'Điền mã số ID...',
          primaryAnswer: '410623',
          acceptedAnswers: ['410623', '410 623', '410-623'],
          evidence: "Daniel: 'Yes, er... oh, here we are. The number is 410 623.'",
          explanation:
            'Vì đã từng học tại trường trước đây ("studied with us before"), Daniel mở giấy tờ tùy thân và đọc mã số ID là 410623.'
        },
        {
          id: 'l1_q3',
          number: 3,
          skill: 'Listening',
          question: 'Telephone number: (3) _______',
          placeholder: 'Điền số điện thoại...',
          primaryAnswer: '0779435354',
          acceptedAnswers: ['0779435354', '0779 435 354', '0779 435354', '0779-435-354'],
          evidence: "Daniel: 'Yes, that's 0779 435 354.' Rosemary: '453 354?' Daniel: 'No, 435 354.'",
          explanation:
            'Bẫy tự sửa lỗi: Daniel đọc số điện thoại là 0779 435 354. Rosemary nhẩm lại nhầm thành 453 354 ("453 354?") nhưng Daniel đính chính ngay ("No, 435 354"). Số đúng là 0779435354.'
        },
        {
          id: 'l1_q4',
          number: 4,
          skill: 'Listening',
          question: 'Course attending: (4) _______',
          placeholder: 'Điền tên khóa học...',
          primaryAnswer: 'Art History',
          acceptedAnswers: ['Art History', 'art history'],
          evidence: "Rosemary: 'What course are you doing?' Daniel: 'I've enrolled to do Art History.'",
          explanation:
            'Khi Rosemary hỏi khóa học mùa hè mà bạn theo học ("What course are you doing?"), Daniel cho biết mình đã đăng ký khóa Lịch sử Nghệ thuật ("Art History").'
        },
        {
          id: 'l1_q5',
          number: 5,
          skill: 'Listening',
          question: 'Start date: (5) _______',
          placeholder: 'Điền ngày bắt đầu...',
          primaryAnswer: '4 August',
          acceptedAnswers: [
            '4 August',
            '4th August',
            'August 4',
            'August 4th',
            '4th of August',
            '04/08',
            '4/8'
          ],
          evidence: "Rosemary: 'And which start date have you selected? The 1st of July?' Daniel: 'No, the later one. Um...' Rosemary: 'The 4th of August.' Daniel: 'That's it.'",
          explanation:
            'Bẫy gây nhiễu: Rosemary hỏi có phải ngày 1/7 ("The 1st of July?") không, nhưng Daniel phủ nhận ("No, the later one") và xác nhận ngày muộn hơn là mùng 4 tháng 8 ("That\'s it"). Theo giới hạn NO MORE THAN TWO WORDS AND/OR A NUMBER, viết gọn là "4 August" hoặc "4th August".'
        },
        {
          id: 'l1_q6',
          number: 6,
          skill: 'Listening',
          question: 'Accommodation type: (6) _______',
          placeholder: 'Điền loại hình chỗ ở...',
          primaryAnswer: 'self-catering',
          acceptedAnswers: ['self-catering', 'self catering'],
          evidence: "Rosemary: 'Was it full board, half board, bed and breakfast or self-catering?' Daniel: 'Self-catering, please.'",
          explanation:
            'Rosemary liệt kê 4 gói dịch vụ lưu trú (full board, half board, bed and breakfast, self-catering) và Daniel chọn loại tự phục vụ ăn uống ("self-catering").'
        },
        {
          id: 'l1_q7',
          number: 7,
          skill: 'Listening',
          question: 'Room type: (7) _______',
          placeholder: 'Điền loại phòng...',
          primaryAnswer: 'single',
          acceptedAnswers: ['single', 'single room', 'a single', 'a single room'],
          evidence: "Daniel: 'I see. No, I don't want to share. Let's say single.'",
          explanation:
            'Bẫy gây nhiễu: Rosemary nói phòng ở ghép ("shared room") rẻ hơn nhiều, nhưng Daniel khẳng định không muốn ở ghép ("No, I don\'t want to share") và chọn phòng đơn ("single" / "single room").'
        },
        {
          id: 'l1_q8',
          number: 8,
          skill: 'Listening',
          question: 'Type of bathroom: (8) _______',
          placeholder: 'Điền loại phòng tắm...',
          primaryAnswer: 'private',
          acceptedAnswers: ['private', 'private bathroom', 'a private', 'a private bathroom'],
          evidence: "Rosemary: 'So shall I put private? ...' Daniel: 'Yes, okay. Let's do that.'",
          explanation:
            'Rosemary gợi ý có thể trả thêm tiền để có phòng tắm riêng ("private bathroom") và hỏi xác nhận điền "private", Daniel đồng ý ngay ("Yes, okay. Let\'s do that").'
        },
        {
          id: 'l1_q9',
          number: 9,
          skill: 'Listening',
          question: 'Vehicle: (9) _______',
          placeholder: 'Điền loại phương tiện...',
          primaryAnswer: 'car',
          acceptedAnswers: ['car', 'a car'],
          evidence: "Rosemary: 'I need to put here the type of vehicle, just whether it's a bicycle, a motorbike, or a car, you know.' Daniel: 'Yes, it's for a car.'",
          explanation:
            'Daniel cần đăng ký chỗ đỗ xe và nói rõ phương tiện của mình là ô tô ("Yes, it\'s for a car"), loại trừ xe đạp và xe máy.'
        },
        {
          id: 'l1_q10',
          number: 10,
          skill: 'Listening',
          question: 'Amount of deposit: £ (10) _______',
          placeholder: 'Điền số tiền cọc...',
          primaryAnswer: '100',
          acceptedAnswers: ['100', '£100', '100 pounds', 'one hundred'],
          evidence: "Rosemary: 'Did you want to pay £50 or £100 as your initial deposit?' Daniel: 'Oh, 100, please.'",
          explanation:
            'Rosemary hỏi Daniel muốn đặt cọc ban đầu £50 hay £100, và Daniel chọn mức £100 ("100, please"). Do ký hiệu £ đã in sẵn trước ô trống, ta điền "100".'
        }
      ]
    },

    // =========================================================================
    // STAGE 1 — LISTENING PART 2 (QUESTIONS 11–20)
    // =========================================================================
    {
      id: 'l_p2',
      skill: 'Listening',
      number: 2,
      title: 'Part 2: Guide for Peak District (Questions 11–20)',
      shortTitle: 'Part 2 (Q11–20)',
      hasAudio: true,
      audioSrc: '/audio/practice/pre_ielts_test_1/part2.mp3',
      trackLabel: 'Listening Part 2',
      wordLimit: 'NO MORE THAN THREE WORDS (AND/OR A NUMBER)',
      maxWords: 3,
      instruction:
        'Questions 11–15: Complete the notes below using NO MORE THAN THREE WORDS. Questions 16–20: Complete the notes below using NO MORE THAN THREE WORDS AND/OR A NUMBER.',
      noteSections: [
        {
          id: 'sec_l2_table',
          title: 'Questions 11–15: Guide for Peak District',
          instruction: 'Write NO MORE THAN THREE WORDS for each answer.',
          wordLimit: 'NO MORE THAN THREE WORDS',
          type: 'table',
          rows: [
            { label: "Peak District's location: five miles from Sheffield", questionId: 'l2_q11' },
            { label: 'Main attractions: Bakewell Town is known for local food:', questionId: 'l2_q12' },
            { label: 'Chatsworth House has formal gardens and', questionId: 'l2_q13' },
            { label: 'The heart of Peak District is the Peak District', questionId: 'l2_q14' },
            { label: 'The most famous cavern in Castleton is called', questionId: 'l2_q15' }
          ]
        },
        {
          id: 'sec_l2_bullets',
          title: 'Questions 16–20: Visitor Information Notes',
          instruction: 'Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          type: 'bullets',
          items: [
            { before: '', questionId: 'l2_q16', after: 'must be accompanied by an adult on walking and cycling.' },
            { before: 'Tourists can pick', questionId: 'l2_q17', after: 'in some specialist shops.' },
            { before: "Chatsworth's art collection has", questionId: 'l2_q18', after: "years' history." },
            { before: 'Eyam village is also called', questionId: 'l2_q19', after: '' },
            { before: 'Eyam Hall has', questionId: 'l2_q20', after: 'workshops.' }
          ]
        }
      ],
      transcript: LISTENING_PART_2_TRANSCRIPT,
      questions: [
        {
          id: 'l2_q11',
          number: 11,
          skill: 'Listening',
          question: "Peak District's location: five miles from Sheffield (11) _______",
          placeholder: 'Điền tối đa 3 từ...',
          primaryAnswer: 'city centre',
          acceptedAnswers: ['city centre', 'city center', 'the city centre', 'the city center'],
          evidence: 'It is just five miles from the Sheffield city centre.',
          explanation:
            'Ở đầu bài thuyết trình, diễn giả nêu rõ vị trí của Peak District chỉ cách trung tâm thành phố Sheffield 5 dặm ("five miles from the Sheffield city centre"). Chấp nhận cả cách viết Anh-Anh "city centre" và Anh-Mỹ "city center".'
        },
        {
          id: 'l2_q12',
          number: 12,
          skill: 'Listening',
          question: 'Bakewell Town is known for local food: (12) _______',
          placeholder: 'Điền tối đa 3 từ...',
          primaryAnswer: 'Bakewell pudding',
          acceptedAnswers: ['Bakewell pudding', 'pudding', 'the Bakewell pudding', 'famous Bakewell pudding'],
          evidence:
            "The first place I'd like to introduce you to is Bakewell. This beautiful little town is renowned for a certain local delicacy: the famous Bakewell pudding.",
          explanation:
            'Cụm "is renowned for a certain local delicacy" tương ứng với "is known for local food". Món đặc sản trứ danh của thị trấn Bakewell là "Bakewell pudding".'
        },
        {
          id: 'l2_q13',
          number: 13,
          skill: 'Listening',
          question: 'Chatsworth House has formal gardens and (13) _______',
          placeholder: 'Điền tối đa 3 từ...',
          primaryAnswer: 'fountains and maze',
          acceptedAnswers: ['fountains and maze', 'fountains, maze', 'fountains & maze', 'a maze and fountains'],
          evidence: 'The magnificent grounds alone, with their formal gardens, fountains and maze, are worth a visit.',
          explanation:
            'Diễn giả mô tả khuôn viên của Chatsworth House gồm vườn cảnh quy củ ("formal gardens"), đài phun nước ("fountains") và mê cung ("maze"). Phần còn thiếu sau "formal gardens and" là "fountains and maze".'
        },
        {
          id: 'l2_q14',
          number: 14,
          skill: 'Listening',
          question: 'The heart of Peak District is the Peak District (14) _______',
          placeholder: 'Điền tối đa 3 từ...',
          primaryAnswer: 'National Park',
          acceptedAnswers: ['National Park', 'national park'],
          evidence:
            "At the heart of the Peak District lies the Peak District National Park, the first of Britain's national parks, established in 1951...",
          explanation:
            'Ở trung tâm ("At the heart of") vùng Peak District là Vườn Quốc gia Peak District ("Peak District National Park"). Từ cần điền là "National Park".'
        },
        {
          id: 'l2_q15',
          number: 15,
          skill: 'Listening',
          question: 'The most famous cavern in Castleton is called (15) _______',
          placeholder: 'Điền tối đa 3 từ...',
          primaryAnswer: 'Blue John Cavern',
          acceptedAnswers: ['Blue John Cavern', 'Blue John', 'blue john cavern', 'blue john'],
          evidence:
            'Castleton has some of the greatest show caverns in Europe and the only surviving Norman keep in Derbyshire. The most famous cavern is Blue John Cavern.',
          explanation:
            'Hang động nổi tiếng nhất tại Castleton là "Blue John Cavern" — nơi lưu giữ 8 trong 14 biến thể của loại đá quý Blue John.'
        },
        {
          id: 'l2_q16',
          number: 16,
          skill: 'Listening',
          question: '(16) _______ must be accompanied by an adult on walking and cycling.',
          placeholder: 'Điền tối đa 3 từ...',
          primaryAnswer: 'All children',
          acceptedAnswers: ['All children', 'all children', 'children', 'Children'],
          evidence:
            'Further south, the craggy gritstone edges and limestone valleys of the Derbyshire Dales offer endless opportunities for walking and cycling. Please be aware that all children must be accompanied by an adult.',
          explanation:
            'Diễn giả nhắc nhở du khách tham gia đi bộ và đạp xe tại Derbyshire Dales rằng mọi trẻ em đều phải có người lớn đi kèm ("all children must be accompanied by an adult").'
        },
        {
          id: 'l2_q17',
          number: 17,
          skill: 'Listening',
          question: 'Tourists can pick (17) _______ in some specialist shops.',
          placeholder: 'Điền tối đa 3 từ...',
          primaryAnswer: 'up wonderful souvenirs',
          acceptedAnswers: [
            'up wonderful souvenirs',
            'wonderful souvenirs',
            'up some souvenirs',
            'some wonderful souvenirs',
            'up souvenirs',
            'souvenirs',
            'some souvenirs'
          ],
          evidence:
            'There, many charming villages and larger market towns are famous for specialist shops... You could pick up some wonderful souvenirs for your friends.',
          explanation:
            'Trong các cửa hàng đặc sản/chuyên biệt, du khách có thể chọn mua những món quà lưu niệm tuyệt đẹp cho bạn bè ("pick up some wonderful souvenirs"). Với giới hạn tối đa 3 từ, có thể điền "up wonderful souvenirs", "wonderful souvenirs" hoặc "souvenirs".'
        },
        {
          id: 'l2_q18',
          number: 18,
          skill: 'Listening',
          question: "Chatsworth's art collection has (18) _______ years' history.",
          placeholder: 'Điền con số...',
          primaryAnswer: '4,000',
          acceptedAnswers: ['4,000', '4000', 'four thousand'],
          evidence:
            'Chatsworth is home to a private art collection which represents 4,000 years of European culture and craftsmanship, from Ancient Greece to modern works by British artists.',
          explanation:
            'Bộ sưu tập nghệ thuật tư nhân tại dinh thự Chatsworth đại diện cho lịch sử 4.000 năm văn hóa và thủ công mỹ nghệ châu Âu ("represents 4,000 years"). Đáp án là "4,000" (hoặc "4000").'
        },
        {
          id: 'l2_q19',
          number: 19,
          skill: 'Listening',
          question: 'Eyam village is also called (19) _______',
          placeholder: 'Điền tên gọi...',
          primaryAnswer: 'Plague Village',
          acceptedAnswers: ['Plague Village', 'the Plague Village', 'famous Plague Village', 'plague village'],
          evidence:
            'The village decided to quarantine itself, but a third of the villagers died. That is known as the famous "Plague Village".',
          explanation:
            'Sau bi kịch dịch hạch năm 1665 khiến một phần ba dân số qua đời khi tự phong tỏa cách ly, ngôi làng Eyam còn được biết đến với tên gọi "Plague Village" (Làng Dịch hạch).'
        },
        {
          id: 'l2_q20',
          number: 20,
          skill: 'Listening',
          question: 'Eyam Hall has (20) _______ workshops.',
          placeholder: 'Điền 1 từ...',
          primaryAnswer: 'craft',
          acceptedAnswers: ['craft', 'some craft'],
          evidence:
            'Eyam Hall is a small but charming 17th-century manor house with a café and craft workshops in the centre of Eyam.',
          explanation:
            'Eyam Hall là ngôi nhà cổ thế kỷ 17 có quán cà phê và các xưởng thủ công mỹ nghệ ("craft workshops") ở trung tâm làng Eyam. Từ cần điền là "craft".'
        }
      ]
    },

    // =========================================================================
    // STAGE 2 — READING PASSAGE 1: THE IMPACT OF THE POTATO (QUESTIONS 1–13)
    // =========================================================================
    {
      id: 'r_p1',
      skill: 'Reading',
      number: 1,
      title: 'THE IMPACT OF THE POTATO',
      subtitle: 'Jeff Chapman relates the story of history the most important vegetable',
      shortTitle: 'Reading: The Impact of the Potato',
      wordLimit: 'TRUE / FALSE / NOT GIVEN & NO MORE THAN THREE WORDS',
      maxWords: 3,
      instruction:
        'Read the passage "THE IMPACT OF THE POTATO" carefully and answer Questions 1–13.',
      content: `THE IMPACT OF THE POTATO

Jeff Chapman relates the story of history the most important vegetable

A
The potato was first cultivated in South America between three and seven thousand years ago, though scientists believe they may have grown wild in the region as long as 13,000 years ago. The genetic patterns of potato distribution indicate that the potato probably originated in the mountainous west – central region of the continent.

B
Early Spanish chroniclers who misused the Indian word batata (sweet potato) as the name for the potato noted the importance of the tuber to the Incan Empire. The Incas had learned to preserve the potato for storage by dehydrating and mashing potatoes into a substance called Chuchu that could be stored in a room for up to 10 years, providing excellent insurance against possible crop failures. As well as using the food as a staple crop, the Incas thought potatoes made childbirth easier and used it to treat injuries.

C
The Spanish conquistadors first encountered the potato when they arrived in Peru in 1532 in search of gold, and noted Inca miners eating chuchu. At the time the Spaniards failed to realize that the potato represented a far more important treasure than either silver or gold, but they did gradually begin to use potatoes as basic rations abroad on their ships. After the arrival of the potato in Spain in 1570, a few Spanish farmers began to cultivate them on a small scale, mostly as food for livestock.

D
Throughout Europe, potatoes were regarded with suspicion, distaste and fear. Generally considered to be unfit for human consumption, they were used only as animal fodder and sustenance for the starving. In northern Europe, potatoes were primarily grown in botanical gardens as an exotic novelty. Even peasants refused to eat from a plant that produced ugly, mishappened tubers and that had come from a heathen civilization. Some felt that the potato plant's resemblance to plants in the nightshade family hinted that it was the creation of witches or devils.

E
In meat – loving England, farmers and urban workers regarded potatoes with extreme distaste. In 1662, the Royal Society recommended the cultivation of the tuber to the English government and the nation, but this recommendation had little impact. Potatoes did not become a staple until, during the food shortages associated with the Revolutionary Wars the English government began to officially encourage potato cultivation. In 1795, the Broad of Agriculture issued a pamphlet entitled "Hints Respecting the Culture and Use of Potatoes"; this was followed shortly by pro – potato editorials and potato recipes in The Times. Gradually, the lower classes began to follow the lead of the upper classes.

F
A similar pattern emerged across the English Channel in the Netherlands, Belgium and France. While the potato slowly gained ground in eastern France (where it was often the only crop remaining after marauding soldiers plundered wheat fields and vineyards), it did not achieve widespread acceptance until the late 1700s. The peasants remained suspicious, in spite of a 1771 paper from the Facult de Paris testifying that the potato was not harmful but beneficial. The people began to overcome their distaste when the plant received the royal seal of approval: Louis XVI began to sport a potato flower in his buttonhole, and Marie – Antoinette wore the purple potato blossom in her hair.

G
Frederick the Great of Prussia saw the potato's potential to help feed his nation and lower the price of bread, but faced the challenge of overcoming the people's prejudice against the plant. When he issued a 1774 order for his subjects to grow potatoes as protection against famine, the town of Kolberg replied: "The things have neither smell nor taste, not even the dogs will eat them, so what use are they to us?" Trying a less direct approach to encourage his subjects to begin planting potatoes, Frederick used a bit of reverse psychology: he planted a royal field of potato plants and stationed a heavy guard to protect this field from thieves. Nearby peasants naturally assumed that anything worth guarding was worth stealing, and so snuck into the field and snatched the plants for their home gardens. Of course, this was entirely in line with Frederick's wishes.

H
Historians debate whether the potato was primarily a cause or an effect of the huge population boom in industrial – era England and Wales. Prior to 1800, the English diet had consisted primarily of meat, supplemented by bread, butter and cheese. Few vegetables were consumed, most vegetables being regarded as nutritionally worthless and potentially harmful. This view began to change gradually in the late 1700s. The Industrial Revolution was drawing an ever increasing percentage of the populace into crowded cities, where only the richest could afford homes with ovens or coal storage rooms, and people were working 12 – 16 hour days which left them with little time or energy to prepare food. High yielding, easily prepared potato crops were the obvious solution to England's food problems.

I
Whereas most of their neighbors regarded the potato with suspicion and had to be persuaded to use it by the upper class, the Irish peasantry embraced the tuber more passionately than anyone since the Incas. The potato was well suited to the Irish soil and climate, and its high yield suited the most important concern of most Irish farmers: to feed their families.

J
The most dramatic example of the potato's potential to alter population patterns occurred in Ireland, where the potato had become a staple by 1800. The Irish population doubled to eight million between 1780 and 1841, this without any significant expansion of industry or reform of agricultural techniques beyond the widespread cultivation of the potato. Though Irish landholding practices were primitive in comparison with those of England, the potato's high yields allowed even the poorest farmers to produce more healthy food than they needed with scarcely any investment or hard labor. Even children could easily plant, harvest and cook potatoes, which of course required no threshing, curing or grinding. The abundance provided by potatoes greatly decreases infant mortality and encourages early marriage.`,
      questions: [
        // Questions 1–5: TRUE / FALSE / NOT GIVEN
        {
          id: 'r1_q1',
          number: 1,
          skill: 'Reading',
          sectionId: 'r_sec1',
          sectionTitle: 'Questions 1–5: TRUE / FALSE / NOT GIVEN',
          sectionInstruction:
            'Do the following statements agree with the information given in the Reading Passage? Choose TRUE, FALSE, or NOT GIVEN.',
          wordLimit: 'TRUE / FALSE / NOT GIVEN',
          maxWords: 2,
          isSectionStart: true,
          question: 'The early Spanish called potato as the Incan name "Chuchu".',
          options: [
            { letter: 'TRUE', text: 'TRUE (Đúng với thông tin trong bài đọc)' },
            { letter: 'FALSE', text: 'FALSE (Trái ngược với thông tin trong bài đọc)' },
            { letter: 'NOT GIVEN', text: 'NOT GIVEN (Không có thông tin trong bài đọc)' }
          ],
          primaryAnswer: 'FALSE',
          acceptedAnswers: ['FALSE', 'false', 'F'],
          evidence:
            'Early Spanish chroniclers who misused the Indian word batata (sweet potato) as the name for the potato noted the importance of the tuber to the Incan Empire. The Incas had learned to preserve the potato for storage by dehydrating and mashing potatoes into a substance called Chuchu that could be stored in a room for up to 10 years, providing excellent insurance against possible crop failures.',
          explanation:
            'Đoạn B, hai câu đầu tiên cho thấy người Tây Ban Nha ban đầu đã dùng nhầm từ "batata" (vốn có nghĩa là khoai lang) để gọi khoai tây ("misused the Indian word batata (sweet potato) as the name for the potato"), còn "Chuchu" là tên gọi của thành phẩm khoai tây sấy khô và nghiền nát do người Inca chế biến để dự trữ. Thông tin trong câu hỏi mâu thuẫn với bài đọc nên đáp án là FALSE.'
        },
        {
          id: 'r1_q2',
          number: 2,
          skill: 'Reading',
          sectionId: 'r_sec1',
          wordLimit: 'TRUE / FALSE / NOT GIVEN',
          maxWords: 2,
          question: 'The purposes of Spanish coming to Peru were to find out potatoes.',
          options: [
            { letter: 'TRUE', text: 'TRUE (Đúng với thông tin trong bài đọc)' },
            { letter: 'FALSE', text: 'FALSE (Trái ngược với thông tin trong bài đọc)' },
            { letter: 'NOT GIVEN', text: 'NOT GIVEN (Không có thông tin trong bài đọc)' }
          ],
          primaryAnswer: 'FALSE',
          acceptedAnswers: ['FALSE', 'false', 'F'],
          evidence:
            'The Spanish conquistadors first encountered the potato when they arrived in Peru in 1532 in search of gold, and noted Inca miners eating chuchu.',
          explanation:
            'Đoạn C, câu mở đầu khẳng định mục đích những người chinh phạt Tây Ban Nha tới Peru năm 1532 là để tìm vàng ("arrived in Peru in 1532 in search of gold"), chứ không phải để tìm khoai tây (họ chỉ tình cờ bắt gặp loại cây này khi đến đây). Thông tin trái ngược với bài đọc nên đáp án là FALSE.'
        },
        {
          id: 'r1_q3',
          number: 3,
          skill: 'Reading',
          sectionId: 'r_sec1',
          wordLimit: 'TRUE / FALSE / NOT GIVEN',
          maxWords: 2,
          question: 'The Spanish believed that the potato has the same nutrients as other vegetables.',
          options: [
            { letter: 'TRUE', text: 'TRUE (Đúng với thông tin trong bài đọc)' },
            { letter: 'FALSE', text: 'FALSE (Trái ngược với thông tin trong bài đọc)' },
            { letter: 'NOT GIVEN', text: 'NOT GIVEN (Không có thông tin trong bài đọc)' }
          ],
          primaryAnswer: 'NOT GIVEN',
          acceptedAnswers: ['NOT GIVEN', 'not given', 'NG'],
          evidence:
            'At the time the Spaniards failed to realize that the potato represented a far more important treasure than either silver or gold, but they did gradually begin to use potatoes as basic rations abroad on their ships. After the arrival of the potato in Spain in 1570, a few Spanish farmers began to cultivate them on a small scale, mostly as food for livestock.',
          explanation:
            'Đoạn C có đề cập rằng người Tây Ban Nha ban đầu không nhận ra giá trị to lớn của khoai tây, sau đó dùng làm lương thực trên tàu và thức ăn gia súc; còn đoạn H nói về quan điểm của người Anh trước năm 1800 coi các loại rau nói chung là vô giá trị dinh dưỡng. Tuy nhiên, bài đọc hoàn toàn không cung cấp thông tin về việc người Tây Ban Nha có tin khoai tây chứa cùng loại dưỡng chất với các loại rau khác hay không. Do đó đáp án là NOT GIVEN.'
        },
        {
          id: 'r1_q4',
          number: 4,
          skill: 'Reading',
          sectionId: 'r_sec1',
          wordLimit: 'TRUE / FALSE / NOT GIVEN',
          maxWords: 2,
          question: 'Peasants at that time did not like to eat potatoes because they were ugly.',
          options: [
            { letter: 'TRUE', text: 'TRUE (Đúng với thông tin trong bài đọc)' },
            { letter: 'FALSE', text: 'FALSE (Trái ngược với thông tin trong bài đọc)' },
            { letter: 'NOT GIVEN', text: 'NOT GIVEN (Không có thông tin trong bài đọc)' }
          ],
          primaryAnswer: 'TRUE',
          acceptedAnswers: ['TRUE', 'true', 'T'],
          evidence:
            'Even peasants refused to eat from a plant that produced ugly, mishappened tubers and that had come from a heathen civilization.',
          explanation:
            'Đoạn D, câu thứ tư nêu rõ ngay cả tầng lớp nông dân lúc bấy giờ cũng từ chối ăn thứ cây tạo ra những củ xấu xí, méo mó ("refused to eat from a plant that produced ugly, mishappened tubers" = "did not like to eat potatoes because they were ugly"). Thông tin khớp với bài đọc nên đáp án là TRUE.'
        },
        {
          id: 'r1_q5',
          number: 5,
          skill: 'Reading',
          sectionId: 'r_sec1',
          wordLimit: 'TRUE / FALSE / NOT GIVEN',
          maxWords: 2,
          question: 'The popularity of potatoes in the UK was due to food shortages during the war.',
          options: [
            { letter: 'TRUE', text: 'TRUE (Đúng với thông tin trong bài đọc)' },
            { letter: 'FALSE', text: 'FALSE (Trái ngược với thông tin trong bài đọc)' },
            { letter: 'NOT GIVEN', text: 'NOT GIVEN (Không có thông tin trong bài đọc)' }
          ],
          primaryAnswer: 'TRUE',
          acceptedAnswers: ['TRUE', 'true', 'T'],
          evidence:
            'Potatoes did not become a staple until, during the food shortages associated with the Revolutionary Wars the English government began to officially encourage potato cultivation.',
          explanation:
            'Đoạn E, câu thứ ba cho biết ở Anh ("the UK" / "England"), khoai tây chỉ trở thành thực phẩm chủ yếu và phổ biến khi chính phủ chính thức khuyến khích trồng trọt trong nạn thiếu lương thực gắn liền với các cuộc Chiến tranh Cách mạng ("during the food shortages associated with the Revolutionary Wars" = "due to food shortages during the war"). Thông tin khớp hoàn toàn nên đáp án là TRUE.'
        },

        // Questions 6–13: Short-answer Questions (NO MORE THAN THREE WORDS)
        {
          id: 'r1_q6',
          number: 6,
          skill: 'Reading',
          sectionId: 'r_sec2',
          sectionTitle: 'Questions 6–13: Short-answer Questions',
          sectionInstruction:
            'Answer the questions below with NO MORE THAN THREE WORDS from the text for each answer.',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          isSectionStart: true,
          question: 'What did the King Louis XVI put in his buttonhole?',
          placeholder: 'Điền tối đa 3 từ từ bài đọc...',
          primaryAnswer: 'a potato flower',
          acceptedAnswers: ['a potato flower', 'potato flower'],
          evidence:
            'Louis XVI began to sport a potato flower in his buttonhole, and Marie – Antoinette wore the purple potato blossom in her hair.',
          explanation:
            'Đoạn F, câu cuối cùng nêu rõ Vua Louis XVI bắt đầu cài một bông hoa khoai tây trên khuy áo ("sport a potato flower in his buttonhole"). Đáp án nguyên văn tối đa 3 từ là "a potato flower" (hoặc "potato flower").'
        },
        {
          id: 'r1_q7',
          number: 7,
          skill: 'Reading',
          sectionId: 'r_sec2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What did Frederick have to handle from ordinary people?',
          placeholder: 'Điền tối đa 3 từ từ bài đọc...',
          primaryAnswer: "people's prejudice",
          acceptedAnswers: [
            "people's prejudice",
            "the people's prejudice",
            'prejudice',
            'peoples prejudice',
            'the peoples prejudice'
          ],
          evidence:
            "Frederick the Great of Prussia saw the potato's potential to help feed his nation and lower the price of bread, but faced the challenge of overcoming the people's prejudice against the plant.",
          explanation:
            'Đoạn G, câu đầu tiên cho biết Vua Frederick Đại đế phải đối mặt với thử thách vượt qua định kiến của người dân đối với cây khoai tây ("faced the challenge of overcoming the people\'s prejudice" = "handle from ordinary people"). Đáp án là "people\'s prejudice" (hoặc "prejudice").'
        },
        {
          id: 'r1_q8',
          number: 8,
          skill: 'Reading',
          sectionId: 'r_sec2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What did the King of Prussia adopt to make people accept potatoes?',
          placeholder: 'Điền tối đa 3 từ từ bài đọc...',
          primaryAnswer: 'reverse psychology',
          acceptedAnswers: ['reverse psychology', 'less direct approach'],
          evidence:
            'Trying a less direct approach to encourage his subjects to begin planting potatoes, Frederick used a bit of reverse psychology: he planted a royal field of potato plants and stationed a heavy guard to protect this field from thieves.',
          explanation:
            'Đoạn G, câu thứ ba giải thích Vua nước Phổ (Frederick Đại đế) đã áp dụng chiến thuật tâm lý học ngược ("used a bit of reverse psychology" = "adopt") bằng cách cho canh gác nghiêm ngặt ruộng khoai tây hoàng gia để người dân tự tò mò trộm về trồng.'
        },
        {
          id: 'r1_q9',
          number: 9,
          skill: 'Reading',
          sectionId: 'r_sec2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'Before 1800, what did the English people prefer eating with bread, butter and cheese?',
          placeholder: 'Điền tối đa 3 từ từ bài đọc...',
          primaryAnswer: 'meat',
          acceptedAnswers: ['meat', 'primarily meat'],
          evidence:
            'Prior to 1800, the English diet had consisted primarily of meat, supplemented by bread, butter and cheese.',
          explanation:
            'Đoạn H, câu thứ hai nêu rõ trước năm 1800 ("Prior to 1800" = "Before 1800"), chế độ ăn của người Anh chủ yếu là thịt, ăn kèm với bánh mì, bơ và phô mai ("consisted primarily of meat, supplemented by bread, butter and cheese"). Đáp án là "meat".'
        },
        {
          id: 'r1_q10',
          number: 10,
          skill: 'Reading',
          sectionId: 'r_sec2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What was the obvious way to deal with English food problems?',
          placeholder: 'Điền tối đa 3 từ từ bài đọc...',
          primaryAnswer: 'potato crops',
          acceptedAnswers: ['potato crops', 'potato', 'potatoes', 'prepared potato crops'],
          evidence:
            "High yielding, easily prepared potato crops were the obvious solution to England's food problems.",
          explanation:
            'Đoạn H, câu cuối cùng khẳng định những vụ mùa khoai tây năng suất cao, dễ chế biến chính là giải pháp hiển nhiên cho vấn đề lương thực của nước Anh ("potato crops were the obvious solution to England\'s food problems" = "obvious way to deal with English food problems"). Trong giới hạn tối đa 3 từ, cụm danh từ chính xác từ bài đọc là "potato crops" (cũng chấp nhận "potato" / "potatoes").'
        },
        {
          id: 'r1_q11',
          number: 11,
          skill: 'Reading',
          sectionId: 'r_sec2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What two factors of the Irish suited potatoes well?',
          placeholder: 'Điền tối đa 3 từ từ bài đọc...',
          primaryAnswer: 'soil and climate',
          acceptedAnswers: ['soil and climate', 'climate and soil', 'soil, climate'],
          evidence:
            'The potato was well suited to the Irish soil and climate, and its high yield suited the most important concern of most Irish farmers: to feed their families.',
          explanation:
            'Đoạn I, câu thứ hai chỉ rõ hai yếu tố tự nhiên của Ireland rất hợp với khoai tây là đất đai và khí hậu ("well suited to the Irish soil and climate"). Cụm từ vừa đủ 3 từ là "soil and climate".'
        },
        {
          id: 'r1_q12',
          number: 12,
          skill: 'Reading',
          sectionId: 'r_sec2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'Between 1780 and 1841, what made the Irish population doubled to eight million?',
          placeholder: 'Điền tối đa 3 từ từ bài đọc...',
          primaryAnswer: 'widespread cultivation',
          acceptedAnswers: [
            'widespread cultivation',
            'widespread potato cultivation',
            'potato cultivation',
            'the potato',
            'potato',
            'potatoes',
            'cultivation of potato'
          ],
          evidence:
            'The Irish population doubled to eight million between 1780 and 1841, this without any significant expansion of industry or reform of agricultural techniques beyond the widespread cultivation of the potato.',
          explanation:
            'Đoạn J, câu thứ hai nêu rõ dân số Ireland tăng gấp đôi lên 8 triệu người từ năm 1780 đến 1841 mà không nhờ mở rộng công nghiệp hay cải cách nông nghiệp nào, ngoại trừ việc trồng trọt khoai tây trên diện rộng ("beyond the widespread cultivation of the potato"). Theo giới hạn tối đa 3 từ từ văn bản, đáp án là "widespread cultivation" (hoặc "the potato" / "potato").'
        },
        {
          id: 'r1_q13',
          number: 13,
          skill: 'Reading',
          sectionId: 'r_sec2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: "What did the potato's high yields help the poorest farmers to produce more without investment?",
          placeholder: 'Điền tối đa 3 từ từ bài đọc...',
          primaryAnswer: 'healthy food',
          acceptedAnswers: ['healthy food', 'food'],
          evidence:
            "Though Irish landholding practices were primitive in comparison with those of England, the potato's high yields allowed even the poorest farmers to produce more healthy food than they needed with scarcely any investment or hard labor.",
          explanation:
            'Đoạn J, câu thứ ba cho biết năng suất cao của khoai tây giúp ngay cả những nông dân nghèo nhất cũng có thể sản xuất ra nhiều thực phẩm lành mạnh hơn mức họ cần ("produce more healthy food than they needed") mà hầu như không cần vốn đầu tư hay lao động nặng nhọc. Đáp án là "healthy food".'
        }
      ]
    }
  ],

  // ===========================================================================
  // STAGE 3 — WRITING TASK 1
  // ===========================================================================
  writingTask: {
    id: 'writing_task_1',
    title: 'Exercise - Writing Task 1',
    duration: '30 minutes',
    prompt:
      'The maps below show a science park in 2008 and the same park today.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.',
    imageSrc: '/images/practice/pre-ielts-test-1-science-park.png',
    imageAlt: 'IELTS Writing Task 1: Science Park 2008 and Science Park Today',
    recommendedMinWords: 150
  }
};

// Flatten all objective questions across Listening & Reading for consistent grading and lookup
PRE_IELTS_TEST_1_PRACTICE_DETAIL.questions = PRE_IELTS_TEST_1_PRACTICE_DETAIL.passages.flatMap(
  (p) => p.questions || []
);
