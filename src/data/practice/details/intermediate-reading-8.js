// IELTS Intermediate Reading 8: True / False / Not Given, Sentence Completion & Multiple Choice
// Detail data for practice assignment intermediate-reading-8
// Merged: Original Practice Passage (The Magic of Venice Carnival) + Previous Homework Passage (Swallows in Migration)

export const INTERMEDIATE_READING_8_PRACTICE_DETAIL = {
  id: 'intermediate-reading-8',
  requireVersionedStorage: true,
  title: 'PRACTICE - Reading 8 - Venice Carnival & Swallows in Migration',
  level: 'IELTS Intermediate',
  levelId: 'ielts-foundation',
  category: 'ielts',
  session: 'Buổi 8 - Luyện tập trên lớp (In-Class Practice)',
  skill: 'Reading',
  skillBadge: 'IELTS Reading (TFNG, Completion & Multiple Choice)',
  description: 'Trọn bộ 2 bài đọc luyện tập Reading 8 gồm 21 câu hỏi: Bài 1 (The Magic of Venice Carnival - 7 câu True/False/Not Given) và Bài 2 (Swallows in Migration - 14 câu gồm True/False/Not Given, Sentence Completion & Multiple Choice).',
  totalQuestions: 21,
  duration: '35 - 45 phút',
  strategyTips: [
    'Skim the text quickly to get a general understanding of the topic and main ideas.',
    'Read each statement carefully and underline key words (names, dates, places, qualifying words like "only", "all", "none").',
    'Scan the passage to locate the section containing the key words or their synonyms / parallel expressions.',
    'Compare the statement with the information in the passage carefully: TRUE (agrees), FALSE (contradicts), NOT GIVEN (no information).',
    'For Sentence Completion, strictly follow the word limit (NO MORE THAN TWO WORDS) and copy exact words from the passage.',
    'For Choose TWO Letters (A–F), eliminate distractors that are avoided or described oppositely in the passage.'
  ],
  sections: [
    {
      id: 'sec1',
      title: 'Bài đọc 1: The Magic of Venice Carnival (Questions 1–7)',
      shortTitle: 'Bài 1 (1–7)',
      minQ: 1,
      maxQ: 7,
      instruction: 'Look at the statements and write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.',
      wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
      maxWords: 2
    },
    {
      id: 'sec2',
      title: 'Bài đọc 2: Swallows in Migration (Questions 8–21)',
      shortTitle: 'Bài 2 (8–21)',
      minQ: 8,
      maxQ: 21,
      instruction: 'Questions 8–13 (1–6): True / False / Not Given. Questions 14–19 (7–12): Sentence Completion (NO MORE THAN TWO WORDS). Questions 20–21 (13–14): Choose TWO letters, A–F.',
      wordLimit: 'NO MORE THAN TWO WORDS / ONE OPTION',
      maxWords: 2
    }
  ],
  passages: [
    // =========================================================================
    // PASSAGE 1: THE MAGIC OF VENICE CARNIVAL (QUESTIONS 1 - 7)
    // =========================================================================
    {
      id: 'p1',
      number: 1,
      title: 'The Magic of Venice Carnival',
      shortTitle: 'Bài 1: Venice Carnival',
      shortLabel: 'BÀI ĐỌC 1',
      wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
      maxWords: 2,
      instruction: 'Look at the statements and write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.',
      content: `The Magic of Venice Carnival

In January or February, Venice plays host to the most magical of carnivals. During the carnival, the city is filled with a mass of masked party-goers, posing and dancing, in an attempt to reinvent one of the great traditions of the city. Naturally, it is very crowded and hotels and restaurants are expensive, but it is a unique occasion and a great time to experience this beautiful city.

The carnival was first held in Venice in the 11th century and lasted for over two months. Activities involved a series of formal parties in St Mark’s Square and playing games for money. Regardless of social status, participants wore costumes and masks. Images of the time and occasion are still displayed throughout the city today.

During the 18th century, however, this period of festivities came to an end, and the carnival did not return until 1979. Today, the carnival is extremely popular with people eager to dress up and parade around the city in their masks and costumes.

The weekends are the busiest times at the carnival – the final weekend in particular. During the festivities, you can enjoy live music and take part in a large open-air festival. Costumes are also a major feature of the occasion and there is even a competition to judge the best one. The best ones are usually displayed at the centre of carnival festivities, in the breathtaking St Mark’s Square. Numerous shops in Venice sell these costumes and masks in preparation for this great event.

Perhaps the most attractive aspect of the Venice carnival, though, is the variety of masked balls and parties there are to attend. You do have to pay for these, however, and they can be quite costly. One of the most expensive parties is the Valentine’s Grand Masquerade Ball, held on February 14th at the Palazzo Flangini.`,
      questions: [
        {
          id: 'p1_q1',
          number: 1,
          romanNumber: '1',
          sectionId: 'sec1_1',
          sectionTitle: 'Bài đọc 1: True / False / Not Given (Questions 1–7)',
          sectionInstruction: 'Look at the statements and write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          isSectionStart: true,
          question: 'Before the 20th century, only the rich participated in the carnival.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'FALSE',
          acceptedAnswers: [
            'FALSE',
            'False',
            'false',
            'B',
            'b',
            'B. FALSE',
            'B. False',
            'F'
          ],
          evidence: 'Regardless of social status, participants wore costumes and masks.',
          explanation: 'Đoạn 2 nêu rõ: "Regardless of social status, participants wore costumes and masks" (Bất kể địa vị xã hội, những người tham gia đều mặc trang phục và đeo mặt nạ). Cụm từ "regardless of social status" (bất kể tầng lớp/địa vị xã hội) đối lập trực tiếp với khẳng định "only the rich participated" (chỉ người giàu mới tham gia). Do đó đáp án là FALSE.'
        },
        {
          id: 'p1_q2',
          number: 2,
          romanNumber: '2',
          sectionId: 'sec1_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'The Venice carnival was banned in the 18th century.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'NOT GIVEN',
          acceptedAnswers: [
            'NOT GIVEN',
            'Not Given',
            'not given',
            'C',
            'c',
            'C. NOT GIVEN',
            'C. Not Given',
            'NG'
          ],
          evidence: 'During the 18th century, however, this period of festivities came to an end, and the carnival did not return until 1979.',
          explanation: 'Đoạn 3 cho biết: "During the 18th century, however, this period of festivities came to an end..." (Vào thế kỷ 18, thời kỳ lễ hội này đã kết thúc...). Bài đọc chỉ nêu lễ hội kết thúc chứ không hề đề cập đến việc lễ hội có bị chính quyền ban lệnh cấm (banned) hay không. Do không có thông tin xác thực việc có lệnh cấm hay không, đáp án là NOT GIVEN.'
        },
        {
          id: 'p1_q3',
          number: 3,
          romanNumber: '3',
          sectionId: 'sec1_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'The most popular days at the carnival are during the week.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'FALSE',
          acceptedAnswers: [
            'FALSE',
            'False',
            'false',
            'B',
            'b',
            'B. FALSE',
            'B. False',
            'F'
          ],
          evidence: 'The weekends are the busiest times at the carnival – the final weekend in particular.',
          explanation: 'Đoạn 4 nêu rõ: "The weekends are the busiest times at the carnival – the final weekend in particular" (Những ngày cuối tuần là thời điểm nhộn nhịp nhất của lễ hội – đặc biệt là cuối tuần cuối cùng). "Busiest times" tương ứng với "most popular days", và đó là vào cuối tuần (the weekends) chứ không phải vào các ngày trong tuần (during the week / weekdays). Nhận định này mâu thuẫn với bài đọc, do đó đáp án là FALSE.'
        },
        {
          id: 'p1_q4',
          number: 4,
          romanNumber: '4',
          sectionId: 'sec1_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'None of the festivities take place outside.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'FALSE',
          acceptedAnswers: [
            'FALSE',
            'False',
            'false',
            'B',
            'b',
            'B. FALSE',
            'B. False',
            'F'
          ],
          evidence: 'During the festivities, you can enjoy live music and take part in a large open-air festival.',
          explanation: 'Đoạn 4 chỉ rõ: "During the festivities, you can enjoy live music and take part in a large open-air festival" (Trong suốt lễ hội, bạn có thể thưởng thức nhạc sống và tham gia vào một lễ hội ngoài trời quy mô lớn) cùng các hoạt động tại quảng trường St Mark’s Square và diễu hành quanh thành phố ("parade around the city"). "Open-air" có nghĩa là ngoài trời (outside). Nhận định "None of the festivities take place outside" (Không có hoạt động nào diễn ra ngoài trời) mâu thuẫn trực tiếp với bài đọc. Do đó đáp án là FALSE.'
        },
        {
          id: 'p1_q5',
          number: 5,
          romanNumber: '5',
          sectionId: 'sec1_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'There are few places in Venice where you can purchase your costume and mask.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'FALSE',
          acceptedAnswers: [
            'FALSE',
            'False',
            'false',
            'B',
            'b',
            'B. FALSE',
            'B. False',
            'F'
          ],
          evidence: 'Numerous shops in Venice sell these costumes and masks in preparation for this great event.',
          explanation: 'Đoạn 4 cho biết: "Numerous shops in Venice sell these costumes and masks in preparation for this great event" (Vô số cửa hàng ở Venice bán các trang phục và mặt nạ này để chuẩn bị cho sự kiện). Từ "numerous" mang nghĩa là rất nhiều (a large number of), đối lập hoàn toàn với "few places" (rất ít nơi). Do đó đáp án là FALSE.'
        },
        {
          id: 'p1_q6',
          number: 6,
          romanNumber: '6',
          sectionId: 'sec1_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'In order to take part in the costume competition you need to be Italian.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'NOT GIVEN',
          acceptedAnswers: [
            'NOT GIVEN',
            'Not Given',
            'not given',
            'C',
            'c',
            'C. NOT GIVEN',
            'C. Not Given',
            'NG'
          ],
          evidence: 'Costumes are also a major feature of the occasion and there is even a competition to judge the best one. The best ones are usually displayed at the centre of carnival festivities, in the breathtaking St Mark’s Square.',
          explanation: 'Đoạn 4 nhắc đến cuộc thi bình chọn trang phục đẹp nhất: "there is even a competition to judge the best one", nhưng bài đọc hoàn toàn không đưa ra bất kỳ thông tin nào về điều kiện quốc tịch của người dự thi (không có thông tin phải là người Ý - "need to be Italian"). Vì không thể xác minh nhận định này từ nội dung bài đọc, đáp án là NOT GIVEN.'
        },
        {
          id: 'p1_q7',
          number: 7,
          romanNumber: '7',
          sectionId: 'sec1_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'The tickets for the Valentine’s Grand Masquerade Ball are worth a lot of money.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'TRUE',
          acceptedAnswers: [
            'TRUE',
            'True',
            'true',
            'A',
            'a',
            'A. TRUE',
            'A. True',
            'T'
          ],
          evidence: 'You do have to pay for these, however, and they can be quite costly. One of the most expensive parties is the Valentine’s Grand Masquerade Ball, held on February 14th at the Palazzo Flangini.',
          explanation: 'Đoạn 5 khẳng định: "You do have to pay for these, however, and they can be quite costly. One of the most expensive parties is the Valentine’s Grand Masquerade Ball..." (Bạn phải trả tiền cho những bữa tiệc này và chúng có thể khá đắt đỏ. Một trong những bữa tiệc đắt đỏ nhất là Vũ hội hóa trang lớn ngày lễ Tình nhân...). Các từ "quite costly" và "most expensive" đồng nghĩa với "worth a lot of money" (đáng giá rất nhiều tiền / đắt đỏ). Nhận định hoàn toàn khớp với bài đọc, do đó đáp án là TRUE.'
        }
      ]
    },

    // =========================================================================
    // PASSAGE 2: SWALLOWS IN MIGRATION (QUESTIONS 8 - 21)
    // =========================================================================
    {
      id: 'p2',
      number: 2,
      title: 'Swallows in Migration',
      shortTitle: 'Bài 2: Swallows in Migration',
      shortLabel: 'BÀI ĐỌC 2',
      wordLimit: 'NO MORE THAN TWO WORDS / ONE OPTION',
      maxWords: 2,
      instruction: 'Read the text carefully and answer questions 8–21 (1–14). Questions 8–13 (1–6): True, False or Not Given. Questions 14–19 (7–12): Sentence Completion (NO MORE THAN TWO WORDS). Questions 20–21 (13–14): Choose TWO letters, A–F.',
      content: `Every April, along with many other species of birds, the swallow arrives to spend the summer months in northern Europe, in Russia, Iran and parts of Siberia. Here it will breed and raise its young. The swallow is well known for several reasons. Firstly, it is very distinctive, with its forked tail and characteristic acrobatic swooping flight. Secondly, it is very common, and, like its near relative the house martin, lives in close proximity to human habitation, at least in rural areas. It is, however, rarely to be encountered in towns or cities. For centuries, people have observed swallows, noted their arrival and their patterns of feeding. In several countries, these observations have passed into the language as proverbs or sayings. In England, people comment on unpredictable late spring weather by saying, 'one swallow does not make a summer'. Similarly, 'the swallows are flying low' was held to predict rainy, even stormy weather. There may be some truth in this observation, though; it seems the insects the swallows feed on that seem to be more susceptible to the fall in barometric pressure that heralds a storm. Insects keep low in these conditions, and so do the swallows that hunt them. At the end of the summer season, when the swallows appear to leave, they frequently flock together in large numbers on convenient high open perches, like roof ridges and telegraph wires. When people remark that the 'swallows are gathering', they mean that autumn has arrived. At some point in mid-September the birds leave together, usually all on the same day. One day there are thousands, the next there are none, and none will be seen again until the following spring.

For centuries, this was a complete mystery to people. The Hampshire naturalist Gilbert White, writing in the late eighteenth century, believed that the swallows dived into ponds and rivers in autumn and remained in the bottom mud the whole winter, re-emerging the following spring. This idea seems extraordinary to us, but White was not a stupid man: many of his other observations of natural life were informed and accurate. In this case, however, he simply had no means of determining the truth and was forced to make a random guess, and his theory was as good as any of the others. The idea that swallows migrate to central or southern Africa would have seemed as fanciful to him as his theory seems to us.

Although we now know that swallows migrate, there are still unanswered questions. Why do they go so far? Why not stay on the shores of the Mediterranean? The majority continue to equatorial Africa, and some even further south. Also it appears that populations of swallows that have bred in different countries also spend the winter in different areas. Those from France, Germany and much of western Europe have mostly been traced to East Africa, Kenya or Tanzania for example. Above all, how does a bird weighing approximately twenty grams find its way across mountain ranges, ocean and desert to winter in the south, and then return the following year to the very location it was born, in some cases to the very same nest?

Birds can navigate by the Sun, and are also able to detect the magnetic field of the Earth. Species that migrate at night are also able to navigate by the stars. By these means, they travel long distances. The close navigation that brings them back to the same field or nest appears to be related to memory of local landmarks imprinted on the minds of young birds as they crisscross the area in the weeks before departure.

Nevertheless, the journey is very dangerous. Long sea crossings, where there is little available food or water, are generally avoided. In western Europe, most swallows cross to Africa via the Straits of Gibraltar, or fly the length of Italy before tackling the relatively short crossing to Tunisia in North Africa. However, in storms they may be blown hundreds of kilometres off course. Exhausted swallows sometimes come to rest on ships way out in the Atlantic Ocean. They have to cross mountain ranges too, where again the weather may be unpredictable and food scarce. Along the coast of North Africa, many young swallows become the prey of Eleonora’s falcons, which time their breeding to coincide with the migration of young swallows southwards. But the most dangerous part of the journey is the crossing of the Sahara desert. Here, there is little food or water, sandstorms may delay and exhaust the already weakened birds, and many die. It is estimated that around 50 per cent of adult birds die, and up to 80 per cent of young birds, but enough survive to ensure the continuation of the species.`,
      questions: [
        {
          id: 'p2_q8',
          number: 8,
          romanNumber: '1',
          sectionId: 'sec2_1',
          sectionTitle: 'Bài đọc 2 - Phần 1: True / False / Not Given (Questions 8–13 / 1–6)',
          sectionInstruction: 'Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          isSectionStart: true,
          question: 'The swallow is the only species of bird that migrates to spend the summer in northern Europe.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'FALSE',
          acceptedAnswers: [
            'FALSE',
            'False',
            'false',
            'B',
            'b',
            'B. FALSE',
            'B. False',
            'F'
          ],
          evidence: 'Every April, along with many other species of birds, the swallow arrives to spend the summer months in northern Europe, in Russia, Iran and parts of Siberia.',
          explanation: 'Câu mở đầu đoạn 1 nêu rõ: Vào mỗi tháng Tư, chim nhạn đến Bắc Âu trải qua những tháng mùa hè "cùng với nhiều loài chim khác" ("along with many other species of birds"). Khẳng định trong đề bài cho rằng chim nhạn là loài duy nhất ("the only species") là sai so với bài đọc. Do đó đáp án là FALSE.'
        },
        {
          id: 'p2_q9',
          number: 9,
          romanNumber: '2',
          sectionId: 'sec2_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'The swallow is easily noticeable because of its tail and the way it flies.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'TRUE',
          acceptedAnswers: [
            'TRUE',
            'True',
            'true',
            'A',
            'a',
            'A. TRUE',
            'A. True',
            'T'
          ],
          evidence: 'Firstly, it is very distinctive, with its forked tail and characteristic acrobatic swooping flight.',
          explanation: 'Đoạn 1 nêu rõ: Chim nhạn rất nổi bật và dễ nhận biết ("very distinctive" = "easily noticeable") nhờ chiếc đuôi chẻ ("forked tail") và đường bay nhào lộn đặc trưng ("characteristic acrobatic swooping flight" = "the way it flies"). Nhận định này hoàn toàn khớp với bài đọc. Do đó đáp án là TRUE.'
        },
        {
          id: 'p2_q10',
          number: 10,
          romanNumber: '3',
          sectionId: 'sec2_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'The swallow is frequently seen in cities.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'FALSE',
          acceptedAnswers: [
            'FALSE',
            'False',
            'false',
            'B',
            'b',
            'B. FALSE',
            'B. False',
            'F'
          ],
          evidence: 'It is, however, rarely to be encountered in towns or cities.',
          explanation: 'Đoạn 1 nêu rõ: Chim nhạn hiếm khi bắt gặp ở các thị trấn hay thành phố ("rarely to be encountered in towns or cities"). Điều này mâu thuẫn trực tiếp với mệnh đề "thường xuyên nhìn thấy ở thành phố" ("frequently seen in cities"). Do đó đáp án là FALSE.'
        },
        {
          id: 'p2_q11',
          number: 11,
          romanNumber: '4',
          sectionId: 'sec2_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'The insects, not the swallows themselves, appear to predict stormy weather.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'TRUE',
          acceptedAnswers: [
            'TRUE',
            'True',
            'true',
            'A',
            'a',
            'A. TRUE',
            'A. True',
            'T'
          ],
          evidence: '...it seems the insects the swallows feed on that seem to be more susceptible to the fall in barometric pressure that heralds a storm. Insects keep low in these conditions, and so do the swallows that hunt them.',
          explanation: 'Đoạn 1 giải thích thành ngữ "chim nhạn bay thấp báo bão": thực chất côn trùng mà chim nhạn ăn mới là đối tượng nhạy cảm với áp suất khí quyển giảm trước cơn bão và bay tầm thấp, còn chim nhạn chỉ bay thấp theo để săn bắt chúng. Vì vậy, chính côn trùng mới là đối tượng dự báo thời tiết bão. Nhận định này hoàn toàn chính xác. Do đó đáp án là TRUE.'
        },
        {
          id: 'p2_q12',
          number: 12,
          romanNumber: '5',
          sectionId: 'sec2_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'Swallows form larger flocks than other birds when they depart in the autumn.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'NOT GIVEN',
          acceptedAnswers: [
            'NOT GIVEN',
            'Not Given',
            'not given',
            'C',
            'c',
            'C. NOT GIVEN',
            'C. Not Given',
            'NG'
          ],
          evidence: 'At the end of the summer season, when the swallows appear to leave, they frequently flock together in large numbers on convenient high open perches, like roof ridges and telegraph wires.',
          explanation: 'Đoạn 1 có đề cập việc chim nhạn tụ tập với số lượng lớn ("flock together in large numbers"), nhưng hoàn toàn không có thông tin so sánh rằng đàn chim nhạn lớn hơn đàn của các loài chim khác ("larger flocks than other birds"). Do đó đáp án là NOT GIVEN.'
        },
        {
          id: 'p2_q13',
          number: 13,
          romanNumber: '6',
          sectionId: 'sec2_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'White’s theory seems strange to people now.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'TRUE',
          acceptedAnswers: [
            'TRUE',
            'True',
            'true',
            'A',
            'a',
            'A. TRUE',
            'A. True',
            'T'
          ],
          evidence: 'The Hampshire naturalist Gilbert White, writing in the late eighteenth century, believed that the swallows dived into ponds and rivers in autumn and remained in the bottom mud the whole winter, re-emerging the following spring. This idea seems extraordinary to us...',
          explanation: 'Đoạn 2 cho biết nhà tự nhiên học Gilbert White tin rằng chim nhạn lặn xuống ao hồ vào mùa thu và ngủ đông dưới đáy bùn cho tới mùa xuân năm sau. Tác giả nhận xét: "Ý tưởng này dường như rất kỳ lạ đối với chúng ta ngày nay" ("This idea seems extraordinary to us" -> "extraordinary" đồng nghĩa với "strange", và "to us" chính là "people now"). Do đó đáp án là TRUE.'
        },
        {
          id: 'p2_q14',
          number: 14,
          romanNumber: '7',
          sectionId: 'sec2_2',
          sectionTitle: 'Bài đọc 2 - Phần 2: Sentence Completion (Questions 14–19 / 7–12)',
          sectionInstruction: 'Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
          wordLimit: 'NO MORE THAN TWO WORDS',
          maxWords: 2,
          isSectionStart: true,
          question: 'In the past, the destination of the swallows in autumn was a ____________.',
          placeholder: 'Điền câu trả lời (tối đa 2 từ)...',
          primaryAnswer: 'complete mystery',
          acceptedAnswers: [
            'complete mystery',
            'mystery',
            'Complete mystery',
            'Mystery',
            'a complete mystery',
            'A complete mystery'
          ],
          evidence: 'For centuries, this was a complete mystery to people.',
          explanation: 'Đoạn 2 mở đầu: "For centuries, this was a complete mystery to people." Trong quá khứ suốt nhiều thế kỷ ("In the past" = "For centuries"), nơi đến của chim nhạn vào mùa thu là một bí ẩn hoàn toàn đối với con người ("a complete mystery"). Do đó đáp án là "complete mystery" (hoặc "mystery").'
        },
        {
          id: 'p2_q15',
          number: 15,
          romanNumber: '8',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN TWO WORDS',
          maxWords: 2,
          question: 'As White could not verify what happened to the swallows, he made a ____________.',
          placeholder: 'Điền câu trả lời (tối đa 2 từ)...',
          primaryAnswer: 'random guess',
          acceptedAnswers: [
            'random guess',
            'guess',
            'theory',
            'good theory',
            'Random guess',
            'Guess',
            'Theory',
            'a random guess',
            'a theory'
          ],
          evidence: 'In this case, however, he simply had no means of determining the truth and was forced to make a random guess, and his theory was as good as any of the others.',
          explanation: 'Đoạn 2 giải thích vì White không có phương tiện nào để xác minh sự thật ("had no means of determining the truth" = "could not verify what happened") nên ông đành phải đưa ra một phỏng đoán ngẫu nhiên / giả thuyết ("random guess" hoặc "theory"). Cả hai cách diễn đạt đều được công nhận.'
        },
        {
          id: 'p2_q16',
          number: 16,
          romanNumber: '9',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN TWO WORDS',
          maxWords: 2,
          question: 'Despite knowing that swallows migrate, we are still left with ____________.',
          placeholder: 'Điền câu trả lời (tối đa 2 từ)...',
          primaryAnswer: 'unanswered questions',
          acceptedAnswers: [
            'unanswered questions',
            'questions',
            'Unanswered questions',
            'Questions'
          ],
          evidence: 'Although we now know that swallows migrate, there are still unanswered questions.',
          explanation: 'Đoạn 3 viết: "Although we now know that swallows migrate, there are still unanswered questions." Cụm "Despite knowing..." tương đương với "Although we now know...". Thông tin cần điền là "unanswered questions" (những câu hỏi chưa có lời đáp).'
        },
        {
          id: 'p2_q17',
          number: 17,
          romanNumber: '10',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN TWO WORDS',
          maxWords: 2,
          question: 'Sometimes, swallows have been known to return not just to the same area, but even to the ____________.',
          placeholder: 'Điền câu trả lời (tối đa 2 từ)...',
          primaryAnswer: 'same nest',
          acceptedAnswers: [
            'same nest',
            'nest',
            'very same nest',
            'Same nest',
            'Nest',
            'the same nest',
            'the very same nest'
          ],
          evidence: '...and then return the following year to the very location it was born, in some cases to the very same nest?',
          explanation: 'Đoạn 3 nêu chim nhạn quay về đúng vị trí nơi chúng sinh ra vào năm sau, thậm chí trong một số trường hợp ("in some cases" = "Sometimes") về đúng chiếc tổ cũ ("to the very same nest"). Do đó đáp án là "same nest" (hoặc "nest").'
        },
        {
          id: 'p2_q18',
          number: 18,
          romanNumber: '11',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN TWO WORDS',
          maxWords: 2,
          question: 'Birds that travel by night can find their way using the ____________.',
          placeholder: 'Điền câu trả lời (tối đa 2 từ)...',
          primaryAnswer: 'stars',
          acceptedAnswers: [
            'stars',
            'the stars',
            'Stars',
            'The stars'
          ],
          evidence: 'Species that migrate at night are also able to navigate by the stars.',
          explanation: 'Đoạn 4 nêu: "Species that migrate at night are also able to navigate by the stars." Cụm "find their way" đồng nghĩa với "navigate" (định hướng). Những loài di cư ban đêm định hướng nhờ các vì sao ("stars"). Do đó đáp án là "stars".'
        },
        {
          id: 'p2_q19',
          number: 19,
          romanNumber: '12',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN TWO WORDS',
          maxWords: 2,
          question: 'Bird navigation appears to be connected with the memory of ____________.',
          placeholder: 'Điền câu trả lời (tối đa 2 từ)...',
          primaryAnswer: 'local landmarks',
          acceptedAnswers: [
            'local landmarks',
            'landmarks',
            'Local landmarks',
            'Landmarks'
          ],
          evidence: 'The close navigation that brings them back to the same field or nest appears to be related to memory of local landmarks imprinted on the minds of young birds as they crisscross the area in the weeks before departure.',
          explanation: 'Đoạn 4 nêu việc định hướng tầm gần đưa chim về đúng cánh đồng hay tổ cũ dường như liên quan đến ("appears to be related to" = "appears to be connected with") ký ức về các cột mốc/địa danh tại địa phương ("memory of local landmarks"). Do đó đáp án là "local landmarks".'
        },
        {
          id: 'p2_q20',
          number: 20,
          romanNumber: '13',
          sectionId: 'sec2_3',
          sectionTitle: 'Bài đọc 2 - Phần 3: Choose TWO Letters (Questions 20–21 / 13–14)',
          sectionInstruction: 'Which TWO of the following dangers faced by swallows during migration are mentioned in the text? Choose TWO letters, A–F.',
          wordLimit: 'ONE LETTER (A, B, C, D, E, or F)',
          maxWords: 1,
          maxChoices: 1,
          isSectionStart: true,
          question: 'Which TWO of the following dangers faced by swallows during migration are mentioned in the text? (Danger 1 of 2)',
          placeholder: 'Chọn chữ cái...',
          options: [
            { letter: 'A', text: 'The Sahara desert' },
            { letter: 'B', text: 'Long sea crossings' },
            { letter: 'C', text: 'Lack of nesting places' },
            { letter: 'D', text: 'Hungry sailors' },
            { letter: 'E', text: 'Eleonora’s falcons' },
            { letter: 'F', text: 'The crossing to Tunisia' }
          ],
          primaryAnswer: 'A',
          acceptedAnswers: [
            'A',
            'E',
            'a',
            'e',
            'A. The Sahara desert',
            'E. Eleonora’s falcons',
            'The Sahara desert',
            'Eleonora’s falcons'
          ],
          evidence: 'Along the coast of North Africa, many young swallows become the prey of Eleonora’s falcons... But the most dangerous part of the journey is the crossing of the Sahara desert.',
          explanation: 'Đoạn cuối liệt kê rõ hai hiểm nguy lớn mà chim nhạn thực sự phải đối mặt trong hành trình di cư: 1) Chim cắt Eleonora săn mồi dọc bờ biển Bắc Phi (E - "become the prey of Eleonora’s falcons"); 2) Chặng bay khắc nghiệt qua sa mạc Sahara thiếu thức ăn, nước uống và gặp bão cát (A - "the most dangerous part of the journey is the crossing of the Sahara desert"). Lưu ý: "Long sea crossings" thường được chim chủ động tránh ("generally avoided"), còn "The crossing to Tunisia" là chặng ngắn ("relatively short crossing"). Do đó 2 đáp án đúng là A và E.'
        },
        {
          id: 'p2_q21',
          number: 21,
          romanNumber: '14',
          sectionId: 'sec2_3',
          wordLimit: 'ONE LETTER (A, B, C, D, E, or F)',
          maxWords: 1,
          maxChoices: 1,
          question: 'Which TWO of the following dangers faced by swallows during migration are mentioned in the text? (Danger 2 of 2)',
          placeholder: 'Chọn chữ cái...',
          options: [
            { letter: 'A', text: 'The Sahara desert' },
            { letter: 'B', text: 'Long sea crossings' },
            { letter: 'C', text: 'Lack of nesting places' },
            { letter: 'D', text: 'Hungry sailors' },
            { letter: 'E', text: 'Eleonora’s falcons' },
            { letter: 'F', text: 'The crossing to Tunisia' }
          ],
          primaryAnswer: 'E',
          acceptedAnswers: [
            'E',
            'A',
            'e',
            'a',
            'E. Eleonora’s falcons',
            'A. The Sahara desert',
            'Eleonora’s falcons',
            'The Sahara desert'
          ],
          evidence: 'Along the coast of North Africa, many young swallows become the prey of Eleonora’s falcons... But the most dangerous part of the journey is the crossing of the Sahara desert.',
          explanation: 'Đoạn cuối liệt kê rõ hai hiểm nguy lớn mà chim nhạn thực sự phải đối mặt trong hành trình di cư: 1) Chim cắt Eleonora săn mồi dọc bờ biển Bắc Phi (E - "become the prey of Eleonora’s falcons"); 2) Chặng bay khắc nghiệt qua sa mạc Sahara thiếu thức ăn, nước uống và gặp bão cát (A - "the most dangerous part of the journey is the crossing of the Sahara desert"). Do đó 2 đáp án đúng là A và E.'
        }
      ]
    }
  ]
};

// Flatten all questions across passages to ensure direct access and consistent grading
INTERMEDIATE_READING_8_PRACTICE_DETAIL.questions = INTERMEDIATE_READING_8_PRACTICE_DETAIL.passages.flatMap(p => p.questions || []);
