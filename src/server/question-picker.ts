import "server-only";

import { and, asc, eq, max, sql } from "drizzle-orm";
import { db } from "@/db";
import { questions, sessionQuestions, tryoutSessions } from "@/db/schema";
import { cryptoShuffle, pickStratifiedSlots } from "@/lib/tryout/randomize";
import type { Difficulty } from "@/lib/tryout/types";

type PickInput = {
  userId: string;
  subjectId: string;
  difficulty: Difficulty;
  count: number;
  /** Bila true, ambil 1 variasi acak per indikator kisi-kisi (PG acak -> Isian acak -> Esai acak). */
  fullModule?: boolean;
};

/**
 * Ambil soal untuk sesi baru:
 * - Mode paket lengkap (`fullModule: true`): pilih 1 variasi acak anti-ulang untuk setiap slot
 *   `(questionType, kisiNumber)` milik mapel, lalu acak urutan di dalam bagian PG -> Isian -> Esai.
 * - Mode latihan per tingkat kesulitan: undi anti-ulang dari seluruh bank soal tingkat tersebut + acak.
 */
export async function pickQuestions({
  userId,
  subjectId,
  difficulty,
  count,
  fullModule = false,
}: PickInput): Promise<string[]> {
  if (fullModule) {
    const seen = db
      .select({
        questionId: sessionQuestions.questionId,
        lastSeen: max(tryoutSessions.startedAt).as("last_seen"),
      })
      .from(sessionQuestions)
      .innerJoin(tryoutSessions, eq(tryoutSessions.id, sessionQuestions.sessionId))
      .where(and(eq(tryoutSessions.userId, userId), eq(tryoutSessions.subjectId, subjectId)))
      .groupBy(sessionQuestions.questionId)
      .as("seen");

    const rows = await db
      .select({
        id: questions.id,
        questionType: questions.questionType,
        kisiNumber: questions.kisiNumber,
        lastSeen: seen.lastSeen,
      })
      .from(questions)
      .leftJoin(seen, eq(seen.questionId, questions.id))
      .where(and(eq(questions.subjectId, subjectId), eq(questions.isActive, true)));

    return pickStratifiedSlots(
      rows.map((row) => ({
        id: row.id,
        questionType: row.questionType,
        kisiNumber: row.kisiNumber,
        lastSeenMs: row.lastSeen ? new Date(row.lastSeen).getTime() : null,
      })),
      count,
    );
  }

  const seen = db
    .select({
      questionId: sessionQuestions.questionId,
      lastSeen: max(tryoutSessions.startedAt).as("last_seen"),
    })
    .from(sessionQuestions)
    .innerJoin(tryoutSessions, eq(tryoutSessions.id, sessionQuestions.sessionId))
    .where(and(eq(tryoutSessions.userId, userId), eq(tryoutSessions.subjectId, subjectId)))
    .groupBy(sessionQuestions.questionId)
    .as("seen");

  const rows = await db
    .select({ id: questions.id })
    .from(questions)
    .leftJoin(seen, eq(seen.questionId, questions.id))
    .where(
      and(
        eq(questions.subjectId, subjectId),
        eq(questions.difficulty, difficulty),
        eq(questions.isActive, true),
      ),
    )
    .orderBy(sql`${seen.lastSeen} ASC NULLS FIRST`, sql`random()`, asc(questions.id))
    .limit(count);

  return cryptoShuffle(rows.map((row) => row.id));
}
