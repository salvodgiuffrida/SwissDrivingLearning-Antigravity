import type { QuizQuestion } from '../types';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';
import { QUESTIONS_PART_3 } from './questionsPart3';
import { QUESTIONS_PART_4 } from './questionsPart4';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
  ...QUESTIONS_PART_4,
];

export const QUESTION_MAP = Object.fromEntries(QUIZ_QUESTIONS.map((q) => [q.id, q])) as Record<
  string,
  QuizQuestion
>;
