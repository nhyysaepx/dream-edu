// Pre-IELTS Reading 3: Supplementary Exercises (Multiple Choice Questions)
// Detail data for homework assignment pre-ielts-reading-3
// 3 Passages: Lifelong Learning in the Digital Workplace, Apprenticeships and Work-Based Training Around the World, The Changing Map of International Education

export const PRE_IELTS_READING_3_DETAIL = {
  id: 'pre-ielts-reading-3',
  requireVersionedStorage: true,
  title: 'HOMEWORK - Reading 3 - Lifelong Learning, Apprenticeships & International Education',
  level: 'Pre IELTS',
  session: 'Buổi 3 - Pre-IELTS Reading (Supplementary Exercises)',
  skill: 'Reading',
  skillBadge: 'IELTS Reading (Multiple Choice)',
  description: 'Trọn bộ 3 bài đọc BTVN Reading 3 gồm 30 câu hỏi trắc nghiệm (Single & Double Choice): Bài 1 (Lifelong Learning in the Digital Workplace - 10 câu), Bài 2 (Apprenticeships and Work-Based Training Around the World - 10 câu) và Bài 3 (The Changing Map of International Education - 10 câu).',
  totalQuestions: 30,
  duration: '55 - 70 phút',
  vocabId: 'pre-ielts-reading-3',
  vocabCount: 30,
  vocabLabel: 'Học 30 từ vựng Reading 3',
  strategyTips: [
    'Skim the passage first to get the main idea of each paragraph (A–F).',
    'Read the question stem carefully and underline key words before scanning the passage.',
    'Watch out for paraphrases and synonyms (e.g. enriching = making better, wealthier = well-off, webinars = online seminars).',
    'For "NOT mentioned" questions, verify which three options ARE explicitly stated in the target paragraph and eliminate them.',
    'For "Choose TWO correct answers" questions, check every option against the evidence in the passage.'
  ],
  sections: [
    {
      id: 'sec1',
      title: 'Bài đọc 1: Lifelong Learning in the Digital Workplace (Questions 1–10)',
      shortTitle: 'Bài 1 (1–10)',
      minQ: 1,
      maxQ: 10,
      instruction: 'Questions 1–8: Choose ONE correct answer. Questions 9–10: Choose TWO correct answers.',
      wordLimit: 'ONE / TWO LETTERS (A, B, C, or D)',
      maxWords: 2
    },
    {
      id: 'sec2',
      title: 'Bài đọc 2: Apprenticeships and Work-Based Training Around the World (Questions 11–20)',
      shortTitle: 'Bài 2 (11–20)',
      minQ: 11,
      maxQ: 20,
      instruction: 'Questions 11–18 (1–8): Choose ONE correct answer. Questions 19–20 (9–10): Choose TWO correct answers.',
      wordLimit: 'ONE / TWO LETTERS (A, B, C, or D)',
      maxWords: 2
    },
    {
      id: 'sec3',
      title: 'Bài đọc 3: The Changing Map of International Education (Questions 21–30)',
      shortTitle: 'Bài 3 (21–30)',
      minQ: 21,
      maxQ: 30,
      instruction: 'Questions 21–28 (1–8): Choose ONE correct answer. Questions 29–30 (9–10): Choose TWO correct answers.',
      wordLimit: 'ONE / TWO LETTERS (A, B, C, or D)',
      maxWords: 2
    }
  ],
  passages: [
    // =========================================================================
    // PASSAGE 1: LIFELONG LEARNING IN THE DIGITAL WORKPLACE (QUESTIONS 1 - 10)
    // =========================================================================
    {
      id: 'p1',
      number: 1,
      title: 'Lifelong Learning in the Digital Workplace',
      shortTitle: 'Bài 1: Lifelong Learning',
      shortLabel: 'BÀI ĐỌC 1',
      wordLimit: 'ONE / TWO LETTERS',
      maxWords: 2,
      instruction: 'Read Passage 1 carefully and answer questions 1–10. Questions 1–8: Choose ONE correct answer. Questions 9–10: Choose TWO correct answers.',
      content: `LIFELONG LEARNING IN THE DIGITAL WORKPLACE

A
In the past, most people finished their formal education in their early twenties, found a full-time job, and stayed in the same career until retirement. Today, however, technology and globalisation are changing the workplace faster than ever before. Because of this, the idea of ‘lifelong learning’—continuing to study and develop new skills throughout our working lives—has become essential. Employers no longer look only at a worker’s first university degree; they also value employees who regularly update their knowledge.

B
One of the biggest reasons lifelong learning has become so popular is the rise of online education and blended learning. Blended learning combines traditional face-to-face classes with digital tools such as video lectures, emails, and online forums. For busy office workers, this approach is extremely practical. They can attend short webinars during their lunch breaks or complete assignments from home in the evening. As a result, adults can earn a new qualification without giving up their jobs or disrupting their family lives.

C
Companies have also realised that supporting their staff’s education brings many advantages. When businesses pay for online seminars or part-time courses, employees feel more valued and are less likely to leave the company. In addition, workers bring fresh ideas and modern techniques back to their offices, which enriches the entire work environment. Some large international companies have even built their own digital training platforms so that employees in different countries can learn together.

D
Despite these clear benefits, digital workplace learning does not work equally well for everyone. In many developing countries, workers in rural areas often struggle with unreliable internet connections, and some do not own a personal computer at home. Even in wealthier cities, older employees who are not used to modern technology may feel nervous about taking online courses. Without proper support, these groups risk being left behind in the modern job market.

E
Another challenge is that online learning requires a high level of self-discipline. In a traditional classroom, a teacher is physically present to guide students and check their progress. When studying by distance learning, however, it is easy for busy adults to feel tired after a long day at the office and postpone their studies. Research shows that a large number of people sign up for free online courses but never actually finish them.

F
Looking ahead, experts agree that the connection between education and the workplace will only grow stronger. Traditional universities are now designing shorter, more flexible programmes specifically for working adults, rather than focusing only on young school leavers. To make sure everyone benefits, both governments and employers will need to invest in better internet access and offer guidance to workers who are new to online study.`,
      questions: [
        {
          id: 'p1_q1',
          number: 1,
          romanNumber: '1',
          sectionId: 'sec1_1',
          sectionTitle: 'Bài đọc 1 - Phần 1: Choose ONE correct answer (Questions 1–8)',
          sectionInstruction: 'Choose ONE correct answer (A, B, C, or D).',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          isSectionStart: true,
          question: 'According to Paragraph A, why has lifelong learning become so important today?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'People are retiring much earlier than in the past.' },
            { letter: 'B', text: 'Most workers no longer need a university degree.' },
            { letter: 'C', text: 'Modern jobs are changing quickly due to technology and globalisation.' },
            { letter: 'D', text: 'Employers prefer to hire young school leavers.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'Today, however, technology and globalisation are changing the workplace faster than ever before. Because of this, the idea of ‘lifelong learning’—continuing to study and develop new skills throughout our working lives—has become essential.',
          explanation: 'Đoạn A nêu rõ công nghệ và toàn cầu hóa đang làm thay đổi môi trường làm việc nhanh hơn bao giờ hết ("technology and globalisation are changing the workplace faster than ever before"), vì vậy việc học tập suốt đời trở nên thiết yếu. Đáp án đúng là C.'
        },
        {
          id: 'p1_q2',
          number: 2,
          romanNumber: '2',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'What is ‘blended learning’ according to Paragraph B?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Studying only through emails and webinars.' },
            { letter: 'B', text: 'Learning with a mix of classroom lessons and online methods.' },
            { letter: 'C', text: 'Taking time off work to attend a traditional university.' },
            { letter: 'D', text: 'Teaching family members how to use digital tools.' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'Blended learning combines traditional face-to-face classes with digital tools such as video lectures, emails, and online forums.',
          explanation: 'Đoạn B định nghĩa học tập kết hợp (blended learning) là sự kết hợp giữa lớp học trực tiếp truyền thống ("traditional face-to-face classes") với các công cụ số trực tuyến ("digital tools"). Đáp án đúng là B.'
        },
        {
          id: 'p1_q3',
          number: 3,
          romanNumber: '3',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'Why do working adults find blended learning convenient?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'It allows them to gain qualifications without disturbing their work or family routine.' },
            { letter: 'B', text: 'It is always completely free of charge.' },
            { letter: 'C', text: 'It guarantees an immediate promotion at the office.' },
            { letter: 'D', text: 'It does not require completing any assignments.' }
          ],
          primaryAnswer: 'A',
          acceptedAnswers: ['A', 'a'],
          evidence: 'As a result, adults can earn a new qualification without giving up their jobs or disrupting their family lives.',
          explanation: 'Đoạn B cho biết người trưởng thành có thể lấy được bằng cấp mới mà không phải bỏ việc hay làm xáo trộn cuộc sống gia đình ("without giving up their jobs or disrupting their family lives" — từ đồng nghĩa: disrupting = disturbing). Đáp án đúng là A.'
        },
        {
          id: 'p1_q4',
          number: 4,
          romanNumber: '4',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'In Paragraph C, what is one benefit for companies that support staff education?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'They can reduce the number of people working in their offices.' },
            { letter: 'B', text: 'They do not need to hire international employees.' },
            { letter: 'C', text: 'Their workers are more likely to stay with the company.' },
            { letter: 'D', text: 'They can avoid paying for internet connections.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'When businesses pay for online seminars or part-time courses, employees feel more valued and are less likely to leave the company.',
          explanation: 'Đoạn C nêu rõ khi doanh nghiệp tài trợ khóa học, nhân viên cảm thấy được trân trọng hơn và ít có khả năng nghỉ việc rời công ty ("less likely to leave the company" = more likely to stay). Đáp án đúng là C.'
        },
        {
          id: 'p1_q5',
          number: 5,
          romanNumber: '5',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'The word “enriches” in Paragraph C is closest in meaning to:',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'makes more expensive' },
            { letter: 'B', text: 'makes better' },
            { letter: 'C', text: 'makes more difficult' },
            { letter: 'D', text: 'makes shorter' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'In addition, workers bring fresh ideas and modern techniques back to their offices, which enriches the entire work environment.',
          explanation: 'Trong ngữ cảnh đoạn C, nhân viên mang ý tưởng mới và kỹ thuật hiện đại về văn phòng giúp "enriches the entire work environment" (làm phong phú, cải thiện môi trường làm việc). Do đó "enriches" gần nghĩa nhất với "makes better" (B).'
        },
        {
          id: 'p1_q6',
          number: 6,
          romanNumber: '6',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'Who is most likely to face difficulties with online workplace learning in Paragraph D?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Wealthy young professionals in big cities.' },
            { letter: 'B', text: 'People in rural areas of developing countries and less tech-savvy older workers.' },
            { letter: 'C', text: 'University lecturers who teach part-time.' },
            { letter: 'D', text: 'Employees working for large international companies.' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'In many developing countries, workers in rural areas often struggle with unreliable internet connections, and some do not own a personal computer at home. Even in wealthier cities, older employees who are not used to modern technology may feel nervous about taking online courses.',
          explanation: 'Đoạn D đề cập hai nhóm dễ gặp khó khăn: người lao động ở vùng nông thôn các nước đang phát triển (mạng yếu, thiếu máy tính) và nhân viên lớn tuổi chưa quen công nghệ hiện đại ("older employees who are not used to modern technology"). Đáp án đúng là B.'
        },
        {
          id: 'p1_q7',
          number: 7,
          romanNumber: '7',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'What problem with distance learning is mentioned in Paragraph E?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Online teachers are usually less qualified than classroom teachers.' },
            { letter: 'B', text: 'Free online courses are too easy for experienced workers.' },
            { letter: 'C', text: 'Many learners lose motivation and fail to complete their courses.' },
            { letter: 'D', text: 'Offices do not allow staff to study in the evening.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'When studying by distance learning, however, it is easy for busy adults to feel tired after a long day at the office and postpone their studies. Research shows that a large number of people sign up for free online courses but never actually finish them.',
          explanation: 'Đoạn E chỉ ra người học dễ mệt mỏi, trì hoãn việc học và nghiên cứu cho thấy rất nhiều người đăng ký khóa học trực tuyến miễn phí nhưng không bao giờ hoàn thành ("never actually finish them"). Đáp án đúng là C.'
        },
        {
          id: 'p1_q8',
          number: 8,
          romanNumber: '8',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'What is NOT mentioned in Paragraph F about the future of workplace education?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Universities are creating more flexible courses for working adults.' },
            { letter: 'B', text: 'The link between work and study will become closer.' },
            { letter: 'C', text: 'Governments and employers should help improve internet access.' },
            { letter: 'D', text: 'Traditional classrooms will completely disappear in the near future.' }
          ],
          primaryAnswer: 'D',
          acceptedAnswers: ['D', 'd'],
          evidence: 'Looking ahead, experts agree that the connection between education and the workplace will only grow stronger. Traditional universities are now designing shorter, more flexible programmes specifically for working adults... both governments and employers will need to invest in better internet access...',
          explanation: 'Đoạn F đề cập các khóa học linh hoạt cho người đi làm (A), mối liên kết giữa học tập và công việc ngày càng chặt chẽ (B) và nhu cầu đầu tư cải thiện hạ tầng internet (C), nhưng KHÔNG hề nói rằng lớp học truyền thống sẽ biến mất hoàn toàn (D). Đáp án đúng là D.'
        },
        {
          id: 'p1_q9',
          number: 9,
          romanNumber: '9',
          sectionId: 'sec1_2',
          sectionTitle: 'Bài đọc 1 - Phần 2: Choose TWO correct answers (Questions 9–10)',
          sectionInstruction: 'Choose TWO correct answers (A, B, C, or D).',
          wordLimit: 'TWO LETTERS (A, B, C, or D)',
          maxWords: 2,
          maxChoices: 2,
          isSectionStart: true,
          question: 'According to the passage, which TWO ways can busy employees study while keeping their jobs?',
          placeholder: 'Chọn 2 đáp án (A, B, C, hoặc D)...',
          options: [
            { letter: 'A', text: 'By joining online seminars during breaks at work.' },
            { letter: 'B', text: 'By moving to another country for a full-time degree.' },
            { letter: 'C', text: 'By doing coursework at home after work hours.' },
            { letter: 'D', text: 'By asking their employers to shorten their working week.' }
          ],
          primaryAnswer: 'A, C',
          acceptedAnswers: [
            'A, C',
            'A and C',
            'C, A',
            'C and A',
            'A C',
            'C A',
            'A & C',
            'C & A'
          ],
          evidence: 'They can attend short webinars during their lunch breaks or complete assignments from home in the evening.',
          explanation: 'Đoạn B nêu rõ hai cách nhân viên bận rộn có thể học mà vẫn giữ được việc làm: 1) Tham dự hội thảo trực tuyến ngắn trong giờ nghỉ trưa (A - "attend short webinars during their lunch breaks", webinars = online seminars); 2) Hoàn thành bài tập tại nhà vào buổi tối sau giờ làm (C - "complete assignments from home in the evening"). Đáp án đúng là A và C.'
        },
        {
          id: 'p1_q10',
          number: 10,
          romanNumber: '10',
          sectionId: 'sec1_2',
          wordLimit: 'TWO LETTERS (A, B, C, or D)',
          maxWords: 2,
          maxChoices: 2,
          question: 'Which TWO ideas represent the main points of the passage?',
          placeholder: 'Chọn 2 đáp án (A, B, C, hoặc D)...',
          options: [
            { letter: 'A', text: 'Online and blended learning make lifelong education easier for working people.' },
            { letter: 'B', text: 'Only large international companies should offer digital training.' },
            { letter: 'C', text: 'There are still practical and personal challenges to overcome in online learning.' },
            { letter: 'D', text: 'Older employees are unable to learn new skills after the age of fifty.' }
          ],
          primaryAnswer: 'A, C',
          acceptedAnswers: [
            'A, C',
            'A and C',
            'C, A',
            'C and A',
            'A C',
            'C A',
            'A & C',
            'C & A'
          ],
          evidence: 'Đoạn B–C nêu bật sự tiện lợi và lợi ích của học trực tuyến/kết hợp đối với người đi làm; đoạn D–E phân tích các thách thức thực tế (hạ tầng internet, máy tính) và rào cản cá nhân (công nghệ, kỷ luật tự giác).',
          explanation: 'Xuyên suốt bài đọc (đoạn A–F): ý chính thứ nhất là học trực tuyến và học tập kết hợp giúp việc học suốt đời thuận tiện hơn cho người đi làm (A - đoạn B, C); ý chính thứ hai là vẫn còn những thách thức về mặt thực tế và cá nhân cần vượt qua trong học trực tuyến (C - đoạn D, E). Các phương án B và D mang tính cực đoan/sai thông tin bài đọc. Đáp án đúng là A và C.'
        }
      ]
    },

    // =========================================================================
    // PASSAGE 2: APPRENTICESHIPS AND WORK-BASED TRAINING AROUND THE WORLD (QUESTIONS 11 - 20)
    // =========================================================================
    {
      id: 'p2',
      number: 2,
      title: 'Apprenticeships and Work-Based Training Around the World',
      shortTitle: 'Bài 2: Apprenticeships',
      shortLabel: 'BÀI ĐỌC 2',
      wordLimit: 'ONE / TWO LETTERS',
      maxWords: 2,
      instruction: 'Read Passage 2 carefully and answer questions 11–20 (1–10). Questions 11–18 (1–8): Choose ONE correct answer. Questions 19–20 (9–10): Choose TWO correct answers.',
      content: `APPRENTICESHIPS AND WORK-BASED TRAINING AROUND THE WORLD

A
For many decades, parents and teachers in several countries believed that going to university to study an academic subject was the only path to a successful career. Vocational training—learning practical skills for a specific job—was often seen as a second-best option for students who did not pass their academic exams. Recently, however, this attitude has started to change. Many employers complain that university graduates have strong theoretical knowledge but lack the practical skills needed to perform well in the workplace.

B
To solve this problem, many nations are looking closely at countries like Germany and Switzerland, where apprenticeships have been a respected part of the education system for a long time. Under this “dual system”, young people spend part of their week learning theory in a vocational school and the rest of the week working in a real company. They are paid a small salary while they train and learn directly from experienced experts. When they finish, they receive a nationally recognised qualification that employers trust.

C
In the past, apprenticeships were mostly limited to traditional trades such as carpentry, plumbing, and electrical work. Today, the range of work-based training programmes has expanded dramatically. Young people can now do apprenticeships in modern industries like software engineering, banking, digital marketing, and healthcare. Even at higher education levels, companies are partnering with universities to offer “degree apprenticeships”. These programmes allow students to earn a full bachelor’s or master’s degree while gaining valuable work experience and avoiding large student loans.

D
Experienced and recently retired workers also play a vital role in modern work-based learning. Instead of leaving the workplace completely when they retire, many older professionals are trained to become mentors and coaches. They guide younger trainees, share practical advice, and help them adapt to office culture. This arrangement benefits both sides: young trainees gain real-world wisdom, while retired experts stay active and feel that their lifelong experience is still useful.

E
Nevertheless, creating a strong work-based education system is not always simple. Small businesses sometimes find it expensive and time-consuming to train young apprentices, especially when senior staff are already busy with their daily tasks. There can also be practical difficulties in organising schedules so that trainees can attend classes without disrupting the company’s workflow. In addition, some traditional lecturers find it challenging to design lessons for students who already have significant workplace experience.

F
Despite these obstacles, most education experts believe that combining academic study with hands-on training is the smartest way forward. It helps young people move smoothly from school into employment and reduces youth unemployment. By valuing practical qualifications just as much as academic degrees, societies can build a more skilled, confident, and adaptable workforce for the future.`,
      questions: [
        {
          id: 'p2_q11',
          number: 11,
          romanNumber: '1',
          sectionId: 'sec2_1',
          sectionTitle: 'Bài đọc 2 - Phần 1: Choose ONE correct answer (Questions 11–18 / 1–8)',
          sectionInstruction: 'Choose ONE correct answer (A, B, C, or D).',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          isSectionStart: true,
          question: 'How was vocational training commonly viewed in the past according to Paragraph A?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'As the fastest way to earn a high salary.' },
            { letter: 'B', text: 'As a less desirable choice compared to academic university study.' },
            { letter: 'C', text: 'As a programme designed only for university graduates.' },
            { letter: 'D', text: 'As the main reason for high employment rates.' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'Vocational training—learning practical skills for a specific job—was often seen as a second-best option for students who did not pass their academic exams.',
          explanation: 'Đoạn A cho biết trước đây đào tạo nghề thường bị xem là lựa chọn hạng hai ("a second-best option") dành cho học sinh không đỗ kỳ thi học thuật, tức là kém hấp dẫn hơn so với học đại học thuần túy. Đáp án đúng là B.'
        },
        {
          id: 'p2_q12',
          number: 12,
          romanNumber: '2',
          sectionId: 'sec2_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'Why are many employers dissatisfied with some university graduates?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Graduates ask for too much time off work.' },
            { letter: 'B', text: 'Graduates do not have enough theoretical knowledge.' },
            { letter: 'C', text: 'Graduates are not well prepared with practical workplace skills.' },
            { letter: 'D', text: 'Graduates refuse to work in big cities.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'Many employers complain that university graduates have strong theoretical knowledge but lack the practical skills needed to perform well in the workplace.',
          explanation: 'Đoạn A nêu rõ nhiều nhà tuyển dụng phàn nàn rằng sinh viên tốt nghiệp có kiến thức lý thuyết tốt nhưng lại thiếu kỹ năng thực hành cần thiết để làm việc hiệu quả ("lack the practical skills needed to perform well in the workplace"). Đáp án đúng là C.'
        },
        {
          id: 'p2_q13',
          number: 13,
          romanNumber: '3',
          sectionId: 'sec2_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'What happens in the “dual system” described in Paragraph B?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Students study two different academic degrees at the same time.' },
            { letter: 'B', text: 'Trainees divide their time between classroom study and paid company work.' },
            { letter: 'C', text: 'Young people work for free until they pass their final exams.' },
            { letter: 'D', text: 'Employers send their workers to study in Germany or Switzerland.' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'Under this “dual system”, young people spend part of their week learning theory in a vocational school and the rest of the week working in a real company. They are paid a small salary while they train and learn directly from experienced experts.',
          explanation: 'Đoạn B mô tả "hệ thống kép" (dual system): học viên dành một phần thời gian trong tuần học lý thuyết tại trường nghề và phần còn lại làm việc thực tế tại công ty có hưởng lương ("paid a small salary"). Đáp án đúng là B.'
        },
        {
          id: 'p2_q14',
          number: 14,
          romanNumber: '4',
          sectionId: 'sec2_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'How have apprenticeships changed compared to the past (Paragraph C)?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'They are now available in a much wider variety of careers, including degree-level jobs.' },
            { letter: 'B', text: 'They are no longer offered in traditional trades like electrical work.' },
            { letter: 'C', text: 'They take twice as long to complete as they used to.' },
            { letter: 'D', text: 'They are only available to people who already have a master’s degree.' }
          ],
          primaryAnswer: 'A',
          acceptedAnswers: ['A', 'a'],
          evidence: 'Today, the range of work-based training programmes has expanded dramatically. Young people can now do apprenticeships in modern industries like software engineering, banking, digital marketing, and healthcare. Even at higher education levels, companies are partnering with universities to offer “degree apprenticeships”.',
          explanation: 'Đoạn C chỉ ra các chương trình học nghề ngày nay mở rộng mạnh mẽ sang nhiều ngành nghề hiện đại (công nghệ phần mềm, ngân hàng, tiếp thị số, y tế) và cả bậc đại học/thạc sĩ ("degree apprenticeships"). Đáp án đúng là A.'
        },
        {
          id: 'p2_q15',
          number: 15,
          romanNumber: '5',
          sectionId: 'sec2_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'According to Paragraph C, what is a financial advantage of a “degree apprenticeship”?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Students receive a bonus from the government every month.' },
            { letter: 'B', text: 'Students do not have to pay taxes after graduation.' },
            { letter: 'C', text: 'Students can earn a university degree without getting into heavy debt.' },
            { letter: 'D', text: 'Companies pay for students to travel overseas.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'These programmes allow students to earn a full bachelor’s or master’s degree while gaining valuable work experience and avoiding large student loans.',
          explanation: 'Đoạn C nêu lợi ích tài chính của "degree apprenticeship" là sinh viên có thể lấy bằng cử nhân hoặc thạc sĩ đầy đủ đồng thời tránh được các khoản nợ vay sinh viên lớn ("avoiding large student loans" = without getting into heavy debt). Đáp án đúng là C.'
        },
        {
          id: 'p2_q16',
          number: 16,
          romanNumber: '6',
          sectionId: 'sec2_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'What role do recently retired employees play in Paragraph D?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'They design national exams for vocational schools.' },
            { letter: 'B', text: 'They replace full-time university lecturers.' },
            { letter: 'C', text: 'They support and guide young trainees as mentors and coaches.' },
            { letter: 'D', text: 'They manage the company’s finances.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'Instead of leaving the workplace completely when they retire, many older professionals are trained to become mentors and coaches. They guide younger trainees, share practical advice, and help them adapt to office culture.',
          explanation: 'Đoạn D nêu rõ nhiều chuyên gia lớn tuổi mới nghỉ hưu được đào tạo để trở thành người cố vấn và huấn luyện viên ("mentors and coaches"), hướng dẫn và chia sẻ lời khuyên thực tế cho thực tập sinh trẻ. Đáp án đúng là C.'
        },
        {
          id: 'p2_q17',
          number: 17,
          romanNumber: '7',
          sectionId: 'sec2_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'In Paragraph E, why might small businesses hesitate to hire apprentices?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'They believe apprentices are less polite than university graduates.' },
            { letter: 'B', text: 'Training apprentices requires time and money that busy staff may not have.' },
            { letter: 'C', text: 'Governments do not allow small businesses to offer vocational training.' },
            { letter: 'D', text: 'Apprentices usually refuse to work in small offices.' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'Small businesses sometimes find it expensive and time-consuming to train young apprentices, especially when senior staff are already busy with their daily tasks.',
          explanation: 'Đoạn E giải thích các doanh nghiệp nhỏ đôi khi thấy việc đào tạo người học nghề tốn kém và mất thời gian ("expensive and time-consuming"), đặc biệt khi nhân sự cấp cao đã bận rộn với công việc hàng ngày. Đáp án đúng là B.'
        },
        {
          id: 'p2_q18',
          number: 18,
          romanNumber: '8',
          sectionId: 'sec2_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'What is the writer’s overall opinion of work-based learning in Paragraph F?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'It is too expensive to be used in most countries.' },
            { letter: 'B', text: 'It is only suitable for students who dislike reading.' },
            { letter: 'C', text: 'It is a positive and effective way to prepare young people for work.' },
            { letter: 'D', text: 'It should completely replace traditional university education.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'Despite these obstacles, most education experts believe that combining academic study with hands-on training is the smartest way forward. It helps young people move smoothly from school into employment and reduces youth unemployment.',
          explanation: 'Đoạn F thể hiện quan điểm tích cực: bất chấp các trở ngại, kết hợp học thuật với đào tạo thực hành là hướng đi thông minh nhất ("the smartest way forward"), giúp giới trẻ chuyển tiếp thuận lợi từ trường học sang thị trường việc làm. Đáp án đúng là C.'
        },
        {
          id: 'p2_q19',
          number: 19,
          romanNumber: '9',
          sectionId: 'sec2_2',
          sectionTitle: 'Bài đọc 2 - Phần 2: Choose TWO correct answers (Questions 19–20 / 9–10)',
          sectionInstruction: 'Choose TWO correct answers (A, B, C, or D).',
          wordLimit: 'TWO LETTERS (A, B, C, or D)',
          maxWords: 2,
          maxChoices: 2,
          isSectionStart: true,
          question: 'According to Paragraph E, which TWO challenges are linked to work-based learning?',
          placeholder: 'Chọn 2 đáp án (A, B, C, hoặc D)...',
          options: [
            { letter: 'A', text: 'Planning class times so they do not disturb daily work at the company.' },
            { letter: 'B', text: 'Finding enough young people who want to earn a salary.' },
            { letter: 'C', text: 'Teaching students who already have a lot of work experience.' },
            { letter: 'D', text: 'Persuading universities to build new classrooms.' }
          ],
          primaryAnswer: 'A, C',
          acceptedAnswers: [
            'A, C',
            'A and C',
            'C, A',
            'C and A',
            'A C',
            'C A',
            'A & C',
            'C & A'
          ],
          evidence: 'There can also be practical difficulties in organising schedules so that trainees can attend classes without disrupting the company’s workflow. In addition, some traditional lecturers find it challenging to design lessons for students who already have significant workplace experience.',
          explanation: 'Đoạn E chỉ ra hai thách thức rõ ràng: 1) Sắp xếp lịch học sao cho không làm gián đoạn quy trình làm việc của công ty (A - "organising schedules so that trainees can attend classes without disrupting the company’s workflow"); 2) Giảng dạy cho sinh viên vốn đã có nhiều kinh nghiệm làm việc thực tế (C - "challenging to design lessons for students who already have significant workplace experience"). Đáp án đúng là A và C.'
        },
        {
          id: 'p2_q20',
          number: 20,
          romanNumber: '10',
          sectionId: 'sec2_2',
          wordLimit: 'TWO LETTERS (A, B, C, or D)',
          maxWords: 2,
          maxChoices: 2,
          question: 'According to the passage, which TWO benefits do young people get from apprenticeships?',
          placeholder: 'Chọn 2 đáp án (A, B, C, hoặc D)...',
          options: [
            { letter: 'A', text: 'They receive a qualification that is respected by employers.' },
            { letter: 'B', text: 'They are guaranteed a management job within one year.' },
            { letter: 'C', text: 'They gain practical experience while studying.' },
            { letter: 'D', text: 'They can retire much earlier than other workers.' }
          ],
          primaryAnswer: 'A, C',
          acceptedAnswers: [
            'A, C',
            'A and C',
            'C, A',
            'C and A',
            'A C',
            'C A',
            'A & C',
            'C & A'
          ],
          evidence: 'When they finish, they receive a nationally recognised qualification that employers trust. ... These programmes allow students to earn a full bachelor’s or master’s degree while gaining valuable work experience...',
          explanation: 'Bài đọc nêu hai lợi ích rõ rệt cho người trẻ: 1) Nhận được bằng cấp được công nhận toàn quốc và được nhà tuyển dụng tin tưởng (A - đoạn B: "nationally recognised qualification that employers trust"); 2) Tích lũy kinh nghiệm thực tiễn trong quá trình học (C - đoạn B, C: "gaining valuable work experience"). Đáp án đúng là A và C.'
        }
      ]
    },

    // =========================================================================
    // PASSAGE 3: THE CHANGING MAP OF INTERNATIONAL EDUCATION (QUESTIONS 21 - 30)
    // =========================================================================
    {
      id: 'p3',
      number: 3,
      title: 'The Changing Map of International Education',
      shortTitle: 'Bài 3: International Education',
      shortLabel: 'BÀI ĐỌC 3',
      wordLimit: 'ONE / TWO LETTERS',
      maxWords: 2,
      instruction: 'Read Passage 3 carefully and answer questions 21–30 (1–10). Questions 21–28 (1–8): Choose ONE correct answer. Questions 29–30 (9–10): Choose TWO correct answers.',
      content: `THE CHANGING MAP OF INTERNATIONAL EDUCATION

A
For many years, students who wanted to study overseas usually chose the same three destinations: the United States, the United Kingdom, and Australia. These English-speaking countries have famous universities and a long history of welcoming international students. However, the global map of higher education is changing quickly. Today, countries in continental Europe and Asia—such as Germany, the Netherlands, China, and Malaysia—are attracting record numbers of foreign students.

B
There are several reasons for this shift. First, the cost of tuition and living in traditional destinations has risen sharply, making it difficult for many families to afford. In contrast, several European nations offer very low or even zero tuition fees at public universities, including for overseas students. Second, many universities in non-English-speaking countries now teach full degree programmes in English. By offering English-taught courses and simple application processes, these institutions have made themselves much more student-friendly.

C
Another growing trend is the opening of international branch campuses. Instead of students travelling halfway across the world, well-known British, American, and Australian universities have built campuses in Asian and Middle Eastern cities. This allows local students to earn an internationally recognised degree at a much lower cost while staying close to their families. At the same time, host countries benefit because international lecturers and students bring fresh perspectives and help improve the quality of local research.

D
Going abroad to study offers far more than just an academic qualification. Students who live in a foreign country learn how to be independent, solve everyday problems, and adapt to new teaching styles. They also build international friendships and improve their language skills. In today’s globalised economy, employers strongly favour graduates with overseas experience. They believe these applicants are more open-minded, confident, and ready to work effectively in multicultural teams.

E
However, the rapid internationalisation of higher education has also raised some serious concerns. One worry is that globalisation can turn into ‘Westernisation’, where Western textbooks, teaching methods, and business models dominate universities everywhere. Critics warn that local traditions, languages, and valuable cultural knowledge could be forgotten if education only flows in one direction. They argue that true international education should respect every culture and encourage a two-way exchange of ideas between East and West.

F
Another concern is fairness. Even with branch campuses and scholarships, studying abroad or attending an international university remains too expensive for most people in developing countries. In many cases, it is mainly wealthier families in major cities who can take advantage of these opportunities, while talented students from poorer or rural backgrounds are left out. As global education continues to expand, universities and governments face the challenge of making international opportunities more equal and accessible to all.`,
      questions: [
        {
          id: 'p3_q21',
          number: 21,
          romanNumber: '1',
          sectionId: 'sec3_1',
          sectionTitle: 'Bài đọc 3 - Phần 1: Choose ONE correct answer (Questions 21–28 / 1–8)',
          sectionInstruction: 'Choose ONE correct answer (A, B, C, or D).',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          isSectionStart: true,
          question: 'What is the main trend described in Paragraph A?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Fewer students are choosing to study in foreign countries.' },
            { letter: 'B', text: 'Traditional English-speaking countries are closing their universities to foreigners.' },
            { letter: 'C', text: 'More international students are now choosing destinations in Europe and Asia.' },
            { letter: 'D', text: 'Australia has become the most popular study destination in the world.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'Today, countries in continental Europe and Asia—such as Germany, the Netherlands, China, and Malaysia—are attracting record numbers of foreign students.',
          explanation: 'Đoạn A cho biết bản đồ giáo dục đại học toàn cầu đang thay đổi nhanh chóng: các quốc gia châu Âu lục địa và châu Á (như Đức, Hà Lan, Trung Quốc, Malaysia) đang thu hút lượng kỷ lục sinh viên nước ngoài. Đáp án đúng là C.'
        },
        {
          id: 'p3_q22',
          number: 22,
          romanNumber: '2',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'According to Paragraph B, why are some European countries attracting more overseas students?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Their tuition fees are much cheaper, and many courses are taught in English.' },
            { letter: 'B', text: 'They do not require students to have any previous qualifications.' },
            { letter: 'C', text: 'They guarantee a full-time job to every graduate.' },
            { letter: 'D', text: 'They only accept students from English-speaking countries.' }
          ],
          primaryAnswer: 'A',
          acceptedAnswers: ['A', 'a'],
          evidence: 'In contrast, several European nations offer very low or even zero tuition fees at public universities, including for overseas students. Second, many universities in non-English-speaking countries now teach full degree programmes in English.',
          explanation: 'Đoạn B nêu rõ hai lý do: học phí đại học công lập rất thấp hoặc miễn phí ("very low or even zero tuition fees") và nhiều trường giảng dạy toàn bộ chương trình cấp bằng bằng tiếng Anh ("teach full degree programmes in English"). Đáp án đúng là A.'
        },
        {
          id: 'p3_q23',
          number: 23,
          romanNumber: '3',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'What is a “branch campus” in Paragraph C?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'A small rural school for primary education.' },
            { letter: 'B', text: 'A local office where students apply for visas.' },
            { letter: 'C', text: 'A campus opened by a foreign university in another country.' },
            { letter: 'D', text: 'An online website for distance learning.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'Instead of students travelling halfway across the world, well-known British, American, and Australian universities have built campuses in Asian and Middle Eastern cities.',
          explanation: 'Đoạn C giải thích "international branch campuses" (phân hiệu quốc tế) là việc các trường đại học danh tiếng của Anh, Mỹ, Úc xây dựng cơ sở đào tạo ngay tại các thành phố ở châu Á và Trung Đông. Đáp án đúng là C.'
        },
        {
          id: 'p3_q24',
          number: 24,
          romanNumber: '4',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'How do local students benefit from international branch campuses (Paragraph C)?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'They can travel to the UK or the US for free.' },
            { letter: 'B', text: 'They can obtain a global degree more cheaply without leaving home.' },
            { letter: 'C', text: 'They do not need to learn English to graduate.' },
            { letter: 'D', text: 'They can finish their degree in half the usual time.' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'This allows local students to earn an internationally recognised degree at a much lower cost while staying close to their families.',
          explanation: 'Đoạn C cho biết phân hiệu quốc tế giúp sinh viên bản địa nhận bằng cấp được công nhận toàn cầu với chi phí thấp hơn nhiều mà vẫn ở gần gia đình ("earn an internationally recognised degree at a much lower cost while staying close to their families"). Đáp án đúng là B.'
        },
        {
          id: 'p3_q25',
          number: 25,
          romanNumber: '5',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'Why do employers often prefer job applicants who have studied abroad (Paragraph D)?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Because overseas graduates ask for lower salaries.' },
            { letter: 'B', text: 'Because they are seen as more adaptable and able to work with diverse people.' },
            { letter: 'C', text: 'Because foreign universities always have harder exams.' },
            { letter: 'D', text: 'Because they have more years of full-time office experience.' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'They believe these applicants are more open-minded, confident, and ready to work effectively in multicultural teams.',
          explanation: 'Đoạn D chỉ ra nhà tuyển dụng đánh giá cao ứng viên có kinh nghiệm học tập ở nước ngoài vì họ cởi mở, tự tin hơn và sẵn sàng làm việc hiệu quả trong các nhóm đa văn hóa ("ready to work effectively in multicultural teams"). Đáp án đúng là B.'
        },
        {
          id: 'p3_q26',
          number: 26,
          romanNumber: '6',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'What does the concern about ‘Westernisation’ in Paragraph E mean?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Western students are refusing to study in Asian universities.' },
            { letter: 'B', text: 'Western educational ideas may push aside local cultures and knowledge.' },
            { letter: 'C', text: 'Universities are spending too much money on Western sports.' },
            { letter: 'D', text: 'Students in the West are not learning foreign languages.' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'One worry is that globalisation can turn into ‘Westernisation’, where Western textbooks, teaching methods, and business models dominate universities everywhere. Critics warn that local traditions, languages, and valuable cultural knowledge could be forgotten if education only flows in one direction.',
          explanation: 'Đoạn E giải thích nỗi lo "Phương Tây hóa" (Westernisation): giáo trình, phương pháp giảng dạy và mô hình phương Tây chi phối khắp nơi khiến truyền thống, ngôn ngữ và tri thức văn hóa bản địa có nguy cơ bị lãng quên. Đáp án đúng là B.'
        },
        {
          id: 'p3_q27',
          number: 27,
          romanNumber: '7',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'According to Paragraph F, who currently benefits most from international education in developing countries?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Students living in rural villages.' },
            { letter: 'B', text: 'All young people who apply for scholarships.' },
            { letter: 'C', text: 'Well-off families living in large cities.' },
            { letter: 'D', text: 'Older adults returning to college after retirement.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'In many cases, it is mainly wealthier families in major cities who can take advantage of these opportunities, while talented students from poorer or rural backgrounds are left out.',
          explanation: 'Đoạn F nêu rõ chủ yếu các gia đình khá giả ở những thành phố lớn mới có điều kiện tận dụng cơ hội giáo dục quốc tế ("mainly wealthier families in major cities" — từ đồng nghĩa: wealthier = well-off). Đáp án đúng là C.'
        },
        {
          id: 'p3_q28',
          number: 28,
          romanNumber: '8',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          question: 'What is NOT mentioned as a personal benefit of studying abroad in Paragraph D?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Becoming more independent.' },
            { letter: 'B', text: 'Improving foreign language abilities.' },
            { letter: 'C', text: 'Making friends from different countries.' },
            { letter: 'D', text: 'Earning more money while studying part-time.' }
          ],
          primaryAnswer: 'D',
          acceptedAnswers: ['D', 'd'],
          evidence: 'Students who live in a foreign country learn how to be independent, solve everyday problems, and adapt to new teaching styles. They also build international friendships and improve their language skills.',
          explanation: 'Đoạn D đề cập đến tính tự lập (A), kỹ năng ngôn ngữ (B) và kết bạn quốc tế (C), nhưng KHÔNG đề cập đến việc kiếm nhiều tiền hơn khi đi làm thêm bán thời gian (D). Đáp án đúng là D.'
        },
        {
          id: 'p3_q29',
          number: 29,
          romanNumber: '9',
          sectionId: 'sec3_2',
          sectionTitle: 'Bài đọc 3 - Phần 2: Choose TWO correct answers (Questions 29–30 / 9–10)',
          sectionInstruction: 'Choose TWO correct answers (A, B, C, or D).',
          wordLimit: 'TWO LETTERS (A, B, C, or D)',
          maxWords: 2,
          maxChoices: 2,
          isSectionStart: true,
          question: 'According to the passage, which TWO ways do universities make themselves more welcoming to international students?',
          placeholder: 'Chọn 2 đáp án (A, B, C, hoặc D)...',
          options: [
            { letter: 'A', text: 'By offering clear and easy application processes.' },
            { letter: 'B', text: 'By providing free flights to students’ home countries.' },
            { letter: 'C', text: 'By delivering degree programmes in English.' },
            { letter: 'D', text: 'By removing all written exams from their courses.' }
          ],
          primaryAnswer: 'A, C',
          acceptedAnswers: [
            'A, C',
            'A and C',
            'C, A',
            'C and A',
            'A C',
            'C A',
            'A & C',
            'C & A'
          ],
          evidence: 'By offering English-taught courses and simple application processes, these institutions have made themselves much more student-friendly.',
          explanation: 'Đoạn B khẳng định các trường đại học trở nên thân thiện hơn với sinh viên quốc tế nhờ: 1) Quy trình nộp hồ sơ đơn giản, rõ ràng (A - "simple application processes"); 2) Giảng dạy các chương trình cấp bằng bằng tiếng Anh (C - "English-taught courses"). Đáp án đúng là A và C.'
        },
        {
          id: 'p3_q30',
          number: 30,
          romanNumber: '10',
          sectionId: 'sec3_2',
          wordLimit: 'TWO LETTERS (A, B, C, or D)',
          maxWords: 2,
          maxChoices: 2,
          question: 'According to Paragraphs E and F, which TWO problems are associated with the internationalisation of education?',
          placeholder: 'Chọn 2 đáp án (A, B, C, hoặc D)...',
          options: [
            { letter: 'A', text: 'Local cultural knowledge may be lost if ideas only come from the West.' },
            { letter: 'B', text: 'International students often struggle to make friends with locals.' },
            { letter: 'C', text: 'Poorer students in developing nations still have limited access to these opportunities.' },
            { letter: 'D', text: 'Employers do not recognise degrees earned at branch campuses.' }
          ],
          primaryAnswer: 'A, C',
          acceptedAnswers: [
            'A, C',
            'A and C',
            'C, A',
            'C and A',
            'A C',
            'C A',
            'A & C',
            'C & A'
          ],
          evidence: 'Para E: "...local traditions, languages, and valuable cultural knowledge could be forgotten if education only flows in one direction." Para F: "...mainly wealthier families in major cities who can take advantage of these opportunities, while talented students from poorer or rural backgrounds are left out."',
          explanation: 'Hai vấn đề được nêu tại đoạn E và F là: 1) Tri thức văn hóa bản địa có thể bị mai một nếu giáo dục chỉ tiếp thu một chiều từ phương Tây (A - đoạn E); 2) Học sinh có hoàn cảnh khó khăn hoặc ở vùng nông thôn tại các nước đang phát triển vẫn bị hạn chế cơ hội tiếp cận (C - đoạn F). Đáp án đúng là A và C.'
        }
      ]
    }
  ]
};

// Flatten all questions across passages to ensure direct access and consistent grading
PRE_IELTS_READING_3_DETAIL.questions = PRE_IELTS_READING_3_DETAIL.passages.flatMap(p => p.questions || []);
