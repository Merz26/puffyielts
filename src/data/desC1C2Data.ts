import { Question } from '../types';
import { DESC1C2_CHAPTERS } from './desc1c2/builders';
import { groupQuestionsByExercise } from './desc1c2/groupExercises';
import { UNITS_1_2_QUESTIONS } from './desc1c2/units1_2';
import { UNITS_3_4_QUESTIONS } from './desc1c2/units3_4';
import { UNITS_5_6_QUESTIONS } from './desc1c2/units5_6';
import { UNITS_7_8_QUESTIONS } from './desc1c2/units7_8';
import { UNITS_9_10_QUESTIONS } from './desc1c2/units9_10';
import {
  DESC1C2_CASES,
  DESC1C2_FLASHCARDS,
  DESC1C2_SUMMARY_TABLE,
} from './desc1c2/reviewData';

const RAW_DESC1C2_QUESTIONS: Question[] = [
  ...UNITS_1_2_QUESTIONS,
  ...UNITS_3_4_QUESTIONS,
  ...UNITS_5_6_QUESTIONS,
  ...UNITS_7_8_QUESTIONS,
  ...UNITS_9_10_QUESTIONS,
];

// Grouped into 150 complete Exercise sections (A, B, C, ...) matching Destination C1 & C2 (Unit 1 – Review 5)
export const DESC1C2_QUESTIONS: Question[] = groupQuestionsByExercise(RAW_DESC1C2_QUESTIONS);

export {
  DESC1C2_CHAPTERS,
  DESC1C2_SUMMARY_TABLE,
  DESC1C2_CASES,
  DESC1C2_FLASHCARDS,
};
