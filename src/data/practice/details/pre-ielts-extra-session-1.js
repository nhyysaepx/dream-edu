// Pre-IELTS Extra Session 1: Review Reading 1, 2, 3 (Practice)
// Detail data for practice assignment pre-ielts-extra-session-1
// 2 Academic Reading Passages • 41 Questions total

export const PRE_IELTS_EXTRA_SESSION_1_PRACTICE_DETAIL = {
  id: 'pre-ielts-extra-session-1',
  category: 'ielts',
  levelId: 'pre-ielts',
  levelLabel: 'Pre IELTS',
  level: 'Pre IELTS',
  session: 'Extra Session 1 - Review Reading 1, 2, 3',
  skill: 'Reading',
  skillBadge: 'IELTS Reading (Review 1, 2, 3)',
  title: 'PRACTICE - Extra Session 1 - Review Reading 1, 2, 3',
  description:
    'Bài luyện tập ôn tổng hợp kỹ năng Reading 1, 2, 3 trình độ Pre-IELTS gồm 2 bài đọc học thuật (41 câu hỏi): Passage 1 "Educating Our Mobile Children" (Word Use, Matching Phrases & Summary Completion với Word Box) và Passage 2 "Which Is Better, Tap Water or Bottled Water?" (Word Use, Short-answer NO MORE THAN THREE WORDS & Yes/No/Not Given).',
  totalQuestions: 41,
  duration: '50 - 60 phút',
  strategyTips: [
    'Skim each passage first to grasp the main topic and paragraph organization before tackling the questions.',
    'For Word Use & Matching Phrases, locate the exact keyword in the passage and examine its surrounding context and grammar.',
    'For Summary Completion with Word Box, check both meaning and grammatical word class (noun, verb, adverb, adjective) before selecting from the box.',
    'For Short-answer Questions, obey the word limit strictly: NO MORE THAN THREE WORDS copied directly from the passage.',
    'For Yes / No / Not Given, distinguish carefully between NO (contradicts the text) and NOT GIVEN (information not mentioned in the text).'
  ],
  passages: [
    // =========================================================================
    // PASSAGE 1: EDUCATING OUR MOBILE CHILDREN (QUESTIONS 1 - 21)
    // =========================================================================
    {
      id: 'p1',
      number: 1,
      title: 'Educating Our Mobile Children',
      shortTitle: 'Passage 1: Mobile Children',
      shortLabel: 'BÀI ĐỌC 1',
      wordLimit: 'ONE LETTER / WORD BOX',
      maxWords: 3,
      instruction:
        'Read Passage 1 "Educating Our Mobile Children" and complete Exercises 1, 2, and 3 (Questions 1–21).',
      content: `Educating Our Mobile Children

One of the greatest concerns parents have when facing an international move is “What schooling will be available to my child? Will my child be disadvantaged academically as a result of this move?” Although this fear is certainly strongest in families moving overseas for the first time, even those who may be more experienced often have concerns about their children’s education.

Dr. Ernest Mannino, Director of the State Department’s Office of Overseas Schools, and Dr. Keith Miller, Deputy Director of the office, spoke candidly about some of the common concerns parents have regarding the education of their children. Dr. Mannino and Dr. Miller caution parents against making assumptions about their children’s education. To make an educated choice, parents need to think through schooling issues and to research post schools as far in advance of a move as possible.

Children who are internationally mobile have many choices of schools to attend. In most major cities, there are schools based on the U.S., French, German, and British systems. Some parents also choose to become their children’s teachers through home education. Which school is appropriate for your child is an individual decision based on many factors.

One of the primary factors that should be considered is what type of college or university your child will attend after high school. Some parents want an international education instead of just an education within an American system school and fortunately, they have the opportunity to go to these types of schools. But what parents must keep in mind is whether this school will best prepare your child for education beyond high school.

Parents may be tempted to alternate their children’s school system in order to enhance cross-cultural understanding, but many experts suggest just the opposite. Mannino and Miller warn that differences in the sequencing of curriculum exist in the high school grades; moving your child from one academic system to another during this time can handicap a child academically. At the very least, the parents should learn what the differences in curriculum are and try to keep the child in one system (although this may be in more than one location) for all of the high school years. It is clear that whatever continuity you can provide these children is important. The nice thing about the American school system or the French, German or whichever, is that it is the same school system throughout their lives.

Many parents are hoping their children will enter a college or university in their home country. Especially in the high school years, it is important to select the school system that will best prepare your child for the college of choice and stick with that system throughout the high school years.

Other factors that affect school choice include your child’s grade, language skills and personality. Despite some parents’ desires to have their children learn other languages through their schooling option, most children will want to go to school that has other children from their passport culture.

The international school systems offer considerable benefits to the mobile child. Unlike some students in domestic schools, students in international schools have a stronger sense of empathy for new kids since almost everyone has been new at one time or another. Many of the international schools also have excellent academic standards. The Office of Overseas Schools reports that graduates of the approximately 190 schools it assists achieve SAT scores well above the national average. These children also often make it into excellent universities, in part because of their international schooling.`,
      questions: [
        // ---------------------------------------------------------------------
        // EXERCISE 1: WORD USE (QUESTIONS 1 - 6)
        // ---------------------------------------------------------------------
        {
          id: 'ex1_p1_q1',
          number: 1,
          romanNumber: 'Ex 1.1',
          sectionId: 'sec1_1',
          sectionTitle: 'Exercise 1: Word Use (Questions 1–6)',
          sectionInstruction: 'Match the following words from the passage with the definitions (A–F).',
          wordLimit: 'ONE LETTER ONLY (A–F)',
          maxWords: 1,
          isSectionStart: true,
          question: 'assumption',
          placeholder: 'Chọn A, B, C, D, E hoặc F...',
          options: [
            { letter: 'A', text: 'in a sincerely honest way' },
            { letter: 'B', text: 'of one’s own country' },
            { letter: 'C', text: 'fairly large' },
            { letter: 'D', text: 'something that is taken as a fact without proof' },
            { letter: 'E', text: 'to (cause to) follow by turns' },
            { letter: 'F', text: 'to increase' }
          ],
          primaryAnswer: 'D',
          acceptedAnswers: [
            'D',
            'd',
            'something that is taken as a fact without proof',
            'D. something that is taken as a fact without proof'
          ],
          evidence: 'Dr. Mannino and Dr. Miller caution parents against making assumptions about their children’s education.',
          explanation:
            'Danh từ "assumption" (sự giả định, phỏng đoán) có nghĩa là điều được cho là đúng mà chưa có bằng chứng xác thực ("something that is taken as a fact without proof"). Trong đoạn 2, chuyên gia khuyên phụ huynh tránh đưa ra những phỏng đoán thiếu căn cứ về việc học của con. Đáp án đúng là D.'
        },
        {
          id: 'ex1_p1_q2',
          number: 2,
          romanNumber: 'Ex 1.2',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A–F)',
          maxWords: 1,
          question: 'candidly',
          placeholder: 'Chọn A, B, C, D, E hoặc F...',
          options: [
            { letter: 'A', text: 'in a sincerely honest way' },
            { letter: 'B', text: 'of one’s own country' },
            { letter: 'C', text: 'fairly large' },
            { letter: 'D', text: 'something that is taken as a fact without proof' },
            { letter: 'E', text: 'to (cause to) follow by turns' },
            { letter: 'F', text: 'to increase' }
          ],
          primaryAnswer: 'A',
          acceptedAnswers: [
            'A',
            'a',
            'in a sincerely honest way',
            'A. in a sincerely honest way'
          ],
          evidence: 'Dr. Ernest Mannino... and Dr. Keith Miller... spoke candidly about some of the common concerns parents have regarding the education of their children.',
          explanation:
            'Trạng từ "candidly" (một cách thẳng thắn, chân thành) tương ứng với định nghĩa A: "in a sincerely honest way". Trong đoạn 2, hai vị giám đốc đã chia sẻ rất thẳng thắn về những nỗi lo phổ biến của phụ huynh. Đáp án đúng là A.'
        },
        {
          id: 'ex1_p1_q3',
          number: 3,
          romanNumber: 'Ex 1.3',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A–F)',
          maxWords: 1,
          question: 'alternate',
          placeholder: 'Chọn A, B, C, D, E hoặc F...',
          options: [
            { letter: 'A', text: 'in a sincerely honest way' },
            { letter: 'B', text: 'of one’s own country' },
            { letter: 'C', text: 'fairly large' },
            { letter: 'D', text: 'something that is taken as a fact without proof' },
            { letter: 'E', text: 'to (cause to) follow by turns' },
            { letter: 'F', text: 'to increase' }
          ],
          primaryAnswer: 'E',
          acceptedAnswers: [
            'E',
            'e',
            'to (cause to) follow by turns',
            'E. to (cause to) follow by turns'
          ],
          evidence: 'Parents may be tempted to alternate their children’s school system in order to enhance cross-cultural understanding...',
          explanation:
            'Động từ "alternate" (thay đổi luân phiên, đổi qua lại) mang nghĩa làm cho cái này nối tiếp cái kia theo lượt ("to (cause to) follow by turns"). Trong đoạn 5, phụ huynh có thể muốn đổi qua lại giữa các hệ thống trường cho con. Đáp án đúng là E.'
        },
        {
          id: 'ex1_p1_q4',
          number: 4,
          romanNumber: 'Ex 1.4',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A–F)',
          maxWords: 1,
          question: 'Domestic',
          placeholder: 'Chọn A, B, C, D, E hoặc F...',
          options: [
            { letter: 'A', text: 'in a sincerely honest way' },
            { letter: 'B', text: 'of one’s own country' },
            { letter: 'C', text: 'fairly large' },
            { letter: 'D', text: 'something that is taken as a fact without proof' },
            { letter: 'E', text: 'to (cause to) follow by turns' },
            { letter: 'F', text: 'to increase' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: [
            'B',
            'b',
            'of one’s own country',
            "of one's own country",
            'B. of one’s own country'
          ],
          evidence: 'Unlike some students in domestic schools, students in international schools have a stronger sense of empathy for new kids...',
          explanation:
            'Tính từ "domestic" (thuộc nội địa, trong nước) tương ứng với định nghĩa B: "of one’s own country". Trong đoạn 8, tác giả so sánh học sinh trường trong nước ("domestic schools") với trường quốc tế. Đáp án đúng là B.'
        },
        {
          id: 'ex1_p1_q5',
          number: 5,
          romanNumber: 'Ex 1.5',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A–F)',
          maxWords: 1,
          question: 'enhance',
          placeholder: 'Chọn A, B, C, D, E hoặc F...',
          options: [
            { letter: 'A', text: 'in a sincerely honest way' },
            { letter: 'B', text: 'of one’s own country' },
            { letter: 'C', text: 'fairly large' },
            { letter: 'D', text: 'something that is taken as a fact without proof' },
            { letter: 'E', text: 'to (cause to) follow by turns' },
            { letter: 'F', text: 'to increase' }
          ],
          primaryAnswer: 'F',
          acceptedAnswers: ['F', 'f', 'to increase', 'F. to increase'],
          evidence: 'Parents may be tempted to alternate their children’s school system in order to enhance cross-cultural understanding...',
          explanation:
            'Động từ "enhance" (nâng cao, tăng cường) đồng nghĩa với "to increase" (F). Trong đoạn 5, "enhance cross-cultural understanding" nghĩa là tăng cường sự thấu hiểu đa văn hóa. Đáp án đúng là F.'
        },
        {
          id: 'ex1_p1_q6',
          number: 6,
          romanNumber: 'Ex 1.6',
          sectionId: 'sec1_1',
          wordLimit: 'ONE LETTER ONLY (A–F)',
          maxWords: 1,
          question: 'considerable',
          placeholder: 'Chọn A, B, C, D, E hoặc F...',
          options: [
            { letter: 'A', text: 'in a sincerely honest way' },
            { letter: 'B', text: 'of one’s own country' },
            { letter: 'C', text: 'fairly large' },
            { letter: 'D', text: 'something that is taken as a fact without proof' },
            { letter: 'E', text: 'to (cause to) follow by turns' },
            { letter: 'F', text: 'to increase' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: ['C', 'c', 'fairly large', 'C. fairly large'],
          evidence: 'The international school systems offer considerable benefits to the mobile child.',
          explanation:
            'Tính từ "considerable" (đáng kể, khá lớn) tương ứng với định nghĩa C: "fairly large". Trong đoạn 8, các hệ thống trường quốc tế mang lại những lợi ích đáng kể ("considerable benefits") cho trẻ em hay di chuyển. Đáp án đúng là C.'
        },

        // ---------------------------------------------------------------------
        // EXERCISE 2: MATCHING THE PHRASES (QUESTIONS 7 - 11)
        // ---------------------------------------------------------------------
        {
          id: 'ex1_p1_q7',
          number: 7,
          romanNumber: 'Ex 2.1',
          sectionId: 'sec1_2',
          sectionTitle: 'Exercise 2: Matching the Phrases (Questions 7–11)',
          sectionInstruction:
            'Read the passage "Educating Our Mobile Children" and choose, according to the passage, one phrase (A–H) from the list of phrases to complete each key point below. There are more phrases than key points, so you will not use them all.',
          wordLimit: 'ONE LETTER ONLY (A–H)',
          maxWords: 1,
          isSectionStart: true,
          question: 'Most of the families moving overseas will worry about ____________.',
          placeholder: 'Chọn một chữ cái từ A–H...',
          options: [
            { letter: 'A', text: 'the type of university their children will attend' },
            { letter: 'B', text: 'where to move internationally' },
            { letter: 'C', text: 'making decisions about their children’s education' },
            { letter: 'D', text: 'it is advised to make some researches in advance' },
            { letter: 'E', text: 'it is better to keep the child within one school system' },
            { letter: 'F', text: 'enhance their children’s tolerance' },
            { letter: 'G', text: 'certain systems are better than the others' },
            { letter: 'H', text: 'stay in more than one location' }
          ],
          primaryAnswer: 'C',
          acceptedAnswers: [
            'C',
            'c',
            'making decisions about their children’s education',
            "making decisions about their children's education",
            'C. making decisions about their children’s education'
          ],
          evidence:
            'One of the greatest concerns parents have when facing an international move is “What schooling will be available to my child? ...” Although this fear is certainly strongest in families moving overseas for the first time, even those who may be more experienced often have concerns about their children’s education.',
          explanation:
            'Đoạn 1 và 2 nêu rõ mối bận tâm lớn nhất của các gia đình chuyển ra nước ngoài là việc lựa chọn và đưa ra quyết định về giáo dục cho con cái ("concerns about their children’s education" / "make an educated choice"). Sau cụm "worry about" cần một danh động từ nên C ("making decisions about their children’s education") khớp cả về nghĩa lẫn ngữ pháp.'
        },
        {
          id: 'ex1_p1_q8',
          number: 8,
          romanNumber: 'Ex 2.2',
          sectionId: 'sec1_2',
          wordLimit: 'ONE LETTER ONLY (A–H)',
          maxWords: 1,
          question: 'To parents who need to make choices for their children’s education, ____________.',
          placeholder: 'Chọn một chữ cái từ A–H...',
          options: [
            { letter: 'A', text: 'the type of university their children will attend' },
            { letter: 'B', text: 'where to move internationally' },
            { letter: 'C', text: 'making decisions about their children’s education' },
            { letter: 'D', text: 'it is advised to make some researches in advance' },
            { letter: 'E', text: 'it is better to keep the child within one school system' },
            { letter: 'F', text: 'enhance their children’s tolerance' },
            { letter: 'G', text: 'certain systems are better than the others' },
            { letter: 'H', text: 'stay in more than one location' }
          ],
          primaryAnswer: 'D',
          acceptedAnswers: [
            'D',
            'd',
            'it is advised to make some researches in advance',
            'D. it is advised to make some researches in advance'
          ],
          evidence:
            'To make an educated choice, parents need to think through schooling issues and to research post schools as far in advance of a move as possible.',
          explanation:
            'Đoạn 2 khuyên các bậc phụ huynh muốn có lựa chọn sáng suốt cần suy nghĩ kỹ về vấn đề trường học và tìm hiểu trước càng sớm càng tốt ("research post schools as far in advance of a move as possible"). Cụm từ phù hợp nhất là D ("it is advised to make some researches in advance").'
        },
        {
          id: 'ex1_p1_q9',
          number: 9,
          romanNumber: 'Ex 2.3',
          sectionId: 'sec1_2',
          wordLimit: 'ONE LETTER ONLY (A–H)',
          maxWords: 1,
          question: 'An important factor which parents should think about is ____________.',
          placeholder: 'Chọn một chữ cái từ A–H...',
          options: [
            { letter: 'A', text: 'the type of university their children will attend' },
            { letter: 'B', text: 'where to move internationally' },
            { letter: 'C', text: 'making decisions about their children’s education' },
            { letter: 'D', text: 'it is advised to make some researches in advance' },
            { letter: 'E', text: 'it is better to keep the child within one school system' },
            { letter: 'F', text: 'enhance their children’s tolerance' },
            { letter: 'G', text: 'certain systems are better than the others' },
            { letter: 'H', text: 'stay in more than one location' }
          ],
          primaryAnswer: 'A',
          acceptedAnswers: [
            'A',
            'a',
            'the type of university their children will attend',
            'A. the type of university their children will attend'
          ],
          evidence:
            'One of the primary factors that should be considered is what type of college or university your child will attend after high school.',
          explanation:
            'Đoạn 4 khẳng định một trong những yếu tố hàng đầu cần cân nhắc là loại trường cao đẳng hay đại học mà con sẽ theo học sau cấp ba ("what type of college or university your child will attend after high school"). Đáp án đúng là A.'
        },
        {
          id: 'ex1_p1_q10',
          number: 10,
          romanNumber: 'Ex 2.4',
          sectionId: 'sec1_2',
          wordLimit: 'ONE LETTER ONLY (A–H)',
          maxWords: 1,
          question: 'Many experts agree that ____________.',
          placeholder: 'Chọn một chữ cái từ A–H...',
          options: [
            { letter: 'A', text: 'the type of university their children will attend' },
            { letter: 'B', text: 'where to move internationally' },
            { letter: 'C', text: 'making decisions about their children’s education' },
            { letter: 'D', text: 'it is advised to make some researches in advance' },
            { letter: 'E', text: 'it is better to keep the child within one school system' },
            { letter: 'F', text: 'enhance their children’s tolerance' },
            { letter: 'G', text: 'certain systems are better than the others' },
            { letter: 'H', text: 'stay in more than one location' }
          ],
          primaryAnswer: 'E',
          acceptedAnswers: [
            'E',
            'e',
            'it is better to keep the child within one school system',
            'E. it is better to keep the child within one school system'
          ],
          evidence:
            'Parents may be tempted to alternate their children’s school system in order to enhance cross-cultural understanding, but many experts suggest just the opposite. ... try to keep the child in one system (although this may be in more than one location) for all of the high school years.',
          explanation:
            'Đoạn 5 nêu nhiều chuyên gia khuyên điều ngược lại với việc thay đổi hệ thống trường liên tục: cần cố gắng giữ trẻ học xuyên suốt trong cùng một hệ thống giáo dục ("try to keep the child in one system"). Đáp án đúng là E.'
        },
        {
          id: 'ex1_p1_q11',
          number: 11,
          romanNumber: 'Ex 2.5',
          sectionId: 'sec1_2',
          wordLimit: 'ONE LETTER ONLY (A–H)',
          maxWords: 1,
          question: 'To keep the children in one system in high schools, parents may have to ____________.',
          placeholder: 'Chọn một chữ cái từ A–H...',
          options: [
            { letter: 'A', text: 'the type of university their children will attend' },
            { letter: 'B', text: 'where to move internationally' },
            { letter: 'C', text: 'making decisions about their children’s education' },
            { letter: 'D', text: 'it is advised to make some researches in advance' },
            { letter: 'E', text: 'it is better to keep the child within one school system' },
            { letter: 'F', text: 'enhance their children’s tolerance' },
            { letter: 'G', text: 'certain systems are better than the others' },
            { letter: 'H', text: 'stay in more than one location' }
          ],
          primaryAnswer: 'H',
          acceptedAnswers: [
            'H',
            'h',
            'stay in more than one location',
            'H. stay in more than one location'
          ],
          evidence:
            'At the very least, the parents should learn what the differences in curriculum are and try to keep the child in one system (although this may be in more than one location) for all of the high school years.',
          explanation:
            'Đoạn 5 giải thích việc giữ trẻ học theo một hệ thống duy nhất trong suốt bậc THPT vẫn có thể diễn ra ở nhiều địa điểm khác nhau ("although this may be in more than one location"). Cụm động từ phù hợp sau "may have to" là H ("stay in more than one location").'
        },

        // ---------------------------------------------------------------------
        // EXERCISE 3: SUMMARY COMPLETION WITH WORD BOX (QUESTIONS 12 - 21)
        // ---------------------------------------------------------------------
        {
          id: 'ex1_p1_q12',
          number: 12,
          romanNumber: 'Ex 3.1',
          sectionId: 'sec1_3',
          sectionTitle: 'Exercise 3: Summary Completion (Questions 12–21)',
          sectionInstruction:
            'The following is a summary of the passage. Fill in the gaps (12–21) by choosing from the words or phrases listed in the box below. Remember that there are more choices than you can use.',
          wordLimit: 'CHOOSE FROM THE WORD BOX',
          maxWords: 3,
          isSectionStart: true,
          sectionSummary:
            'One of the greatest concerns families moving overseas have is the (12) ____________ to their children’s education resulting from their international move. Some experts warn the parents against making (13) ____________ about their children’s education. To those who are making an educated choice for their children, (14) ____________ are something they need to think through in advance. There could be many choices of schools for children who are (15) ____________ and parents will have to make decisions (16) ____________ about the appropriate school for their children. One factor which affects the school choices is the type of university your child will attend. Due to the differences in the (17) ____________, experts suggest not to move your children from one (18) ____________ to another. Otherwise children may be academically (19) ____________. The international school systems (20) ____________ the mobile children considerably. Comparatively speaking, students in the international schools may (21) ____________ more with the new kids because everybody has been in a similar situation at one time or another. The report from the Office of Overseas Schools shows that graduates from approximately 190 international schools have achieved SAT scores well above the national average.',
          sectionWordBank: [
            { word: 'Internationally mobile' },
            { word: 'Disadvantages' },
            { word: 'empathise' },
            { word: 'sequencing of curriculum' },
            { word: 'Available' },
            { word: 'Benefit' },
            { word: 'Schooling issues' },
            { word: 'Handicapped' },
            { word: 'Individually' },
            { word: 'academic system' },
            { word: 'Encourage' },
            { word: 'Average' },
            { word: 'Assumptions' },
            { word: 'Personality' },
            { word: 'decisions' }
          ],
          question:
            'One of the greatest concerns families moving overseas have is the (12) ____________ to their children’s education resulting from their international move.',
          placeholder: 'Điền từ/cụm từ trong Word Box...',
          primaryAnswer: 'disadvantages',
          acceptedAnswers: ['disadvantages', 'Disadvantages'],
          evidence:
            'One of the greatest concerns parents have when facing an international move is “What schooling will be available to my child? Will my child be disadvantaged academically as a result of this move?”',
          explanation:
            'Đoạn 1 nêu nỗi lo lớn nhất của phụ huynh khi chuyển ra nước ngoài là liệu con có bị thiệt thòi/bất lợi về mặt học tập hay không ("disadvantaged academically as a result of this move"). Sau mạo từ "the" cần một danh từ phù hợp từ khung từ là "Disadvantages".'
        },
        {
          id: 'ex1_p1_q13',
          number: 13,
          romanNumber: 'Ex 3.2',
          sectionId: 'sec1_3',
          wordLimit: 'CHOOSE FROM THE WORD BOX',
          maxWords: 3,
          question:
            'Some experts warn the parents against making (13) ____________ about their children’s education.',
          placeholder: 'Điền từ/cụm từ trong Word Box...',
          primaryAnswer: 'assumptions',
          acceptedAnswers: ['assumptions', 'Assumptions'],
          evidence:
            'Dr. Mannino and Dr. Miller caution parents against making assumptions about their children’s education.',
          explanation:
            'Đoạn 2 viết nguyên văn: các chuyên gia cảnh báo phụ huynh không nên đưa ra những giả định chủ quan về việc học của con ("caution parents against making assumptions"). Từ cần chọn là "Assumptions".'
        },
        {
          id: 'ex1_p1_q14',
          number: 14,
          romanNumber: 'Ex 3.3',
          sectionId: 'sec1_3',
          wordLimit: 'CHOOSE FROM THE WORD BOX',
          maxWords: 3,
          question:
            'To those who are making an educated choice for their children, (14) ____________ are something they need to think through in advance.',
          placeholder: 'Điền từ/cụm từ trong Word Box...',
          primaryAnswer: 'schooling issues',
          acceptedAnswers: ['schooling issues', 'Schooling issues'],
          evidence:
            'To make an educated choice, parents need to think through schooling issues and to research post schools as far in advance of a move as possible.',
          explanation:
            'Đoạn 2 nêu: để đưa ra lựa chọn sáng suốt, phụ huynh cần suy nghĩ kỹ về các vấn đề trường lớp ("think through schooling issues"). Cụm danh từ số nhiều làm chủ ngữ phù hợp với động từ "are" là "Schooling issues".'
        },
        {
          id: 'ex1_p1_q15',
          number: 15,
          romanNumber: 'Ex 3.4',
          sectionId: 'sec1_3',
          wordLimit: 'CHOOSE FROM THE WORD BOX',
          maxWords: 3,
          question:
            'There could be many choices of schools for children who are (15) ____________',
          placeholder: 'Điền từ/cụm từ trong Word Box...',
          primaryAnswer: 'internationally mobile',
          acceptedAnswers: ['internationally mobile', 'Internationally mobile'],
          evidence:
            'Children who are internationally mobile have many choices of schools to attend.',
          explanation:
            'Đoạn 3 nêu rõ: trẻ em thường xuyên di chuyển quốc tế có rất nhiều lựa chọn về trường học ("Children who are internationally mobile"). Cụm tính từ cần điền là "Internationally mobile".'
        },
        {
          id: 'ex1_p1_q16',
          number: 16,
          romanNumber: 'Ex 3.5',
          sectionId: 'sec1_3',
          wordLimit: 'CHOOSE FROM THE WORD BOX',
          maxWords: 3,
          question:
            'and parents will have to make decisions (16) ____________ about the appropriate school for their children.',
          placeholder: 'Điền từ/cụm từ trong Word Box...',
          primaryAnswer: 'individually',
          acceptedAnswers: ['individually', 'Individually'],
          evidence:
            'Which school is appropriate for your child is an individual decision based on many factors.',
          explanation:
            'Đoạn 3 nói việc chọn trường phù hợp là một quyết định mang tính cá nhân của từng gia đình ("an individual decision"). Trong câu summary đã có cụm động từ "make decisions", nên chỗ trống cần một trạng từ bổ nghĩa: "Individually".'
        },
        {
          id: 'ex1_p1_q17',
          number: 17,
          romanNumber: 'Ex 3.6',
          sectionId: 'sec1_3',
          wordLimit: 'CHOOSE FROM THE WORD BOX',
          maxWords: 3,
          question:
            'One factor which affects the school choices is the type of university your child will attend. Due to the differences in the (17) ____________,',
          placeholder: 'Điền từ/cụm từ trong Word Box...',
          primaryAnswer: 'sequencing of curriculum',
          acceptedAnswers: ['sequencing of curriculum', 'Sequencing of curriculum'],
          evidence:
            'Mannino and Miller warn that differences in the sequencing of curriculum exist in the high school grades...',
          explanation:
            'Đoạn 5 chỉ ra sự khác biệt về trình tự sắp xếp chương trình giảng dạy ở các lớp bậc THPT ("differences in the sequencing of curriculum"). Cụm từ chính xác trong khung là "sequencing of curriculum".'
        },
        {
          id: 'ex1_p1_q18',
          number: 18,
          romanNumber: 'Ex 3.7',
          sectionId: 'sec1_3',
          wordLimit: 'CHOOSE FROM THE WORD BOX',
          maxWords: 3,
          question:
            'experts suggest not to move your children from one (18) ____________ to another.',
          placeholder: 'Điền từ/cụm từ trong Word Box...',
          primaryAnswer: 'academic system',
          acceptedAnswers: ['academic system', 'Academic system'],
          evidence:
            '...moving your child from one academic system to another during this time can handicap a child academically.',
          explanation:
            'Đoạn 5 cảnh báo việc chuyển con từ hệ thống học thuật này sang hệ thống khác ("from one academic system to another") trong giai đoạn THPT sẽ gây bất lợi. Cụm từ cần điền là "academic system".'
        },
        {
          id: 'ex1_p1_q19',
          number: 19,
          romanNumber: 'Ex 3.8',
          sectionId: 'sec1_3',
          wordLimit: 'CHOOSE FROM THE WORD BOX',
          maxWords: 3,
          question: 'Otherwise children may be academically (19) ____________.',
          placeholder: 'Điền từ/cụm từ trong Word Box...',
          primaryAnswer: 'handicapped',
          acceptedAnswers: ['handicapped', 'Handicapped'],
          evidence:
            '...moving your child from one academic system to another during this time can handicap a child academically.',
          explanation:
            'Đoạn 5 viết "can handicap a child academically", khi chuyển sang câu bị động trong bài tóm tắt sẽ là "children may be academically handicapped". Từ cần chọn là "Handicapped".'
        },
        {
          id: 'ex1_p1_q20',
          number: 20,
          romanNumber: 'Ex 3.9',
          sectionId: 'sec1_3',
          wordLimit: 'CHOOSE FROM THE WORD BOX',
          maxWords: 3,
          question:
            'The international school systems (20) ____________ the mobile children considerably.',
          placeholder: 'Điền từ/cụm từ trong Word Box...',
          primaryAnswer: 'benefit',
          acceptedAnswers: ['benefit', 'Benefit'],
          evidence:
            'The international school systems offer considerable benefits to the mobile child.',
          explanation:
            'Đoạn 8 nêu các hệ thống trường quốc tế mang lại lợi ích đáng kể ("offer considerable benefits") cho trẻ di chuyển quốc tế. Ở vị trí động từ chính sau chủ ngữ số nhiều "systems", ta chọn động từ "Benefit".'
        },
        {
          id: 'ex1_p1_q21',
          number: 21,
          romanNumber: 'Ex 3.10',
          sectionId: 'sec1_3',
          wordLimit: 'CHOOSE FROM THE WORD BOX',
          maxWords: 3,
          question:
            'Comparatively speaking, students in the international schools may (21) ____________ more with the new kids because everybody has been in a similar situation at one time or another.',
          placeholder: 'Điền từ/cụm từ trong Word Box...',
          primaryAnswer: 'empathise',
          acceptedAnswers: ['empathise', 'Empathise', 'empathize', 'Empathize'],
          evidence:
            'Unlike some students in domestic schools, students in international schools have a stronger sense of empathy for new kids since almost everyone has been new at one time or another.',
          explanation:
            'Đoạn 8 cho biết học sinh trường quốc tế có sự đồng cảm mạnh mẽ hơn ("stronger sense of empathy") với bạn mới vì ai cũng từng trải qua hoàn cảnh tương tự. Sau động từ khuyết thiếu "may" cần một động từ nguyên thể đi với giới từ "with" là "empathise".'
        }
      ]
    },

    // =========================================================================
    // PASSAGE 2: WHICH IS BETTER, TAP WATER OR BOTTLED WATER? (QUESTIONS 22 - 41)
    // =========================================================================
    {
      id: 'p2',
      number: 2,
      title: 'Which Is Better, Tap Water or Bottled Water?',
      shortTitle: 'Passage 2: Tap vs Bottled Water',
      shortLabel: 'BÀI ĐỌC 2',
      wordLimit: 'NO MORE THAN THREE WORDS / ONE OPTION',
      maxWords: 3,
      instruction:
        'Read Passage 2 "Which Is Better, Tap Water or Bottled Water?" and complete Exercises 1, 2, and 3 (Questions 22–41).',
      content: `Which Is Better, Tap Water or Bottled Water?

Water from the tap – is it safe?

Tap water is not always fit to drink. Most problems with water contamination are not with public water supplies, but with private wells and small water companies. Bottled water is only safer than tap water that has not been properly treated to remove contaminants. If a farm well contains bacteria, drinking bottled water is an alternative to installing expensive filters. Some wells are contaminated with toxic organic chemicals from leaking underground gasoline tanks or landfills. Other wells are contaminated with pesticides. Removal of these chemicals may be too expensive or even impossible. In that case, bottled water may be the only safe supply of water available.

The US Environment Protection Agency (EPA) estimated in 1986 that some 40 million Americans were using drinking water containing a hazardous level of lead. If the level of lead in the drinking water is more than 5 parts per million, steps should be taken to reduce the level. If the lead level cannot be reduced sufficiently, bottled water should be considered. The only way to determine if bottled water is safer to drink than water from the tap is to compare the laboratory test results. The results of tests for substances regulated by EPA should be available from the water company that supplies the tap water. If the source of tap water is a private well, the owner should have a water sample analysed by an approved laboratory.

Is it healthier?

The Fair Packaging and Labelling Act prohibits bottles from making claims that bottled water is healthier than tap water. The Food and Drug Administration (FDA) requirements prohibit bottled water labels from listing the minerals the water contains because they believe that the amounts are so small that there is little if any added benefit from drinking bottled water. Some buyers may feel that the minerals in bottled water make it healthier. According to the American Medical Association, there may be a slight chance that bottled water is more healthful, but any benefits would be very small when compared to exercising, eating properly or not smoking. Some customers have switched from high calories drinks like soda or beer to bottled water. Others drink bottled water because it is a socially acceptable alternative to alcohol. Unless your tap water is contaminated, bottled water may offer few, if any, health or safety benefits. It may simply be draining money from your wallet. In fact, some brands of bottled water may not be as healthy as your own tap water. A study by Consumer Reports magazines tested more than forty bottled water products as well as tap water from six different cities. They found the levels of some toxic chemicals in a few brands of bottled water exceeded the standards.

Does it taste better?

Some brands of bottled water do taste better than water from some taps. Most public and private water suppliers use chlorine as a disinfectant. Most bottling companies purify the water with ozone. Ozone, like chlorine, kills bacteria. It is more expensive to use, but the water has a better flavour. Some people drink water from a bottle because they prefer the taste. The taste of water usually depends upon the minerals that have been dissolved from rocks. The only water that is likely to be free of minerals is distilled water. Distilled water is generally not purchased for drinking, but for use in batteries and steam irons. Distilled water is also used in chemical laboratories where minerals might interfere with chemical reactions. Although bottled water does not taste better than water from most deep wells, some deep wells are drilled into rock with high sulfur content. The taste of sulfur may make water from these wells unacceptable for drinking.

There are several reasons why more and more people are buying bottled water. For some people it is a safety issue, but for most it is a matter of taste.`,
      questions: [
        // ---------------------------------------------------------------------
        // EXERCISE 1: WORD USE (QUESTIONS 22 - 25)
        // ---------------------------------------------------------------------
        {
          id: 'ex2_p2_q22',
          number: 22,
          romanNumber: 'Ex 1.1',
          sectionId: 'sec2_1',
          sectionTitle: 'Exercise 1: Word Use (Questions 22–25)',
          sectionInstruction:
            'Decide which of the following choices is closest in meaning to the underlined word in the sentence and choose the corresponding letter.',
          wordLimit: 'ONE LETTER ONLY (A, B, or C)',
          maxWords: 1,
          isSectionStart: true,
          question:
            'If a farm well contains bacteria, drinking bottled water is an <u>ALTERNATIVE</u> to installing expensive filters.',
          placeholder: 'Chọn A, B hoặc C...',
          options: [
            { letter: 'A', text: 'another chance' },
            { letter: 'B', text: 'another choice' },
            { letter: 'C', text: 'another result' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b', 'another choice', 'B. another choice'],
          evidence:
            'If a farm well contains bacteria, drinking bottled water is an alternative to installing expensive filters.',
          explanation:
            'Danh từ "alternative" mang nghĩa "sự lựa chọn thay thế" (một giải pháp khác thay cho việc lắp bộ lọc đắt tiền). Vì vậy từ đồng nghĩa gần nhất là "another choice" (B).'
        },
        {
          id: 'ex2_p2_q23',
          number: 23,
          romanNumber: 'Ex 1.2',
          sectionId: 'sec2_1',
          wordLimit: 'ONE LETTER ONLY (A, B, or C)',
          maxWords: 1,
          question: 'Americans were using drinking water containing a <u>HAZARDOUS</u> level of lead.',
          placeholder: 'Chọn A, B hoặc C...',
          options: [
            { letter: 'A', text: 'high' },
            { letter: 'B', text: 'dangerous' },
            { letter: 'C', text: 'average' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: ['B', 'b', 'dangerous', 'B. dangerous'],
          evidence:
            'The US Environment Protection Agency (EPA) estimated in 1986 that some 40 million Americans were using drinking water containing a hazardous level of lead.',
          explanation:
            'Tính từ "hazardous" nghĩa là "nguy hiểm, độc hại" (hàm lượng chì gây nguy hiểm cho sức khỏe). Do đó đáp án gần nghĩa nhất là "dangerous" (B).'
        },
        {
          id: 'ex2_p2_q24',
          number: 24,
          romanNumber: 'Ex 1.3',
          sectionId: 'sec2_1',
          wordLimit: 'ONE LETTER ONLY (A, B, or C)',
          maxWords: 1,
          question: 'Most public and private water suppliers use chlorine as a <u>DISINFECTANT</u>.',
          placeholder: 'Chọn A, B hoặc C...',
          options: [
            { letter: 'A', text: 'a substance used to destroy bacteria' },
            { letter: 'B', text: 'a substance used to make the water taste better' },
            { letter: 'C', text: 'a substance used to add minerals to the water' }
          ],
          primaryAnswer: 'A',
          acceptedAnswers: [
            'A',
            'a',
            'a substance used to destroy bacteria',
            'A. a substance used to destroy bacteria'
          ],
          evidence:
            'Most public and private water suppliers use chlorine as a disinfectant. Most bottling companies purify the water with ozone. Ozone, like chlorine, kills bacteria.',
          explanation:
            'Trong ngữ cảnh câu tiếp theo ("Ozone, like chlorine, kills bacteria"), ta suy ra "disinfectant" (chất khử trùng) là chất dùng để tiêu diệt vi khuẩn ("a substance used to destroy bacteria"). Đáp án đúng là A.'
        },
        {
          id: 'ex2_p2_q25',
          number: 25,
          romanNumber: 'Ex 1.4',
          sectionId: 'sec2_1',
          wordLimit: 'ONE LETTER ONLY (A, B, or C)',
          maxWords: 1,
          question:
            'The taste of water usually depends upon the minerals that have been <u>DISSOLVED</u> from rocks.',
          placeholder: 'Chọn A, B hoặc C...',
          options: [
            { letter: 'A', text: 'caused to be formed' },
            { letter: 'B', text: 'caused to become liquid' },
            { letter: 'C', text: 'caused to be valued' }
          ],
          primaryAnswer: 'B',
          acceptedAnswers: [
            'B',
            'b',
            'caused to become liquid',
            'B. caused to become liquid'
          ],
          evidence:
            'The taste of water usually depends upon the minerals that have been dissolved from rocks.',
          explanation:
            'Động từ "dissolve" nghĩa là "hòa tan" (làm cho chất rắn tan vào chất lỏng, "caused to become liquid"). Khoáng chất từ đá hòa tan vào nước tạo nên mùi vị của nước. Đáp án đúng là B.'
        },

        // ---------------------------------------------------------------------
        // EXERCISE 2: SHORT-ANSWER QUESTIONS (QUESTIONS 26 - 33)
        // ---------------------------------------------------------------------
        {
          id: 'ex2_p2_q26',
          number: 26,
          romanNumber: 'Ex 2.1',
          sectionId: 'sec2_2',
          sectionTitle: 'Exercise 2: Short-answer Questions (Questions 26–33)',
          sectionInstruction:
            'Answer the following questions with NO MORE THAN THREE WORDS taken from the passage.',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          isSectionStart: true,
          question: 'What kind of wells is comparatively easier to be contaminated?',
          placeholder: 'Điền đáp án câu 26 (tối đa 3 từ)...',
          primaryAnswer: 'private wells',
          acceptedAnswers: ['private wells', 'Private wells', 'private well', 'private'],
          evidence:
            'Most problems with water contamination are not with public water supplies, but with private wells and small water companies.',
          explanation:
            'Đoạn 1 nêu rõ phần lớn vấn đề ô nhiễm nguồn nước không nằm ở hệ thống cấp nước công cộng mà nằm ở giếng tư nhân và các công ty cấp nước nhỏ ("not with public water supplies, but with private wells"). Do đó loại giếng dễ bị nhiễm bẩn hơn là "private wells" (2 từ).'
        },
        {
          id: 'ex2_p2_q27',
          number: 27,
          romanNumber: 'Ex 2.2',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What is suggested when it is too expensive to install filters for a farm well?',
          placeholder: 'Điền đáp án câu 27 (tối đa 3 từ)...',
          primaryAnswer: 'drinking bottled water',
          acceptedAnswers: [
            'drinking bottled water',
            'Drinking bottled water',
            'bottled water',
            'Bottled water'
          ],
          evidence:
            'If a farm well contains bacteria, drinking bottled water is an alternative to installing expensive filters.',
          explanation:
            'Đoạn 1 chỉ ra nếu giếng trang trại có vi khuẩn, uống nước đóng chai là giải pháp thay thế cho việc lắp đặt hệ thống lọc đắt đỏ ("drinking bottled water is an alternative to installing expensive filters"). Đáp án đúng là "drinking bottled water" (3 từ).'
        },
        {
          id: 'ex2_p2_q28',
          number: 28,
          romanNumber: 'Ex 2.3',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question:
            'What is given as an example of chemicals which are sometimes impossible to remove?',
          placeholder: 'Điền đáp án câu 28 (tối đa 3 từ)...',
          primaryAnswer: 'pesticides',
          acceptedAnswers: [
            'pesticides',
            'Pesticides',
            'toxic organic chemicals',
            'organic chemicals'
          ],
          evidence:
            'Some wells are contaminated with toxic organic chemicals from leaking underground gasoline tanks or landfills. Other wells are contaminated with pesticides. Removal of these chemicals may be too expensive or even impossible.',
          explanation:
            'Đoạn 1 nhắc đến các hóa chất hữu cơ độc hại ("toxic organic chemicals") và thuốc trừ sâu ("pesticides"), rồi khẳng định việc loại bỏ các hóa chất này ("these chemicals") có thể quá đắt hoặc bất khả thi. Ví dụ cụ thể về loại hóa chất là "pesticides" (hoặc "toxic organic chemicals" - đều trong giới hạn 3 từ).'
        },
        {
          id: 'ex2_p2_q29',
          number: 29,
          romanNumber: 'Ex 2.4',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'According to an estimate given by EPA in 1986, what should be reduced?',
          placeholder: 'Điền đáp án câu 29 (tối đa 3 từ)...',
          primaryAnswer: 'the lead level',
          acceptedAnswers: [
            'the lead level',
            'lead level',
            'level of lead',
            'lead levels',
            'lead'
          ],
          evidence:
            'The US Environment Protection Agency (EPA) estimated in 1986 that some 40 million Americans were using drinking water containing a hazardous level of lead. If the level of lead in the drinking water is more than 5 parts per million, steps should be taken to reduce the level. If the lead level cannot be reduced sufficiently, bottled water should be considered.',
          explanation:
            'Đoạn 2 nêu ước tính năm 1986 của EPA về hàm lượng chì nguy hiểm và nhấn mạnh cần áp dụng các biện pháp để giảm mức chì ("reduce the level" / "If the lead level cannot be reduced"). Để không vượt quá 3 từ, đáp án chuẩn trực tiếp từ bài là "the lead level" (hoặc "lead level" / "level of lead").'
        },
        {
          id: 'ex2_p2_q30',
          number: 30,
          romanNumber: 'Ex 2.5',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question:
            'What is very important in determining whether bottled water is safer than tap water?',
          placeholder: 'Điền đáp án câu 30 (tối đa 3 từ)...',
          primaryAnswer: 'laboratory test results',
          acceptedAnswers: [
            'laboratory test results',
            'the laboratory test results',
            'test results',
            'compare test results',
            'laboratory tests'
          ],
          evidence:
            'The only way to determine if bottled water is safer to drink than water from the tap is to compare the laboratory test results.',
          explanation:
            'Đoạn 2 khẳng định cách duy nhất để xác định nước đóng chai có an toàn hơn nước máy không là so sánh kết quả xét nghiệm phòng thí nghiệm ("compare the laboratory test results"). Đáp án tối đa 3 từ là "laboratory test results".'
        },
        {
          id: 'ex2_p2_q31',
          number: 31,
          romanNumber: 'Ex 2.6',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question:
            'Besides making improper claims, what else are the bottled water companies forbidden to do?',
          placeholder: 'Điền đáp án câu 31 (tối đa 3 từ)...',
          primaryAnswer: 'listing the minerals',
          acceptedAnswers: [
            'listing the minerals',
            'listing minerals',
            'list the minerals',
            'list minerals'
          ],
          evidence:
            'The Fair Packaging and Labelling Act prohibits bottles from making claims that bottled water is healthier than tap water. The Food and Drug Administration (FDA) requirements prohibit bottled water labels from listing the minerals the water contains...',
          explanation:
            'Đoạn 3 nêu ngoài việc cấm tuyên bố sai rằng nước đóng chai tốt cho sức khỏe hơn nước máy, FDA còn cấm nhãn chai liệt kê các khoáng chất có trong nước ("prohibit bottled water labels from listing the minerals"). Đáp án 3 từ là "listing the minerals" (hoặc "listing minerals").'
        },
        {
          id: 'ex2_p2_q32',
          number: 32,
          romanNumber: 'Ex 2.7',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question:
            'What may affect chemical reactions if bottled water is used in laboratories?',
          placeholder: 'Điền đáp án câu 32 (tối đa 3 từ)...',
          primaryAnswer: 'minerals',
          acceptedAnswers: ['minerals', 'Minerals', 'the minerals', 'dissolved minerals'],
          evidence:
            'The only water that is likely to be free of minerals is distilled water. ... Distilled water is also used in chemical laboratories where minerals might interfere with chemical reactions.',
          explanation:
            'Đoạn 4 giải thích chỉ có nước cất mới không chứa khoáng chất; người ta dùng nước cất trong phòng thí nghiệm hóa học vì các khoáng chất ("minerals") có thể cản trở/ảnh hưởng đến phản ứng hóa học ("minerals might interfere with chemical reactions"). Đáp án đúng là "minerals" (1 từ).'
        },
        {
          id: 'ex2_p2_q33',
          number: 33,
          romanNumber: 'Ex 2.8',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: 'What may cause a problem when people drink water from some deep wells?',
          placeholder: 'Điền đáp án câu 33 (tối đa 3 từ)...',
          primaryAnswer: 'taste of sulfur',
          acceptedAnswers: [
            'taste of sulfur',
            'the taste of sulfur',
            'high sulfur content',
            'sulfur content',
            'sulfur',
            'taste of sulphur',
            'sulphur'
          ],
          evidence:
            'Although bottled water does not taste better than water from most deep wells, some deep wells are drilled into rock with high sulfur content. The taste of sulfur may make water from these wells unacceptable for drinking.',
          explanation:
            'Đoạn 4 nêu một số giếng sâu khoan vào tầng đá giàu lưu huỳnh, và vị lưu huỳnh ("The taste of sulfur") có thể khiến nước từ các giếng này không uống được. Đáp án tối đa 3 từ là "taste of sulfur" (hoặc "high sulfur content" / "sulfur").'
        },

        // ---------------------------------------------------------------------
        // EXERCISE 3: YES / NO / NOT GIVEN (QUESTIONS 34 - 41)
        // ---------------------------------------------------------------------
        {
          id: 'ex2_p2_q34',
          number: 34,
          romanNumber: 'Ex 3.1',
          sectionId: 'sec2_3',
          sectionTitle: 'Exercise 3: Yes / No / Not Given (Questions 34–41)',
          sectionInstruction:
            'Do the following statements agree with the views/claims of the writer in the passage? Choose YES if the statement agrees with the claims, NO if it contradicts the claims, or NOT GIVEN if it is impossible to say.',
          wordLimit: 'ONE OPTION (YES, NO or NOT GIVEN)',
          maxWords: 2,
          isSectionStart: true,
          question: 'Bottled water is generally considered safer than all tap water.',
          placeholder: 'Chọn YES, NO hoặc NOT GIVEN...',
          options: [
            { letter: 'A', text: 'YES' },
            { letter: 'B', text: 'NO' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'NO',
          acceptedAnswers: ['NO', 'No', 'B', 'b', 'B. NO', 'B. No', 'N'],
          evidence:
            'Bottled water is only safer than tap water that has not been properly treated to remove contaminants.',
          explanation:
            'Đoạn 1 khẳng định nước đóng chai CHỈ an toàn hơn loại nước máy chưa được xử lý đúng cách để loại bỏ tạp chất ("only safer than tap water that has not been properly treated"). Vì vậy nhận định nước đóng chai an toàn hơn TẤT CẢ nước máy là trái ngược với bài viết. Đáp án là NO.'
        },
        {
          id: 'ex2_p2_q35',
          number: 35,
          romanNumber: 'Ex 3.2',
          sectionId: 'sec2_3',
          wordLimit: 'ONE OPTION (YES, NO or NOT GIVEN)',
          maxWords: 2,
          question: 'Action should be taken when the level of lead in drinking water is too high.',
          placeholder: 'Chọn YES, NO hoặc NOT GIVEN...',
          options: [
            { letter: 'A', text: 'YES' },
            { letter: 'B', text: 'NO' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'YES',
          acceptedAnswers: ['YES', 'Yes', 'A', 'a', 'A. YES', 'A. Yes', 'Y'],
          evidence:
            'If the level of lead in the drinking water is more than 5 parts per million, steps should be taken to reduce the level.',
          explanation:
            'Đoạn 2 nêu rõ nếu hàm lượng chì trong nước uống vượt quá ngưỡng cho phép (trên 5 ppm), cần thực hiện các biện pháp để giảm mức chì ("steps should be taken to reduce the level"). Mệnh đề hoàn toàn đồng ý với bài viết. Đáp án là YES.'
        },
        {
          id: 'ex2_p2_q36',
          number: 36,
          romanNumber: 'Ex 3.3',
          sectionId: 'sec2_3',
          wordLimit: 'ONE OPTION (YES, NO or NOT GIVEN)',
          maxWords: 2,
          question: 'The owner of a private well should present a sample analysis to EPA.',
          placeholder: 'Chọn YES, NO hoặc NOT GIVEN...',
          options: [
            { letter: 'A', text: 'YES' },
            { letter: 'B', text: 'NO' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'NOT GIVEN',
          acceptedAnswers: ['NOT GIVEN', 'Not Given', 'C', 'c', 'C. NOT GIVEN', 'C. Not Given', 'NG'],
          evidence:
            'The results of tests for substances regulated by EPA should be available from the water company that supplies the tap water. If the source of tap water is a private well, the owner should have a water sample analysed by an approved laboratory.',
          explanation:
            'Đoạn 2 chỉ nói nếu nguồn nước máy là giếng tư nhân, chủ giếng nên đưa mẫu nước đi xét nghiệm tại một phòng thí nghiệm được công nhận ("have a water sample analysed by an approved laboratory"). Bài không hề đề cập đến việc chủ giếng có phải nộp bản phân tích mẫu đó cho EPA hay không. Đáp án là NOT GIVEN.'
        },
        {
          id: 'ex2_p2_q37',
          number: 37,
          romanNumber: 'Ex 3.4',
          sectionId: 'sec2_3',
          wordLimit: 'ONE OPTION (YES, NO or NOT GIVEN)',
          maxWords: 2,
          question:
            'The FDA thinks that minerals contained in bottled water are quite beneficial to health.',
          placeholder: 'Chọn YES, NO hoặc NOT GIVEN...',
          options: [
            { letter: 'A', text: 'YES' },
            { letter: 'B', text: 'NO' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'NO',
          acceptedAnswers: ['NO', 'No', 'B', 'b', 'B. NO', 'B. No', 'N'],
          evidence:
            'The Food and Drug Administration (FDA) requirements prohibit bottled water labels from listing the minerals the water contains because they believe that the amounts are so small that there is little if any added benefit from drinking bottled water.',
          explanation:
            'Đoạn 3 chỉ ra FDA tin rằng lượng khoáng chất trong nước đóng chai nhỏ đến mức hầu như không mang lại lợi ích bổ sung nào ("there is little if any added benefit"), trái ngược hoàn toàn với nhận định "quite beneficial to health". Đáp án là NO.'
        },
        {
          id: 'ex2_p2_q38',
          number: 38,
          romanNumber: 'Ex 3.5',
          sectionId: 'sec2_3',
          wordLimit: 'ONE OPTION (YES, NO or NOT GIVEN)',
          maxWords: 2,
          question: 'Drinking bottled water is considered as equally beneficial as exercising.',
          placeholder: 'Chọn YES, NO hoặc NOT GIVEN...',
          options: [
            { letter: 'A', text: 'YES' },
            { letter: 'B', text: 'NO' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'NO',
          acceptedAnswers: ['NO', 'No', 'B', 'b', 'B. NO', 'B. No', 'N'],
          evidence:
            'According to the American Medical Association, there may be a slight chance that bottled water is more healthful, but any benefits would be very small when compared to exercising, eating properly or not smoking.',
          explanation:
            'Đoạn 3 trích dẫn Hiệp hội Y khoa Hoa Kỳ cho biết lợi ích từ nước đóng chai nếu có cũng rất nhỏ bé khi so sánh với việc tập thể dục, ăn uống điều độ hay không hút thuốc ("very small when compared to exercising"). Vì vậy nói có lợi ích ngang bằng tập thể dục là sai. Đáp án là NO.'
        },
        {
          id: 'ex2_p2_q39',
          number: 39,
          romanNumber: 'Ex 3.6',
          sectionId: 'sec2_3',
          wordLimit: 'ONE OPTION (YES, NO or NOT GIVEN)',
          maxWords: 2,
          question:
            'According to the passage, drinking bottled water sometimes could be a waste of money.',
          placeholder: 'Chọn YES, NO hoặc NOT GIVEN...',
          options: [
            { letter: 'A', text: 'YES' },
            { letter: 'B', text: 'NO' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'YES',
          acceptedAnswers: ['YES', 'Yes', 'A', 'a', 'A. YES', 'A. Yes', 'Y'],
          evidence:
            'Unless your tap water is contaminated, bottled water may offer few, if any, health or safety benefits. It may simply be draining money from your wallet.',
          explanation:
            'Đoạn 3 nêu rõ trừ khi nước máy bị ô nhiễm, còn không thì uống nước đóng chai chẳng mang lại lợi ích sức khỏe hay an toàn nào mà chỉ làm hao tiền tốn của ("draining money from your wallet" = waste of money). Đáp án là YES.'
        },
        {
          id: 'ex2_p2_q40',
          number: 40,
          romanNumber: 'Ex 3.7',
          sectionId: 'sec2_3',
          wordLimit: 'ONE OPTION (YES, NO or NOT GIVEN)',
          maxWords: 2,
          question:
            'A study by Consumer Reports magazines shows that it is not always safe to drink bottled water.',
          placeholder: 'Chọn YES, NO hoặc NOT GIVEN...',
          options: [
            { letter: 'A', text: 'YES' },
            { letter: 'B', text: 'NO' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'YES',
          acceptedAnswers: ['YES', 'Yes', 'A', 'a', 'A. YES', 'A. Yes', 'Y'],
          evidence:
            'A study by Consumer Reports magazines tested more than forty bottled water products as well as tap water from six different cities. They found the levels of some toxic chemicals in a few brands of bottled water exceeded the standards.',
          explanation:
            'Đoạn 3 trích dẫn nghiên cứu của tạp chí Consumer Reports cho thấy hàm lượng một số hóa chất độc hại trong một vài nhãn hiệu nước đóng chai vượt ngưỡng tiêu chuẩn ("exceeded the standards"), tức không phải lúc nào uống nước đóng chai cũng an toàn. Đáp án là YES.'
        },
        {
          id: 'ex2_p2_q41',
          number: 41,
          romanNumber: 'Ex 3.8',
          sectionId: 'sec2_3',
          wordLimit: 'ONE OPTION (YES, NO or NOT GIVEN)',
          maxWords: 2,
          question: 'Lots of bottling companies use ozone to bring water a better flavour.',
          placeholder: 'Chọn YES, NO hoặc NOT GIVEN...',
          options: [
            { letter: 'A', text: 'YES' },
            { letter: 'B', text: 'NO' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'YES',
          acceptedAnswers: ['YES', 'Yes', 'A', 'a', 'A. YES', 'A. Yes', 'Y'],
          evidence:
            'Most bottling companies purify the water with ozone. Ozone, like chlorine, kills bacteria. It is more expensive to use, but the water has a better flavour.',
          explanation:
            'Đoạn 4 viết hầu hết các công ty đóng chai ("Most bottling companies" = Lots of bottling companies) xử lý nước bằng ozone; tuy tốn kém hơn so với clo nhưng nước lại có hương vị ngon hơn ("the water has a better flavour"). Đáp án đúng là YES.'
        }
      ]
    }
  ]
};

// Flatten all questions across passages to ensure direct access and consistent grading
PRE_IELTS_EXTRA_SESSION_1_PRACTICE_DETAIL.questions =
  PRE_IELTS_EXTRA_SESSION_1_PRACTICE_DETAIL.passages.flatMap((p) => p.questions || []);
