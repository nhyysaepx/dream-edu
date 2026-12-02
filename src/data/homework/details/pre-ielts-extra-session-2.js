// Pre-IELTS Extra Session 2: Listening & Vocabulary (Unit 2 & Unit 3)
// Detail data for homework assignment pre-ielts-extra-session-2
// Audio tracks: Tracks 2.1 - 2.8 (Unit 2) & Tracks 3.1 - 3.3 (Unit 3)

import { UNIT_2_PASSAGES } from './pre-ielts-extra-session-2-unit2.js';
import { UNIT_3_PASSAGES } from './pre-ielts-extra-session-2-unit3.js';

export const PRE_IELTS_EXTRA_SESSION_2_DETAIL = {
  id: 'pre-ielts-extra-session-2',
  title: 'Extra Session 2: Listening & Vocabulary (Unit 2 & Unit 3)',
  level: 'Pre IELTS',
  levelId: 'pre-ielts',
  session: 'Extra Session 2',
  skill: 'Listening',
  description:
    'Trọn bộ bài tập về nhà Extra Session 2 gồm 17 bài tập (110 câu hỏi) chia theo 2 chuyên đề: Unit 2 (Phân biệt âm, đánh vần tên & mã bưu chính, từ vựng đồ ăn và xu hướng ăn uống — Tracks 2.1–2.8) và Unit 3 (Từ vựng tài chính, từ đồng nghĩa, cụm từ chuyển ý và bài giảng lịch sử tiền tệ — Tracks 3.1–3.3).',
  totalQuestions: 110,
  duration: '60 - 75 phút',
  audioTracksCount: 11,
  passages: [...UNIT_2_PASSAGES, ...UNIT_3_PASSAGES],
};
