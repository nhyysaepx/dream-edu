// Homework detail lookup function
import { PRE_IELTS_LISTENING_1_DETAIL } from './details/pre-ielts-listening-1.js';
import { PRE_IELTS_LISTENING_2_DETAIL } from './details/pre-ielts-listening-2.js';
import { PRE_IELTS_LISTENING_3_DETAIL } from './details/pre-ielts-listening-3.js';
import { PRE_IELTS_READING_1_DETAIL } from './details/pre-ielts-reading-1.js';
import { PRE_IELTS_READING_2_DETAIL } from './details/pre-ielts-reading-2.js';
import {
  INTERMEDIATE_READING_6_DETAIL,
  INTERMEDIATE_READING_6_EX8_DETAIL,
  INTERMEDIATE_READING_6_EX9_DETAIL,
  INTERMEDIATE_READING_6_EX10_DETAIL,
} from './details/intermediate-reading-6.js';
import {
  INTERMEDIATE_READING_7_DETAIL,
  INTERMEDIATE_READING_7_P1_DETAIL,
  INTERMEDIATE_READING_7_P2_DETAIL,
  INTERMEDIATE_READING_7_P3_DETAIL,
} from './details/intermediate-reading-7.js';
import {
  INTERMEDIATE_READING_8_DETAIL,
  INTERMEDIATE_READING_8_P1_DETAIL,
} from './details/intermediate-reading-8.js';
import {
  INTERMEDIATE_READING_9_DETAIL,
  INTERMEDIATE_READING_9_P1_DETAIL,
} from './details/intermediate-reading-9.js';
import { INTERMEDIATE_LISTENING_6_DETAIL } from './details/intermediate-listening-6.js';
import { INTERMEDIATE_LISTENING_7_DETAIL } from './details/intermediate-listening-7.js';
import { UNIT_4_GLOBAL_SUCCESS_9_PRACTICE_DETAIL } from '../practice/details/unit-4-global-success-9.js';
import { REVISION_MIDTERM_1_ENGLISH_10_PRACTICE_DETAIL } from '../practice/details/revision-midterm-1-english-10.js';
import { PRE_IELTS_READING_3_DETAIL } from './details/pre-ielts-reading-3.js';
import { PRE_IELTS_EXTRA_SESSION_2_DETAIL } from './details/pre-ielts-extra-session-2.js';
import { HOMEWORK_LIST } from './list.js';

export function getHomeworkDetailById(id) {
  // Check if it is a speaking homework
  const speakingHw = HOMEWORK_LIST.find((h) => h.id === id && (h.skill === 'Speaking' || h.isSpeaking));
  if (speakingHw) {
    return speakingHw;
  }
  if (id === 'revision-midterm-1-english-10') {
    return REVISION_MIDTERM_1_ENGLISH_10_PRACTICE_DETAIL;
  }
  if (id === 'unit-4-global-success-9') {
    return UNIT_4_GLOBAL_SUCCESS_9_PRACTICE_DETAIL;
  }
  if (id === 'intermediate-reading-9' || id === 'ielts-intermediate-reading-9') {
    return INTERMEDIATE_READING_9_DETAIL;
  }
  if (id === 'intermediate-reading-9-p1') {
    return INTERMEDIATE_READING_9_P1_DETAIL;
  }
  if (id === 'intermediate-reading-8' || id === 'ielts-intermediate-reading-8') {
    return INTERMEDIATE_READING_8_DETAIL;
  }
  if (id === 'intermediate-reading-8-p1') {
    return INTERMEDIATE_READING_8_P1_DETAIL;
  }
  if (id === 'intermediate-reading-7') {
    return INTERMEDIATE_READING_7_DETAIL;
  }
  if (id === 'intermediate-reading-7-p1') {
    return INTERMEDIATE_READING_7_P1_DETAIL;
  }
  if (id === 'intermediate-reading-7-p2') {
    return INTERMEDIATE_READING_7_P2_DETAIL;
  }
  if (id === 'intermediate-reading-7-p3') {
    return INTERMEDIATE_READING_7_P3_DETAIL;
  }
  if (id === 'intermediate-listening-7' || id === 'ielts-intermediate-listening-7') {
    return INTERMEDIATE_LISTENING_7_DETAIL;
  }
  if (id === 'intermediate-listening-6') {
    return INTERMEDIATE_LISTENING_6_DETAIL;
  }
  if (id === 'intermediate-reading-6') {
    return INTERMEDIATE_READING_6_DETAIL;
  }
  if (id === 'intermediate-reading-6-ex8') {
    return INTERMEDIATE_READING_6_EX8_DETAIL;
  }
  if (id === 'intermediate-reading-6-ex9') {
    return INTERMEDIATE_READING_6_EX9_DETAIL;
  }
  if (id === 'intermediate-reading-6-ex10') {
    return INTERMEDIATE_READING_6_EX10_DETAIL;
  }
  if (id === 'pre-ielts-extra-session-2') {
    return PRE_IELTS_EXTRA_SESSION_2_DETAIL;
  }
  if (id === 'pre-ielts-listening-3') {
    return PRE_IELTS_LISTENING_3_DETAIL;
  }
  if (id === 'pre-ielts-listening-2') {
    return PRE_IELTS_LISTENING_2_DETAIL;
  }
  if (id === 'pre-ielts-reading-3') {
    return PRE_IELTS_READING_3_DETAIL;
  }
  if (id === 'pre-ielts-reading-2') {
    return PRE_IELTS_READING_2_DETAIL;
  }
  if (id === 'pre-ielts-reading-1') {
    return PRE_IELTS_READING_1_DETAIL;
  }
  if (id === 'pre-ielts-listening-1') {
    return PRE_IELTS_LISTENING_1_DETAIL;
  }
  return null;
}
