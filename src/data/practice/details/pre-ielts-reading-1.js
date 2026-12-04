// Pre-IELTS Reading 1: Short-answer Questions (Practice)
// Detail data for practice assignment pre-ielts-reading-1
// Merged: Original Practice Passage (Social Media and the Meaning of Friendship) + Previous Homework Passages (The value of friendship & Online and Real-world Friendships)

export const PRE_IELTS_READING_1_PRACTICE_DETAIL = {
  id: 'pre-ielts-reading-1',
  requireVersionedStorage: true,
  category: 'ielts',
  levelId: 'pre-ielts',
  levelLabel: 'Pre IELTS',
  title: 'PRACTICE - Reading 1 - Friendship & Social Media (Short-answer Questions)',
  level: 'Pre IELTS',
  session: 'Buổi 1 - Luyện tập trên lớp (In-Class Practice)',
  skill: 'Reading',
  skillBadge: 'IELTS Reading (Short-answer Questions)',
  description: 'Trọn bộ 3 bài đọc luyện tập Reading 1 gồm 17 câu hỏi dạng Short-answer Questions (NO MORE THAN THREE WORDS AND/OR A NUMBER): Bài 1 (Social Media and the Meaning of Friendship - 5 câu), Bài 2 (The value of friendship - 6 câu) và Bài 3 (Online and Real-world Friendships - 6 câu).',
  totalQuestions: 17,
  duration: '40 - 50 phút',
  vocabId: 'pre-ielts-reading-1',
  vocabCount: 30,
  vocabLabel: 'Học 30 từ vựng Reading 1',
  strategyTips: [
    'Read the questions first and identify the question words (What, Where, Who, How many, etc.) and key words.',
    'Decide what kind of information you are looking for (a noun, a number, a place, etc.).',
    'Scan the passage to locate the section containing the key words or their synonyms.',
    'Read the sentence carefully and extract the exact words from the passage.',
    'Check the word limit strictly: NO MORE THAN THREE WORDS AND/OR A NUMBER.'
  ],
  sections: [
    {
      id: 'sec1',
      title: 'Bài đọc 1: Social Media and the Meaning of Friendship (Questions 1–5)',
      shortTitle: 'Bài 1 (1–5)',
      minQ: 1,
      maxQ: 5,
      instruction: 'Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.',
      wordLimit: 'NO MORE THAN THREE WORDS',
      maxWords: 3
    },
    {
      id: 'sec2',
      title: 'Bài đọc 2: The value of friendship (Questions 6–11)',
      shortTitle: 'Bài 2 (6–11)',
      minQ: 6,
      maxQ: 11,
      instruction: 'Answer the questions below using NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage.',
      wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
      maxWords: 3
    },
    {
      id: 'sec3',
      title: 'Bài đọc 3: Online and Real-world Friendships (Questions 12–17)',
      shortTitle: 'Bài 3 (12–17)',
      minQ: 12,
      maxQ: 17,
      instruction: 'Answer the questions below using NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage.',
      wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
      maxWords: 3
    }
  ],
  passages: [
    // =========================================================================
    // PASSAGE 1: SOCIAL MEDIA AND THE MEANING OF FRIENDSHIP (QUESTIONS 1 - 5)
    // =========================================================================
    {
      id: 'p1',
      number: 1,
      title: 'Social Media and the Meaning of Friendship',
      shortTitle: 'Bài 1: Social Media & Friendship',
      shortLabel: 'BÀI ĐỌC 1',
      wordLimit: 'NO MORE THAN THREE WORDS',
      maxWords: 3,
      instruction: 'Questions 1–5. Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.',
      content: `Social Media and the Meaning of Friendship

There have been a lot of scientific studies into what makes a friendship. It seems today that ideas of what friendship is are also changing. A study in 1993 at the University of Oxford showed that people could only maintain 150 relationships. However, with the explosion of social media since then, many people now have over 300 people who they think of as friends. Some people think that these friends are not real friends, but others believe that social media has helped us to expand and keep our friendships because we have more time and opportunities.

Another change from the past is that people don’t stay in the place where they were born. They go to different cities and countries for education and jobs. People are in general more geographically mobile nowadays. This means that we have more chances to meet and make friends with people from different cultures and different backgrounds. People still often make friends at college who remain friends for life, but making new friends at work is more difficult. People now have less security at work and this also means that they find it harder to build new relationships.

As people get older, they sometimes also have less free time. They need to balance work with their jobs and families and have less time to spend with friends. Friendships can be very different when we are at different ages. Young children often make their friends because of convenience, for example, they go to the same school, they live near each other or their parents are friends. As we get older, friendships are more connected with having similar interests and opinions.

One thing is definitely true though, it doesn’t matter how old we are or how many friends we have on social media, friendship is good for our health. People who spend time with their friends have fewer mental health problems and are generally happier and in a better physical state of health than people who spend their free time alone.`,
      questions: [
        {
          id: 'p1_q1',
          number: 1,
          romanNumber: '1',
          sectionId: 'sec1_1',
          sectionTitle: 'Bài đọc 1: Social Media and the Meaning of Friendship (Questions 1–5)',
          sectionInstruction: 'Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          isSectionStart: true,
          question: 'What has enabled people to have more friends than in the past, according to some people?',
          placeholder: 'Điền đáp án câu 1...',
          primaryAnswer: 'social media',
          acceptedAnswers: [
            'social media',
            'the social media',
            'explosion of social media',
            'the explosion of social media'
          ],
          evidence: 'Some people think that these friends are not real friends, but others believe that social media has helped us to expand and keep our friendships because we have more time and opportunities.',
          explanation: 'Đoạn 1 nêu rõ: "...others believe that social media has helped us to expand and keep our friendships because we have more time and opportunities." Theo một số người, mạng xã hội (social media) đã giúp con người mở rộng và duy trì được nhiều bạn bè hơn so với trước đây.'
        },
        {
          id: 'p1_q2',
          number: 2,
          romanNumber: '2',
          sectionId: 'sec1_1',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What phrase does the writer use to describe people who don’t stay in the same place?',
          placeholder: 'Điền đáp án câu 2...',
          primaryAnswer: 'geographically mobile',
          acceptedAnswers: [
            'geographically mobile',
            'more geographically mobile'
          ],
          evidence: 'Another change from the past is that people don’t stay in the place where they were born. They go to different cities and countries for education and jobs. People are in general more geographically mobile nowadays.',
          explanation: 'Đoạn 2 nêu rõ: "People are in general more geographically mobile nowadays." Cụm từ được tác giả dùng để miêu tả những người không ở yên một chỗ nơi họ sinh ra mà thường xuyên di chuyển đến các nơi khác là "(more) geographically mobile".'
        },
        {
          id: 'p1_q3',
          number: 3,
          romanNumber: '3',
          sectionId: 'sec1_1',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What work-related problem do people have that makes them less likely to form friendships?',
          placeholder: 'Điền đáp án câu 3...',
          primaryAnswer: 'less security',
          acceptedAnswers: [
            'less security',
            'security',
            'less security at work',
            'security at work',
            'lack of security',
            'less job security',
            'job security'
          ],
          evidence: 'People now have less security at work and this also means that they find it harder to build new relationships.',
          explanation: 'Đoạn 2 chỉ ra: "People now have less security at work and this also means that they find it harder to build new relationships." Vấn đề liên quan đến công việc khiến người ta khó kết bạn mới hơn là sự bất an, thiếu đảm bảo/ổn định trong công việc ("less security").'
        },
        {
          id: 'p1_q4',
          number: 4,
          romanNumber: '4',
          sectionId: 'sec1_1',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What frequently influences the friendships of young children?',
          placeholder: 'Điền đáp án câu 4...',
          primaryAnswer: 'convenience',
          acceptedAnswers: [
            'convenience',
            'because of convenience',
            'of convenience'
          ],
          evidence: 'Young children often make their friends because of convenience, for example, they go to the same school, they live near each other or their parents are friends.',
          explanation: 'Đoạn 3 giải thích: "Young children often make their friends because of convenience, for example, they go to the same school, they live near each other..." Yếu tố thường chi phối tình bạn của trẻ nhỏ là sự thuận tiện ("convenience") như học cùng trường hay ở gần nhà.'
        },
        {
          id: 'p1_q5',
          number: 5,
          romanNumber: '5',
          sectionId: 'sec1_1',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What are people with friends less likely to suffer from?',
          placeholder: 'Điền đáp án câu 5...',
          primaryAnswer: 'mental health problems',
          acceptedAnswers: [
            'mental health problems',
            'mental health problem',
            'health problems'
          ],
          evidence: 'People who spend time with their friends have fewer mental health problems and are generally happier and in a better physical state of health than people who spend their free time alone.',
          explanation: 'Đoạn 4 đúc kết: "People who spend time with their friends have fewer mental health problems and are generally happier..." Những người dành thời gian cho bạn bè ít phải chịu đựng các vấn đề sức khỏe tinh thần hơn ("mental health problems").'
        }
      ]
    },

    // =========================================================================
    // PASSAGE 2: THE VALUE OF FRIENDSHIP (QUESTIONS 6 - 11 / 1 - 6)
    // =========================================================================
    {
      id: 'p2',
      number: 2,
      title: 'The value of friendship',
      shortTitle: 'Bài 2: The Value of Friendship',
      shortLabel: 'BÀI ĐỌC 2',
      wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
      maxWords: 3,
      instruction: 'Questions 6–11 (1–6). Answer the questions below using NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage. Write your answers in boxes 6–11 on your answer sheet.',
      content: `The value of friendship

Recent research into the world of teenagers has suggested that they value friendship above everything else. Children aged between 12 and 15 were asked what was important to them. Their answers included possessions such as money and computer gadgets but also relationships with people. The teenagers questioned said that friends were the most important to them, more even than family, or boyfriends and girlfriends.

We wanted to find out more about the results of this research so we asked our readers what they thought about the value of friendship. Here are some examples of what they said about their friends:

Ben, 15: Every time I have a fight with my parents, I need some time on my own. But after that, the first thing I do is meet up with my friends. After playing football for a while, or skateboarding, I usually feel much happier again.

Rory, 13: When I moved to a village in the countryside, I thought that it would be the end of my friendships. But my old friends have kept in touch and they come and visit in the holidays. There’s a lake nearby, so we often go sailing, water-skiing or windsurfing. And I have made some new friends here too, at school, and since I joined the rugby club.

Carlos, 11: Last year, I broke my arm on a skiing holiday. Unfortunately, it was my left arm and I am left-handed. My school friends all helped and copied their notes for me.

It seems that our readers value their friendships very highly. From what they told us, they spend a lot of time with their friends, just hanging out, or sharing hobbies and interests. They seem to need their friends for advice, help, chats, and for having fun. Clearly, friends make each other feel better. Looking at what our readers told us, the results of the recent research are not really surprising.`,
      questions: [
        {
          id: 'p2_q6',
          number: 6,
          romanNumber: '1',
          sectionId: 'sec2_1',
          sectionTitle: 'Bài đọc 2: The value of friendship (Questions 6–11 / 1–6)',
          sectionInstruction: 'Answer the questions below using NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage.',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          isSectionStart: true,
          question: 'What age group was involved in the recent research about teenagers?',
          placeholder: 'Điền đáp án câu 6...',
          acceptedAnswers: ['between 12 and 15', '12 and 15', '12-15', '12 to 15', 'aged between 12 and 15', '12 - 15', '12 and 15 years old'],
          primaryAnswer: 'between 12 and 15',
          evidence: 'Children aged between 12 and 15 were asked what was important to them.',
          explanation: 'Đoạn 1 nêu rõ nhóm tuổi tham gia khảo sát: "Children aged between 12 and 15 were asked what was important to them."'
        },
        {
          id: 'p2_q7',
          number: 7,
          romanNumber: '2',
          sectionId: 'sec2_1',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What did teenagers consider more important than family or romantic relationships?',
          placeholder: 'Điền đáp án câu 7...',
          acceptedAnswers: ['friends', 'friendship', 'friendships', 'their friends'],
          primaryAnswer: 'friends',
          evidence: 'The teenagers questioned said that friends were the most important to them, more even than family, or boyfriends and girlfriends.',
          explanation: 'Đoạn 1 nêu rõ: "The teenagers questioned said that friends were the most important to them, more even than family, or boyfriends and girlfriends." Vì vậy đáp án là "friends" hoặc "friendship".'
        },
        {
          id: 'p2_q8',
          number: 8,
          romanNumber: '3',
          sectionId: 'sec2_1',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What activity helps Ben feel better after arguments with his parents?',
          placeholder: 'Điền đáp án câu 8...',
          acceptedAnswers: ['playing football', 'football', 'skateboarding', 'playing football, skateboarding', 'football or skateboarding', 'football, skateboarding'],
          primaryAnswer: 'playing football',
          evidence: 'After playing football for a while, or skateboarding, I usually feel much happier again.',
          explanation: 'Ben (15 tuổi) chia sẻ: "After playing football for a while, or skateboarding, I usually feel much happier again." Hoạt động giúp Ben thấy vui hơn là đá bóng hoặc trượt ván.'
        },
        {
          id: 'p2_q9',
          number: 9,
          romanNumber: '4',
          sectionId: 'sec2_1',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'Where does Rory often go with his old friends during the holidays?',
          placeholder: 'Điền đáp án câu 9...',
          acceptedAnswers: ['a lake', 'lake', 'a lake nearby', 'the lake', 'to a lake', 'nearby lake', 'lake nearby'],
          primaryAnswer: '(a) lake',
          evidence: 'There’s a lake nearby, so we often go sailing, water-skiing or windsurfing.',
          explanation: 'Rory (13 tuổi) cho biết: "There’s a lake nearby, so we often go sailing, water-skiing or windsurfing." Nơi chốn bạn đến vào kỳ nghỉ cùng bạn cũ là hồ nước gần nhà.'
        },
        {
          id: 'p2_q10',
          number: 10,
          romanNumber: '5',
          sectionId: 'sec2_1',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What did Carlos injure on a skiing trip?',
          placeholder: 'Điền đáp án câu 10...',
          acceptedAnswers: ['his left arm', 'left arm', 'his arm', 'arm'],
          primaryAnswer: '(his) left arm',
          evidence: 'Last year, I broke my arm on a skiing holiday. Unfortunately, it was my left arm and I am left-handed.',
          explanation: 'Carlos (11 tuổi) kể: "Last year, I broke my arm on a skiing holiday. Unfortunately, it was my left arm..." Bộ phận Carlos bị chấn thương là cánh tay trái: (his) left arm.'
        },
        {
          id: 'p2_q11',
          number: 11,
          romanNumber: '6',
          sectionId: 'sec2_1',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What do teenagers often ask their friends for, besides fun and hobbies?',
          placeholder: 'Điền đáp án câu 11...',
          acceptedAnswers: ['advice, help, chats', 'advice', 'help', 'chats', 'advice and help', 'help and advice', 'advice, help', 'advice and chats', 'help and chats', 'advice, chats'],
          primaryAnswer: 'advice, help, chats',
          evidence: 'They seem to need their friends for advice, help, chats, and for having fun.',
          explanation: 'Đoạn cuối: "They seem to need their friends for advice, help, chats, and for having fun." Ngoài vui chơi và chia sẻ sở thích, các bạn cần bạn bè để xin lời khuyên (advice), sự giúp đỡ (help) và tâm sự (chats).'
        }
      ]
    },

    // =========================================================================
    // PASSAGE 3: ONLINE AND REAL-WORLD FRIENDSHIPS (QUESTIONS 12 - 17 / 7 - 12)
    // =========================================================================
    {
      id: 'p3',
      number: 3,
      title: 'Online and Real-world Friendships',
      shortTitle: 'Bài 3: Online & Real-life Friendships',
      shortLabel: 'BÀI ĐỌC 3',
      wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
      maxWords: 3,
      instruction: 'Questions 12–17 (1–6). Answer the questions below using NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage. Write your answers in boxes 12–17 on your answer sheet.',
      content: `Online and Real-world Friendships

It is said that most people have no more than 30 friends at any given time, and 400 over the whole of their lives. However, on social networking sites, most users have about 150 friends. If these numbers are correct, then friendship means different things in different situations.

One of the reasons for having more online friends than real friends is that at a certain point in time, online friendships do not require much time and energy: it is easy to accept friendships and keep them forever. Another possibility is that it is difficult to say ‘no’ when somebody asks us to be their friend online, even if we feel we don’t really know them. The fact that they ask us suggests that they do consider us a friend, which is a nice feeling. Alternatively, they may be ‘collectors’ of online friends and just want to use us to get a higher number of friends and appear to be popular.

Online friendships are quite easy, but in the real world decisions about friendships are harder to make. There are no rules about friendship. There are no guidelines about how to make friends, how to keep friendships going, and how to finish friendships if we want to move on. People have very different opinions about this: some people would die for their friends and they value them more than family. Others say that friends are temporary, only there to help each other until they are no longer needed. If people with such different views become friends, this can lead to problems.

Because of these different definitions of friendship, it is easy to be unhappy about our friendships. We may want them to be deeper or closer, or we may want to have more friends in our lives. Sometimes we simply do not have the time to develop our friendships, or we fear we have left it too late in life to start. If we move to another country or city, we have to find ways to make new friends again.

This dissatisfaction shows us how important friendships are for most of us. We should not think that it could be too late to build friendships. We also need to understand that the need to be around other people is one that is shared by many. Therefore, we should not be too frightened about starting to talk to people who in the future may become our friends: it is likely that they too would like to get closer to us. Remember what people say: strangers are friends we have not met yet.`,
      questions: [
        {
          id: 'p3_q12',
          number: 12,
          romanNumber: '1',
          sectionId: 'sec3_1',
          sectionTitle: 'Bài đọc 3: Online and Real-world Friendships (Questions 12–17 / 1–6)',
          sectionInstruction: 'Answer the questions below using NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage.',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          isSectionStart: true,
          question: 'How many friends do people usually have in their entire lives?',
          placeholder: 'Điền đáp án câu 12...',
          acceptedAnswers: ['400', '400 friends', 'about 400', 'about 400 friends'],
          primaryAnswer: '400',
          evidence: '...and 400 over the whole of their lives.',
          explanation: 'Đoạn 1 nêu: "...and 400 over the whole of their lives." Con số bạn bè trung bình trong cả cuộc đời là 400.'
        },
        {
          id: 'p3_q13',
          number: 13,
          romanNumber: '2',
          sectionId: 'sec3_1',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What is one reason people find it easy to have many online friends?',
          placeholder: 'Điền đáp án câu 13...',
          acceptedAnswers: ['time and energy', 'not much time', 'not much energy', 'little time', 'little energy', 'require little time', 'less time and energy', 'little time and energy', 'no time and energy', 'less time', 'less energy'],
          primaryAnswer: '(little) time and energy',
          evidence: '...online friendships do not require much time and energy: it is easy to accept friendships and keep them forever.',
          explanation: 'Đoạn 2 nêu: "...online friendships do not require much time and energy: it is easy to accept friendships and keep them forever." Lý do là tình bạn online không đòi hỏi nhiều thời gian và công sức: (little) time and energy.'
        },
        {
          id: 'p3_q14',
          number: 14,
          romanNumber: '3',
          sectionId: 'sec3_1',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What kind of online users may add others just to increase their friend count?',
          placeholder: 'Điền đáp án câu 14...',
          acceptedAnswers: ['collectors', "'collectors'", '‘collectors’', '"collectors"', 'collectors of friends', 'online friend collectors', 'friend collectors'],
          primaryAnswer: 'collectors',
          evidence: 'Alternatively, they may be ‘collectors’ of online friends and just want to use us to get a higher number of friends and appear to be popular.',
          explanation: 'Đoạn 2: "Alternatively, they may be ‘collectors’ of online friends and just want to use us to get a higher number of friends and appear to be popular." Nhóm người này được gọi là "collectors" (những người sưu tầm bạn bè ảo).'
        },
        {
          id: 'p3_q15',
          number: 15,
          romanNumber: '4',
          sectionId: 'sec3_1',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What is missing when it comes to making or ending friendships?',
          placeholder: 'Điền đáp án câu 15...',
          acceptedAnswers: ['rules and guidelines', 'rules', 'guidelines', 'rules or guidelines', 'guidelines and rules', 'rules, guidelines', 'no rules', 'no guidelines'],
          primaryAnswer: 'rules and guidelines',
          evidence: 'There are no rules about friendship. There are no guidelines about how to make friends, how to keep friendships going, and how to finish friendships if we want to move on.',
          explanation: 'Đoạn 3 chỉ ra: "There are no rules about friendship. There are no guidelines about how to make friends... and how to finish friendships..." Trong đời thực, chúng ta không có các quy tắc hay bản chỉ dẫn nào: rules and guidelines.'
        },
        {
          id: 'p3_q16',
          number: 16,
          romanNumber: '5',
          sectionId: 'sec3_1',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What might prevent people from building closer friendships in adulthood?',
          placeholder: 'Điền đáp án câu 16...',
          acceptedAnswers: ['time', 'not enough time', 'lack of time', 'fear', 'moving', 'moving to another country', 'no time', 'little time'],
          primaryAnswer: '(lack of) time',
          evidence: 'Sometimes we simply do not have the time to develop our friendships, or we fear we have left it too late in life to start.',
          explanation: 'Đoạn 4 nêu: "Sometimes we simply do not have the time to develop our friendships, or we fear we have left it too late in life to start." Trở ngại khi trưởng thành thường là do không có thời gian (lack of time) hoặc nỗi sợ (fear).'
        },
        {
          id: 'p3_q17',
          number: 17,
          romanNumber: '6',
          sectionId: 'sec3_1',
          wordLimit: 'NO MORE THAN THREE WORDS AND/OR A NUMBER',
          maxWords: 3,
          question: 'What does the phrase "strangers are friends we have not met yet" suggest we should not fear?',
          placeholder: 'Điền đáp án câu 17...',
          acceptedAnswers: ['starting to talk', 'talking to people', 'talking to strangers', 'making friends', 'start talking', 'talking', 'start to talk', 'starting to talk to people'],
          primaryAnswer: 'starting to talk (to people)',
          evidence: 'Therefore, we should not be too frightened about starting to talk to people who in the future may become our friends: it is likely that they too would like to get closer to us. Remember what people say: strangers are friends we have not met yet.',
          explanation: 'Đoạn 5 đúc kết: "Therefore, we should not be too frightened about starting to talk to people who in the future may become our friends... Remember what people say: strangers are friends we have not met yet." Tác giả khuyên ta đừng e sợ việc bắt đầu bắt chuyện với người khác: starting to talk (to people).'
        }
      ]
    }
  ]
};

// Flatten all questions across passages to ensure direct access and consistent grading
PRE_IELTS_READING_1_PRACTICE_DETAIL.questions = PRE_IELTS_READING_1_PRACTICE_DETAIL.passages.flatMap(p => p.questions || []);
