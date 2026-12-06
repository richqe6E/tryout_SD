import "server-only";

import { and, asc, eq, inArray } from "drizzle-orm";
import {
  gradeAnswersDetailed,
  type DetailedTryoutScore,
  type GradeableQuestion,
} from "@/lib/tryout/grading";
import type { AnswerState, QuestionType } from "@/lib/tryout/types";
import { db } from "@/db";
import { answers, options, questions, sessionQuestions } from "@/db/schema";

type Executor = typeof db | Parameters<Parameters<typeof db.transaction>[0]>[0];

/** Kunci jawaban satu soal dalam sesi (PG, Isian Singkat, atau Esai/Uraian). */
export type AnswerKeyEntry = GradeableQuestion & {
  questionType: QuestionType;
  optionIds: string[];
  maxPoints: number;
};

/** Kunci jawaban sesi, urut sesuai nomor soal. Selalu dibaca dari database, tak pernah dari klien. */
export async function getAnswerKey(sessionId: string, executor: Executor = db): Promise<AnswerKeyEntry[]> {
  const rows = await executor
    .select({
      questionId: sessionQuestions.questionId,
      questionType: questions.questionType,
      acceptedAnswers: questions.acceptedAnswers,
      modelAnswer: questions.modelAnswer,
      rubricJson: questions.rubricJson,
      maxPoints: questions.maxPoints,
    })
    .from(sessionQuestions)
    .innerJoin(questions, eq(questions.id, sessionQuestions.questionId))
    .where(eq(sessionQuestions.sessionId, sessionId))
    .orderBy(asc(sessionQuestions.orderNumber));

  const questionIds = rows.map((row) => row.questionId);
  const optionRows = questionIds.length
    ? await executor
        .select({ id: options.id, questionId: options.questionId, isCorrect: options.isCorrect })
        .from(options)
        .where(inArray(options.questionId, questionIds))
        .orderBy(asc(options.position))
    : [];

  return rows.map((row) => {
    const own = optionRows.filter((option) => option.questionId === row.questionId);
    return {
      id: row.questionId,
      questionType: row.questionType,
      correctOptionId: own.find((option) => option.isCorrect)?.id ?? "",
      optionIds: own.map((option) => option.id),
      acceptedAnswers: row.acceptedAnswers,
      modelAnswer: row.modelAnswer,
      rubricJson: row.rubricJson,
      maxPoints: row.maxPoints,
    };
  });
}

/** Jawaban yang tersimpan untuk sesi, dikunci per id soal. */
export async function getSavedAnswers(
  sessionId: string,
  executor: Executor = db,
): Promise<Record<string, AnswerState>> {
  const rows = await executor
    .select({
      questionId: answers.questionId,
      selectedOptionId: answers.selectedOptionId,
      textAnswer: answers.textAnswer,
      isFlagged: answers.isFlagged,
    })
    .from(answers)
    .where(eq(answers.sessionId, sessionId));
  return Object.fromEntries(
    rows.map((row) => [
      row.questionId,
      {
        selectedOptionId: row.selectedOptionId,
        textAnswer: row.textAnswer,
        isFlagged: row.isFlagged,
      },
    ]),
  );
}

/**
 * Nilai jawaban terhadap kunci (PG + Pendeteksi Cerdas untuk Isian & Esai).
 */
export function scoreAgainstKey(
  key: AnswerKeyEntry[],
  saved: Record<string, AnswerState>,
): DetailedTryoutScore {
  const sanitized: Record<string, AnswerState> = {};
  for (const entry of key) {
    const answer = saved[entry.id];
    if (!answer) continue;
    const valid = answer.selectedOptionId !== null && entry.optionIds.includes(answer.selectedOptionId);
    sanitized[entry.id] = {
      ...answer,
      selectedOptionId: valid ? answer.selectedOptionId : null,
      textAnswer: answer.textAnswer ?? null,
    };
  }
  return gradeAnswersDetailed(key, sanitized);
}

/** Hitung nilai sesi dari jawaban yang tersimpan di database. */
export async function calculateSessionScore(
  sessionId: string,
  executor: Executor = db,
): Promise<DetailedTryoutScore> {
  const [key, saved] = await Promise.all([
    getAnswerKey(sessionId, executor),
    getSavedAnswers(sessionId, executor),
  ]);
  return scoreAgainstKey(key, saved);
}

/**
 * Simpan hasil penilaian per soal (is_correct, similarity_percent, analysis_summary, earned_points, max_points).
 */
export async function persistAnswerGrading(
  sessionId: string,
  scored: DetailedTryoutScore,
  executor: Executor = db,
) {
  for (const detail of Object.values(scored.details)) {
    const analysisJson = detail.analysis ? JSON.stringify(detail.analysis) : null;
    await executor
      .update(answers)
      .set({
        isCorrect: detail.isCorrect,
        similarityPercent: detail.similarityPercent,
        analysisSummary: analysisJson,
        earnedPoints: detail.earnedPoints,
        maxPoints: detail.maxPoints,
      })
      .where(and(eq(answers.sessionId, sessionId), eq(answers.questionId, detail.questionId)));
  }
}
