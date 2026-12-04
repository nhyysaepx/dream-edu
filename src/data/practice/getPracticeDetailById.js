// Practice detail lookup function
import { INTERMEDIATE_READING_9_PRACTICE_DETAIL } from './details/intermediate-reading-9.js';
import { INTERMEDIATE_READING_8_PRACTICE_DETAIL } from './details/intermediate-reading-8.js';
import { REVISION_MIDTERM_1_ENGLISH_12_PRACTICE_DETAIL } from './details/revision-midterm-1-english-12.js';
import { IELTS_ADVANCED_READING_SUPPLEMENTARY_PRACTICE_DETAIL } from './details/ielts-advanced-reading-supplementary.js';
import { REVISION_MIDTERM_1_ENGLISH_10_PRACTICE_DETAIL } from './details/revision-midterm-1-english-10.js';
import { PRE_IELTS_EXTRA_SESSION_1_PRACTICE_DETAIL } from './details/pre-ielts-extra-session-1.js';
import { PRE_IELTS_TEST_1_PRACTICE_DETAIL } from './details/pre-ielts-test-1.js';
import { PRE_IELTS_READING_3_PRACTICE_DETAIL } from './details/pre-ielts-reading-3.js';
import { PRE_IELTS_READING_2_PRACTICE_DETAIL } from './details/pre-ielts-reading-2.js';
import { PRE_IELTS_READING_1_PRACTICE_DETAIL } from './details/pre-ielts-reading-1.js';
import { UNIT_4_GLOBAL_SUCCESS_9_PRACTICE_DETAIL } from './details/unit-4-global-success-9.js';
import { CEFR_B1_LISTENING_1_PRACTICE_DETAIL } from './details/cefr-b1-listening-1.js';
import { CEFR_B1_READING_1_PRACTICE_DETAIL } from './details/cefr-b1-reading-1.js';
import { 
  PRE_IELTS_LISTENING_1_DETAIL,
  PRE_IELTS_LISTENING_2_DETAIL,
  INTERMEDIATE_LISTENING_6_DETAIL 
} from '../homework/index.js';
import { PRACTICE_LIST } from './list.js';

export function getPracticeDetailById(id) {
  // Check if it's a speaking practice item from PRACTICE_LIST
  const speakingItem = PRACTICE_LIST.find((p) => p.id === id && (p.skill === 'Speaking' || p.isSpeaking));
  if (speakingItem) {
    return speakingItem;
  }
  if (id === 'intermediate-reading-9' || id === 'ielts-intermediate-reading-9') {
    return INTERMEDIATE_READING_9_PRACTICE_DETAIL;
  }
  if (id === 'intermediate-reading-8' || id === 'ielts-intermediate-reading-8') {
    return INTERMEDIATE_READING_8_PRACTICE_DETAIL;
  }
  if (id === 'cefr-b1-reading-1') {
    return CEFR_B1_READING_1_PRACTICE_DETAIL;
  }
  if (id === 'cefr-b1-listening-1') {
    return CEFR_B1_LISTENING_1_PRACTICE_DETAIL;
  }
  if (id === 'revision-midterm-1-english-12') {
    return REVISION_MIDTERM_1_ENGLISH_12_PRACTICE_DETAIL;
  }
  if (id === 'ielts-advanced-reading-supplementary') {
    return IELTS_ADVANCED_READING_SUPPLEMENTARY_PRACTICE_DETAIL;
  }
  if (id === 'revision-midterm-1-english-10') {
    return REVISION_MIDTERM_1_ENGLISH_10_PRACTICE_DETAIL;
  }
  if (id === 'unit-4-global-success-9') {
    return UNIT_4_GLOBAL_SUCCESS_9_PRACTICE_DETAIL;
  }
  if (id === 'intermediate-listening-6') {
    return INTERMEDIATE_LISTENING_6_DETAIL;
  }
  if (id === 'pre-ielts-listening-2') {
    return {
      ...PRE_IELTS_LISTENING_2_DETAIL,
      id: 'pre-ielts-listening-2',
      session: 'Buổi 2 - Luyện tập trên lớp (In-Class Practice)',
      title: 'PRACTICE - Listening 2 - Sailing Course & City Bike Tour'
    };
  }
  if (id === 'pre-ielts-test-1') {
    return PRE_IELTS_TEST_1_PRACTICE_DETAIL;
  }
  if (id === 'pre-ielts-extra-session-1') {
    return PRE_IELTS_EXTRA_SESSION_1_PRACTICE_DETAIL;
  }
  if (id === 'pre-ielts-reading-3') {
    return PRE_IELTS_READING_3_PRACTICE_DETAIL;
  }
  if (id === 'pre-ielts-reading-2') {
    return PRE_IELTS_READING_2_PRACTICE_DETAIL;
  }
  if (id === 'pre-ielts-reading-1') {
    return PRE_IELTS_READING_1_PRACTICE_DETAIL;
  }
  if (id === 'pre-ielts-listening-1') {
    return {
      ...PRE_IELTS_LISTENING_1_DETAIL,
      id: 'pre-ielts-listening-1',
      session: 'Buổi 1 - Luyện tập trên lớp (In-Class Practice)',
      title: 'PRACTICE - Listening 1 - Friends Abroad'
    };
  }

  // Fallback to reading 2 practice detail
  return PRE_IELTS_READING_2_PRACTICE_DETAIL;
}
