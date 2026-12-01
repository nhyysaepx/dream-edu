// IELTS Intermediate Reading 9: The History of Tea & Sea Turtles (HOMEWORK)
// Detail data for homework assignment intermediate-reading-9
// 2 Academic Reading Passages • 26 Questions total:
//   - Passage 1: The history of tea (Questions 1–13)
//   - Passage 2: Leatherback and Loggerhead Turtles (Questions 14–26 / 1–13)

const HEADINGS_LIST_P2 = [
  { letter: 'i', text: 'Sea turtles are found in unusual locations' },
  { letter: 'ii', text: 'Unique features of the Leatherbacks' },
  { letter: 'iii', text: "The Leatherback's contribution" },
  { letter: 'iv', text: 'Methods used for routes tracking' },
  { letter: 'v', text: 'Predict the migration routes' },
  { letter: 'vi', text: 'Remains multiplicity within the species' },
  { letter: 'vii', text: 'The progress of hatching' },
  { letter: 'viii', text: 'The fate of the lost turtles' },
  { letter: 'ix', text: 'How trips suppose to look like?' },
  { letter: 'x', text: 'Factors leading to population decline' }
];

export const INTERMEDIATE_READING_9_DETAIL = {
  id: 'intermediate-reading-9',
  title: 'HOMEWORK - Reading 9 - The History of Tea & Sea Turtles',
  level: 'IELTS Intermediate',
  levelId: 'ielts-foundation',
  session: 'Buổi 9 - Reading 9: The History of Tea & Sea Turtles',
  skill: 'Reading',
  skillBadge: 'IELTS Reading (Sentence Completion, TFNG, Matching Headings & Short Answer)',
  description:
    'Trọn bộ 2 bài đọc BTVN Reading 9 gồm 26 câu hỏi: Bài 1 (The history of tea: 13 câu Sentence Completion ONE WORD ONLY & True/False/Not Given) và Bài 2 (Leatherback and Loggerhead Turtles: 13 câu Matching Headings i–x & Short-answer Questions NO MORE THAN THREE WORDS).',
  totalQuestions: 26,
  duration: '40 - 50 phút',
  strategyTips: [
    'Skim each passage first to trace chronological developments (in Passage 1) and paragraph-level main ideas (Paragraphs A–G in Passage 2).',
    'For Sentence Completion (ONE WORD ONLY), check both grammar and word count strictly, copying exact words directly from the passage.',
    'For True / False / Not Given, compare every factual claim carefully: TRUE (agrees), FALSE (contradicts), NOT GIVEN (no comparison or detail provided).',
    'For Matching Headings (Paragraphs B–G), read each paragraph as a whole to identify its central topic rather than matching isolated keywords.',
    'For Short-answer Questions (NO MORE THAN THREE WORDS), scan for exact figures, places, causes, and nouns while staying within the three-word limit.'
  ],
  sections: [
    {
      id: 'sec1',
      title: 'Bài đọc 1: The history of tea (Questions 1–13)',
      shortTitle: 'Bài 1 (1–13)',
      minQ: 1,
      maxQ: 13,
      instruction:
        'Questions 1–7: Complete the sentences below using ONE WORD ONLY from Reading Passage 1. Questions 8–13: True / False / Not Given.',
      wordLimit: 'ONE WORD ONLY / ONE OPTION',
      maxWords: 2
    },
    {
      id: 'sec2',
      title: 'Bài đọc 2: Leatherback and Loggerhead Turtles (Questions 14–26)',
      shortTitle: 'Bài 2 (14–26)',
      minQ: 14,
      maxQ: 26,
      instruction:
        'Questions 14–19 (1–6): Choose the most suitable headings (i–x) for paragraphs B–G. Questions 20–26 (7–13): Answer the questions using NO MORE THAN THREE WORDS from the passage.',
      wordLimit: 'ONE ROMAN NUMERAL (i–x) / NO MORE THAN THREE WORDS',
      maxWords: 3
    }
  ],
  passages: [
    // =========================================================================
    // PASSAGE 1: THE HISTORY OF TEA (QUESTIONS 1 - 13)
    // =========================================================================
    {
      id: 'p1',
      number: 1,
      title: 'The history of tea',
      shortTitle: 'Bài 1: The history of tea',
      shortLabel: 'BÀI ĐỌC 1',
      wordLimit: 'ONE WORD ONLY / ONE OPTION',
      maxWords: 2,
      instruction:
        'Read Passage 1 carefully and answer Questions 1–13. Questions 1–7: Complete the sentences below with words taken from Reading Passage 1 (Use ONE WORD for each answer). Questions 8–13: Do the statements agree with the information given in Reading Passage 1? Write TRUE, FALSE, or NOT GIVEN.',
      content: `The story of tea begins in China. According to legend, in 2737 BC, the Chinese emperor Shen Nung was sitting beneath a tree while his servant boiled drinking water, when some leaves from the tree blew into the water. Shen Nung, a renowned herbalist, decided to try the infusion that his servant had accidentally created. The tree was a Camellia sinensis, and the resulting drink was what we now call tea.

It is impossible to know whether there is any truth in this story. But tea drinking certainly became established in China many centuries before it had even been heard of in the West. Containers for tea have been found in tombs dating from the Han Dynasty (206 BC—220 AD) but it was under the Tang Dynasty (618—906 AD), that tea became firmly established as the national drink of China. It became such a favourite that during the late eighth century a writer called Lu Yu wrote the first book entirely about tea, the Ch’a Ching, or Tea Classic. It was shortly after this that tea was first introduced to Japan, by Japanese Buddhist monks who had travelled to China to study. Tea received almost instant imperial sponsorship and spread rapidly from the royal court and monasteries to the other sections of Japanese society.

So at this stage in the history of tea, Europe was rather lagging behind. In the latter half of the sixteenth century there are the first brief mentions of tea as a drink among Europeans. These are mostly from Portuguese who were living in the East as traders and missionaries. But although some of these individuals may have brought back samples of tea to their native country, it was not the Portuguese who were the first to ship back tea as a commercial import. This was done by the Dutch, who in the last years of the sixteenth century began to encroach on Portuguese trading routes in the East. By the turn of the century they had established a trading post on the island of Java, and it was via Java that in 1606 the first consignment of tea was shipped from China to Holland. Tea soon became a fashionable drink among the Dutch, and from there spread to other countries in continental western Europe, but because of its high price it remained a drink for the wealthy.

Britain, always a little suspicious of continental trends, had yet to become the nation of tea drinkers that it is today. Starting in 1600, the British East India Company had a monopoly on importing goods from outside Europe, and it is likely that sailors on these ships brought tea home as gifts. The first coffee house had been established in London in 1652, and tea was still somewhat unfamiliar to most readers, so it is fair to assume that the drink was still something of a curiosity. Gradually, it became a popular drink in coffee houses, which were as many locations for the transaction of business as they were for relaxation or pleasure. They were thought the preserve of middle- and upper-class men; women drank tea in their own homes, and as yet tea was still too expensive to be widespread among the working classes.

In part, its high price was due to a punitive system of taxation. One unforeseen consequence of the taxation of tea was the growth of methods to avoid taxation—smuggling and adulteration. By the eighteenth century many Britons wanted to drink tea but could not afford the high prices, and their enthusiasm for the drink was matched by the enthusiasm of criminal gangs to smuggle it in. What began as a small time illegal trade, selling a few pounds of tea to personal contacts, developed by the late eighteenth century into an astonishing organised crime network, perhaps importing as much as 7 million lbs annually, compared to a legal import of 5 million lbs! Worse for the drinkers was that taxation also encouraged the adulteration of tea, particularly of smuggled tea which was not quality controlled through customs and excise. Leaves from other plants, or leaves which had already been brewed and then dried, were added to tea leaves. By 1784, the government realised that enough was enough, and that heavy taxation was creating more problems than it was worth. The new Prime Minister, William Pitt the Younger, slashed the tax from 119 per cent to 12.5 per cent. Suddenly legal tea was affordable, and smuggling stopped virtually overnight.

Another great impetus to tea drinking resulted from the end of the East India Company’s monopoly on trade with China, in 1834. Before that date, China was the country of origin of the vast majority of the tea imported to Britain, but the end of its monopoly stimulated the East India Company to consider growing tea outside China. India had always been the centre of the Company’s operations, which led to the increased cultivation of tea in India, beginning in Assam. There were a few false starts, including the destruction by cattle of one of the earliest tea nurseries, but by 1888 British tea imports from India were for the first time greater than those from China.

The end of the East India Company’s monopoly on trade with China also had another result, which was more dramatic though less important in the long term: it ushered in the era of the tea clippers. While the Company had had the monopoly on trade, there was no rush to bring the tea from China to Britain, but after 1834 the tea trade became a virtual free for all. Individual merchants and sea captains with their own ships raced to bring home the tea and make the most money, using fast new clippers which had sleek lines, tall masts and huge sails. In particular there was a competition between British and American merchants, leading to the famous clipper races of the 1860s. But these races soon came to an end with the opening of the Suez Canal, which made the trade routes to China viable for steamships for the first time.`,
      questions: [
        {
          id: 'r9_p1_q1',
          number: 1,
          romanNumber: '1',
          sectionId: 'sec1_1',
          sectionTitle: 'Bài đọc 1 - Phần 1: Sentence Completion (Questions 1–7)',
          sectionInstruction:
            'Complete the sentences below with words taken from Reading Passage 1. Use ONE WORD for each answer.',
          wordLimit: 'ONE WORD ONLY',
          maxWords: 1,
          isSectionStart: true,
          question:
            'Researchers believed the tea containers detected in __________ from the Han Dynasty was the first evidence of the use of tea.',
          placeholder: 'Điền 1 từ duy nhất...',
          primaryAnswer: 'tombs',
          acceptedAnswers: ['tombs', 'Tombs'],
          evidence:
            'Containers for tea have been found in tombs dating from the Han Dynasty (206 BC—220 AD) but it was under the Tang Dynasty (618—906 AD), that tea became firmly established as the national drink of China.',
          explanation:
            'Đoạn 2, câu thứ ba nêu rõ các bình/hộp đựng trà đã được tìm thấy trong các ngôi mộ có niên đại từ thời nhà Hán ("Containers for tea have been found in tombs dating from the Han Dynasty", trong đó "detected" = "found"). Sau giới từ "in" cần một danh từ số nhiều khớp với văn bản gốc. Do đó đáp án là "tombs".'
        },
        {
          id: 'r9_p1_q2',
          number: 2,
          romanNumber: '2',
          sectionId: 'sec1_1',
          wordLimit: 'ONE WORD ONLY',
          maxWords: 1,
          question: 'Lu Yu wrote a __________ about tea before anyone else in the eighth century.',
          placeholder: 'Điền 1 từ duy nhất...',
          primaryAnswer: 'book',
          acceptedAnswers: ['book', 'Book'],
          evidence:
            'It became such a favourite that during the late eighth century a writer called Lu Yu wrote the first book entirely about tea, the Ch’a Ching, or Tea Classic.',
          explanation:
            'Đoạn 2, câu thứ tư cho biết vào cuối thế kỷ thứ 8, tác giả Lu Yu đã viết cuốn sách đầu tiên hoàn toàn về trà ("wrote the first book entirely about tea", tương ứng với "wrote a book about tea before anyone else"). Sau mạo từ "a" cần một danh từ số ít (tối đa 1 từ). Do đó đáp án là "book".'
        },
        {
          id: 'r9_p1_q3',
          number: 3,
          romanNumber: '3',
          sectionId: 'sec1_1',
          wordLimit: 'ONE WORD ONLY',
          maxWords: 1,
          question: 'It was __________ from Japan who brought tea to their native country from China.',
          placeholder: 'Điền 1 từ duy nhất...',
          primaryAnswer: 'monks',
          acceptedAnswers: ['monks', 'Monks'],
          evidence:
            'It was shortly after this that tea was first introduced to Japan, by Japanese Buddhist monks who had travelled to China to study.',
          explanation:
            'Đoạn 2, câu thứ năm chỉ rõ trà lần đầu tiên được du nhập vào Nhật Bản bởi các nhà sư Phật giáo Nhật Bản từng sang Trung Quốc học tập ("by Japanese Buddhist monks who had travelled to China to study"). Cụm "from Japan" đã thay thế cho "Japanese", và đề bài giới hạn đúng 1 từ ("ONE WORD ONLY"), nên danh từ chỉ người cần điền là "monks".'
        },
        {
          id: 'r9_p1_q4',
          number: 4,
          romanNumber: '4',
          sectionId: 'sec1_1',
          wordLimit: 'ONE WORD ONLY',
          maxWords: 1,
          question: 'Tea was carried from China to Europe actually by the __________.',
          placeholder: 'Điền 1 từ duy nhất...',
          primaryAnswer: 'Dutch',
          acceptedAnswers: ['Dutch', 'dutch'],
          evidence:
            'But although some of these individuals may have brought back samples of tea to their native country, it was not the Portuguese who were the first to ship back tea as a commercial import. This was done by the Dutch, who in the last years of the sixteenth century began to encroach on Portuguese trading routes in the East.',
          explanation:
            'Đoạn 3 (câu thứ 4–5) giải thích rằng dù người Bồ Đào Nha có thể đã mang mẫu trà về nước, chính người Hà Lan ("This was done by the Dutch") mới là những người đầu tiên vận chuyển trà từ Trung Quốc sang châu Âu (Hà Lan qua đảo Java) dưới dạng hàng nhập khẩu thương mại. Sau "the" cần điền 1 từ chỉ dân tộc/nhóm người. Do đó đáp án là "Dutch".'
        },
        {
          id: 'r9_p1_q5',
          number: 5,
          romanNumber: '5',
          sectionId: 'sec1_1',
          wordLimit: 'ONE WORD ONLY',
          maxWords: 1,
          question: 'The British government had to cut down the taxation on tea due to the serious crime of __________.',
          placeholder: 'Điền 1 từ duy nhất...',
          primaryAnswer: 'smuggling',
          acceptedAnswers: ['smuggling', 'Smuggling'],
          evidence:
            'By the eighteenth century many Britons wanted to drink tea but could not afford the high prices, and their enthusiasm for the drink was matched by the enthusiasm of criminal gangs to smuggle it in. What began as a small time illegal trade, selling a few pounds of tea to personal contacts, developed by the late eighteenth century into an astonishing organised crime network, perhaps importing as much as 7 million lbs annually, compared to a legal import of 5 million lbs! ... The new Prime Minister, William Pitt the Younger, slashed the tax from 119 per cent to 12.5 per cent. Suddenly legal tea was affordable, and smuggling stopped virtually overnight.',
          explanation:
            'Đoạn 5 mô tả việc buôn lậu trà do các băng nhóm tội phạm thực hiện đã phát triển thành một mạng lưới tội phạm có tổ chức khổng lồ ("astonishing organised crime network" = "serious crime"), khiến chính phủ năm 1784 phải cắt giảm mạnh thuế trà để chấm dứt tình trạng buôn lậu ("slashed the tax... and smuggling stopped virtually overnight"). Sau giới từ "of" cần danh từ chỉ loại tội phạm này. Do đó đáp án là "smuggling".'
        },
        {
          id: 'r9_p1_q6',
          number: 6,
          romanNumber: '6',
          sectionId: 'sec1_1',
          wordLimit: 'ONE WORD ONLY',
          maxWords: 1,
          question: 'Tea was planted in __________ besides China in the 19th century.',
          placeholder: 'Điền 1 từ duy nhất...',
          primaryAnswer: 'India',
          acceptedAnswers: ['India', 'india'],
          evidence:
            'Before that date, China was the country of origin of the vast majority of the tea imported to Britain, but the end of its monopoly stimulated the East India Company to consider growing tea outside China. India had always been the centre of the Company’s operations, which led to the increased cultivation of tea in India, beginning in Assam.',
          explanation:
            'Đoạn 6 (câu thứ 2–3) cho biết sau khi thế độc quyền kết thúc năm 1834 (thế kỷ 19), Công ty Đông Ấn đã cân nhắc trồng trà bên ngoài Trung Quốc ("growing tea outside China") và đẩy mạnh trồng trà tại Ấn Độ ("cultivation of tea in India"). Từ cần điền đối ứng trực tiếp với tên quốc gia "China" ("in ... besides China") là "India".'
        },
        {
          id: 'r9_p1_q7',
          number: 7,
          romanNumber: '7',
          sectionId: 'sec1_1',
          wordLimit: 'ONE WORD ONLY',
          maxWords: 1,
          question: 'In order to compete in shipping speed, traders used __________ for the race.',
          placeholder: 'Điền 1 từ duy nhất...',
          primaryAnswer: 'clippers',
          acceptedAnswers: ['clippers', 'Clippers'],
          evidence:
            'Individual merchants and sea captains with their own ships raced to bring home the tea and make the most money, using fast new clippers which had sleek lines, tall masts and huge sails.',
          explanation:
            'Đoạn 7, câu thứ ba nêu rõ các thương nhân và thuyền trưởng đã đua nhau đưa trà về Anh nhanh nhất để kiếm lời, sử dụng những con tàu buồm tốc độ cao mới gọi là "clippers" ("using fast new clippers"). Sau động từ "used" và giới hạn đúng 1 từ, đáp án là "clippers".'
        },
        {
          id: 'r9_p1_q8',
          number: 8,
          romanNumber: '8',
          sectionId: 'sec1_2',
          sectionTitle: 'Bài đọc 1 - Phần 2: True / False / Not Given (Questions 8–13)',
          sectionInstruction:
            'Do the following statements agree with the information given in Reading Passage 1? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this.',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          isSectionStart: true,
          question: 'Tea was popular in Britain in the 16th century.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'FALSE',
          acceptedAnswers: ['FALSE', 'False', 'false', 'B', 'b', 'B. FALSE', 'B. False', 'F'],
          evidence:
            'Starting in 1600, the British East India Company had a monopoly on importing goods from outside Europe, and it is likely that sailors on these ships brought tea home as gifts. The first coffee house had been established in London in 1652, and tea was still somewhat unfamiliar to most readers, so it is fair to assume that the drink was still something of a curiosity. Gradually, it became a popular drink in coffee houses...',
          explanation:
            'Đoạn 4 (câu 2–4) chỉ rõ Công ty Đông Ấn Anh mới bắt đầu có độc quyền nhập khẩu hàng hóa ngoài châu Âu từ năm 1600 (đầu thế kỷ 17), và ngay cả vào năm 1652 (giữa thế kỷ 17) khi quán cà phê đầu tiên ở London mở cửa, trà vẫn còn xa lạ và chỉ là thứ đồ uống gây tò mò ("still somewhat unfamiliar... still something of a curiosity") trước khi dần trở nên phổ biến. Điều này mâu thuẫn trực tiếp với nhận định trà đã phổ biến ở Anh vào thế kỷ 16. Do đó đáp án là FALSE.'
        },
        {
          id: 'r9_p1_q9',
          number: 9,
          romanNumber: '9',
          sectionId: 'sec1_2',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'Tea was more fashionable than coffee in Europe in the late 16th century.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'NOT GIVEN',
          acceptedAnswers: ['NOT GIVEN', 'Not Given', 'not given', 'C', 'c', 'C. NOT GIVEN', 'C. Not Given', 'NG'],
          evidence:
            'In the latter half of the sixteenth century there are the first brief mentions of tea as a drink among Europeans. ... By the turn of the century they had established a trading post on the island of Java, and it was via Java that in 1606 the first consignment of tea was shipped from China to Holland. Tea soon became a fashionable drink among the Dutch, and from there spread to other countries in continental western Europe... ... The first coffee house had been established in London in 1652, and tea was still somewhat unfamiliar to most readers, so it is fair to assume that the drink was still something of a curiosity.',
          explanation:
            'Đoạn 3 có nhắc đến việc trà trở thành thức uống thời thượng ở Hà Lan ("a fashionable drink among the Dutch") sau lô hàng năm 1606, và đoạn 4 có nhắc tới quán cà phê đầu tiên ở London năm 1652. Tuy nhiên, bài đọc hoàn toàn không đề cập mức độ phổ biến hay thời thượng của cà phê ở châu Âu cuối thế kỷ 16 và không có bất kỳ sự so sánh nào xem trà có thời thượng hơn cà phê hay không. Do đó đáp án là NOT GIVEN.'
        },
        {
          id: 'r9_p1_q10',
          number: 10,
          romanNumber: '10',
          sectionId: 'sec1_2',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'Tea was enjoyed by all classes in Britain in the seventeenth century.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'FALSE',
          acceptedAnswers: ['FALSE', 'False', 'false', 'B', 'b', 'B. FALSE', 'B. False', 'F'],
          evidence:
            'They were thought the preserve of middle- and upper-class men; women drank tea in their own homes, and as yet tea was still too expensive to be widespread among the working classes.',
          explanation:
            'Câu cuối đoạn 4 nói về nước Anh thế kỷ 17 nêu rõ trà trong các quán cà phê chỉ dành cho nam giới tầng lớp trung lưu và thượng lưu, còn với tầng lớp lao động thì trà vẫn quá đắt đỏ nên chưa thể phổ biến ("tea was still too expensive to be widespread among the working classes"). Thông tin này trái ngược với nhận định trà được mọi tầng lớp ("all classes") ở Anh thưởng thức. Do đó đáp án là FALSE.'
        },
        {
          id: 'r9_p1_q11',
          number: 11,
          romanNumber: '11',
          sectionId: 'sec1_2',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'The adulteration of tea also prompted William Pitt the Younger to reduce the tax.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'TRUE',
          acceptedAnswers: ['TRUE', 'True', 'true', 'A', 'a', 'A. TRUE', 'A. True', 'T'],
          evidence:
            'One unforeseen consequence of the taxation of tea was the growth of methods to avoid taxation—smuggling and adulteration. ... Worse for the drinkers was that taxation also encouraged the adulteration of tea, particularly of smuggled tea which was not quality controlled through customs and excise. ... By 1784, the government realised that enough was enough, and that heavy taxation was creating more problems than it was worth. The new Prime Minister, William Pitt the Younger, slashed the tax from 119 per cent to 12.5 per cent.',
          explanation:
            'Đoạn 5 chỉ ra hai hệ quả tiêu cực trực tiếp của việc đánh thuế nặng là nạn buôn lậu và việc pha trộn tạp chất vào trà ("smuggling and adulteration"), đồng thời nhấn mạnh thuế cao còn làm trầm trọng thêm tình trạng pha tạp trà ("encouraged the adulteration of tea"). Ngay sau đó, câu thứ 7–8 nêu chính phủ nhận ra thuế nặng đang gây ra quá nhiều rắc rối (số nhiều "more problems than it was worth" — bao gồm cả buôn lậu lẫn pha tạp trà), dẫn tới việc Thủ tướng William Pitt the Younger cắt giảm thuế. Do đó nhận định việc pha tạp trà cũng góp phần thúc đẩy ông giảm thuế là TRUE.'
        },
        {
          id: 'r9_p1_q12',
          number: 12,
          romanNumber: '12',
          sectionId: 'sec1_2',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'Initial problems occurred when tea was planted outside China by the East India Company.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'TRUE',
          acceptedAnswers: ['TRUE', 'True', 'true', 'A', 'a', 'A. TRUE', 'A. True', 'T'],
          evidence:
            'India had always been the centre of the Company’s operations, which led to the increased cultivation of tea in India, beginning in Assam. There were a few false starts, including the destruction by cattle of one of the earliest tea nurseries, but by 1888 British tea imports from India were for the first time greater than those from China.',
          explanation:
            'Đoạn 6 (câu thứ 3–4) cho biết khi Công ty Đông Ấn mở rộng trồng trà bên ngoài Trung Quốc (tại Assam, Ấn Độ), họ đã gặp một số trục trặc ban đầu ("a few false starts" = "initial problems"), chẳng hạn như việc một trong những vườn ươm trà đầu tiên bị gia súc phá hủy ("the destruction by cattle of one of the earliest tea nurseries"). Thông tin hoàn toàn khớp với câu hỏi, do đó đáp án là TRUE.'
        },
        {
          id: 'r9_p1_q13',
          number: 13,
          romanNumber: '13',
          sectionId: 'sec1_2',
          wordLimit: 'ONE OPTION (TRUE, FALSE or NOT GIVEN)',
          maxWords: 2,
          question: 'The fastest vessels were owned by America during the 19th century clipper races.',
          placeholder: 'Chọn TRUE / FALSE / NOT GIVEN...',
          options: [
            { letter: 'A', text: 'TRUE' },
            { letter: 'B', text: 'FALSE' },
            { letter: 'C', text: 'NOT GIVEN' }
          ],
          primaryAnswer: 'NOT GIVEN',
          acceptedAnswers: ['NOT GIVEN', 'Not Given', 'not given', 'C', 'c', 'C. NOT GIVEN', 'C. Not Given', 'NG'],
          evidence:
            'Individual merchants and sea captains with their own ships raced to bring home the tea and make the most money, using fast new clippers which had sleek lines, tall masts and huge sails. In particular there was a competition between British and American merchants, leading to the famous clipper races of the 1860s.',
          explanation:
            'Đoạn 7 (câu thứ 3–4) chỉ cho biết có sự cạnh tranh gay gắt giữa các thương nhân Anh và Mỹ, dẫn đến những cuộc đua tàu buồm clipper nổi tiếng vào thập niên 1860 ("competition between British and American merchants, leading to the famous clipper races of the 1860s"). Bài đọc hoàn toàn không nói nước nào (Mỹ hay Anh) sở hữu những con tàu nhanh nhất ("fastest vessels"). Do đó đáp án là NOT GIVEN.'
        }
      ]
    },

    // =========================================================================
    // PASSAGE 2: LEATHERBACK AND LOGGERHEAD TURTLES (QUESTIONS 14 - 26 / 1 - 13)
    // =========================================================================
    {
      id: 'p2',
      number: 2,
      title: 'Leatherback and Loggerhead Turtles',
      shortTitle: 'Bài 2: Sea Turtles',
      shortLabel: 'BÀI ĐỌC 2',
      wordLimit: 'ONE ROMAN NUMERAL (i–x) / NO MORE THAN THREE WORDS',
      maxWords: 3,
      instruction:
        'You should spend about 20 minutes on Questions 14–26 (1–13), which are based on Reading Passage 2. Questions 14–19 (1–6): Choose the most suitable headings for paragraphs B–G from the list of headings (i–x). Questions 20–26 (7–13): Answer the questions using NO MORE THAN THREE WORDS from the passage.',
      content: `A. Leatherback turtles follow the general sea turtle body plan of having a large, flattened, round body with two pairs of very large flippers and a short tail. Like other sea turtles, the leatherback's flattened forelimbs are adapted for swimming in the open ocean. Claws are absent from both pairs of flippers. The Leatherback's flippers are the largest in proportion to its body among extant sea turtles. Leatherback's front flippers can grow up to 2.7 meters (9 ft) in large specimens, the largest flippers (even in comparison to its body) of any sea turtle. As the last surviving member of its family, the leatherback turtle has several distinguishing characteristics that differentiate it from other sea turtles. Its most notable feature is that it lacks the bony carapace of the other extant sea turtles.

B. During the past month, four turtles have washed up along Irish coasts from Wexford to Kerry. These turtles are more typical of warmer waters and only occur in Irish waters when they stray off course. It is likely that they may have originated from Florida, America. Two specimens have been taken to Coastal and Marine Resources Centre (stored at the National Maritime College), University College Cork, where a necropsy (post mortem for animals) will be conducted to establish their age, sex and their exact origin. During this same period, two leatherback turtles were found in Scotland, and a rare Kemp's Ridley turtle was found in Wales, thus making it an exceptional month for stranded turtles in Ireland and the UK.

C. Actually, There has been extensive research conducted regarding the sea turtles' abilities to return to their nesting regions and sometimes exact locations from hundreds of miles away. In the water, their path is greatly affected by powerful currents. Despite their limited vision, and lack of landmarks in the open water, turtles are able to retrace their migratory paths. Some explanations of this phenomenon have found that sea turtles can detect the angle and intensity of the earth's magnetic fields.

D. However, Loggerhead turtles are not normally found in Irish waters, because water temperatures here are far too cold for their survival. Instead, adult loggerheads prefer the warmer waters of the Mediterranean, the Caribbean and North America's east coast. The four turtles that were found have probably originated from the North American population of loggerheads. However it will require genetic analysis to confirm this assumption. It is thought that after leaving their nesting beach as hatchlings (when they measure 4.5 cm in length), these tiny turtles enter the North Atlantic Gyre (a giant circular ocean current) that takes them from America, across to Europe (Azores area), down towards North Africa, before being transported back again to America via a different current. This remarkable round trip may take many years during which these tiny turtles grow by several centimetres a year. Loggerheads may circulate around the North Atlantic several times before they settle in the coastal waters of Florida or the Caribbean.

E. These four turtles were probably on their way around the Atlantic when they strayed a bit too far north from the Gulf Stream. Once they did, their fate was sealed, as the cooler waters of the North East Atlantic are too cold for loggerheads (unlike leatherback turtles which have many anatomical and physiological adaptations to enable them to swim in our seas). Once in cool waters, the body of a loggerhead begins to shut down as they get 'cold stunned', then get hypothermia and die.

F. Leatherbacks are in imminent danger of extinction. A critical factor (among others) is the harvesting of eggs from nests. Valued as a food delicacy, Leatherback eggs are falsely touted to have aphrodisiacal properties in some cultures. The leatherback, unlike the Green Sea turtle, is not often killed for its meat; however, the increase in human populations coupled with the growing black market trade has escalated their egg depletion. Other critical factors causing the leatherbacks' decline are pollution such as plastics (leatherbacks eat this debris thinking it is jellyfish; fishing practices such as longline fishing and gill nets, and development on habitat areas. Scientists have estimated that there are only about 35,000 Leatherback turtles in the world.

G. We are often unable to understand the critical impact a species has on the environment-that is, until that species becomes extinct. Even if we do not know the role a creature plays in the health of the environment, past lessons have taught us enough to know that every animal and plant is one important link in the integral chain of nature. Some scientists now speculate that the Leatherback may play an important role in the recovery of diminishing fish populations. Since the Leatherback consumes its weight in jellyfish per day, it helps to keep Jellyfish populations in check. Jellyfish consume large quantities of fish larvae. The rapid decline in Leatherback populations over the last 50 years has been accompanied by a significant increase in jellyfish and a marked decrease in fish in our oceans. Saving sea turtles is an International endeavor.`,
      questions: [
        {
          id: 'r9_p2_q14',
          number: 14,
          romanNumber: '1',
          sectionId: 'sec2_1',
          sectionTitle: 'Bài đọc 2 - Phần 1: Matching Headings (Questions 14–19 / 1–6)',
          sectionInstruction:
            'Choose the most suitable headings for paragraphs B–G from the list of headings below (i–x). NB There are more headings than paragraphs, so you will not use them all.',
          wordLimit: 'ONE ROMAN NUMERAL (i - x)',
          maxWords: 1,
          isSectionStart: true,
          question: '1. Paragraph B',
          placeholder: 'Chọn hoặc điền chữ số La Mã (i - x)...',
          options: HEADINGS_LIST_P2,
          primaryAnswer: 'i',
          acceptedAnswers: [
            'i',
            'I',
            'i. Sea turtles are found in unusual locations',
            'Sea turtles are found in unusual locations'
          ],
          evidence:
            'During the past month, four turtles have washed up along Irish coasts from Wexford to Kerry. These turtles are more typical of warmer waters and only occur in Irish waters when they stray off course. ... During this same period, two leatherback turtles were found in Scotland, and a rare Kemp\'s Ridley turtle was found in Wales, thus making it an exceptional month for stranded turtles in Ireland and the UK.',
          explanation:
            'Đoạn B tập trung mô tả hiện tượng bất thường trong tháng vừa qua: bốn con rùa biển vốn quen thuộc với vùng nước ấm đã trôi dạt vào bờ biển Ireland (Wexford đến Kerry), cùng hai con rùa luýt ở Scotland và một con rùa Kemp\'s Ridley quý hiếm ở Wales ("exceptional month for stranded turtles in Ireland and the UK"). Ý chính của toàn đoạn là việc rùa biển xuất hiện ở những địa điểm bất thường ("Sea turtles are found in unusual locations"). Do đó đáp án là i.'
        },
        {
          id: 'r9_p2_q15',
          number: 15,
          romanNumber: '2',
          sectionId: 'sec2_1',
          wordLimit: 'ONE ROMAN NUMERAL (i - x)',
          maxWords: 1,
          question: '2. Paragraph C',
          placeholder: 'Chọn hoặc điền chữ số La Mã (i - x)...',
          options: HEADINGS_LIST_P2,
          primaryAnswer: 'iv',
          acceptedAnswers: [
            'iv',
            'IV',
            'iv. Methods used for routes tracking',
            'Methods used for routes tracking'
          ],
          evidence:
            'Actually, There has been extensive research conducted regarding the sea turtles\' abilities to return to their nesting regions and sometimes exact locations from hundreds of miles away. ... Despite their limited vision, and lack of landmarks in the open water, turtles are able to retrace their migratory paths. Some explanations of this phenomenon have found that sea turtles can detect the angle and intensity of the earth\'s magnetic fields.',
          explanation:
            'Đoạn C bàn về các nghiên cứu giải thích cách rùa biển định vị và dò lại chính xác đường di cư ("retrace their migratory paths" = "routes tracking") từ khoảng cách hàng trăm dặm bất chấp thị lực hạn chế và đại dương không có cột mốc, thông qua cơ chế cảm nhận góc và cường độ từ trường Trái Đất ("detect the angle and intensity of the earth\'s magnetic fields"). Điều này khớp với tiêu đề iv ("Methods used for routes tracking"), đồng thời loại trừ v ("Predict the migration routes") vì đoạn không nói đến việc dự báo tuyến đường tương lai. Do đó đáp án là iv.'
        },
        {
          id: 'r9_p2_q16',
          number: 16,
          romanNumber: '3',
          sectionId: 'sec2_1',
          wordLimit: 'ONE ROMAN NUMERAL (i - x)',
          maxWords: 1,
          question: '3. Paragraph D',
          placeholder: 'Chọn hoặc điền chữ số La Mã (i - x)...',
          options: HEADINGS_LIST_P2,
          primaryAnswer: 'ix',
          acceptedAnswers: [
            'ix',
            'IX',
            'ix. How trips suppose to look like?',
            'How trips suppose to look like?'
          ],
          evidence:
            'It is thought that after leaving their nesting beach as hatchlings (when they measure 4.5 cm in length), these tiny turtles enter the North Atlantic Gyre (a giant circular ocean current) that takes them from America, across to Europe (Azores area), down towards North Africa, before being transported back again to America via a different current. This remarkable round trip may take many years during which these tiny turtles grow by several centimetres a year.',
          explanation:
            'Sau khi giải thích vùng nước Ireland vốn quá lạnh đối với rùa quản đồng (Loggerhead), đoạn D miêu tả chi tiết hành trình di cư khép kín bình thường của loài này: từ bãi đẻ ở Mỹ theo hải lưu Bắc Đại Tây Dương qua châu Âu (Azores), xuống Bắc Phi rồi quay lại Mỹ, kéo dài nhiều năm trước khi ổn định ở Florida hoặc vùng Caribe ("This remarkable round trip"). Toàn đoạn giải thích hành trình tiêu chuẩn lẽ ra phải diễn ra như thế nào ("How trips suppose to look like?"), tránh nhầm với vii ("The progress of hatching") chỉ là chi tiết phụ đầu đoạn. Do đó đáp án là ix.'
        },
        {
          id: 'r9_p2_q17',
          number: 17,
          romanNumber: '4',
          sectionId: 'sec2_1',
          wordLimit: 'ONE ROMAN NUMERAL (i - x)',
          maxWords: 1,
          question: '4. Paragraph E',
          placeholder: 'Chọn hoặc điền chữ số La Mã (i - x)...',
          options: HEADINGS_LIST_P2,
          primaryAnswer: 'viii',
          acceptedAnswers: [
            'viii',
            'VIII',
            'viii. The fate of the lost turtles',
            'The fate of the lost turtles'
          ],
          evidence:
            'These four turtles were probably on their way around the Atlantic when they strayed a bit too far north from the Gulf Stream. Once they did, their fate was sealed, as the cooler waters of the North East Atlantic are too cold for loggerheads (unlike leatherback turtles which have many anatomical and physiological adaptations to enable them to swim in our seas). Once in cool waters, the body of a loggerhead begins to shut down as they get \'cold stunned\', then get hypothermia and die.',
          explanation:
            'Đoạn E giải thích điều gì đã xảy ra với bốn cá thể rùa đi lạc quá xa về phía bắc khỏi dòng hải lưu Gulf Stream ("strayed a bit too far north"): số phận của chúng đã được định đoạt ("their fate was sealed") vì nước Đông Bắc Đại Tây Dương quá lạnh, khiến cơ thể chúng tê liệt vì lạnh ("cold stunned"), hạ thân nhiệt và chết. Đây chính xác là nội dung của tiêu đề viii ("The fate of the lost turtles"). Do đó đáp án là viii.'
        },
        {
          id: 'r9_p2_q18',
          number: 18,
          romanNumber: '5',
          sectionId: 'sec2_1',
          wordLimit: 'ONE ROMAN NUMERAL (i - x)',
          maxWords: 1,
          question: '5. Paragraph F',
          placeholder: 'Chọn hoặc điền chữ số La Mã (i - x)...',
          options: HEADINGS_LIST_P2,
          primaryAnswer: 'x',
          acceptedAnswers: [
            'x',
            'X',
            'x. Factors leading to population decline',
            'Factors leading to population decline'
          ],
          evidence:
            'Leatherbacks are in imminent danger of extinction. A critical factor (among others) is the harvesting of eggs from nests. ... Other critical factors causing the leatherbacks\' decline are pollution such as plastics (leatherbacks eat this debris thinking it is jellyfish; fishing practices such as longline fishing and gill nets, and development on habitat areas.',
          explanation:
            'Đoạn F liệt kê hàng loạt nguyên nhân đẩy loài rùa luýt (Leatherback) đến bờ vực tuyệt chủng và suy giảm số lượng: khai thác trứng từ tổ phục vụ chợ đen, ô nhiễm rác thải nhựa, hoạt động đánh bắt bằng câu vàng/lưới rê, và xây dựng trên vùng sinh cảnh ("A critical factor... Other critical factors causing the leatherbacks\' decline"). Ý chính toàn đoạn là các yếu tố dẫn đến sự suy giảm quần thể ("Factors leading to population decline"). Do đó đáp án là x.'
        },
        {
          id: 'r9_p2_q19',
          number: 19,
          romanNumber: '6',
          sectionId: 'sec2_1',
          wordLimit: 'ONE ROMAN NUMERAL (i - x)',
          maxWords: 1,
          question: '6. Paragraph G',
          placeholder: 'Chọn hoặc điền chữ số La Mã (i - x)...',
          options: HEADINGS_LIST_P2,
          primaryAnswer: 'iii',
          acceptedAnswers: [
            'iii',
            'III',
            "iii. The Leatherback's contribution",
            "The Leatherback's contribution"
          ],
          evidence:
            'Some scientists now speculate that the Leatherback may play an important role in the recovery of diminishing fish populations. Since the Leatherback consumes its weight in jellyfish per day, it helps to keep Jellyfish populations in check. Jellyfish consume large quantities of fish larvae.',
          explanation:
            'Đoạn G nhấn mạnh vai trò sinh thái quan trọng của rùa luýt trong hệ sinh thái biển: mỗi ngày rùa luýt tiêu thụ lượng sứa tương đương trọng lượng cơ thể, giúp kiểm soát số lượng sứa (loài ăn lượng lớn ấu trùng cá), qua đó góp phần phục hồi quần thể cá đang suy giảm ("play an important role in the recovery of diminishing fish populations"). Nội dung này tương ứng trực tiếp với tiêu đề iii ("The Leatherback\'s contribution"). Do đó đáp án là iii.'
        },
        {
          id: 'r9_p2_q20',
          number: 20,
          romanNumber: '7',
          sectionId: 'sec2_2',
          sectionTitle: 'Bài đọc 2 - Phần 2: Short-answer Questions (Questions 20–26 / 7–13)',
          sectionInstruction:
            'Choose words from the passage to answer the questions 20–26 (7–13). Write NO MORE THAN THREE WORDS for each answer.',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          isSectionStart: true,
          question: '7. How many Leatherback turtles are there in the world?',
          placeholder: 'Điền câu trả lời (tối đa 3 từ)...',
          primaryAnswer: 'about 35,000',
          acceptedAnswers: [
            'about 35,000',
            '35,000',
            'only about 35,000',
            'about 35000',
            '35000',
            '35,000 turtles',
            'about 35,000 turtles',
            '35,000 Leatherback turtles'
          ],
          evidence: 'Scientists have estimated that there are only about 35,000 Leatherback turtles in the world.',
          explanation:
            'Câu cuối đoạn F nêu rõ các nhà khoa học ước tính hiện chỉ còn khoảng 35.000 cá thể rùa luýt trên toàn thế giới ("only about 35,000 Leatherback turtles in the world"). Đáp án nằm trong giới hạn tối đa 3 từ là "about 35,000" (hoặc "35,000").'
        },
        {
          id: 'r9_p2_q21',
          number: 21,
          romanNumber: '8',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: '8. What is the most noticeable difference between other sea turtles and leatherbacks?',
          placeholder: 'Điền câu trả lời (tối đa 3 từ)...',
          primaryAnswer: 'lacks bony carapace',
          acceptedAnswers: [
            'lacks bony carapace',
            'the bony carapace',
            'bony carapace',
            'lacks the bony carapace',
            'no bony carapace'
          ],
          evidence:
            'As the last surviving member of its family, the leatherback turtle has several distinguishing characteristics that differentiate it from other sea turtles. Its most notable feature is that it lacks the bony carapace of the other extant sea turtles.',
          explanation:
            'Hai câu cuối đoạn A cho biết đặc điểm nổi bật nhất ("Its most notable feature" = "the most noticeable difference") giúp phân biệt rùa luýt với các loài rùa biển khác là việc nó thiếu đi phần mai xương ("lacks the bony carapace of the other extant sea turtles"). Tuân thủ giới hạn tối đa 3 từ từ bài đọc, đáp án chuẩn là "lacks bony carapace" (cũng chấp nhận "the bony carapace" / "bony carapace").'
        },
        {
          id: 'r9_p2_q22',
          number: 22,
          romanNumber: '9',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: '9. What causes loggerhead turtles to die in Irish waters?',
          placeholder: 'Điền câu trả lời (tối đa 3 từ)...',
          primaryAnswer: 'hypothermia',
          acceptedAnswers: [
            'hypothermia',
            'Hypothermia',
            'cool waters',
            'cooler waters',
            'cold stunned',
            'cold-stunned'
          ],
          evidence:
            'Once in cool waters, the body of a loggerhead begins to shut down as they get \'cold stunned\', then get hypothermia and die.',
          explanation:
            'Câu cuối đoạn E giải thích khi đi vào vùng nước lạnh (như vùng biển Ireland), cơ thể rùa quản đồng bắt đầu ngừng hoạt động do bị sốc lạnh ("cold stunned"), sau đó bị hạ thân nhiệt và chết ("then get hypothermia and die"). Nguyên nhân trực tiếp dẫn tới cái chết là "hypothermia" (hoặc "cool waters" / "cold stunned").'
        },
        {
          id: 'r9_p2_q23',
          number: 23,
          romanNumber: '10',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: '10. Where did the four turtles probably come from?',
          placeholder: 'Điền câu trả lời (tối đa 3 từ)...',
          primaryAnswer: 'Florida, America',
          acceptedAnswers: [
            'Florida, America',
            'Florida America',
            'Florida',
            'America',
            'North America'
          ],
          evidence:
            'During the past month, four turtles have washed up along Irish coasts from Wexford to Kerry. ... It is likely that they may have originated from Florida, America.',
          explanation:
            'Đoạn B, câu thứ ba nêu rõ bốn con rùa dạt vào bờ biển Ireland nhiều khả năng có nguồn gốc từ bang Florida, nước Mỹ ("likely that they may have originated from Florida, America", trong đó "originated from" = "come from", "likely" = "probably"). Đáp án trong giới hạn 3 từ là "Florida, America" (cũng chấp nhận "Florida", "America" hoặc "North America").'
        },
        {
          id: 'r9_p2_q24',
          number: 24,
          romanNumber: '11',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: '11. By which means can sea turtles retrace their migratory paths?',
          placeholder: 'Điền câu trả lời (tối đa 3 từ)...',
          primaryAnswer: "earth's magnetic fields",
          acceptedAnswers: [
            "earth's magnetic fields",
            "the earth's magnetic fields",
            'magnetic fields',
            'earths magnetic fields',
            "Earth's magnetic fields",
            'Magnetic fields'
          ],
          evidence:
            'Despite their limited vision, and lack of landmarks in the open water, turtles are able to retrace their migratory paths. Some explanations of this phenomenon have found that sea turtles can detect the angle and intensity of the earth\'s magnetic fields.',
          explanation:
            'Hai câu cuối đoạn C cho biết dù tầm nhìn hạn chế và giữa biển khơi không có vật mốc, rùa biển vẫn lần lại được tuyến đường di cư nhờ khả năng cảm nhận góc và cường độ của từ trường Trái Đất ("detect the angle and intensity of the earth\'s magnetic fields"). Tuân thủ giới hạn tối đa 3 từ, đáp án chuẩn là "earth\'s magnetic fields" (hoặc "magnetic fields").'
        },
        {
          id: 'r9_p2_q25',
          number: 25,
          romanNumber: '12',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: '12. For what purpose are Green Sea turtles killed by people?',
          placeholder: 'Điền câu trả lời (tối đa 3 từ)...',
          primaryAnswer: 'its meat',
          acceptedAnswers: [
            'its meat',
            'meat',
            'for its meat',
            'their meat',
            'for their meat',
            'for meat'
          ],
          evidence:
            'The leatherback, unlike the Green Sea turtle, is not often killed for its meat; however, the increase in human populations coupled with the growing black market trade has escalated their egg depletion.',
          explanation:
            'Đoạn F, câu thứ tư đối chiếu: rùa luýt, không giống như rùa xanh (Green Sea turtle), không thường bị giết để lấy thịt ("unlike the Green Sea turtle, is not often killed for its meat"). Điều này hàm ý rùa xanh bị con người săn giết nhằm mục đích lấy thịt. Đáp án chuẩn là "its meat" (hoặc "meat" / "for its meat").'
        },
        {
          id: 'r9_p2_q26',
          number: 26,
          romanNumber: '13',
          sectionId: 'sec2_2',
          wordLimit: 'NO MORE THAN THREE WORDS',
          maxWords: 3,
          question: '13. What kind of species will benefit from a decline in Leatherback populations?',
          placeholder: 'Điền câu trả lời (tối đa 3 từ)...',
          primaryAnswer: 'jellyfish',
          acceptedAnswers: ['jellyfish', 'Jellyfish', 'jelly fish'],
          evidence:
            'Since the Leatherback consumes its weight in jellyfish per day, it helps to keep Jellyfish populations in check. Jellyfish consume large quantities of fish larvae. The rapid decline in Leatherback populations over the last 50 years has been accompanied by a significant increase in jellyfish and a marked decrease in fish in our oceans.',
          explanation:
            'Đoạn G (câu thứ 4–6) chỉ ra rùa luýt mỗi ngày ăn lượng sứa bằng chính trọng lượng cơ thể nên giúp kìm hãm quần thể sứa; khi số lượng rùa luýt suy giảm mạnh trong 50 năm qua, quần thể sứa đã tăng vọt ("accompanied by a significant increase in jellyfish") trong khi cá giảm mạnh. Do đó loài được hưởng lợi từ sự suy giảm của rùa luýt là "jellyfish".'
        }
      ]
    }
  ]
};

// Flatten all questions across passages to ensure direct access and consistent grading
INTERMEDIATE_READING_9_DETAIL.questions = INTERMEDIATE_READING_9_DETAIL.passages.flatMap(
  (p) => p.questions || []
);

// Aliases for compatibility
export const INTERMEDIATE_READING_9_P1_DETAIL = INTERMEDIATE_READING_9_DETAIL;
