import "server-only";

import { hashPassword } from "better-auth/crypto";
import { and, asc, desc, eq, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  answers,
  authAccounts,
  authSessions,
  proctoringEvents,
  questions,
  sessionQuestions,
  subjects,
  tryoutSessions,
  users,
} from "@/db/schema";
import type { QuestionType, SmartGradeAnalysis, SubmitReason } from "@/lib/tryout/types";
import { expireOverdueSessions } from "@/server/tryout-service";

export type AdminLiveSession = {
  sessionId: string;
  studentId: string;
  studentName: string;
  username: string;
  className: string;
  subjectName: string;
  subjectSlug: string;
  totalQuestions: number;
  answeredCount: number;
  lastOrderNumber: number;
  remainingSeconds: number;
  violationCount: number;
  cheatFlagged: boolean;
  splitScreenDetected: boolean;
  lastHeartbeatAt: string | null;
  startedAt: string;
  deviceInfo: string | null;
  online: boolean;
};

export type AdminFinishedSession = {
  sessionId: string;
  studentId: string;
  studentName: string;
  username: string;
  className: string;
  subjectName: string;
  subjectSlug: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  violationCount: number;
  splitScreenDetected: boolean;
  submitReason: SubmitReason | null;
  finishedAt: string;
};

export type AdminProctorLog = {
  id: string;
  sessionId: string;
  studentName: string;
  username: string;
  className: string;
  subjectName: string;
  eventType: string;
  detail: string;
  warningNumber: number;
  createdAt: string;
};

export type AdminStudentRow = {
  id: string;
  name: string;
  username: string;
  className: string;
  createdAt: string;
  completedCount: number;
  averageScore: number;
  totalViolations: number;
};

export type AdminSnapshot = {
  now: string;
  liveSessions: AdminLiveSession[];
  finishedSessions: AdminFinishedSession[];
  proctorLogs: AdminProctorLog[];
  students: AdminStudentRow[];
  stats: {
    activeNow: number;
    flaggedNow: number;
    totalStudents: number;
    totalFinished: number;
  };
};

export async function getAdminDashboardSnapshot(): Promise<AdminSnapshot> {
  // Tutup sesi kedaluwarsa secara otomatis agar daftar live selalu akurat.
  await expireOverdueSessions(50);

  const answeredSub = db
    .select({
      sessionId: answers.sessionId,
      count:
        sql<number>`count(*) filter (where ${answers.selectedOptionId} is not null or (${answers.textAnswer} is not null and length(btrim(${answers.textAnswer})) > 0))::int`.as(
          "answered",
        ),
    })
    .from(answers)
    .groupBy(answers.sessionId)
    .as("answered_sub");

  const [liveRows, finishedRows, eventRows, studentRows] = await Promise.all([
    db
      .select({
        session: tryoutSessions,
        user: {
          id: users.id,
          name: users.name,
          username: users.username,
          className: users.className,
        },
        subject: { name: subjects.name, slug: subjects.slug },
        answeredCount: answeredSub.count,
      })
      .from(tryoutSessions)
      .innerJoin(users, eq(users.id, tryoutSessions.userId))
      .innerJoin(subjects, eq(subjects.id, tryoutSessions.subjectId))
      .leftJoin(answeredSub, eq(answeredSub.sessionId, tryoutSessions.id))
      .where(and(eq(tryoutSessions.status, "berjalan"), isNull(tryoutSessions.deletedAt)))
      .orderBy(desc(tryoutSessions.violationCount), desc(tryoutSessions.startedAt))
      .limit(100),

    db
      .select({
        session: tryoutSessions,
        user: {
          id: users.id,
          name: users.name,
          username: users.username,
          className: users.className,
        },
        subject: { name: subjects.name, slug: subjects.slug },
      })
      .from(tryoutSessions)
      .innerJoin(users, eq(users.id, tryoutSessions.userId))
      .innerJoin(subjects, eq(subjects.id, tryoutSessions.subjectId))
      .where(and(eq(tryoutSessions.status, "selesai"), isNull(tryoutSessions.deletedAt)))
      .orderBy(desc(tryoutSessions.finishedAt))
      .limit(150),

    db
      .select({
        event: proctoringEvents,
        user: { name: users.name, username: users.username, className: users.className },
        subjectName: subjects.name,
      })
      .from(proctoringEvents)
      .innerJoin(users, eq(users.id, proctoringEvents.userId))
      .innerJoin(tryoutSessions, eq(tryoutSessions.id, proctoringEvents.sessionId))
      .innerJoin(subjects, eq(subjects.id, tryoutSessions.subjectId))
      .orderBy(desc(proctoringEvents.createdAt))
      .limit(100),

    db
      .select({
        id: users.id,
        name: users.name,
        username: users.username,
        className: users.className,
        createdAt: users.createdAt,
        completedCount:
          sql<number>`count(${tryoutSessions.id}) filter (where ${tryoutSessions.status} = 'selesai' and ${tryoutSessions.deletedAt} is null)::int`,
        averageScore:
          sql<number>`coalesce(round(avg(${tryoutSessions.score}) filter (where ${tryoutSessions.status} = 'selesai' and ${tryoutSessions.deletedAt} is null)), 0)::int`,
        totalViolations:
          sql<number>`coalesce(sum(${tryoutSessions.violationCount}) filter (where ${tryoutSessions.deletedAt} is null), 0)::int`,
      })
      .from(users)
      .leftJoin(tryoutSessions, eq(tryoutSessions.userId, users.id))
      .where(eq(users.role, "student"))
      .groupBy(users.id)
      .orderBy(asc(users.className), asc(users.name)),
  ]);

  const nowMs = Date.now();
  const liveSessions: AdminLiveSession[] = liveRows.map(({ session, user, subject, answeredCount }) => {
    const hb = session.lastHeartbeatAt?.getTime() ?? session.startedAt.getTime();
    return {
      sessionId: session.id,
      studentId: user.id,
      studentName: user.name,
      username: user.username ?? "-",
      className: user.className,
      subjectName: subject.name,
      subjectSlug: subject.slug,
      totalQuestions: session.totalQuestions,
      answeredCount: answeredCount ?? 0,
      lastOrderNumber: session.lastOrderNumber,
      remainingSeconds: Math.max(0, Math.round((session.deadlineAt.getTime() - nowMs) / 1000)),
      violationCount: session.violationCount,
      cheatFlagged: session.cheatFlagged,
      splitScreenDetected: session.splitScreenDetected,
      lastHeartbeatAt: session.lastHeartbeatAt?.toISOString() ?? null,
      startedAt: session.startedAt.toISOString(),
      deviceInfo: session.deviceInfo,
      online: nowMs - hb < 45_000,
    };
  });

  const finishedSessions: AdminFinishedSession[] = finishedRows.map(({ session, user, subject }) => ({
    sessionId: session.id,
    studentId: user.id,
    studentName: user.name,
    username: user.username ?? "-",
    className: user.className,
    subjectName: subject.name,
    subjectSlug: subject.slug,
    score: session.score ?? 0,
    correctCount: session.correctCount ?? 0,
    wrongCount: session.wrongCount ?? 0,
    unansweredCount: session.unansweredCount ?? 0,
    totalQuestions: session.totalQuestions,
    violationCount: session.violationCount,
    splitScreenDetected: session.splitScreenDetected,
    submitReason: session.submitReason,
    finishedAt: (session.finishedAt ?? session.startedAt).toISOString(),
  }));

  const proctorLogs: AdminProctorLog[] = eventRows.map(({ event, user, subjectName }) => ({
    id: event.id,
    sessionId: event.sessionId,
    studentName: user.name,
    username: user.username ?? "-",
    className: user.className,
    subjectName,
    eventType: event.eventType,
    detail: event.detail,
    warningNumber: event.warningNumber,
    createdAt: event.createdAt.toISOString(),
  }));

  const students: AdminStudentRow[] = studentRows.map((row) => ({
    id: row.id,
    name: row.name,
    username: row.username ?? "-",
    className: row.className,
    createdAt: row.createdAt.toISOString(),
    completedCount: row.completedCount,
    averageScore: row.averageScore,
    totalViolations: row.totalViolations,
  }));

  return {
    now: new Date(nowMs).toISOString(),
    liveSessions,
    finishedSessions,
    proctorLogs,
    students,
    stats: {
      activeNow: liveSessions.length,
      flaggedNow: liveSessions.filter((s) => s.violationCount > 0 || s.splitScreenDetected).length,
      totalStudents: students.length,
      totalFinished: finishedSessions.length,
    },
  };
}

export type AdminSessionAnswerItem = {
  orderNumber: number;
  questionId: string;
  questionType: QuestionType;
  questionText: string;
  modelAnswer: string | null;
  textAnswer: string | null;
  isCorrect: boolean | null;
  similarityPercent: number | null;
  analysis: SmartGradeAnalysis | null;
  earnedPoints: number;
  maxPoints: number;
  reviewedByAdmin: boolean;
};

export async function getSessionAnswersForAdmin(sessionId: string) {
  const [meta] = await db
    .select({
      session: tryoutSessions,
      studentName: users.name,
      username: users.username,
      className: users.className,
      subjectName: subjects.name,
    })
    .from(tryoutSessions)
    .innerJoin(users, eq(users.id, tryoutSessions.userId))
    .innerJoin(subjects, eq(subjects.id, tryoutSessions.subjectId))
    .where(eq(tryoutSessions.id, sessionId))
    .limit(1);
  if (!meta) return null;

  const rows = await db
    .select({
      orderNumber: sessionQuestions.orderNumber,
      questionId: questions.id,
      questionType: questions.questionType,
      questionText: questions.questionText,
      modelAnswer: questions.modelAnswer,
      acceptedAnswers: questions.acceptedAnswers,
      questionMaxPoints: questions.maxPoints,
      textAnswer: answers.textAnswer,
      isCorrect: answers.isCorrect,
      similarityPercent: answers.similarityPercent,
      analysisSummary: answers.analysisSummary,
      earnedPoints: answers.earnedPoints,
      answerMaxPoints: answers.maxPoints,
      reviewedByAdmin: answers.reviewedByAdmin,
    })
    .from(sessionQuestions)
    .innerJoin(questions, eq(questions.id, sessionQuestions.questionId))
    .leftJoin(
      answers,
      and(eq(answers.sessionId, sessionQuestions.sessionId), eq(answers.questionId, questions.id)),
    )
    .where(eq(sessionQuestions.sessionId, sessionId))
    .orderBy(asc(sessionQuestions.orderNumber));

  const items: AdminSessionAnswerItem[] = rows.map((r) => {
    let analysis: SmartGradeAnalysis | null = null;
    if (r.analysisSummary) {
      try {
        analysis = JSON.parse(r.analysisSummary) as SmartGradeAnalysis;
      } catch {
        analysis = null;
      }
    }
    return {
      orderNumber: r.orderNumber,
      questionId: r.questionId,
      questionType: r.questionType,
      questionText: r.questionText,
      modelAnswer: r.modelAnswer ?? r.acceptedAnswers?.join(" / ") ?? null,
      textAnswer: r.textAnswer ?? null,
      isCorrect: r.isCorrect ?? null,
      similarityPercent: r.similarityPercent ?? null,
      analysis,
      earnedPoints: r.earnedPoints ?? 0,
      maxPoints: r.answerMaxPoints ?? r.questionMaxPoints ?? 1,
      reviewedByAdmin: r.reviewedByAdmin ?? false,
    };
  });

  return {
    sessionId,
    studentName: meta.studentName,
    username: meta.username ?? "-",
    className: meta.className,
    subjectName: meta.subjectName,
    score: meta.session.score ?? 0,
    violationCount: meta.session.violationCount,
    splitScreenDetected: meta.session.splitScreenDetected,
    items,
  };
}

/** Guru mengoreksi nilai satu soal Isian/Esai dan otomatis menghitung ulang nilai akhir sesi. */
export async function gradeAnswerAsAdmin(sessionId: string, questionId: string, earnedPoints: number) {
  return db.transaction(async (tx) => {
    const [q] = await tx
      .select({ maxPoints: questions.maxPoints })
      .from(questions)
      .where(eq(questions.id, questionId))
      .limit(1);
    if (!q) return null;

    const clampedPoints = Math.min(Math.max(Math.trunc(earnedPoints), 0), q.maxPoints);
    const isCorrect = clampedPoints > 0;

    await tx
      .insert(answers)
      .values({
        sessionId,
        questionId,
        selectedOptionId: null,
        isCorrect,
        earnedPoints: clampedPoints,
        maxPoints: q.maxPoints,
        reviewedByAdmin: true,
      })
      .onConflictDoUpdate({
        target: [answers.sessionId, answers.questionId],
        set: {
          isCorrect,
          earnedPoints: clampedPoints,
          maxPoints: q.maxPoints,
          reviewedByAdmin: true,
        },
      });

    // Hitung ulang skor total sesi berdasarkan poin seluruh soal.
    const allRows = await tx
      .select({
        questionMax: questions.maxPoints,
        earned: answers.earnedPoints,
        isCorrect: answers.isCorrect,
        selectedOptionId: answers.selectedOptionId,
        textAnswer: answers.textAnswer,
      })
      .from(sessionQuestions)
      .innerJoin(questions, eq(questions.id, sessionQuestions.questionId))
      .leftJoin(
        answers,
        and(eq(answers.sessionId, sessionQuestions.sessionId), eq(answers.questionId, questions.id)),
      )
      .where(eq(sessionQuestions.sessionId, sessionId));

    let totalEarned = 0;
    let totalMax = 0;
    let correct = 0;
    let wrong = 0;
    let empty = 0;

    for (const row of allRows) {
      totalMax += row.questionMax;
      totalEarned += row.earned ?? 0;
      if (row.isCorrect === true) correct += 1;
      else if (row.isCorrect === false) wrong += 1;
      else if (row.selectedOptionId || row.textAnswer?.trim()) wrong += 1;
      else empty += 1;
    }

    const score = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;

    await tx
      .update(tryoutSessions)
      .set({
        score,
        correctCount: correct,
        wrongCount: wrong,
        unansweredCount: empty,
      })
      .where(eq(tryoutSessions.id, sessionId));

    return { score, correct, wrong, empty, earnedPoints: clampedPoints };
  });
}

/** Reset password siswa oleh admin (untuk siswa SD yang lupa password). */
export async function resetStudentPasswordAsAdmin(studentId: string, newPassword: string) {
  const [student] = await db
    .select({ id: users.id, role: users.role })
    .from(users)
    .where(eq(users.id, studentId))
    .limit(1);
  if (!student || student.role !== "student") return false;

  const hashed = await hashPassword(newPassword);
  await db.transaction(async (tx) => {
    await tx
      .update(authAccounts)
      .set({ password: hashed })
      .where(and(eq(authAccounts.userId, studentId), eq(authAccounts.providerId, "credential")));
    await tx.delete(authSessions).where(eq(authSessions.userId, studentId));
  });
  return true;
}

function csvCell(value: string | number | boolean | null | undefined): string {
  const raw = String(value ?? "");
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function exportResultsCsv(): Promise<string> {
  const snapshot = await getAdminDashboardSnapshot();
  const header = [
    "Nama Siswa",
    "Username",
    "Kelas",
    "Mata Pelajaran",
    "Nilai",
    "Benar",
    "Salah",
    "Kosong",
    "Total Soal",
    "Jumlah Peringatan",
    "Layar Belah Terdeteksi",
    "Alasan Kumpul",
    "Waktu Selesai",
  ];
  const lines = [
    header.map(csvCell).join(","),
    ...snapshot.finishedSessions.map((row) =>
      [
        row.studentName,
        row.username,
        row.className,
        row.subjectName,
        row.score,
        row.correctCount,
        row.wrongCount,
        row.unansweredCount,
        row.totalQuestions,
        row.violationCount,
        row.splitScreenDetected ? "YA" : "TIDAK",
        row.submitReason ?? "manual",
        row.finishedAt,
      ]
        .map(csvCell)
        .join(","),
    ),
  ];
  return `\uFEFF${lines.join("\r\n")}`;
}
