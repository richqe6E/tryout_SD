import type { SmartRubric } from "@/lib/tryout/smart-grader";
import type { Difficulty, QuestionType } from "@/lib/tryout/types";

export type SeedOption = {
  text: string;
  isCorrect?: boolean;
  explanation?: string;
};

export type SeedQuestionItem = {
  kisiNumber: number;
  questionType: QuestionType;
  bab: string;
  indicator: string;
  cognitiveLevel: string;
  difficulty: Difficulty;
  questionText: string;
  stimulusText?: string;
  visualKey?: string;
  options?: SeedOption[];
  acceptedAnswers?: string[];
  modelAnswer?: string;
  rubric?: SmartRubric;
  maxPoints?: number;
  explanation: string;
};

export type SeedSubjectModule = {
  slug: string;
  name: string;
  description: string;
  position: number;
  questions: SeedQuestionItem[];
};
