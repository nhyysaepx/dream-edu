// Pre-IELTS Listening 3: Group Presentations & Section 3 Practice
// Detail data for homework assignment pre-ielts-listening-3
// Audio tracks: Track 21–24 (Skills development) & Track 25–27 (Exam practice Section 3)

export const PRE_IELTS_LISTENING_3_DETAIL = {
  id: 'pre-ielts-listening-3',
  title: 'HOMEWORK - Listening 3: Group Presentations (Section 3)',
  level: 'Pre IELTS',
  levelId: 'pre-ielts',
  session: 'Buổi 3 - Pre-IELTS Listening (Section 3: Academic Discussion)',
  skill: 'Listening',
  vocabId: 'pre-ielts-listening-3',
  description:
    'Trọn bộ bài tập về nhà Listening Buổi 3 gồm 7 bài nghe (Tracks 21–27, tổng 22 câu hỏi) rèn luyện kỹ năng nghe thảo luận nhóm trong IELTS Section 3: nhận diện ý kiến từng người nói, hoàn thành ghi chú (Note Completion), dán nhãn sơ đồ (Diagram Labelling), chọn nhiều đáp án (Choose TWO) và đề thi thực hành Section 3.',
  totalQuestions: 22,
  duration: '40 - 50 phút',
  passages: [
    {
      id: 'p1',
      number: 1,
      title: 'Exercise 1: Choosing a Presentation Topic (Track 21)',
      shortTitle: 'Ex 1: Track 21',
      hasAudio: true,
      audioSrc: '/audio/homework/pre_ielts/listening_3/track_21.mp3',
      trackLabel: 'Audio Track 21',
      instruction:
        'You will hear a group of students talking about a project they are planning to present. Choose the correct letter, A, B or C.',
      tip: 'Exam Tip: Trong dạng bài có nhiều người nói (Section 3), hãy xác định tên từng người nói càng sớm càng tốt và ghi chú nhanh ý kiến của họ. Với câu hỏi trắc nghiệm, luôn đọc hết tất cả các phương án trước khi chọn vì nhiều đáp án gây nhiễu trông khá giống nhau.',
      transcript: `Track 21 Audio Transcript:
Mandy: Okay everyone, the first thing we have to decide is our topic. I mean, what exactly are we going to talk about? We know the course is art history, and the subject is Italian painting, but that's still too big. We have to choose a particular topic. What do you think, Mandy?
Student 2: I think we should concentrate on a single painter.
Edward: But, on the other hand, if we discuss more than one artist, it'll be easier to make comparisons and show the differences between them.
Farouk: That's a good idea, Edward. It'll give us more to discuss.
Mandy: Right. So the next thing is to decide which artists to look at. I think we should definitely include Michelangelo. You know, he painted the ceiling of the Sistine Chapel in Rome. He's very famous. And what about Leonardo da Vinci? They were both great painters. What do you think, Beth?
Beth: They're okay, I suppose, but don't you think everyone else will choose them? How about Botticelli? His painting is very different from the other two.
Farouk: I agree with Beth. Why don't we have Michelangelo and Botticelli?
Edward: I'm happy with that. Everyone else okay with it?`,
      questions: [
        {
          id: 'pil3_p1_q1',
          number: 1,
          question: 'i. Italian painting is',
          options: [
            { letter: 'A', text: 'the subject' },
            { letter: 'B', text: 'the topic' },
            { letter: 'C', text: 'course' },
          ],
          acceptedAnswers: ['A', 'the subject'],
          primaryAnswer: 'A',
          evidence:
            "We know the course is art history, and the subject is Italian painting, but that's still too big.",
          explanation:
            'Người nói phân biệt rõ ba khái niệm: "course" là art history (lịch sử nghệ thuật), "subject" là Italian painting (hội họa Ý), còn "topic" cụ thể là điều cả nhóm vẫn đang phải chọn. Vì vậy đáp án đúng là A (the subject).',
        },
        {
          id: 'pil3_p1_q2',
          number: 2,
          question: 'ii. Who originally wants to discuss one painter?',
          options: [
            { letter: 'A', text: 'Edward' },
            { letter: 'B', text: 'Farouk' },
            { letter: 'C', text: 'Mandy' },
          ],
          acceptedAnswers: ['C', 'Mandy'],
          primaryAnswer: 'C',
          evidence:
            'What do you think, Mandy? ... I think we should concentrate on a single painter.',
          explanation:
            'Khi được hỏi ý kiến ("What do you think, Mandy?"), Mandy đề xuất chỉ tập trung vào một họa sĩ duy nhất ("concentrate on a single painter"). Edward phản biện nên bàn về nhiều hơn một họa sĩ để dễ so sánh, và Farouk đồng ý với Edward. Do đó đáp án là C (Mandy).',
        },
        {
          id: 'pil3_p1_q3',
          number: 3,
          question: 'iii. Mandy suggests',
          options: [
            { letter: 'A', text: 'Michelangelo and Botticelli.' },
            { letter: 'B', text: 'Michelangelo.' },
            { letter: 'C', text: 'Michelangelo and Leonardo da Vinci.' },
          ],
          acceptedAnswers: ['C', 'Michelangelo and Leonardo da Vinci.'],
          primaryAnswer: 'C',
          evidence:
            "I think we should definitely include Michelangelo. ... And what about Leonardo da Vinci? They were both great painters.",
          explanation:
            'Khi bàn xem chọn những họa sĩ nào, đề xuất được đưa ra là kết hợp cả Michelangelo và Leonardo da Vinci ("definitely include Michelangelo... And what about Leonardo da Vinci?"). Botticelli là do Beth gợi ý sau đó (phương án A là kết quả chốt cuối cùng của cả nhóm, không phải gợi ý ban đầu của Mandy). Đáp án đúng là C.',
        },
        {
          id: 'pil3_p1_q4',
          number: 4,
          question: 'iv. Beth suggests Botticelli because',
          options: [
            { letter: 'A', text: 'everyone else will choose him.' },
            { letter: 'B', text: 'his style of painting is different.' },
            { letter: 'C', text: "he's a great artist." },
          ],
          acceptedAnswers: ['B', 'his style of painting is different.'],
          primaryAnswer: 'B',
          evidence:
            "They're okay, I suppose, but don't you think everyone else will choose them? How about Botticelli? His painting is very different from the other two.",
          explanation:
            'Beth chê Michelangelo và Leonardo da Vinci vì cho rằng ai cũng sẽ chọn hai người đó ("everyone else will choose them" — bẫy ở câu A), rồi gợi ý Botticelli với lý do phong cách vẽ của ông rất khác biệt ("His painting is very different from the other two"). Đáp án đúng là B.',
        },
      ],
    },
    {
      id: 'p2',
      number: 2,
      title: 'Exercise 2: Planning Presentation Slides (Track 22)',
      shortTitle: 'Ex 2: Track 22',
      hasAudio: true,
      audioSrc: '/audio/homework/pre_ielts/listening_3/track_22.mp3',
      trackLabel: 'Audio Track 22',
      wordLimit: 'NO MORE THAN TWO WORDS OR A NUMBER',
      maxWords: 2,
      instruction:
        'Now you will hear the students planning the slides they are going to prepare for their group presentation. Complete the notes below. Write NO MORE THAN TWO WORDS OR A NUMBER for each answer.',
      transcript: `Track 22 Audio Transcript:
Edward: Right guys, let's have a look at what we're going to put in the slides. The first slide's going to be the introduction, isn't it? So, I guess it should have a title. How about "Michelangelo and Botticelli: a comparison"?
Mandy: Yeah. So, we've got the title. Don't you think we should make a list of bullet points for each of the slides in the presentation?
Farouk: Oh yes, definitely. How many slides do we have to do?
Edward: Well, the presentation's 10 minutes long, so we should probably have a maximum of six slides. Remember that Beth's already got two slides about Botticelli.
Mandy: Well, why don't we do two slides each? That'd be eight, including the introduction and the conclusion.
Edward: That sounds fair enough. Let's do that. So, who's going to do the rest of the slides?
Farouk: I can start off with the introduction, and then I could do the conclusion and the summary at the end. What do you think?
Beth: Great. I'd like to talk about Michelangelo's paintings. I've done quite a lot of reading about them.
Edward: Fine. So I could do a couple of slides showing how Michelangelo and Botticelli are similar and how they're different.`,
      questions: [
        {
          id: 'pil3_p2_q5',
          number: 5,
          type: 'short_answer',
          groupHeader: 'Presentation Notes (Questions 1–4)',
          groupContext: `Intro: Michelangelo and Botticelli (1) .......................................\n\nTotal no. of slides: (2) ................\n\n• Intro\n• 2 slides each Michelangelo and Botticelli\n• 2 slides: How Michelangelo and Botticelli are (3) ............................. and how they are (4) .......................\n• Conclusion`,
          question: '1. Intro: Michelangelo and Botticelli (1) _______',
          placeholder: 'Điền tối đa 2 từ...',
          acceptedAnswers: ['a comparison', 'comparison'],
          primaryAnswer: 'a comparison',
          evidence: 'How about "Michelangelo and Botticelli: a comparison"?',
          explanation:
            'Edward đề xuất tiêu đề cho slide mở đầu là "Michelangelo and Botticelli: a comparison". Lưu ý giữ đúng giới hạn tối đa hai từ: "a comparison" (2 từ).',
        },
        {
          id: 'pil3_p2_q6',
          number: 6,
          type: 'short_answer',
          question: '2. Total no. of slides: (2) _______',
          placeholder: 'Điền 1 số hoặc chữ số...',
          acceptedAnswers: ['8', 'eight'],
          primaryAnswer: '8',
          evidence:
            "Well, why don't we do two slides each? That'd be eight, including the introduction and the conclusion.",
          explanation:
            'Bẫy gây nhiễu: Edward ban đầu nói nên có tối đa 6 slide ("a maximum of six slides"), nhưng ngay sau đó Mandy đề xuất mỗi người làm 2 slide, tổng cộng sẽ là 8 slide ("That\'d be eight") bao gồm mở bài và kết luận, và Edward đồng ý. Đáp án đúng là 8 (hoặc eight).',
        },
        {
          id: 'pil3_p2_q7',
          number: 7,
          type: 'short_answer',
          question: '3. 2 slides: How Michelangelo and Botticelli are (3) _______ ...',
          placeholder: 'Điền 1 từ...',
          acceptedAnswers: ['similar'],
          primaryAnswer: 'similar',
          evidence:
            'So I could do a couple of slides showing how Michelangelo and Botticelli are similar and how they\'re different.',
          explanation:
            'Edward nhận làm hai slide so sánh hai họa sĩ giống nhau như thế nào ("how Michelangelo and Botticelli are similar") và khác nhau ra sao. Cần điền tính từ "similar".',
        },
        {
          id: 'pil3_p2_q8',
          number: 8,
          type: 'short_answer',
          question: '4. ... and how they are (4) _______',
          placeholder: 'Điền 1 từ...',
          acceptedAnswers: ['different'],
          primaryAnswer: 'different',
          evidence:
            'So I could do a couple of slides showing how Michelangelo and Botticelli are similar and how they\'re different.',
          explanation:
            'Vế sau trong câu của Edward là "and how they\'re different". Cần điền tính từ "different".',
        },
      ],
    },
    {
      id: 'p3',
      number: 3,
      title: 'Exercise 3: Designing a Slide Layout (Track 23)',
      shortTitle: 'Ex 3: Track 23',
      hasAudio: true,
      audioSrc: '/audio/homework/pre_ielts/listening_3/track_23.mp3',
      trackLabel: 'Audio Track 23',
      wordLimit: 'NO MORE THAN TWO WORDS',
      maxWords: 2,
      instruction:
        'Listen to two of the students discussing the best way to design a slide and label the drawing below. Write NO MORE THAN TWO WORDS for each answer.',
      tip: 'Exam Tip: Trước khi nghe dạng bài dán nhãn sơ đồ, hãy quan sát kỹ vị trí các mũi tên trên hình (khung tiêu đề trên cùng, các dấu đầu dòng bên trái, hình ảnh ở dưới) để dự đoán từ loại cần điền.',
      transcript: `Track 23 Audio Transcript:
Beth: We want the presentation to look as if it's been made by a team, don't we, Edward? I think we should have one design for all the slides. Do you agree?
Edward: Oh yes, of course. We don't want a different colour for each slide. Shall we design a slide now for the rest of the group to use?
Beth: Yes, let's do that. Let's have a look. This slide has the program icon on the title box. Shall we keep it there?
Edward: No, I don't think so. It hasn't got anything to do with the presentation. Let's take that off.
Beth: Fine. And I think we should keep the blue bullet points. They match the light blue title box. What do you think about putting images in each slide?
Edward: Oh, absolutely. I think we should put at least one image in each slide.
Beth: Good. We're agreed then. Let's send this slide to the others, shall we?`,
      questions: [
        {
          id: 'pil3_p3_q9',
          number: 9,
          type: 'short_answer',
          groupHeader: 'Slide Layout Diagram (Questions 1–3)',
          groupContext:
            'Mô tả sơ đồ Slide: Phía trên cùng là khung tiêu đề (1) có chữ P cách điệu; phần nội dung chính bên dưới gồm 3 chấm tròn đầu dòng bên trái (2) và một bức ảnh nhỏ ở phía dưới (3).',
          question: '1. (pointing to the top header box) _______',
          placeholder: 'Điền tối đa 2 từ...',
          acceptedAnswers: ['title box', 'the title box'],
          primaryAnswer: 'title box',
          evidence:
            'This slide has the program icon on the title box. Shall we keep it there? ... They match the light blue title box.',
          explanation:
            'Bẫy gây nhiễu: Beth nhắc tới "program icon" nằm trên khung tiêu đề, nhưng Edward quyết định bỏ nó đi ("Let\'s take that off"). Tên gọi chính xác của khung phía trên cùng là "title box" (giới hạn tối đa 2 từ nên không dùng "light blue title box").',
        },
        {
          id: 'pil3_p3_q10',
          number: 10,
          type: 'short_answer',
          question: '2. (pointing to the three bullet circles) _______',
          placeholder: 'Điền tối đa 2 từ...',
          acceptedAnswers: ['bullet points', 'the bullet points', 'blue bullet points'],
          primaryAnswer: 'bullet points',
          evidence: 'And I think we should keep the blue bullet points.',
          explanation:
            'Beth nói nên giữ lại các dấu đầu dòng màu xanh ("keep the blue bullet points") vì hợp với màu khung tiêu đề. Đáp án chuẩn là "bullet points".',
        },
        {
          id: 'pil3_p3_q11',
          number: 11,
          type: 'short_answer',
          question: '3. (pointing to the picture at the bottom) _______',
          placeholder: 'Điền tối đa 2 từ...',
          acceptedAnswers: ['image', 'images', 'an image', 'one image'],
          primaryAnswer: 'image',
          evidence:
            'What do you think about putting images in each slide? ... I think we should put at least one image in each slide.',
          explanation:
            'Hai bạn thống nhất đặt ít nhất một hình ảnh ("at least one image") vào mỗi slide. Vì sơ đồ chỉ vào một khung hình ở cuối slide, đáp án là "image" (hoặc "images").',
        },
      ],
    },
    {
      id: 'p4',
      number: 4,
      title: 'Exercise 4: Deciding the Slide Order (Track 24)',
      shortTitle: 'Ex 4: Track 24',
      hasAudio: true,
      audioSrc: '/audio/homework/pre_ielts/listening_3/track_24.mp3',
      trackLabel: 'Audio Track 24',
      instruction:
        'Listen to the four students discussing their presentation and choose the TWO correct answers.',
      tip: 'Exam Tip: Với dạng câu hỏi chọn nhiều đáp án (Choose TWO), hãy gạch bỏ các phương án sai ngay khi nghe được thông tin phủ định hoặc thông tin đã chốt từ trước.',
      transcript: `Track 24 Audio Transcript:
Farouk: Okay everyone, I've put all our slides together, so we can see if we're happy with the presentation. I think we need to check that we all agree with the order. There's nothing to decide about my slides, the introduction and the conclusion. Obviously one of my slides goes at the beginning, and the other one at the end. Edward's slides, comparing the two artists, will have to go after Beth's and Mandy's. What we need to decide is which artist should go first, Michelangelo or Botticelli.
Mandy: Well, Michelangelo is more famous than Botticelli, isn't he? I mean, everyone's heard of him. Maybe he should go first. What do you think, Beth?
Beth: Um, I'm not sure that just being famous is a good reason to put him first.
Edward: Okay, so isn't it sensible to put the artist who was born earlier first? Who was that? When was Michelangelo born?
Mandy: In 1475.
Edward: And Botticelli?
Beth: In 1445.
Edward: So, let's put Botticelli first and follow with Michelangelo.`,
      questions: [
        {
          id: 'pil3_p4_q12',
          number: 12,
          maxChoices: 2,
          question: 'What do the students have to decide? (Chọn 2 đáp án)',
          options: [
            {
              letter: 'A',
              text: 'whether or not to put the slides about Botticelli before Michelangelo',
            },
            { letter: 'B', text: 'which artist is most famous' },
            { letter: 'C', text: 'which artist Beth will talk about' },
            { letter: 'D', text: "where to put Farouk's slides" },
            { letter: 'E', text: 'whether to talk about Michelangelo first' },
          ],
          acceptedAnswers: ['A, E', 'A and E', 'AE'],
          primaryAnswer: 'A, E',
          evidence:
            "There's nothing to decide about my slides, the introduction and the conclusion. ... What we need to decide is which artist should go first, Michelangelo or Botticelli.",
          explanation:
            'Farouk khẳng định vị trí slide của mình đã rõ ràng (loại D) và việc Beth nói về Botticelli đã chốt ở bài trước (loại C). Việc Michelangelo nổi tiếng hơn chỉ là một lý do Mandy đưa ra chứ không phải câu hỏi cần quyết định (loại B). Điều cả nhóm cần quyết định là chọn họa sĩ nào trình bày trước — tức là có đặt Botticelli trước Michelangelo hay không (A) và có nói về Michelangelo trước hay không (E).',
        },
      ],
    },
    {
      id: 'p5',
      number: 5,
      title: 'Exam Practice — Section 3: Questions 1–4 (Track 25)',
      shortTitle: 'Exam Q1–4 (Track 25)',
      hasAudio: true,
      audioSrc: '/audio/homework/pre_ielts/listening_3/track_25.mp3',
      trackLabel: 'Audio Track 25',
      instruction:
        'Listen to the recording of three students talking to their tutor about the presentation they are planning. Choose the correct letter, A, B or C.',
      transcript: `Track 25 Audio Transcript:
Narrator: Section three. You will hear three students talking to their tutor about the presentation they are planning. First, in the exam, you will have 20 seconds to look at questions 1 to 4.
Narrator: Listen carefully and answer questions 1 to 4.
Tutor: Good morning everyone. So, you're going to tell me about your presentation. First of all, what's your topic? Did you say you were going to talk about the uses of mobile phones?
Student 1: Uh, not exactly. We're actually going to explain the dangers of using mobile phones.
Tutor: Ah, okay. That sounds interesting. What are you going to discuss exactly?
Student 1: Well, we've planned to divide the presentation into three sections. We'll have an introduction explaining why we think it's important to understand the dangers of mobiles. Then, on the second slide, we'll have a list of the different types of danger, and then on the last slide, we're going to suggest ways of staying out of danger when you use a mobile.
Student 2: Yes, we want to start by telling the audience that using a mobile phone can be dangerous, and then go into more detail in the next part.
Tutor: Okay, but before you talk about the dangers of mobiles, I think you should mention the advantages. You could put that in your introduction. It balances up the argument a bit.
Student 2: Oh, yes, I see what you mean. Right, we'll do that.
Narrator: Before you hear the next part of the conversation, in the exam, you will have 20 seconds to look at questions 5 to 7.`,
      questions: [
        {
          id: 'pil3_p5_q13',
          number: 13,
          question: 'Q1 (i). The topic of the presentation is',
          options: [
            { letter: 'A', text: 'how mobile phones are designed.' },
            { letter: 'B', text: 'the risks caused by mobile phones.' },
            { letter: 'C', text: 'how mobile phones are used.' },
          ],
          acceptedAnswers: ['B', 'the risks caused by mobile phones.'],
          primaryAnswer: 'B',
          evidence:
            "Did you say you were going to talk about the uses of mobile phones? ... Uh, not exactly. We're actually going to explain the dangers of using mobile phones.",
          explanation:
            'Giảng viên hỏi có phải chủ đề là công dụng của điện thoại ("uses of mobile phones" — bẫy ở câu C) không, nhưng sinh viên đính chính là họ sẽ giải thích những mối nguy hiểm khi sử dụng điện thoại ("the dangers of using mobile phones"). "Dangers" đồng nghĩa với "risks". Đáp án đúng là B.',
        },
        {
          id: 'pil3_p5_q14',
          number: 14,
          question: 'Q2 (ii). The introduction explains the',
          options: [
            { letter: 'A', text: 'dangers of mobile phones.' },
            { letter: 'B', text: 'importance of mobile phones.' },
            {
              letter: 'C',
              text: 'importance of understanding the dangers of mobile phones.',
            },
          ],
          acceptedAnswers: [
            'C',
            'importance of understanding the dangers of mobile phones.',
          ],
          primaryAnswer: 'C',
          evidence:
            "We'll have an introduction explaining why we think it's important to understand the dangers of mobiles.",
          explanation:
            'Phần mở đầu giải thích lý do tại sao việc hiểu rõ các mối nguy hiểm của điện thoại là quan trọng ("why we think it\'s important to understand the dangers of mobiles"). Các phương án A và B chỉ là một phần ý hoặc bị đánh tráo đối tượng. Đáp án đúng là C.',
        },
        {
          id: 'pil3_p5_q15',
          number: 15,
          question: 'Q3 (iii). On the second slide, the students are planning to',
          options: [
            { letter: 'A', text: 'explain why mobile phones are dangerous.' },
            { letter: 'B', text: 'point out some different kinds of risks.' },
            { letter: 'C', text: 'mention ways to avoid the risks.' },
          ],
          acceptedAnswers: ['B', 'point out some different kinds of risks.'],
          primaryAnswer: 'B',
          evidence:
            "Then, on the second slide, we'll have a list of the different types of danger",
          explanation:
            'Trên slide thứ hai, nhóm liệt kê các loại nguy hiểm khác nhau ("a list of the different types of danger" = "point out some different kinds of risks"). Phương án C (cách tránh rủi ro) thuộc về slide cuối cùng ("on the last slide"). Đáp án đúng là B.',
        },
        {
          id: 'pil3_p5_q16',
          number: 16,
          question: 'Q4 (iv). The tutor suggests',
          options: [
            { letter: 'A', text: 'not discussing the dangers of mobile phones.' },
            { letter: 'B', text: 'discussing the benefits of mobile phones.' },
            { letter: 'C', text: 'having an argument.' },
          ],
          acceptedAnswers: ['B', 'discussing the benefits of mobile phones.'],
          primaryAnswer: 'B',
          evidence:
            'before you talk about the dangers of mobiles, I think you should mention the advantages. You could put that in your introduction. It balances up the argument a bit.',
          explanation:
            'Giảng viên khuyên nhóm nên đề cập đến các lợi ích ("mention the advantages" = "discussing the benefits") của điện thoại di động trong phần mở đầu để cân bằng lập luận ("balances up the argument" — bẫy từ khóa ở câu C). Đáp án đúng là B.',
        },
      ],
    },
    {
      id: 'p6',
      number: 6,
      title: 'Exam Practice — Section 3: Questions 5–7 (Track 26)',
      shortTitle: 'Exam Q5–7 (Track 26)',
      hasAudio: true,
      audioSrc: '/audio/homework/pre_ielts/listening_3/track_26.mp3',
      trackLabel: 'Audio Track 26',
      wordLimit: 'ONE WORD ONLY',
      maxWords: 1,
      instruction:
        'Listen to the next part of the recording and complete the slides. Write ONE WORD ONLY for each answer.',
      transcript: `Track 26 Audio Transcript:
Narrator: Now listen and answer questions 5 to 7.
Tutor: So, shall we have a look at your presentation? Did you bring it with you?
Student 1: I've got it here on a memory stick. Can we show you on your computer?
Tutor: Yes, that's fine. Let's have a look. Hmm, right. As you say, you're going to add the advantages of using mobile phones to the first slide. Good. Who's going to explain the second slide with all the dangers?
Student 1: That's me. Do you think I've got enough detail?
Tutor: Yes. I think there's plenty of information, but I think it's all a bit mixed up at the moment. I mean, you've got dangers like getting headaches in the same list as having car accidents and being robbed in the street. They're all different types of danger, aren't they? I think you should divide them into groups, maybe under separate titles like health, accidents, and security.
Student 1: Oh right, yes, thank you. That will make it much clearer to the audience. Hmm, okay.
Tutor: Now, in the third slide, you can put your suggestions for staying away from each of these dangers under separate titles.
Narrator: Before you hear the rest of the conversation, in the exam, you will have 20 seconds to look at questions 8 to 10.`,
      questions: [
        {
          id: 'pil3_p6_q17',
          number: 17,
          type: 'short_answer',
          groupHeader: 'Presentation Slides Outline (Questions 5–7)',
          groupContext: `Slide 1 — Introduction:\n(5) .......................................\n\nSlide 2:\n• Health\n• (6) .......................................\n• Security\n\nSlide 3:\n(7) ....................................... for avoiding dangers`,
          question: 'Q5. Slide 1 — Introduction: (5) _______',
          placeholder: 'Điền ĐÚNG 1 TỪ...',
          acceptedAnswers: ['advantages'],
          primaryAnswer: 'advantages',
          evidence:
            "As you say, you're going to add the advantages of using mobile phones to the first slide.",
          explanation:
            'Giảng viên xác nhận sinh viên sẽ bổ sung phần "advantages" (lợi ích) của việc dùng điện thoại vào slide đầu tiên. Giới hạn ONE WORD ONLY, giữ nguyên dạng số nhiều "advantages".',
        },
        {
          id: 'pil3_p6_q18',
          number: 18,
          type: 'short_answer',
          question: 'Q6. Slide 2 — Health / (6) _______ / Security',
          placeholder: 'Điền ĐÚNG 1 TỪ...',
          acceptedAnswers: ['accidents'],
          primaryAnswer: 'accidents',
          evidence:
            'I think you should divide them into groups, maybe under separate titles like health, accidents, and security.',
          explanation:
            'Giảng viên gợi ý chia các mối nguy hiểm thành 3 nhóm tiêu đề riêng: "health, accidents, and security". Từ còn thiếu giữa Health và Security là "accidents" (số nhiều).',
        },
        {
          id: 'pil3_p6_q19',
          number: 19,
          type: 'short_answer',
          question: 'Q7. Slide 3 — (7) _______ for avoiding dangers',
          placeholder: 'Điền ĐÚNG 1 TỪ...',
          acceptedAnswers: ['suggestions'],
          primaryAnswer: 'suggestions',
          evidence:
            'Now, in the third slide, you can put your suggestions for staying away from each of these dangers under separate titles.',
          explanation:
            'Ở slide thứ ba, giảng viên khuyên đặt các đề xuất ("suggestions") để phòng tránh từng mối nguy hiểm ("staying away from each of these dangers" = "for avoiding dangers"). Đáp án là "suggestions".',
        },
      ],
    },
    {
      id: 'p7',
      number: 7,
      title: 'Exam Practice — Section 3: Questions 8–10 (Track 27)',
      shortTitle: 'Exam Q8–10 (Track 27)',
      hasAudio: true,
      audioSrc: '/audio/homework/pre_ielts/listening_3/track_27.mp3',
      trackLabel: 'Audio Track 27',
      wordLimit: 'NO MORE THAN TWO WORDS OR A NUMBER',
      maxWords: 2,
      instruction:
        'Listen to the last part of the recording and complete the sentences. Write NO MORE THAN TWO WORDS OR A NUMBER for each answer.',
      transcript: `Track 27 Audio Transcript:
Narrator: Now listen and answer questions 8 to 10.
Tutor: Have you got any other questions?
Student 2: Um, yes. The presentation should be for 10 minutes, is that right?
Tutor: Yes, but 10 minutes in total, including 3 minutes for questions. So you'll only talk for 7 minutes.
Student 1: That's only two minutes each! We won't be able to say much in that time at all!
Tutor: That's why you have to plan what you're going to say carefully, and make sure you only include the most important information. For instance, you won't have time to give examples, but you could put some images on your slides that show examples without spending time talking about them.
Student 1: Hey, that's a good idea, and the audience can look at them while we talk.
Tutor: And another thing: make sure all the slides have the same style. You should get together and agree on one style for the whole presentation.
Student 2: Okay, we'll do that too. Thanks a lot for your help.
Narrator: That is the end of section three. In the exam, you will have half a minute to check your answers.`,
      questions: [
        {
          id: 'pil3_p7_q20',
          number: 20,
          type: 'short_answer',
          question: 'Q8. The actual talk will last for _______ .',
          placeholder: 'Điền tối đa 2 từ và/hoặc 1 số...',
          acceptedAnswers: ['7 minutes', 'seven minutes', '7 mins'],
          primaryAnswer: '7 minutes',
          evidence:
            "Yes, but 10 minutes in total, including 3 minutes for questions. So you'll only talk for 7 minutes.",
          explanation:
            'Bẫy số liệu: Tổng thời gian là 10 phút ("10 minutes in total"), nhưng đã bao gồm 3 phút hỏi đáp ("3 minutes for questions"). Vì vậy thời lượng nói thực tế ("actual talk") chỉ có 7 phút ("7 minutes").',
        },
        {
          id: 'pil3_p7_q21',
          number: 21,
          type: 'short_answer',
          question: 'Q9. Each student will speak for _______ .',
          placeholder: 'Điền tối đa 2 từ và/hoặc 1 số...',
          acceptedAnswers: ['2 minutes', 'two minutes', '2 mins'],
          primaryAnswer: '2 minutes',
          evidence: "That's only two minutes each!",
          explanation:
            'Sinh viên thốt lên rằng như vậy mỗi người chỉ có 2 phút nói ("two minutes each"). Đáp án là "2 minutes" (hoặc "two minutes").',
        },
        {
          id: 'pil3_p7_q22',
          number: 22,
          type: 'short_answer',
          question: 'Q10. The slides must all have the _______ .',
          placeholder: 'Điền tối đa 2 từ...',
          acceptedAnswers: ['same style'],
          primaryAnswer: 'same style',
          evidence: 'Make sure all the slides have the same style.',
          explanation:
            'Giảng viên nhắc nhở tất cả các slide phải có cùng một phong cách thiết kế ("have the same style"). Chú ý trong câu hỏi đã có sẵn mạo từ "the", nên chỉ điền "same style".',
        },
      ],
    },
  ],
};
