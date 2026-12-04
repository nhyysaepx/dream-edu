import { describe, it, expect } from 'vitest';
import {
  checkIeltsShortAnswer,
  checkSchoolQuestionAnswer,
  calculateIELTSBand,
  gradeSubmissionPayload,
} from '../src/utils/grading.js';
import {
  splitContentAndAnswers,
  mergeRevealedAnswers,
} from '../src/utils/contentSanitizer.js';
import { buildMigrationDataset } from '../scripts/migrate-data.js';
import { PRE_IELTS_READING_1_DETAIL } from '../src/data/homework/details/pre-ielts-reading-1.js';
import { PRE_IELTS_TEST_1_PRACTICE_DETAIL } from '../src/data/practice/details/pre-ielts-test-1.js';
import { VOL1_LIS_1 } from '../src/data/exams/collections/vol1-lis-1.js';

describe('Grading engine parity', () => {
  it('handles IELTS short answers with articles, punctuation, and multi-letter ordering', () => {
    expect(checkIeltsShortAnswer('A Lake', ['a lake', 'lake'])).toBe(true);
    expect(checkIeltsShortAnswer('lake', ['(a) lake', 'a lake'])).toBe(true);
    expect(checkIeltsShortAnswer('C, B', ['B, C'])).toBe(true);
    expect(checkIeltsShortAnswer('wrong answer', ['friends'])).toBe(false);
  });

  it('handles school multiple choice and sentence transformation', () => {
    const qMcq = {
      primaryAnswer: 'B',
      options: [
        { letter: 'A', text: 'first' },
        { letter: 'B', text: 'second' },
      ],
    };
    expect(checkSchoolQuestionAnswer(qMcq, 'b')).toBe(true);
    expect(checkSchoolQuestionAnswer(qMcq, 'second')).toBe(true);
    expect(checkSchoolQuestionAnswer(qMcq, 'A')).toBe(false);
  });

  it('computes accurate IELTS band scores', () => {
    expect(calculateIELTSBand(40, 40, 'Listening')).toBe('9.0');
    expect(calculateIELTSBand(30, 40, 'Reading')).toBe('7.0');
    expect(calculateIELTSBand(0, 40, 'Reading')).toBe('0.0');
  });
});

describe('Answer key isolation & reveal flow', () => {
  it('strips all sensitive answer keys from Reading homework payload and merges them cleanly on reveal', () => {
    const { publicPayload, answerPayload } = splitContentAndAnswers('homework', PRE_IELTS_READING_1_DETAIL);

    const serializedPublic = JSON.stringify(publicPayload);
    expect(serializedPublic).not.toContain('acceptedAnswers');
    expect(serializedPublic).not.toContain('primaryAnswer');
    expect(serializedPublic).not.toContain('explanation');
    expect(serializedPublic).not.toContain('evidence');

    const gradeRes = gradeSubmissionPayload(answerPayload, {
      p1_q1: 'FALSE',
      p1_q2: 'TRUE',
      p1_q7: 'Africa',
    });
    expect(gradeRes.score).toBe(3);
    expect(gradeRes.totalQuestions).toBe(39);

    const revealed = mergeRevealedAnswers(publicPayload, answerPayload);
    expect(revealed.passages[0].questions[0].primaryAnswer).toBe('FALSE');
    expect(revealed.passages[0].questions[6].primaryAnswer).toBe('Africa');
    expect(revealed.passages[0].questions[0].explanation).toBeTruthy();
  });

  it('strips transcripts and answers from IELTS Exam payload', () => {
    const { publicPayload, answerPayload } = splitContentAndAnswers('exam', VOL1_LIS_1);
    const serializedPublic = JSON.stringify(publicPayload);
    expect(serializedPublic).not.toContain('acceptable');
    expect(serializedPublic).not.toContain('explanation');
    expect(publicPayload.parts[0].transcript).toBeUndefined();
    expect(Object.keys(answerPayload.questions).length).toBe(40);
  });

  it('strips answers/transcripts and grades Pre-IELTS Combined Test #1 cleanly while keeping Writing Task 1', () => {
    const { publicPayload, answerPayload } = splitContentAndAnswers('practice', PRE_IELTS_TEST_1_PRACTICE_DETAIL);
    const serializedPublic = JSON.stringify(publicPayload);
    expect(serializedPublic).not.toContain('acceptedAnswers');
    expect(serializedPublic).not.toContain('primaryAnswer');
    expect(serializedPublic).not.toContain('explanation');
    expect(serializedPublic).not.toContain('evidence');
    expect(publicPayload.passages[0].transcript).toBeUndefined();
    expect(publicPayload.writingTask?.id).toBe('writing_task_1');
    expect(Object.keys(answerPayload.questions).length).toBe(33);

    const gradeRes = gradeSubmissionPayload(answerPayload, {
      l1_q1: 'Daniel',
      l1_q5: '4th August',
      l2_q11: 'city center',
      r1_q1: 'FALSE',
      r1_q6: 'potato flower',
      r1_q11: 'soil and climate',
    });
    expect(gradeRes.score).toBe(6);
    expect(gradeRes.totalQuestions).toBe(33);
  });
});

describe('Migration dataset integrity', () => {
  it('builds all modules with unique canonical IDs and zero collisions', () => {
    const { contentRows, answerRows } = buildMigrationDataset();
    expect(contentRows.length).toBeGreaterThan(150);
    expect(contentRows.length).toBe(answerRows.length);

    const hwR1 = contentRows.find((r) => r.id === 'homework:pre-ielts-reading-1');
    const prR1 = contentRows.find((r) => r.id === 'practice:pre-ielts-reading-1');
    const vcR1 = contentRows.find((r) => r.id === 'vocab:pre-ielts-reading-1');

    expect(hwR1).toBeDefined();
    expect(prR1).toBeDefined();
    expect(vcR1).toBeDefined();
    expect(hwR1.title).not.toBe(prR1.title);
  });
});
