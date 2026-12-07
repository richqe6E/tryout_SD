import "server-only";

import { and, asc, eq, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/db";
import { questions, subjects } from "@/db/schema";
import type { Difficulty, QuestionType, SubjectCatalogItem } from "@/lib/tryout/types";

/** Tag cache katalog mapel; revalidasi setelah bank soal berubah. */
export const SUBJECT_CATALOG_TAG = "subject-catalog";

/**
 * Mapel aktif (urut `position`) beserta jumlah soal AKTIF di bank soal dan komposisi per sesi
 * (jumlah slot indikator unik `kisi_number` per jenis soal).
 */
export async function getSubjectCatalog(): Promise<SubjectCatalogItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(SUBJECT_CATALOG_TAG);

  const [rows, slotRows] = await Promise.all([
    db
      .select({
        slug: subjects.slug,
        name: subjects.name,
        description: subjects.description,
        difficulty: questions.difficulty,
        questionType: questions.questionType,
        count: sql<number>`count(${questions.id})::int`,
      })
      .from(subjects)
      .leftJoin(questions, and(eq(questions.subjectId, subjects.id), eq(questions.isActive, true)))
      .where(eq(subjects.isActive, true))
      .groupBy(subjects.id, questions.difficulty, questions.questionType)
      .orderBy(asc(subjects.position), asc(subjects.name)),
    db
      .select({
        slug: subjects.slug,
        questionType: questions.questionType,
        slotCount: sql<number>`count(distinct coalesce(${questions.kisiNumber}::text, ${questions.id}::text))::int`,
      })
      .from(subjects)
      .innerJoin(questions, and(eq(questions.subjectId, subjects.id), eq(questions.isActive, true)))
      .where(eq(subjects.isActive, true))
      .groupBy(subjects.id, questions.questionType),
  ]);

  const bySlug = new Map<string, SubjectCatalogItem>();
  for (const row of rows) {
    let item = bySlug.get(row.slug);
    if (!item) {
      item = {
        id: row.slug,
        name: row.name,
        description: row.description,
        counts: { mudah: 0, sedang: 0, sulit: 0 },
        typeCounts: { pg: 0, isian: 0, esai: 0 },
        total: 0,
        examQuestionCount: 0,
        examTypeCounts: { pg: 0, isian: 0, esai: 0 },
      };
      bySlug.set(row.slug, item);
    }
    if (row.difficulty) {
      item.counts[row.difficulty as Difficulty] += row.count;
      item.total += row.count;
    }
    if (row.questionType && item.typeCounts) {
      item.typeCounts[row.questionType as QuestionType] += row.count;
    }
  }

  for (const slot of slotRows) {
    const item = bySlug.get(slot.slug);
    if (!item || !slot.questionType) continue;
    const type = slot.questionType as QuestionType;
    if (item.examTypeCounts) item.examTypeCounts[type] = slot.slotCount;
    item.examQuestionCount = (item.examQuestionCount ?? 0) + slot.slotCount;
  }

  return [...bySlug.values()];
}
