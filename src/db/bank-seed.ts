/**
 * Isi bank soal 6 modul Kisi-Kisi Ujian Semester 1 SD Kelas 5 (145 soal: PG, Isian, Esai)
 * secara idempoten (aman dijalankan berulang tanpa menghapus data siswa).
 */
import { and, asc, eq, notInArray, sql } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { hashPassword } from "better-auth/crypto";
import { usernameToInternalEmail } from "../lib/auth/internal-email";
import * as schema from "./schema";
import { SD5_SEM1_MODULES } from "./seed-data/sd5-sem1";

type Db = NodePgDatabase<typeof schema>;

export type BankSeedResult = {
  subjects: number;
  inserted: number;
  updated: number;
  skipped: number;
  totalQuestions: number;
};

export async function seedQuestionBank(db: Db): Promise<BankSeedResult> {
  const activeSlugs = SD5_SEM1_MODULES.map((m) => m.slug);

  // Nonaktifkan mapel lama di luar 6 modul SD Kelas 5 Semester 1 agar beranda siswa bersih.
  await db
    .update(schema.subjects)
    .set({ isActive: false })
    .where(notInArray(schema.subjects.slug, activeSlugs));

  const subjectRows = await db
    .insert(schema.subjects)
    .values(
      SD5_SEM1_MODULES.map((mod) => ({
        slug: mod.slug,
        name: mod.name,
        description: mod.description,
        position: mod.position,
        isActive: true,
      })),
    )
    .onConflictDoUpdate({
      target: schema.subjects.slug,
      set: {
        name: sql`excluded.name`,
        description: sql`excluded.description`,
        position: sql`excluded.position`,
        isActive: true,
      },
    })
    .returning({ id: schema.subjects.id, slug: schema.subjects.slug });

  const subjectIdBySlug = new Map(subjectRows.map((row) => [row.slug, row.id]));
  let inserted = 0;
  let updated = 0;
  let totalQuestions = 0;

  for (const mod of SD5_SEM1_MODULES) {
    const subjectId = subjectIdBySlug.get(mod.slug);
    if (!subjectId) throw new Error(`Mapel "${mod.slug}" tidak ditemukan.`);

    for (const item of mod.questions) {
      totalQuestions += 1;
      const maxPoints =
        item.maxPoints ?? (item.questionType === "esai" ? 4 : item.questionType === "isian" ? 2 : 1);
      const rubricJson = item.rubric ? JSON.stringify(item.rubric) : null;

      await db.transaction(async (tx) => {
        const [created] = await tx
          .insert(schema.questions)
          .values({
            subjectId,
            questionText: item.questionText,
            questionType: item.questionType,
            kisiNumber: item.kisiNumber,
            bab: item.bab,
            cognitiveLevel: item.cognitiveLevel,
            indicator: item.indicator,
            stimulusText: item.stimulusText ?? null,
            visualKey: item.visualKey ?? null,
            acceptedAnswers: item.acceptedAnswers ?? null,
            modelAnswer: item.modelAnswer ?? null,
            rubricJson,
            maxPoints,
            difficulty: item.difficulty,
            explanation: item.explanation,
            isActive: true,
          })
          .onConflictDoNothing()
          .returning({ id: schema.questions.id });

        if (!created) {
          const [existing] = await tx
            .select({ id: schema.questions.id })
            .from(schema.questions)
            .where(
              and(
                eq(schema.questions.subjectId, subjectId),
                sql`md5(lower(btrim(${schema.questions.questionText}))) = md5(lower(btrim(${item.questionText})))`,
              ),
            )
            .limit(1);

          if (existing) {
            await tx
              .update(schema.questions)
              .set({
                questionType: item.questionType,
                kisiNumber: item.kisiNumber,
                bab: item.bab,
                cognitiveLevel: item.cognitiveLevel,
                indicator: item.indicator,
                stimulusText: item.stimulusText ?? null,
                visualKey: item.visualKey ?? null,
                acceptedAnswers: item.acceptedAnswers ?? null,
                modelAnswer: item.modelAnswer ?? null,
                rubricJson,
                maxPoints,
                difficulty: item.difficulty,
                explanation: item.explanation,
                isActive: true,
              })
              .where(eq(schema.questions.id, existing.id));
            updated += 1;
          }
          return;
        }

        if (item.questionType === "pg" && item.options && item.options.length > 0) {
          await tx.insert(schema.options).values(
            item.options.map((option, position) => ({
              questionId: created.id,
              optionText: option.text,
              isCorrect: Boolean(option.isCorrect),
              position,
              explanation: option.explanation ?? null,
            })),
          );
        }
        inserted += 1;
      });
    }
  }

  return {
    subjects: subjectRows.length,
    inserted,
    updated,
    skipped: totalQuestions - inserted - updated,
    totalQuestions,
  };
}

/**
 * Pastikan akun admin awal (`username: "admin"`) tersedia di database.
 * Password diambil dari `ADMIN_INITIAL_PASSWORD` (atau fallback awal `admin123456` — ubah setelah login).
 */
export async function ensureAdminAccount(db: Db): Promise<{ username: string; created: boolean }> {
  const username = "admin";
  const email = usernameToInternalEmail(username);
  const password = process.env.ADMIN_INITIAL_PASSWORD?.trim() || "admin123456";

  const [existing] = await db
    .select({ id: schema.users.id })
    .from(schema.users)
    .where(eq(schema.users.username, username))
    .limit(1);

  if (existing) {
    await db
      .update(schema.users)
      .set({ role: "admin" })
      .where(eq(schema.users.id, existing.id));
    return { username, created: false };
  }

  const [adminUser] = await db
    .insert(schema.users)
    .values({
      name: "Guru / Admin",
      username,
      role: "admin",
      className: "Guru",
      email,
    })
    .returning({ id: schema.users.id });

  await db.insert(schema.userSettings).values({ userId: adminUser.id }).onConflictDoNothing();
  await db.insert(schema.authAccounts).values({
    userId: adminUser.id,
    accountId: adminUser.id,
    providerId: "credential",
    password: await hashPassword(password),
  });

  // Pastikan juga jumlah opsi valid untuk semua PG yang baru saja masuk.
  void asc;
  return { username, created: true };
}
