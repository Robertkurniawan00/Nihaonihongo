import { MOCK_QUESTIONS, type MockQuestion } from "./curriculumData.ts";
import { GRAMMAR_MODULES, type GrammarModuleItem } from "./authenticModules.ts";
import {
  ENRICHED_GRAMMAR_MODULES,
  ENRICHED_MOCK_QUESTIONS,
} from "./enrichedQuestionBank.ts";
import {
  EXPANDED_GRAMMAR_MODULES_JLPT,
  EXPANDED_MOCK_QUESTIONS_JLPT,
} from "./expandedExamBankJlpt.ts";
import { EXPANDED_MOCK_QUESTIONS_HSK } from "./expandedExamBankHsk.ts";

export const EXPANDED_MOCK_QUESTIONS: MockQuestion[] = [
  ...EXPANDED_MOCK_QUESTIONS_JLPT,
  ...EXPANDED_MOCK_QUESTIONS_HSK,
];

export const EXPANDED_GRAMMAR_MODULES: GrammarModuleItem[] = [
  ...EXPANDED_GRAMMAR_MODULES_JLPT,
];

export const ALL_MOCK_QUESTIONS: MockQuestion[] = [
  ...MOCK_QUESTIONS,
  ...EXPANDED_MOCK_QUESTIONS,
  ...ENRICHED_MOCK_QUESTIONS,
];

export const ALL_GRAMMAR_MODULES: GrammarModuleItem[] = [
  ...GRAMMAR_MODULES,
  ...EXPANDED_GRAMMAR_MODULES,
  ...ENRICHED_GRAMMAR_MODULES,
];
