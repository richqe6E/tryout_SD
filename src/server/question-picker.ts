import "server-only";

import { randomInt } from "node:crypto";
import { and, asc, eq, max, sql } from "drizzle-orm";
import { db } from "@/db";
import { questions, sessionQuestions, tryoutSessions } from "@/db/schema";
import type { Difficulty } from "@/lib/tryout/types";

type PickInput = {
  userId: string;
  subjectId: string;
  difficulty: Difficulty;
  count: number;
  /** Bila true, ambil seluruh paket lengkap sesuai kisi-kisi (PG -> Isian -> Esai, urut nomor kisi-kisi). */
  fullModule?: boolean;
};

/**
 * Ambil soal untuk sesi baru:
 * - Mode paket lengkap (`fullModule: true`): ambil seluruh soal aktif mapel tersebut urut PG -> Isian -> Esai.
 * - Mode latihan per tingkat kesulitan: undi anti-ulang seperti sebelumnya.
 */
export async function pickQuestions({
  userId,
  subjectId,
  difficulty,
  count,
  fullModule = false,
}: PickInput): Promise<string[]> {
  if (fullModule) {
    const rows = await db
      .select({ id: questions.id })
      .from(questions)
      .where(and(eq(questions.subjectId, subjectId), eq(questions.isActive, true)))
      .orderBy(
        sql`CASE ${questions.questionType} WHEN 'pg' THEN 1 WHEN 'isian' THEN 2 ELSE 3 END`,
        sql`${questions.kisiNumber} ASC NULLS LAST`,
        asc(questions.createdAt),
      )
      .limit(count);
    return rows.map((row) => row.id);
  }

  const seen = db
    .select({
      questionId: sessionQuestions.questionId,
      lastSeen: max(tryoutSessions.startedAt).as("last_seen"),
    })
    .from(sessionQuestions)
    .innerJoin(tryoutSessions, eq(tryoutSessions.id, sessionQuestions.sessionId))
    .where(
      and(
        eq(tryoutSessions.userId, userId),
        eq(tryoutSessions.subjectId, subjectId),
        eq(tryoutSessions.difficulty, difficulty),
      ),
    )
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

  return shuffle(rows.map((row) => row.id));
}

/** Fisher–Yates dengan sumber acak kriptografis. */
function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swap = randomInt(index + 1);
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}
