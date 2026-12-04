// Pre-IELTS Reading 1: Relationships (HOMEWORK)
// Detail data for homework assignment pre-ielts-reading-1
// 3 Passages (39 Questions total):
//   - Passage 1: Living Under One Roof (Questions 1–13: True/False/Not Given & Short-Answer)
//   - Passage 2: Real Friends vs. Online Friends (Questions 14–26 / 1–13: Summary Completion & Short-Answer)
//   - Passage 3: How Friendships Change Through Life (Questions 27–39 / 1–13: Multiple Choice & Short-Answer)

export const PRE_IELTS_READING_1_DETAIL = {
  id: 'pre-ielts-reading-1',
  requireVersionedStorage: true,
  title: 'HOMEWORK - Reading 1 - Relationships (Family, Online Friends & Friendship Stages)',
  level: 'Pre IELTS',
  levelId: 'pre-ielts',
  session: 'Buổi 1 - Pre-IELTS Reading (Relationships)',
  skill: 'Reading',
  skillBadge: 'IELTS Reading (TFNG, Summary, Multiple Choice & Short-answer)',
  description: 'Trọn bộ 3 bài đọc BTVN Reading 1 (Band 4.0 – 5.0) gồm 39 câu hỏi chủ đề Relationships: Bài 1 (Living Under One Roof - 13 câu TFNG & Short-answer), Bài 2 (Real Friends vs. Online Friends - 13 câu Summary Completion & Short-answer) và Bài 3 (How Friendships Change Through Life - 13 câu Multiple Choice & Short-answer).',
  totalQuestions: 39,
  duration: '55 - 70 phút',
  vocabId: 'pre-ielts-reading-1',
  vocabCount: 30,
  vocabLabel: 'Học 30 từ vựng Reading 1',
  strategyTips: [
    'Skim each passage quickly to understand the main topic of every paragraph (A–F).',
    'For True / False / Not Given, compare the statement carefully with the passage (TRUE = agrees, FALSE = contradicts, NOT GIVEN = no information).',
    'For Summary Completion and Short-answer Questions, copy exact words from the passage and strictly obey the word limit (NO MORE THAN TWO / THREE WORDS AND/OR A NUMBER).',
    'For Multiple Choice Questions, underline key words in the question stem, locate synonyms in the text, and eliminate distractors.'
  ],
  sections: [
    {
      id: 'sec1',
      title: 'Bài đọc 1: Living Under One Roof (Questions 1–13)',
      shortTitle: 'Bài 1 (1–13)',
      minQ: 1,
      maxQ: 13,
      instruction: 'Questions 1–6: True / False / Not Given. Questions 7–13: Short-Answer Questions (NO MORE THAN THREE WORDS AND/OR A NUMBER).',
      wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER / ONE OPTION',
      maxWords: 3
    },
    {
      id: 'sec2',
      title: 'Bài đọc 2: Real Friends vs. Online Friends (Questions 14–26)',
      shortTitle: 'Bài 2 (14–26)',
      minQ: 14,
      maxQ: 26,
      instruction: 'Questions 14–20 (1–7): Summary Completion (NO MORE THAN TWO WORDS AND/OR A NUMBER). Questions 21–26 (8–13): Short-Answer Questions (NO MORE THAN THREE WORDS).',
      wordLimit: 'NO MORE THAN TWO / THREE WORDS AND/OR A NUMBER',
      maxWords: 3
    },
    {
      id: 'sec3',
      title: 'Bài đọc 3: How Friendships Change Through Life (Questions 27–39)',
      shortTitle: 'Bài 3 (27–39)',
      minQ: 27,
      maxQ: 39,
      instruction: 'Questions 27–32 (1–6): Multiple Choice (A, B, C, or D). Questions 33–39 (7–13): Short-Answer Questions (NO MORE THAN THREE WORDS AND/OR A NUMBER).',
      wordLimit: 'ONE LETTER / NO MORE THAN THREE WORDS AND/OR A NUMBER',
      maxWords: 3
    }
  ],
  passages: [
    // =========================================================================
    // PASSAGE 1: LIVING UNDER ONE ROOF (QUESTIONS 1 - 13)
    // =========================================================================
    {
      id: 'p1',
      number: 1,
      title: 'Living Under One Roof',
      shortTitle: 'Bài 1: Living Under One Roof',
      shortLabel: 'BÀI ĐỌC 1',
      wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER / ONE OPTION',
      maxWords: 3,
      instruction: 'Read Passage 1 carefully and answer questions 1–13. Questions 1–6: True, False or Not Given. Questions 7–13: Short-Answer Questions (NO MORE THAN THREE WORDS AND/OR A NUMBER).',
      content: `LIVING UNDER ONE ROOF

A
In the past, it was very common for three or even four generations to live together in the same house. Grandparents, parents, children, and sometimes aunts, uncles, and cousins shared their daily lives. Today, however, family life looks very different in many parts of the world. In countries such as the United Kingdom, Germany, and the United States, most people live in "nuclear families," which means only parents and their children live together.

B
Despite this modern trend, extended families are still very popular in Asia, Africa, and South America. In fact, recent studies show that more than 50% of older adults in India and Vietnam live with their adult children and grandchildren. Even in Western countries, the number of extended families is slowly rising again. One major reason for this change is the high cost of housing. Many young adults find it difficult to buy or rent their own home, so they choose to remain with their parents to save money for their future.

C
Living in an extended family brings many benefits, especially for young children. Parents today are often very busy with their jobs and feel stressed about managing both work and home life. When grandparents live in the same house, they can help look after the children. Because many grandparents are retired, they have more free time to read stories, play games, and listen to their grandchildren. They are usually very patient and have already handled many of life’s difficulties, so they can give good advice.

D
Children who grow up with older relatives also learn important life lessons. By helping their grandfather or grandmother with daily tasks, children often become more caring and less selfish. They learn to appreciate older people and understand their needs. Moreover, children can learn a lot about family history and local traditions from their grandparents’ stories.

E
Of course, living with many relatives is not always easy. Different generations sometimes have very different opinions about money, food, or how to raise children. Teenagers, for example, may feel that they do not have enough privacy when an aunt or a grandmother is always at home. In addition, some young people prefer spending their free time with friends rather than attending family dinners or a cousin’s wedding.

F
However, experts believe that the advantages of close family relationships are much greater than the problems. As an old proverb says, "Family is where life begins and love never ends." Even if relatives live in different cities, keeping in close contact through phone calls, video chats, and holiday visits can help everyone feel supported and less lonely.`,
      questions: [
        {
          id: 'p1_q1',
          number: 1,
          romanNumber: '1',
          sectionId: 'sec1_1',
          sectionTitle: 'Bài đọc 1 - Phần 1: True / False / Not Given (Questions 1–6)',
          sectionInstruction: 'Do the following statements agree with the information given in Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          isSectionStart: true,
          question: 'In the past, it was unusual for grandparents and grandchildren to live in the same house.',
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
          evidence: 'In the past, it was very common for three or even four generations to live together in the same house. Grandparents, parents, children, and sometimes aunts, uncles, and cousins shared their daily lives.',
          explanation: 'Đoạn A nêu rõ trước đây việc 3 hoặc thậm chí 4 thế hệ (gồm ông bà, cha mẹ, con cháu) sống chung một nhà là rất phổ biến ("very common"), trái ngược với "unusual" (bất thường/hiếm gặp). Do đó đáp án là FALSE.'
        },
        {
          id: 'p1_q2',
          number: 2,
          romanNumber: '2',
          sectionId: 'sec1_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'A nuclear family consists of only parents and their children.',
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
          evidence: 'In countries such as the United Kingdom, Germany, and the United States, most people live in "nuclear families," which means only parents and their children live together.',
          explanation: 'Đoạn A định nghĩa "nuclear families" (gia đình hạt nhân) nghĩa là chỉ có cha mẹ và con cái sống cùng nhau ("only parents and their children live together"). Thông tin hoàn toàn khớp với câu hỏi, do đó đáp án là TRUE.'
        },
        {
          id: 'p1_q3',
          number: 3,
          romanNumber: '3',
          sectionId: 'sec1_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'Less than half of older adults in India live with their children and grandchildren.',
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
          evidence: 'In fact, recent studies show that more than 50% of older adults in India and Vietnam live with their adult children and grandchildren.',
          explanation: 'Đoạn B cho biết hơn 50% ("more than 50%") người lớn tuổi ở Ấn Độ và Việt Nam sống cùng con trưởng thành và các cháu, trái ngược với "Less than half" (ít hơn một nửa). Do đó đáp án là FALSE.'
        },
        {
          id: 'p1_q4',
          number: 4,
          romanNumber: '4',
          sectionId: 'sec1_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'Expensive housing is one reason why more Western young adults are living with their parents again.',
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
          evidence: 'Even in Western countries, the number of extended families is slowly rising again. One major reason for this change is the high cost of housing. Many young adults find it difficult to buy or rent their own home, so they choose to remain with their parents...',
          explanation: 'Đoạn B nêu rõ ngay cả ở các nước phương Tây, số gia đình nhiều thế hệ đang tăng chậm trở lại và một lý do chính là chi phí nhà ở cao ("high cost of housing" = "Expensive housing"). Do đó đáp án là TRUE.'
        },
        {
          id: 'p1_q5',
          number: 5,
          romanNumber: '5',
          sectionId: 'sec1_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'Grandparents are often more stressed than parents because they have to look after children.',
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
          evidence: 'Parents today are often very busy with their jobs and feel stressed about managing both work and home life. When grandparents live in the same house, they can help look after the children. Because many grandparents are retired, they have more free time to read stories, play games, and listen to their grandchildren.',
          explanation: 'Đoạn C cho biết chính cha mẹ mới là người bận rộn và cảm thấy căng thẳng ("feel stressed"), còn ông bà thường đã nghỉ hưu nên có nhiều thời gian rảnh hơn và kiên nhẫn hơn để phụ trông cháu. Nhận định ông bà căng thẳng hơn cha mẹ mâu thuẫn với bài đọc. Do đó đáp án là FALSE.'
        },
        {
          id: 'p1_q6',
          number: 6,
          romanNumber: '6',
          sectionId: 'sec1_1',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'Teenagers always enjoy going to their cousins\' weddings.',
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
          evidence: 'In addition, some young people prefer spending their free time with friends rather than attending family dinners or a cousin’s wedding.',
          explanation: 'Đoạn E nêu rõ một số bạn trẻ thích dành thời gian rảnh đi chơi với bạn bè hơn là tham dự bữa tối gia đình hay đám cưới của anh chị em họ ("rather than attending family dinners or a cousin’s wedding"). Vì vậy không thể nói thanh thiếu niên luôn thích ("always enjoy") đi dự đám cưới của anh chị em họ. Do đó đáp án là FALSE.'
        },
        {
          id: 'p1_q7',
          number: 7,
          romanNumber: '7',
          sectionId: 'sec1_2',
          sectionTitle: 'Bài đọc 1 - Phần 2: Short-Answer Questions (Questions 7–13)',
          sectionInstruction: 'Answer the questions below. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          isSectionStart: true,
          question: 'Besides Asia and South America, where are extended families still very common?',
          placeholder: 'Điền đáp án câu 7 (tối đa 3 từ)...',
          primaryAnswer: 'Africa',
          acceptedAnswers: ['Africa', 'africa'],
          evidence: 'Despite this modern trend, extended families are still very popular in Asia, Africa, and South America.',
          explanation: 'Câu đầu đoạn B nêu rõ gia đình nhiều thế hệ vẫn rất phổ biến ở châu Á (Asia), châu Phi (Africa) và Nam Mỹ (South America). Ngoài Asia và South America thì nơi còn lại là "Africa".'
        },
        {
          id: 'p1_q8',
          number: 8,
          romanNumber: '8',
          sectionId: 'sec1_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What do many young adults want to save by staying with their parents?',
          placeholder: 'Điền đáp án câu 8 (tối đa 3 từ)...',
          primaryAnswer: 'money',
          acceptedAnswers: ['money', 'Money'],
          evidence: 'Many young adults find it difficult to buy or rent their own home, so they choose to remain with their parents to save money for their future.',
          explanation: 'Câu cuối đoạn B cho biết nhiều người trẻ chọn ở lại với cha mẹ để tiết kiệm tiền ("to save money") cho tương lai. Do đó đáp án là "money".'
        },
        {
          id: 'p1_q9',
          number: 9,
          romanNumber: '9',
          sectionId: 'sec1_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'Why do many grandparents have more free time to spend with their grandchildren?',
          placeholder: 'Điền đáp án câu 9 (tối đa 3 từ)...',
          primaryAnswer: '(they are) retired',
          acceptedAnswers: ['they are retired', 'retired', 'many are retired', 'being retired'],
          evidence: 'Because many grandparents are retired, they have more free time to read stories, play games, and listen to their grandchildren.',
          explanation: 'Đoạn C giải thích lý do ông bà có nhiều thời gian rảnh hơn là vì họ đã nghỉ hưu ("Because many grandparents are retired"). Đáp án đúng là "(they are) retired".'
        },
        {
          id: 'p1_q10',
          number: 10,
          romanNumber: '10',
          sectionId: 'sec1_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What two positive qualities can children develop by helping their grandparents? (Write both words)',
          placeholder: 'Điền đáp án câu 10 (tối đa 3 từ)...',
          primaryAnswer: 'caring, less selfish',
          acceptedAnswers: [
            'caring, less selfish',
            'caring and less selfish',
            'less selfish, caring',
            'caring, selfish',
            'caring and selfish',
            'selfish, caring'
          ],
          evidence: 'By helping their grandfather or grandmother with daily tasks, children often become more caring and less selfish.',
          explanation: 'Đoạn D viết khi giúp ông bà làm việc nhà hàng ngày, trẻ thường trở nên biết quan tâm hơn và ít ích kỷ hơn ("more caring and less selfish"). Giới hạn tối đa 3 từ nên đáp án là "caring, less selfish" (hoặc "caring, selfish").'
        },
        {
          id: 'p1_q11',
          number: 11,
          romanNumber: '11',
          sectionId: 'sec1_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What can children learn about from listening to their grandparents\' stories? (Give one example)',
          placeholder: 'Điền đáp án câu 11 (tối đa 3 từ)...',
          primaryAnswer: 'family history',
          acceptedAnswers: ['family history', 'local traditions', 'history', 'traditions'],
          evidence: 'Moreover, children can learn a lot about family history and local traditions from their grandparents’ stories.',
          explanation: 'Đoạn D nêu trẻ có thể học được nhiều điều về lịch sử gia đình ("family history") và truyền thống địa phương ("local traditions") từ những câu chuyện của ông bà. Câu hỏi yêu cầu nêu 1 ví dụ nên điền "family history" hoặc "local traditions".'
        },
        {
          id: 'p1_q12',
          number: 12,
          romanNumber: '12',
          sectionId: 'sec1_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What might teenagers feel they lack when living with extended family members?',
          placeholder: 'Điền đáp án câu 12 (tối đa 3 từ)...',
          primaryAnswer: '(enough) privacy',
          acceptedAnswers: ['enough privacy', 'privacy'],
          evidence: 'Teenagers, for example, may feel that they do not have enough privacy when an aunt or a grandmother is always at home.',
          explanation: 'Đoạn E cho biết thanh thiếu niên có thể cảm thấy thiếu sự riêng tư ("do not have enough privacy") khi luôn có cô dì hoặc bà ở nhà. Do đó đáp án là "(enough) privacy".'
        },
        {
          id: 'p1_q13',
          number: 13,
          romanNumber: '13',
          sectionId: 'sec1_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'Besides phone calls and holiday visits, how can relatives who live far away stay in touch?',
          placeholder: 'Điền đáp án câu 13 (tối đa 3 từ)...',
          primaryAnswer: 'video chats',
          acceptedAnswers: ['video chats', 'video chat', 'through video chats'],
          evidence: 'Even if relatives live in different cities, keeping in close contact through phone calls, video chats, and holiday visits can help everyone feel supported and less lonely.',
          explanation: 'Đoạn F nêu 3 cách giữ liên lạc khi người thân ở xa là gọi điện thoại ("phone calls"), trò chuyện video ("video chats") và thăm nhau vào dịp lễ ("holiday visits"). Ngoài phone calls và holiday visits thì cách còn lại là "video chats".'
        }
      ]
    },

    // =========================================================================
    // PASSAGE 2: REAL FRIENDS VS. ONLINE FRIENDS (QUESTIONS 14 - 26 / 1 - 13)
    // =========================================================================
    {
      id: 'p2',
      number: 2,
      title: 'Real Friends vs. Online Friends',
      shortTitle: 'Bài 2: Real vs. Online Friends',
      shortLabel: 'BÀI ĐỌC 2',
      wordLimit: 'NO MORE THAN TWO / THREE WORDS AND/OR A NUMBER',
      maxWords: 3,
      instruction: 'Read Passage 2 carefully and answer questions 14–26 (1–13). Questions 14–20 (1–7): Summary Completion (NO MORE THAN TWO WORDS AND/OR A NUMBER). Questions 21–26 (8–13): Short-Answer Questions (NO MORE THAN THREE WORDS).',
      content: `REAL FRIENDS VS. ONLINE FRIENDS

A
Friendship plays a vital role in our happiness and health. Scientific studies show that people who have close friends are generally happier and suffer from fewer mental health problems than people who spend most of their time alone. However, the meaning of friendship has changed a lot since the invention of the internet and social media.

B
In 1993, a famous study at the University of Oxford suggested that the human brain can only maintain about 150 real relationships at one time. Today, however, it is very common for a teenager or young adult to have 500 or even 1,000 "friends" on social networking sites. This raises an important question: are these online connections real friendships?

C
There are several reasons why people have so many online friends. First, online friendships do not require much time or energy. It takes only one click to accept a friend request, and you can stay connected with that person forever without ever meeting them. Second, many people find it hard to say "no" when someone asks to be their friend online, even if that person is almost a stranger. Finally, some users are "collectors" who simply want a high number of friends to look popular.

D
On the other hand, social media also has clear advantages for real-life friendships. Nowadays, people are much more geographically mobile than in the past. They often move to different cities or countries for university or work. Social media makes it easy to keep in touch with old school friends who live far away. People can share photos, send quick messages, and celebrate each other's special days, such as birthdays.

E
Despite these benefits, experts warn that online chatting cannot completely replace face-to-face contact. Real friends are the people you can call when you have a serious problem, or the people who help you when you are sick. For example, if you break your arm, an online friend can send you a nice message, but a real friend can visit you and help you with your daily tasks or school notes.

F
In the end, the number of friends you have on your phone is not what matters most. What truly matters is the quality of your relationships. Having just two or three close friends who value your opinions, enjoy your company, and support you in difficult times is much better than having hundreds of online contacts who do not really know you.`,
      questions: [
        {
          id: 'p2_q14',
          number: 14,
          romanNumber: '1',
          sectionId: 'sec2_1',
          sectionTitle: 'Bài đọc 2 - Phần 1: Summary Completion (Questions 14–20 / 1–7)',
          sectionInstruction: 'Complete the summary below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.',
          wordLimit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          maxWords: 2,
          isSectionStart: true,
          sectionSummary: `Having close friends is good for our happiness and helps prevent (14) __________ problems. In 1993, researchers at the University of Oxford found that humans can only keep around (15) __________ real relationships. Today, social media allows people to have hundreds of online friends because these connections need very little (16) __________ or energy. Some people add others just to appear (17) __________.

However, social media is useful because people today are more (18) __________, often moving away for study or jobs. It helps them stay connected with old friends by sharing photos and messages. Still, experts say that online communication cannot replace (19) __________ contact. Ultimately, the (20) __________ of our friendships is more important than the number of friends we have.`,
          question: 'Having close friends is good for our happiness and helps prevent (14) __________ problems.',
          placeholder: 'Điền đáp án câu 14 (tối đa 2 từ)...',
          primaryAnswer: 'mental health',
          acceptedAnswers: ['mental health', 'Mental health'],
          evidence: 'Scientific studies show that people who have close friends are generally happier and suffer from fewer mental health problems than people who spend most of their time alone.',
          explanation: 'Đoạn A cho biết người có bạn thân thường hạnh phúc hơn và ít gặp các vấn đề về sức khỏe tinh thần ("mental health problems") hơn. Do đó đáp án là "mental health".'
        },
        {
          id: 'p2_q15',
          number: 15,
          romanNumber: '2',
          sectionId: 'sec2_1',
          wordLimit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          maxWords: 2,
          question: 'In 1993, researchers at the University of Oxford found that humans can only keep around (15) __________ real relationships.',
          placeholder: 'Điền đáp án câu 15 (tối đa 2 từ/số)...',
          primaryAnswer: '150',
          acceptedAnswers: ['150', 'about 150'],
          evidence: 'In 1993, a famous study at the University of Oxford suggested that the human brain can only maintain about 150 real relationships at one time.',
          explanation: 'Đoạn B nêu nghiên cứu năm 1993 tại Đại học Oxford chỉ ra bộ não con người chỉ có thể duy trì khoảng 150 ("about 150") mối quan hệ thực sự cùng lúc. Sau "around" cần điền con số "150".'
        },
        {
          id: 'p2_q16',
          number: 16,
          romanNumber: '3',
          sectionId: 'sec2_1',
          wordLimit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          maxWords: 2,
          question: 'Today, social media allows people to have hundreds of online friends because these connections need very little (16) __________ or energy.',
          placeholder: 'Điền đáp án câu 16 (tối đa 2 từ)...',
          primaryAnswer: 'time',
          acceptedAnswers: ['time', 'Time'],
          evidence: 'First, online friendships do not require much time or energy.',
          explanation: 'Đoạn C viết tình bạn trực tuyến không đòi hỏi nhiều thời gian hay công sức ("do not require much time or energy"). Do đó từ cần điền trước "or energy" là "time".'
        },
        {
          id: 'p2_q17',
          number: 17,
          romanNumber: '4',
          sectionId: 'sec2_1',
          wordLimit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          maxWords: 2,
          question: 'Some people add others just to appear (17) __________.',
          placeholder: 'Điền đáp án câu 17 (tối đa 2 từ)...',
          primaryAnswer: 'popular',
          acceptedAnswers: ['popular', 'Popular'],
          evidence: 'Finally, some users are "collectors" who simply want a high number of friends to look popular.',
          explanation: 'Cuối đoạn C viết một số người chỉ muốn có thật nhiều bạn để trông có vẻ nổi tiếng ("to look popular" = "to appear popular"). Do đó đáp án là "popular".'
        },
        {
          id: 'p2_q18',
          number: 18,
          romanNumber: '5',
          sectionId: 'sec2_1',
          wordLimit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          maxWords: 2,
          question: 'However, social media is useful because people today are more (18) __________, often moving away for study or jobs.',
          placeholder: 'Điền đáp án câu 18 (tối đa 2 từ)...',
          primaryAnswer: 'geographically mobile',
          acceptedAnswers: ['geographically mobile', 'Geographically mobile'],
          evidence: 'Nowadays, people are much more geographically mobile than in the past. They often move to different cities or countries for university or work.',
          explanation: 'Đoạn D viết ngày nay con người di chuyển nhiều hơn về mặt địa lý ("more geographically mobile") so với trước đây, thường chuyển đi để học đại học hoặc làm việc. Do đó đáp án là "geographically mobile".'
        },
        {
          id: 'p2_q19',
          number: 19,
          romanNumber: '6',
          sectionId: 'sec2_1',
          wordLimit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          maxWords: 2,
          question: 'Still, experts say that online communication cannot replace (19) __________ contact.',
          placeholder: 'Điền đáp án câu 19 (tối đa 2 từ)...',
          primaryAnswer: 'face-to-face',
          acceptedAnswers: ['face-to-face', 'face to face'],
          evidence: 'Despite these benefits, experts warn that online chatting cannot completely replace face-to-face contact.',
          explanation: 'Đầu đoạn E cảnh báo trò chuyện trực tuyến không thể thay thế hoàn toàn tiếp xúc trực tiếp ("face-to-face contact"). Do đó đáp án là "face-to-face".'
        },
        {
          id: 'p2_q20',
          number: 20,
          romanNumber: '7',
          sectionId: 'sec2_1',
          wordLimit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER',
          maxWords: 2,
          question: 'Ultimately, the (20) __________ of our friendships is more important than the number of friends we have.',
          placeholder: 'Điền đáp án câu 20 (tối đa 2 từ)...',
          primaryAnswer: 'quality',
          acceptedAnswers: ['quality', 'Quality'],
          evidence: 'What truly matters is the quality of your relationships.',
          explanation: 'Đoạn F nhấn mạnh điều thực sự quan trọng là chất lượng của các mối quan hệ ("the quality of your relationships"), chứ không phải số lượng bạn bè trên điện thoại. Do đó đáp án là "quality".'
        },
        {
          id: 'p2_q21',
          number: 21,
          romanNumber: '8',
          sectionId: 'sec2_2',
          sectionTitle: 'Bài đọc 2 - Phần 2: Short-Answer Questions (Questions 21–26 / 8–13)',
          sectionInstruction: 'Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          isSectionStart: true,
          question: 'Who generally experiences more mental health problems than people with close friends?',
          placeholder: 'Điền đáp án câu 21 (tối đa 3 từ)...',
          primaryAnswer: 'people alone',
          acceptedAnswers: [
            'people alone',
            'people living alone',
            'people spending time alone',
            'people who spend time alone'
          ],
          evidence: 'Scientific studies show that people who have close friends are generally happier and suffer from fewer mental health problems than people who spend most of their time alone.',
          explanation: 'Đoạn A so sánh những người có bạn thân ít gặp vấn đề sức khỏe tinh thần hơn những người dành phần lớn thời gian ở một mình ("people who spend most of their time alone"). Với giới hạn tối đa 3 từ, đáp án là "people alone" (hoặc "people living alone").'
        },
        {
          id: 'p2_q22',
          number: 22,
          romanNumber: '9',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'How many clicks does it take to accept a friend request online?',
          placeholder: 'Điền đáp án câu 22 (tối đa 3 từ)...',
          primaryAnswer: 'one (click)',
          acceptedAnswers: ['one click', 'one', '1', '1 click', 'only one click'],
          evidence: 'It takes only one click to accept a friend request, and you can stay connected with that person forever without ever meeting them.',
          explanation: 'Đoạn C nêu rõ chỉ cần một cú nhấp chuột ("only one click") để chấp nhận lời mời kết bạn trực tuyến. Do đó đáp án là "one (click)".'
        },
        {
          id: 'p2_q23',
          number: 23,
          romanNumber: '10',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What word does the writer use for people who add many online friends just to increase their friend count?',
          placeholder: 'Điền đáp án câu 23 (tối đa 3 từ)...',
          primaryAnswer: 'collectors',
          acceptedAnswers: ['collectors', '"collectors"', 'collector'],
          evidence: 'Finally, some users are "collectors" who simply want a high number of friends to look popular.',
          explanation: 'Đoạn C dùng từ "collectors" (những người sưu tầm) để chỉ những người kết bạn nhiều chỉ để tăng số lượng bạn bè và tỏ ra nổi tiếng. Do đó đáp án là "collectors".'
        },
        {
          id: 'p2_q24',
          number: 24,
          romanNumber: '11',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What are two reasons people often move to different cities or countries nowadays?',
          placeholder: 'Điền đáp án câu 24 (tối đa 3 từ)...',
          primaryAnswer: 'university and work',
          acceptedAnswers: [
            'university and work',
            'university, work',
            'work and university',
            'work, university',
            'university or work',
            'for university, work'
          ],
          evidence: 'They often move to different cities or countries for university or work.',
          explanation: 'Đoạn D nêu hai lý do mọi người thường chuyển đến thành phố hay quốc gia khác là để học đại học hoặc làm việc ("for university or work"). Do đó đáp án là "university, work" (hoặc "university and work").'
        },
        {
          id: 'p2_q25',
          number: 25,
          romanNumber: '12',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What kind of special day is mentioned as an example of what friends can celebrate on social media?',
          placeholder: 'Điền đáp án câu 25 (tối đa 3 từ)...',
          primaryAnswer: 'birthdays',
          acceptedAnswers: ['birthdays', 'birthday', 'a birthday'],
          evidence: 'People can share photos, send quick messages, and celebrate each other\'s special days, such as birthdays.',
          explanation: 'Câu cuối đoạn D đưa ra ví dụ về những ngày đặc biệt mà bạn bè có thể chúc mừng nhau trên mạng xã hội là ngày sinh nhật ("such as birthdays"). Do đó đáp án là "birthdays".'
        },
        {
          id: 'p2_q26',
          number: 26,
          romanNumber: '13',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'According to paragraph E, what can a real friend help you with if you break your arm? (Give one example)',
          placeholder: 'Điền đáp án câu 26 (tối đa 3 từ)...',
          primaryAnswer: 'daily tasks',
          acceptedAnswers: ['daily tasks', 'school notes', 'your daily tasks', 'daily tasks, school notes'],
          evidence: 'For example, if you break your arm, an online friend can send you a nice message, but a real friend can visit you and help you with your daily tasks or school notes.',
          explanation: 'Đoạn E nêu nếu bạn bị gãy tay, bạn thật ngoài đời có thể đến thăm và giúp bạn làm công việc hàng ngày ("daily tasks") hoặc chép bài ở trường ("school notes"). Câu hỏi yêu cầu nêu 1 ví dụ nên đáp án là "daily tasks" hoặc "school notes".'
        }
      ]
    },

    // =========================================================================
    // PASSAGE 3: HOW FRIENDSHIPS CHANGE THROUGH LIFE (QUESTIONS 27 - 39 / 1 - 13)
    // =========================================================================
    {
      id: 'p3',
      number: 3,
      title: 'How Friendships Change Through Life',
      shortTitle: 'Bài 3: Friendships Through Life',
      shortLabel: 'BÀI ĐỌC 3',
      wordLimit: 'ONE LETTER / NO MORE THAN THREE WORDS AND/OR A NUMBER',
      maxWords: 3,
      instruction: 'Read Passage 3 carefully and answer questions 27–39 (1–13). Questions 27–32 (1–6): Multiple Choice (A, B, C, or D). Questions 33–39 (7–13): Short-Answer Questions (NO MORE THAN THREE WORDS AND/OR A NUMBER).',
      content: `HOW FRIENDSHIPS CHANGE THROUGH LIFE

A
Have you ever noticed that the way we make friends changes as we get older? Psychologists say that our friendships are very different at each stage of our lives, from early childhood to old age.

B
For young children, friendships are usually based on convenience. A seven-year-old boy often becomes friends with another child simply because they go to the same school, live on the same street, or because their parents know each other. At this age, friends are mainly people to play games with. If one child moves to a different neighborhood, the friendship often ends quickly.

C
When children become teenagers, friendship becomes much more important. Recent research on teenagers aged 12 to 15 shows that they often value their friends' opinions more than their parents' advice. Teenagers spend a lot of time hanging out with friends, sharing hobbies like football, skateboarding, or video games. At this stage, friends are not just for fun; teenagers also need them for emotional support when they have arguments with their family.

D
In early adulthood, many people go to college or university. College is often a great place to make friends for life because students live close to each other and share similar interests and goals. However, once people start working, making new friends becomes harder. Many adults have less job security today and change jobs frequently. In addition, they have to balance their careers with their families, which leaves them with very little free time to build new relationships.

E
Because of busy schedules, some adults feel dissatisfied with their social lives. They may worry that they do not have enough close friends, or they may fear that it is too late in life to make new ones. Moving to a new city for a job can also feel very lonely at first.

F
Fortunately, it is never too late to build new friendships. Joining a local sports club, taking a cooking class, or volunteering in the community are great ways to meet people with similar interests. The most important step is not to be frightened of starting a conversation. After all, as a well-known saying goes, "Strangers are just friends we have not met yet."`,
      questions: [
        {
          id: 'p3_q27',
          number: 27,
          romanNumber: '1',
          sectionId: 'sec3_1',
          sectionTitle: 'Bài đọc 3 - Phần 1: Multiple Choice Questions (Questions 27–32 / 1–6)',
          sectionInstruction: 'Choose the correct letter, A, B, C, or D.',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          maxChoices: 1,
          isSectionStart: true,
          question: 'According to paragraph B, young children usually make friends because of:',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'similar opinions about life.' },
            { letter: 'B', text: 'convenience and living nearby.' },
            { letter: 'C', text: 'shared family problems.' },
            { letter: 'D', text: 'playing the same video games.' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'For young children, friendships are usually based on convenience. A seven-year-old boy often becomes friends with another child simply because they go to the same school, live on the same street, or because their parents know each other.',
          explanation: 'Đoạn B nêu rõ tình bạn của trẻ nhỏ thường dựa trên sự thuận tiện ("based on convenience"), chẳng hạn học cùng trường hoặc sống cùng một con phố ("live on the same street" = "living nearby"). Do đó đáp án đúng là B.'
        },
        {
          id: 'p3_q28',
          number: 28,
          romanNumber: '2',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          maxChoices: 1,
          question: 'What did recent research find about teenagers aged 12 to 15?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'They prefer spending time with their grandparents.' },
            { letter: 'B', text: 'They rarely have arguments with their parents.' },
            { letter: 'C', text: 'They often value their friends\' opinions more than their parents\'.' },
            { letter: 'D', text: 'They only want friends who live on the same street.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'Recent research on teenagers aged 12 to 15 shows that they often value their friends\' opinions more than their parents\' advice.',
          explanation: 'Đoạn C cho biết nghiên cứu gần đây về thanh thiếu niên từ 12 đến 15 tuổi chỉ ra rằng các em thường coi trọng ý kiến của bạn bè hơn lời khuyên của cha mẹ ("value their friends\' opinions more than their parents\' advice"). Do đó đáp án đúng là C.'
        },
        {
          id: 'p3_q29',
          number: 29,
          romanNumber: '3',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          maxChoices: 1,
          question: 'Why is college a good place to make lifelong friends?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Students have a lot of money to spend.' },
            { letter: 'B', text: 'Students live nearby and share common interests.' },
            { letter: 'C', text: 'College teachers help students make friends.' },
            { letter: 'D', text: 'Students do not have to study very hard.' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'College is often a great place to make friends for life because students live close to each other and share similar interests and goals.',
          explanation: 'Đoạn D giải thích đại học là nơi tuyệt vời để kết bạn tri kỷ suốt đời vì sinh viên sống gần nhau ("live close to each other" = "live nearby") và có chung sở thích, mục tiêu ("share similar interests" = "share common interests"). Do đó đáp án đúng là B.'
        },
        {
          id: 'p3_q30',
          number: 30,
          romanNumber: '4',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          maxChoices: 1,
          question: 'Why is it more difficult for working adults to make new friends?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'They do not like talking to strangers.' },
            { letter: 'B', text: 'They have less job security and less free time.' },
            { letter: 'C', text: 'They prefer having online friends.' },
            { letter: 'D', text: 'They only want to spend time with college friends.' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b'],
          evidence: 'Many adults have less job security today and change jobs frequently. In addition, they have to balance their careers with their families, which leaves them with very little free time to build new relationships.',
          explanation: 'Đoạn D nêu hai nguyên nhân khiến người đi làm khó kết bạn mới hơn: công việc ít ổn định hơn ("less job security") và việc cân bằng sự nghiệp với gia đình khiến họ có rất ít thời gian rảnh ("very little free time"). Do đó đáp án đúng là B.'
        },
        {
          id: 'p3_q31',
          number: 31,
          romanNumber: '5',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          maxChoices: 1,
          question: 'How do some adults feel when they have very busy schedules?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Excited about living alone.' },
            { letter: 'B', text: 'Angry at their coworkers.' },
            { letter: 'C', text: 'Unhappy with their social lives.' },
            { letter: 'D', text: 'Confident about making new friends.' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c'],
          evidence: 'Because of busy schedules, some adults feel dissatisfied with their social lives.',
          explanation: 'Câu đầu đoạn E viết vì lịch trình bận rộn, một số người lớn cảm thấy không hài lòng với đời sống xã hội của mình ("feel dissatisfied with their social lives" = "Unhappy with their social lives"). Do đó đáp án đúng là C.'
        },
        {
          id: 'p3_q32',
          number: 32,
          romanNumber: '6',
          sectionId: 'sec3_1',
          wordLimit: 'ONE LETTER ONLY (A, B, C, or D)',
          maxWords: 1,
          maxChoices: 1,
          question: 'What is the main message of paragraph F?',
          placeholder: 'Chọn hoặc điền A, B, C, hoặc D...',
          options: [
            { letter: 'A', text: 'Sports clubs are the only place to meet new people.' },
            { letter: 'B', text: 'Adults should not move to a new city for work.' },
            { letter: 'C', text: 'Making friends is impossible after college.' },
            { letter: 'D', text: 'People can make new friends at any age if they try.' }
          ],
          primaryAnswer: 'D',
          acceptedAnswers: ['D', 'd'],
          evidence: 'Fortunately, it is never too late to build new friendships. Joining a local sports club, taking a cooking class, or volunteering in the community are great ways to meet people with similar interests. The most important step is not to be frightened of starting a conversation.',
          explanation: 'Đoạn F khẳng định không bao giờ là quá muộn để xây dựng tình bạn mới ("it is never too late to build new friendships"), gợi ý nhiều hoạt động cộng đồng và khuyên đừng ngại bắt chuyện. Thông điệp chính là mọi người có thể kết bạn mới ở bất kỳ độ tuổi nào nếu chủ động thử. Do đó đáp án đúng là D.'
        },
        {
          id: 'p3_q33',
          number: 33,
          romanNumber: '7',
          sectionId: 'sec3_2',
          sectionTitle: 'Bài đọc 3 - Phần 2: Short-Answer Questions (Questions 33–39 / 7–13)',
          sectionInstruction: 'Answer the questions below. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          isSectionStart: true,
          question: 'What often happens to a young child\'s friendship if they move to another neighborhood?',
          placeholder: 'Điền đáp án câu 33 (tối đa 3 từ)...',
          primaryAnswer: '(it) ends quickly',
          acceptedAnswers: ['it ends quickly', 'ends quickly', 'ends', 'it ends'],
          evidence: 'If one child moves to a different neighborhood, the friendship often ends quickly.',
          explanation: 'Câu cuối đoạn B nêu rõ nếu một đứa trẻ chuyển sang khu phố khác, tình bạn đó thường nhanh chóng kết thúc ("the friendship often ends quickly"). Do đó đáp án là "(it) ends quickly".'
        },
        {
          id: 'p3_q34',
          number: 34,
          romanNumber: '8',
          sectionId: 'sec3_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What age group of teenagers was studied in the recent research?',
          placeholder: 'Điền đáp án câu 34 (tối đa 3 từ/số)...',
          primaryAnswer: '12 to 15',
          acceptedAnswers: ['12 to 15', 'aged 12 to 15', '12-15', '12 - 15', '12 and 15'],
          evidence: 'Recent research on teenagers aged 12 to 15 shows that they often value their friends\' opinions more than their parents\' advice.',
          explanation: 'Đoạn C nhắc đến nhóm tuổi thanh thiếu niên được nghiên cứu là từ 12 đến 15 tuổi ("aged 12 to 15"). Do đó đáp án là "12 to 15" (hoặc "aged 12 to 15").'
        },
        {
          id: 'p3_q35',
          number: 35,
          romanNumber: '9',
          sectionId: 'sec3_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'Besides football and video games, what hobby is mentioned as something teenagers share?',
          placeholder: 'Điền đáp án câu 35 (tối đa 3 từ)...',
          primaryAnswer: 'skateboarding',
          acceptedAnswers: ['skateboarding', 'Skateboarding'],
          evidence: 'Teenagers spend a lot of time hanging out with friends, sharing hobbies like football, skateboarding, or video games.',
          explanation: 'Đoạn C liệt kê các sở thích chung của thanh thiếu niên là bóng đá ("football"), trượt ván ("skateboarding") và trò chơi điện tử ("video games"). Ngoài football và video games thì sở thích còn lại là "skateboarding".'
        },
        {
          id: 'p3_q36',
          number: 36,
          romanNumber: '10',
          sectionId: 'sec3_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'When do teenagers especially need emotional support from their friends?',
          placeholder: 'Điền đáp án câu 36 (tối đa 3 từ)...',
          primaryAnswer: 'arguments with family',
          acceptedAnswers: [
            'arguments with family',
            'family arguments',
            'arguments with their family',
            'arguments'
          ],
          evidence: 'At this stage, friends are not just for fun; teenagers also need them for emotional support when they have arguments with their family.',
          explanation: 'Câu cuối đoạn C nêu thanh thiếu niên cần bạn bè hỗ trợ tinh thần khi xảy ra tranh cãi với gia đình ("when they have arguments with their family"). Với giới hạn tối đa 3 từ, đáp án là "arguments with family" (hoặc "family arguments").'
        },
        {
          id: 'p3_q37',
          number: 37,
          romanNumber: '11',
          sectionId: 'sec3_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What two things do working adults have to balance, leaving them with little free time?',
          placeholder: 'Điền đáp án câu 37 (tối đa 3 từ)...',
          primaryAnswer: 'careers and families',
          acceptedAnswers: [
            'careers and families',
            'careers, families',
            'their careers, families',
            'careers with families',
            'families and careers'
          ],
          evidence: 'In addition, they have to balance their careers with their families, which leaves them with very little free time to build new relationships.',
          explanation: 'Câu cuối đoạn D viết người đi làm phải cân bằng giữa sự nghiệp và gia đình ("balance their careers with their families"). Do đó đáp án là "careers, families" (hoặc "careers and families").'
        },
        {
          id: 'p3_q38',
          number: 38,
          romanNumber: '12',
          sectionId: 'sec3_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'How can moving to a new city for work feel at the beginning?',
          placeholder: 'Điền đáp án câu 38 (tối đa 3 từ)...',
          primaryAnswer: '(very) lonely',
          acceptedAnswers: ['very lonely', 'lonely'],
          evidence: 'Moving to a new city for a job can also feel very lonely at first.',
          explanation: 'Câu cuối đoạn E nêu việc chuyển đến một thành phố mới để làm việc lúc đầu có thể khiến bạn cảm thấy rất cô đơn ("very lonely at first"). Do đó đáp án là "(very) lonely".'
        },
        {
          id: 'p3_q39',
          number: 39,
          romanNumber: '13',
          sectionId: 'sec3_2',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'According to the saying at the end of the passage, what are strangers?',
          placeholder: 'Điền đáp án câu 39 (tối đa 3 từ)...',
          primaryAnswer: 'friends (not met)',
          acceptedAnswers: [
            'friends not met',
            'unmet friends',
            'friends',
            'just friends',
            'friends we havent met'
          ],
          evidence: 'After all, as a well-known saying goes, "Strangers are just friends we have not met yet."',
          explanation: 'Câu cuối đoạn F trích dẫn câu nói nổi tiếng: "Người lạ chỉ là những người bạn mà chúng ta chưa gặp mà thôi" ("friends we have not met yet"). Trong giới hạn tối đa 3 từ, đáp án là "friends (not met)" / "unmet friends" / "friends".'
        }
      ]
    }
  ]
};

// Flatten all questions across passages to ensure direct access and consistent grading
PRE_IELTS_READING_1_DETAIL.questions = PRE_IELTS_READING_1_DETAIL.passages.flatMap(p => p.questions || []);
