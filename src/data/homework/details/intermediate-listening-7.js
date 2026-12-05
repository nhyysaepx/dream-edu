// IELTS Intermediate Listening 7: Norchester Science Festival & Arts Association
// Detail data for homework assignment intermediate-listening-7

export const INTERMEDIATE_LISTENING_7_DETAIL = {
  id: 'intermediate-listening-7',
  title: 'HOMEWORK - Listening 7: Science Festival & Arts Funding',
  level: 'IELTS Intermediate',
  levelId: 'ielts-foundation',
  session: 'Buổi 7 - IELTS Intermediate Listening',
  skill: 'Listening',
  vocabId: 'intermediate-listening-7',
  vocabLabel: 'Học 30 từ vựng Listening & Speaking 7',
  description:
    'Trọn bộ bài tập về nhà Listening 7 gồm 20 câu hỏi chia làm 4 phần nghe: Exercise 1 (Audio 2.8 - Norchester Science Festival), Exercise 2 (Audio 2.9 - Festival Events Matching), Exercise 3a (Audio 2.14 - Section 3: Arts Association Funding) và Exercise 3b (Audio 2.15 - Section 3: Art and Society Reading List).',
  totalQuestions: 20,
  duration: '35 - 45 phút',
  passages: [
    {
      id: 'p1',
      number: 1,
      title: 'Exercise 1: Norchester Science Festival (Questions 1–5)',
      shortTitle: 'Ex 1: Audio 2.8 (Q1–5)',
      audioSrc: '/audio/homework/intermediate/listening_7/track_2_8.mp3',
      trackLabel: 'Audio 2.8',
      instruction: 'Questions 1–5. Choose the correct letter A, B or C.',
      questions: [
        {
          id: 'p1_q1',
          number: 1,
          type: 'choice',
          sectionId: 'sec1',
          question: '1. What will the head of science probably do?',
          placeholder: 'Chọn A, B hoặc C...',
          options: [
            { letter: 'A', text: 'arrange the visit to the festival' },
            { letter: 'B', text: 'confirm the school placements' },
            { letter: 'C', text: 'provide information about the festival' }
          ],
          acceptedAnswers: ['C', 'c', 'provide information about the festival', 'C. provide information about the festival'],
          primaryAnswer: 'C',
          evidence:
            "Of course, the heads of science at your schools will be aware of the festival, and should have all the details of it... They'll give you the documents you need.",
          explanation:
            'Người nói cho biết trưởng bộ môn Khoa học tại các trường nắm rõ thông tin chi tiết về lễ hội và sẽ cung cấp các tài liệu cần thiết ("give you the documents you need" = "provide information about the festival"). Phương án A sai vì chính các giáo sinh ("you") mới là người tổ chức chính; B sai vì việc xác nhận nơi thực tập đã được gửi trước đó rồi.'
        },
        {
          id: 'p1_q2',
          number: 2,
          type: 'choice',
          sectionId: 'sec1',
          question: '2. The student teachers should arrange visits that last',
          placeholder: 'Chọn A, B hoặc C...',
          options: [
            { letter: 'A', text: 'one or two days.' },
            { letter: 'B', text: 'two or three days.' },
            { letter: 'C', text: 'all three days.' }
          ],
          acceptedAnswers: ['A', 'a', 'one or two days', 'one or two days.', 'A. one or two days.'],
          primaryAnswer: 'A',
          evidence: 'We hope you will encourage your pupils to visit it on one or two days.',
          explanation:
            'Dù lễ hội kéo dài 3 ngày và có nhiều loại vé, diễn giả nói rõ mong muốn các giáo sinh khuyến khích học sinh tham dự trong 1 hoặc 2 ngày ("on one or two days").'
        },
        {
          id: 'p1_q3',
          number: 3,
          type: 'choice',
          sectionId: 'sec1',
          question: '3. The most important purpose of festival visits is to',
          placeholder: 'Chọn A, B hoặc C...',
          options: [
            { letter: 'A', text: 'get better exam grades.' },
            { letter: 'B', text: 'create enthusiasm for science.' },
            { letter: 'C', text: 'enable students to have fun.' }
          ],
          acceptedAnswers: ['B', 'b', 'create enthusiasm for science', 'create enthusiasm for science.', 'B. create enthusiasm for science.'],
          primaryAnswer: 'B',
          evidence:
            'But, most important of all, we hope you will use the festival to generate a lively interest in science that will last all year round',
          explanation:
            'Cụm nhấn mạnh "most important of all" đi kèm mục tiêu "generate a lively interest in science" (tạo niềm yêu thích/hứng thú sôi nổi với khoa học = "create enthusiasm for science"). Cải thiện điểm thi (A) và vui chơi (C) có được nhắc đến nhưng không phải mục đích quan trọng nhất.'
        },
        {
          id: 'p1_q4',
          number: 4,
          type: 'choice',
          sectionId: 'sec1',
          question: '4. The central features of our scientific age are',
          placeholder: 'Chọn A, B hoặc C...',
          options: [
            { letter: 'A', text: 'inventions and improvements.' },
            { letter: 'B', text: 'interesting and unusual events.' },
            { letter: 'C', text: 'interest and enthusiasm for science.' }
          ],
          acceptedAnswers: ['A', 'a', 'inventions and improvements', 'inventions and improvements.', 'A. inventions and improvements.'],
          primaryAnswer: 'A',
          evidence:
            'But now, we live in a truly scientific age, which means one where inventions and improvements are matters of routine, rather than occasional and unusual events.',
          explanation:
            'Kỷ nguyên khoa học thực sự được định nghĩa là thời đại mà các phát minh và cải tiến ("inventions and improvements") diễn ra thường xuyên như lẽ tất nhiên, thay vì là những sự kiện hiếm hoi.'
        },
        {
          id: 'p1_q5',
          number: 5,
          type: 'choice',
          sectionId: 'sec1',
          question: '5. What kind of specialists are teaching maths?',
          placeholder: 'Chọn A, B hoặc C...',
          options: [
            { letter: 'A', text: 'physicists' },
            { letter: 'B', text: 'biologists' },
            { letter: 'C', text: 'chemists' }
          ],
          acceptedAnswers: ['B', 'b', 'biologists', 'B. biologists'],
          primaryAnswer: 'B',
          evidence:
            'I know of several cases where maths is being taught by biologists, and chemistry is being taught by physicists.',
          explanation:
            'Diễn giả nêu ví dụ về tình trạng giáo viên dạy chéo môn: môn Toán đang được dạy bởi các nhà sinh học ("biologists"), còn môn Hóa học do các nhà vật lý ("physicists" - bẫy gây nhiễu cho A) giảng dạy.'
        }
      ],
      transcript: `Track 8 (Audio 2.8) Transcript:

Now, I think nearly all of you have received confirmation of your school placements for next term, and as part of your activities, we'll be asking you to take responsibility for promoting a school visit to the Norchester Science Festival.
Of course, the heads of science at your schools will be aware of the festival, and should have all the details of it. But all the heads of science at your schools will be looking to you to be the main organisers and motivators of a visit to the festival. They'll give you the documents you need.
We hope that you will motivate pupils at your schools to take an interest in the festival. It runs for three days. There are day tickets and special three-day tickets, and schools have the extra option of a two-day ticket. We hope you will encourage your pupils to visit it on one or two days.
But, most important of all, we hope you will use the festival to generate a lively interest in science that will last all year round, and provide the school with a lasting benefit. This will, with luck, lead to improved examination results in science subjects, and let's not forget, we hope your pupils will have a lot of fun too.
Needless to say, your performance in achieving these aims will count towards your final exam grade at the end of the year.

Now, let me just say a few words on why a science festival? Science is part of our everyday world in a way that is different now from before. Of course, we are used to having the benefit of scientific inventions. We are used to the aeroplane, the motor car, the space rocket and so on. But now, we live in a truly scientific age, which means one where inventions and improvements are matters of routine, rather than occasional and unusual events.
We have become a really scientific society. Yet, we find that we are failing to interest and enthuse the young in this. Fewer young people are choosing to study science at school after the age of 16, and even fewer at university. As a result, we have fewer teachers coming into schools to teach science. And many science teachers are not teaching their specialism. For example, I know of several cases where maths is being taught by biologists, and chemistry is being taught by physicists.
We urgently need another 3,000 science teachers in England, at least. That's why we look to you, the science teachers who are starting off your careers, to inject enthusiasm and wonder into the study of science. And we hope the Norchester Festival will help you to do this.`
    },
    {
      id: 'p2',
      number: 2,
      title: 'Exercise 2: Norchester Science Festival Events (Questions 6–10)',
      shortTitle: 'Ex 2: Audio 2.9 (Q6–10)',
      audioSrc: '/audio/homework/intermediate/listening_7/track_2_9.mp3',
      trackLabel: 'Audio 2.9',
      instruction:
        'Listen to the recording and answer the questions. Choose the correct letter A–E for each event (Questions 6–10).',
      wordBox: [
        'A. a show',
        'B. an event of local interest',
        'C. a technical demonstration',
        'D. an open discussion',
        'E. an interactive event'
      ],
      questions: [
        {
          id: 'p2_q6',
          number: 6,
          type: 'choice',
          sectionId: 'sec2',
          optionsLayout: 'grid-2',
          question: '6. Waterworld',
          placeholder: 'Chọn A–E...',
          options: [
            { letter: 'A', text: 'a show' },
            { letter: 'B', text: 'an event of local interest' },
            { letter: 'C', text: 'a technical demonstration' },
            { letter: 'D', text: 'an open discussion' },
            { letter: 'E', text: 'an interactive event' }
          ],
          acceptedAnswers: ['B', 'b', 'an event of local interest', 'B. an event of local interest'],
          primaryAnswer: 'B',
          evidence:
            'One event of special interest to people living in this area is called Waterworld. This is a clay model of the south-east of England',
          explanation:
            'Sự kiện Waterworld được giới thiệu là "of special interest to people living in this area" (thu hút sự quan tâm đặc biệt của cư dân địa phương = "an event of local interest"), sử dụng mô hình đất sét vùng Đông Nam nước Anh để minh họa mực nước biển dâng.'
        },
        {
          id: 'p2_q7',
          number: 7,
          type: 'choice',
          sectionId: 'sec2',
          optionsLayout: 'grid-2',
          question: '7. Transport 2050',
          placeholder: 'Chọn A–E...',
          options: [
            { letter: 'A', text: 'a show' },
            { letter: 'B', text: 'an event of local interest' },
            { letter: 'C', text: 'a technical demonstration' },
            { letter: 'D', text: 'an open discussion' },
            { letter: 'E', text: 'an interactive event' }
          ],
          acceptedAnswers: ['D', 'd', 'an open discussion', 'D. an open discussion'],
          primaryAnswer: 'D',
          evidence:
            'A number of experts will introduce the topic, and then everyone at the event will have a chance to speak and give their views.',
          explanation:
            'Sau phần dẫn đề của các chuyên gia, tất cả mọi người tham dự đều có cơ hội phát biểu và nêu quan điểm ("have a chance to speak and give their views"), đây chính là một buổi thảo luận mở ("an open discussion").'
        },
        {
          id: 'p2_q8',
          number: 8,
          type: 'choice',
          sectionId: 'sec2',
          optionsLayout: 'grid-2',
          question: '8. Science in a suitcase',
          placeholder: 'Chọn A–E...',
          options: [
            { letter: 'A', text: 'a show' },
            { letter: 'B', text: 'an event of local interest' },
            { letter: 'C', text: 'a technical demonstration' },
            { letter: 'D', text: 'an open discussion' },
            { letter: 'E', text: 'an interactive event' }
          ],
          acceptedAnswers: ['A', 'a', 'a show', 'A. a show'],
          primaryAnswer: 'A',
          evidence:
            'Science in a suitcase is a comedy act by two scientists who do crazy experiments and sing songs and play the clown to large audiences every afternoon.',
          explanation:
            'Đây là một tiết mục hài kịch biểu diễn trước đông đảo khán giả mỗi buổi chiều ("a comedy act... sing songs and play the clown to large audiences"), tương ứng với "a show".'
        },
        {
          id: 'p2_q9',
          number: 9,
          type: 'choice',
          sectionId: 'sec2',
          optionsLayout: 'grid-2',
          question: '9. Ropes and hangings',
          placeholder: 'Chọn A–E...',
          options: [
            { letter: 'A', text: 'a show' },
            { letter: 'B', text: 'an event of local interest' },
            { letter: 'C', text: 'a technical demonstration' },
            { letter: 'D', text: 'an open discussion' },
            { letter: 'E', text: 'an interactive event' }
          ],
          acceptedAnswers: ['E', 'e', 'an interactive event', 'E. an interactive event'],
          primaryAnswer: 'E',
          evidence:
            'Ropes and hangings is an interactive event which will be of interest to young people in which, after experimenting with ropes and bricks, they build a real suspension bridge.',
          explanation:
            'Người nói gọi trực tiếp đây là "an interactive event", nơi người tham gia tự tay thử nghiệm dây thừng, gạch và xây một cây cầu treo thực thụ.'
        },
        {
          id: 'p2_q10',
          number: 10,
          type: 'choice',
          sectionId: 'sec2',
          optionsLayout: 'grid-2',
          question: '10. Paper and time',
          placeholder: 'Chọn A–E...',
          options: [
            { letter: 'A', text: 'a show' },
            { letter: 'B', text: 'an event of local interest' },
            { letter: 'C', text: 'a technical demonstration' },
            { letter: 'D', text: 'an open discussion' },
            { letter: 'E', text: 'an interactive event' }
          ],
          acceptedAnswers: ['C', 'c', 'a technical demonstration', 'C. a technical demonstration'],
          primaryAnswer: 'C',
          evidence:
            'in which some experts will be showing us the techniques they use for the conservation of ancient books and manuscripts.',
          explanation:
            'Các chuyên gia sẽ trình diễn các kỹ thuật bảo tồn sách cổ và bản thảo ("showing us the techniques they use"), khớp với "a technical demonstration".'
        }
      ],
      transcript: `Track 9 (Audio 2.9) Transcript:

Now, enough of the background, what about the festival? There are three main venues where the festival events take place. These are the Millennium Library, the Town Hall — not the Town Hall itself, but the Town Hall Conference Centre — and the Norchester Theatre.
When you're planning your visits, remember that many of the activities for younger pupils will be at the Millennium Library, and the secondary school pupils may find more to interest them in the Conference Centre.

Now, just so that you have some immediate information, I'd like to mention a few of the events that are taking place this year.
One event of special interest to people living in this area is called Waterworld. This is a clay model of the south-east of England, and the presenters show you the effects of rising sea levels as a result of climate change. They ask the audience to select the rise in sea level, for example 20 or 40 or 60 centimetres, and the model shows the places that would be flooded as a result. Watch out for your town: does it sink or does it swim?

Transport 2050 is about transport options for our towns in the future. A number of experts will introduce the topic, and then everyone at the event will have a chance to speak and give their views.

Science in a suitcase is a comedy act by two scientists who do crazy experiments and sing songs and play the clown to large audiences every afternoon. I'm particularly looking forward to that one, which should be entertaining.

Ropes and hangings is an interactive event which will be of interest to young people in which, after experimenting with ropes and bricks, they build a real suspension bridge. That kind of hands-on activity is always really popular.

And, appealing to a different audience, there is Paper and time, in which some experts will be showing us the techniques they use for the conservation of ancient books and manuscripts. This will obviously not be for everybody, but it should be interesting just to see how they do it.

Now, let's move on to tickets and transport to the festival.`
    },
    {
      id: 'p3',
      number: 3,
      title: 'Exercise 3a: Section 3 – Arts Association Funding (Book Q21–25)',
      shortTitle: 'Ex 3a: Audio 2.14 (Q11–15)',
      audioSrc: '/audio/homework/intermediate/listening_7/track_2_14.mp3',
      trackLabel: 'Audio 2.14',
      instruction:
        'Questions 21–25 (câu 11–15 trong hệ thống). Complete the notes below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.',
      questions: [
        {
          id: 'p3_q11',
          number: 11,
          type: 'fill',
          sectionId: 'sec3',
          label: 'Câu 11 (Book Q21)',
          question: '(21) The Arts Association receives £ _______________ million from the government.',
          placeholder: 'Nhập số...',
          acceptedAnswers: ['350', 'three hundred and fifty', 'three hundred fifty'],
          primaryAnswer: '350',
          evidence:
            '350 million pounds from the government and 118 million pounds from the lottery.',
          explanation:
            'Arthur cho biết Hiệp hội Nghệ thuật nhận được 350 triệu bảng từ chính phủ ("350 million pounds from the government") và 118 triệu bảng từ xổ số (bẫy gây nhiễu). Vì ký hiệu £ và chữ million đã có sẵn trong câu nên chỉ điền "350".'
        },
        {
          id: 'p3_q12',
          number: 12,
          type: 'fill',
          sectionId: 'sec3',
          label: 'Câu 12 (Book Q22)',
          question: '(22) The first issue the Arts Association tries to address is _______________.',
          placeholder: 'Nhập 1 từ...',
          acceptedAnswers: ['access', 'Access'],
          primaryAnswer: 'access',
          evidence:
            "They are, first, access. This is the idea that the arts mustn't be just for the few.",
          explanation:
            'Khi được hỏi về các vấn đề Hiệp hội cần giải quyết ("What are those issues?"), Arthur trả lời đầu tiên là khả năng tiếp cận ("first, access") — nghệ thuật không chỉ dành cho số ít.'
        },
        {
          id: 'p3_q13',
          number: 13,
          type: 'fill',
          sectionId: 'sec3',
          label: 'Câu 13 (Book Q23)',
          question: '(23) All the issues mean that the arts are for _______________.',
          placeholder: 'Nhập 1 từ...',
          acceptedAnswers: ['everyone', 'Everyone', 'everybody', 'Everybody'],
          primaryAnswer: 'everyone',
          evidence:
            'All these are different ways of saying that the arts are for everyone.',
          explanation:
            'Sau khi liệt kê các vấn đề như giáo dục, đa dạng văn hóa, tái thiết xã hội và hòa nhập xã hội, Arthur kết luận tất cả đều nhằm khẳng định nghệ thuật là dành cho tất cả mọi người ("the arts are for everyone").'
        },
        {
          id: 'p3_q14',
          number: 14,
          type: 'fill',
          sectionId: 'sec3',
          label: 'Câu 14 (Book Q24)',
          question: '(24) The government wants _______________ in return for its contribution.',
          placeholder: 'Nhập tối đa 3 từ...',
          acceptedAnswers: ['value for money', 'Value for money'],
          primaryAnswer: 'value for money',
          evidence:
            "The government doesn't interfere in its activities, but demands that it gets value for money for its funds.",
          explanation:
            'Chính phủ không can thiệp vào hoạt động của Hiệp hội nhưng đòi hỏi khoản tài trợ phải mang lại giá trị xứng đáng với số tiền bỏ ra ("demands that it gets value for money for its funds").'
        },
        {
          id: 'p3_q15',
          number: 15,
          type: 'fill',
          sectionId: 'sec3',
          label: 'Câu 15 (Book Q25)',
          question: '(25) The _______________ programme helps organizations with financial problems.',
          placeholder: 'Nhập 1 từ...',
          acceptedAnswers: ['recovery', 'Recovery'],
          primaryAnswer: 'recovery',
          evidence:
            "There is also the recovery programme... It's a financial programme to give extra money to organisations which are financially in a bad way...",
          explanation:
            'Arthur nhắc đến chương trình phục hồi ("recovery programme") hỗ trợ thêm tài chính cho các tổ chức đang gặp khó khăn về tiền bạc.'
        }
      ],
      transcript: `Track 14 (Audio 2.14) Transcript:

Exam listening. Section 3.

Woman: What have you been working on, Arthur?
Arthur: I've been looking into the funding of the arts by the Arts Association.
Woman: Oh, Mr. Simpson gave you that topic, did he?
Arthur: Yes, it's not too difficult. At least all the facts and figures are easy to find, or I think they will be. I've done a lot of useful stuff already. Simpson hasn't asked me to present my research for the past few seminars, so I think he might ask me this time.
Woman: Well, what have you found out?
Arthur: Well, it's big money at the Arts Association: 350 million pounds from the government and 118 million pounds from the lottery. Let me see, I've got my notes here. Now, the Arts Association mission statement tells us that it exists to develop, sustain, and promote the arts. So that's clear. But then we need to know exactly how it can do this. However, before we get to that, there are certain issues which the association must take into account.
Woman: What are those issues?
Arthur: They are, first, access. This is the idea that the arts mustn't be just for the few.
Woman: Not just Italian opera, but pop concerts too?
Arthur: Something like that. Other issues are education, cultural diversity, social regeneration, and social inclusion. All these are different ways of saying that the arts are for everyone.
Woman: All right, but what does it actually do?
Arthur: It does what it wants, I think. The government doesn't interfere in its activities, but demands that it gets value for money for its funds.
Woman: But there must be certain programmes that it carries out.
Arthur: Oh, yes. There is the touring programme, which is what it says. That is, a programme to support—
Woman: To give money to the—
Arthur: Yes, that's right, to support touring companies, for example, dance companies, orchestras, and so on. There is also the recovery programme.
Woman: What on earth is that?
Arthur: It's a financial programme to give extra money to organisations which are financially in a bad way, or which might have financial difficulties in the future. Like it says, it's for their recovery.
Woman: It all seems very complicated.
Arthur: It is.`
    },
    {
      id: 'p4',
      number: 4,
      title: 'Exercise 3b: Section 3 – Art and Society Reading List (Book Q26–30)',
      shortTitle: 'Ex 3b: Audio 2.15 (Q16–20)',
      audioSrc: '/audio/homework/intermediate/listening_7/track_2_15.mp3',
      trackLabel: 'Audio 2.15',
      instruction:
        'Questions 26–30 (câu 16–20 trong hệ thống). What is the subject of each of the books Mr Simpson recommended to Arthur? Choose the correct letter A–F.',
      wordBox: [
        'A. financial information',
        'B. psychology of art',
        'C. art and other media',
        'D. modern art',
        'E. history of art',
        'F. the art market'
      ],
      questions: [
        {
          id: 'p4_q16',
          number: 16,
          type: 'choice',
          sectionId: 'sec4',
          optionsLayout: 'grid-2',
          label: 'Câu 16 (Book Q26)',
          question: '(26) Greenberg',
          placeholder: 'Chọn A–F...',
          options: [
            { letter: 'A', text: 'financial information' },
            { letter: 'B', text: 'psychology of art' },
            { letter: 'C', text: 'art and other media' },
            { letter: 'D', text: 'modern art' },
            { letter: 'E', text: 'history of art' },
            { letter: 'F', text: 'the art market' }
          ],
          acceptedAnswers: ['D', 'd', 'modern art', 'D. modern art'],
          primaryAnswer: 'D',
          evidence:
            "He told me, of course, to start with Greenberg, who covers contemporary art and the up-to-the-minute movements in America. It's about the modern movements really.",
          explanation:
            'Sách của Greenberg đề cập đến nghệ thuật đương đại và các trào lưu mới nhất ở Mỹ ("contemporary art... modern movements"), khớp với đáp án D (modern art).'
        },
        {
          id: 'p4_q17',
          number: 17,
          type: 'choice',
          sectionId: 'sec4',
          optionsLayout: 'grid-2',
          label: 'Câu 17 (Book Q27)',
          question: '(27) Parliamentary report',
          placeholder: 'Chọn A–F...',
          options: [
            { letter: 'A', text: 'financial information' },
            { letter: 'B', text: 'psychology of art' },
            { letter: 'C', text: 'art and other media' },
            { letter: 'D', text: 'modern art' },
            { letter: 'E', text: 'history of art' },
            { letter: 'F', text: 'the art market' }
          ],
          acceptedAnswers: ['A', 'a', 'financial information', 'A. financial information'],
          primaryAnswer: 'A',
          evidence:
            'As far as the economic impact of art is concerned, a basic text is the parliamentary report on art and the UK economy. This gives lots of monetary facts and figures',
          explanation:
            'Báo cáo của Quốc hội về nghệ thuật và kinh tế Anh cung cấp nhiều số liệu tiền tệ ("monetary facts and figures"), tương ứng với đáp án A (financial information).'
        },
        {
          id: 'p4_q18',
          number: 18,
          type: 'choice',
          sectionId: 'sec4',
          optionsLayout: 'grid-2',
          label: 'Câu 18 (Book Q28)',
          question: '(28) Dennison',
          placeholder: 'Chọn A–F...',
          options: [
            { letter: 'A', text: 'financial information' },
            { letter: 'B', text: 'psychology of art' },
            { letter: 'C', text: 'art and other media' },
            { letter: 'D', text: 'modern art' },
            { letter: 'E', text: 'history of art' },
            { letter: 'F', text: 'the art market' }
          ],
          acceptedAnswers: ['F', 'f', 'the art market', 'F. the art market'],
          primaryAnswer: 'F',
          evidence:
            "Art Now, Art Wow by someone called Dennison... is about how art and artists are created, presented for buyers, and sold in the US. It's about the whole trade in art as a phenomenon.",
          explanation:
            'Cuốn sách của Dennison nói về cách tác phẩm được giới thiệu cho người mua, giao dịch mua bán nghệ thuật ("presented for buyers, and sold... the whole trade in art"), tức là thị trường nghệ thuật — đáp án F (the art market).'
        },
        {
          id: 'p4_q19',
          number: 19,
          type: 'choice',
          sectionId: 'sec4',
          optionsLayout: 'grid-2',
          label: 'Câu 19 (Book Q29)',
          question: '(29) Hampton',
          placeholder: 'Chọn A–F...',
          options: [
            { letter: 'A', text: 'financial information' },
            { letter: 'B', text: 'psychology of art' },
            { letter: 'C', text: 'art and other media' },
            { letter: 'D', text: 'modern art' },
            { letter: 'E', text: 'history of art' },
            { letter: 'F', text: 'the art market' }
          ],
          acceptedAnswers: ['C', 'c', 'art and other media', 'C. art and other media'],
          primaryAnswer: 'C',
          evidence:
            'full of discussion on the relationship of art to the other aspects of culture such as film, television, books and so on.',
          explanation:
            'Tác phẩm của Hampton bàn về mối liên hệ giữa nghệ thuật với các phương tiện/khía cạnh văn hóa khác như phim ảnh, truyền hình, sách báo ("film, television, books"), khớp với đáp án C (art and other media).'
        },
        {
          id: 'p4_q20',
          number: 20,
          type: 'choice',
          sectionId: 'sec4',
          optionsLayout: 'grid-2',
          label: 'Câu 20 (Book Q30)',
          question: '(30) Frick',
          placeholder: 'Chọn A–F...',
          options: [
            { letter: 'A', text: 'financial information' },
            { letter: 'B', text: 'psychology of art' },
            { letter: 'C', text: 'art and other media' },
            { letter: 'D', text: 'modern art' },
            { letter: 'E', text: 'history of art' },
            { letter: 'F', text: 'the art market' }
          ],
          acceptedAnswers: ['B', 'b', 'psychology of art', 'B. psychology of art'],
          primaryAnswer: 'B',
          evidence:
            "he recommends Art and the Mind of Modern Man by Frick. It's sort of about how art relates to how we think.",
          explanation:
            'Sách của Frick bàn về khía cạnh tinh thần, trừu tượng và cách nghệ thuật liên quan đến tư duy của con người ("how art relates to how we think"), tương ứng với đáp án B (psychology of art).'
        }
      ],
      transcript: `Track 15 (Audio 2.15) Transcript:

Exam listening. Section 3.

Woman: Did you get any information on the reading for the other half of our work?
Arthur: Yes, I did. You mean the Art and Society module?
Woman: Yes.
Arthur: Yes, I met Simpson himself as we were waiting for a train at Norchester station, so I managed to ask him.
Woman: Any luck?
Arthur: Yes, I've got the notes I took here. He told me, of course, to start with Greenberg, who covers contemporary art and the up-to-the-minute movements in America. It's about the modern movements really.
As far as the economic impact of art is concerned, a basic text is the parliamentary report on art and the UK economy. This gives lots of monetary facts and figures, but the figures are not very satisfactory as, of course, a lot of the information is confidential and can't be published.
Art Now, Art Wow by someone called Dennison sounds exciting, and is about how art and artists are created, presented for buyers, and sold in the US. It's about the whole trade in art as a phenomenon.
Woman: Like a product, like washing powder.
Arthur: Yes, that's the idea of the book, anyway. And there's another one here... Oh yes, by someone called Hampton. It's a book called American Art, which Simpson says is full of discussion on the relationship of art to the other aspects of culture such as film, television, books and so on.
Woman: Popular culture, I suppose.
Arthur: Not just popular, culture of all sorts, I imagine. And finally, for the spiritual and more abstract aspects of art, he recommends Art and the Mind of Modern Man by Frick. It's sort of about how art relates to how we think. He did have lots of other recommendations, but luckily his train arrived before he could move on to them. These seem enough to me.
Woman: Yes, they're a good place to start. We will be busy.`
    }
  ]
};
