import { parseRubricJson, smartGradeTextAnswer, type SmartRubric } from "./smart-grader";
import type { AnswerState, QuestionOutcome, QuestionType, SmartGradeAnalysis, TryoutScore } from "./types";

export type GradeableQuestion = {
  id: string;
  questionType?: QuestionType;
  correctOptionId: string;
  acceptedAnswers?: string[] | null;
  modelAnswer?: string | null;
  rubricJson?: string | null;
  maxPoints?: number;
};

export type GradedQuestionDetail = {
  questionId: string;
  outcome: QuestionOutcome;
  isCorrect: boolean | null;
  earnedPoints: number;
  maxPoints: number;
  similarityPercent: number | null;
  analysis: SmartGradeAnalysis | null;
};

export type DetailedTryoutScore = TryoutScore & {
  details: Record<string, GradedQuestionDetail>;
  earnedPoints: number;
  totalPoints: number;
};

/**
 * Penilaian tryout multi-tipe (PG, Isian Singkat, Esai/Uraian):
 * - PG: 100% cocok kunci -> benar.
 * - Isian/Esai: dinilai Pendeteksi Cerdas per kata & per kalimat; > 60% -> benar.
 * - Skor akhir 0–100 dihitung berbobot sesuai `maxPoints` tiap soal.
 */
export function gradeAnswersDetailed(
  questions: GradeableQuestion[],
  answers: Record<string, AnswerState>,
): DetailedTryoutScore {
  const outcomes: Record<string, QuestionOutcome> = {};
  const details: Record<string, GradedQuestionDetail> = {};
  let correct = 0;
  let wrong = 0;
  let empty = 0;
  let earnedPointsTotal = 0;
  let maxPointsTotal = 0;

  for (const question of questions) {
    const qType: QuestionType = question.questionType ?? "pg";
    const maxPoints = question.maxPoints ?? (qType === "esai" ? 4 : qType === "isian" ? 2 : 1);
    maxPointsTotal += maxPoints;
    const answer = answers[question.id];

    if (qType === "pg") {
      const selected = answer?.selectedOptionId ?? null;
      if (!selected) {
        outcomes[question.id] = "kosong";
        empty += 1;
        details[question.id] = {
          questionId: question.id,
          outcome: "kosong",
          isCorrect: null,
          earnedPoints: 0,
          maxPoints,
          similarityPercent: null,
          analysis: null,
        };
      } else if (selected === question.correctOptionId) {
        outcomes[question.id] = "benar";
        correct += 1;
        earnedPointsTotal += maxPoints;
        details[question.id] = {
          questionId: question.id,
          outcome: "benar",
          isCorrect: true,
          earnedPoints: maxPoints,
          maxPoints,
          similarityPercent: 100,
          analysis: null,
        };
      } else {
        outcomes[question.id] = "salah";
        wrong += 1;
        details[question.id] = {
          questionId: question.id,
          outcome: "salah",
          isCorrect: false,
          earnedPoints: 0,
          maxPoints,
          similarityPercent: 0,
          analysis: null,
        };
      }
      continue;
    }

    // Isian Singkat & Esai/Uraian -> gunakan Pendeteksi Cerdas
    const text = answer?.textAnswer?.trim() ?? "";
    if (!text) {
      outcomes[question.id] = "kosong";
      empty += 1;
      details[question.id] = {
        questionId: question.id,
        outcome: "kosong",
        isCorrect: null,
        earnedPoints: 0,
        maxPoints,
        similarityPercent: 0,
        analysis: null,
      };
      continue;
    }

    const rubric: SmartRubric | null = parseRubricJson(question.rubricJson);
    const analysis = smartGradeTextAnswer({
      studentText: text,
      questionType: qType,
      acceptedAnswers: question.acceptedAnswers,
      modelAnswer: question.modelAnswer,
      rubric,
    });

    if (analysis.isCorrect) {
      outcomes[question.id] = "benar";
      correct += 1;
      earnedPointsTotal += maxPoints;
      details[question.id] = {
        questionId: question.id,
        outcome: "benar",
        isCorrect: true,
        earnedPoints: maxPoints,
        maxPoints,
        similarityPercent: analysis.similarityPercent,
        analysis,
      };
    } else {
      outcomes[question.id] = "salah";
      wrong += 1;
      details[question.id] = {
        questionId: question.id,
        outcome: "salah",
        isCorrect: false,
        earnedPoints: 0,
        maxPoints,
        similarityPercent: analysis.similarityPercent,
        analysis,
      };
    }
  }

  const total = questions.length;
  const score = maxPointsTotal > 0 ? Math.round((earnedPointsTotal / maxPointsTotal) * 100) : 0;
  return {
    score,
    correct,
    wrong,
    empty,
    total,
    outcomes,
    details,
    earnedPoints: earnedPointsTotal,
    totalPoints: maxPointsTotal,
  };
}

/** Wrapper kompatibel untuk pemanggil lama (hanya butuh TryoutScore). */
export function gradeAnswers(
  questions: GradeableQuestion[],
  answers: Record<string, AnswerState>,
): TryoutScore {
  const result = gradeAnswersDetailed(questions, answers);
  return {
    score: result.score,
    correct: result.correct,
    wrong: result.wrong,
    empty: result.empty,
    total: result.total,
    outcomes: result.outcomes,
  };
}
