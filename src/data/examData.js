// =============================================================================
// BACKWARD-COMPATIBLE BARREL FILE
// =============================================================================
// This file re-exports everything from the new modular exams/ directory
// so that existing imports like:
//   import { EXAM_COLLECTIONS, FILTER_CATEGORIES } from '../data/examData'
// continue to work without changes.
// =============================================================================

export {
  EXAM_COLLECTIONS,
  FILTER_CATEGORIES,
  VOL1_LIS_3,
  VOL1_READ_3,
  VOL9_LIS_1,
  VOL9_READ_1,
} from './exams/index.js';
