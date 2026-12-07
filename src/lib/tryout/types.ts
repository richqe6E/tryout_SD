/**
 * Tipe domain Latihan Soal Yuk SD (multi-tipe: PG, Isian Singkat, Esai/Uraian + Anti-Curang).
 */

export type Difficulty = "mudah" | "sedang" | "sulit";
export type QuestionType = "pg" | "isian" | "esai";
export type SubmitReason = "manual" | "timeout" | "cheat_limit" | "admin_forced";

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  mudah: "Mudah",
  sedang: "Sedang",
  sulit: "Sulit",
};

export const QUESTION_TYPE_LABEL: Record<QuestionType, string> = {
  pg: "Pilihan Ganda",
  isian: "Isian Singkat",
  esai: "Esai / Uraian",
};

export type Subject = {
  id: string;
  name: string;
  description: string;
};

/** Pilihan jawaban yang aman dikirim ke browser selama tryout (tanpa kunci). */
export type QuestionOption = {
  id: string;
  text: string;
};

/** Mapel di halaman pilih tryout beserta jumlah soal aktif per tingkat, tipe, & paket per sesi. */
export type SubjectCatalogItem = Subject & {
  counts: Record<Difficulty, number>;
  typeCounts?: Record<QuestionType, number>;
  /** Total soal aktif di bank soal (semua variasi & tingkat). */
  total: number;
  /** Jumlah soal yang diujikan per sesi Paket Lengkap (1 soal acak per indikator kisi-kisi). */
  examQuestionCount?: number;
  /** Komposisi soal per sesi Paket Lengkap (PG, Isian, Esai). */
  examTypeCounts?: Record<QuestionType, number>;
};

/** Soal di dalam satu sesi, sudah urut sesuai `order_number`. */
export type TryoutQuestion = {
  id: string;
  orderNumber: number;
  questionType?: QuestionType;
  kisiNumber?: number | null;
  bab?: string | null;
  cognitiveLevel?: string | null;
  stimulusText?: string | null;
  visualKey?: string | null;
  maxPoints?: number;
  text: string;
  options: QuestionOption[];
};

/** Jawaban pengguna untuk satu soal (tabel `answers`). */
export type AnswerState = {
  selectedOptionId: string | null;
  textAnswer?: string | null;
  isFlagged: boolean;
};

export type SessionStatus = "berjalan" | "selesai";

/** Ringkasan analisis Pendeteksi Cerdas untuk soal isian/esai. */
export type SmartGradeAnalysis = {
  similarityPercent: number;
  isCorrect: boolean;
  conceptScore: number;
  orderScore: number;
  structureScore: number;
  detectedSentences: number;
  detectedClauses: number;
  matchedConcepts: string[];
  missingConcepts: string[];
};

/** Sesi tryout yang sedang dikerjakan, dilihat dari sisi pengguna. */
export type TryoutSession = {
  id: string;
  title: string;
  subject: Subject;
  difficulty: Difficulty;
  totalQuestions: number;
  durationSeconds: number;
  /** ISO timestamp waktu mulai. */
  startedAt: string;
  /** ISO timestamp batas akhir (startedAt + durationSeconds). */
  deadline: string;
  status: SessionStatus;
  questions: TryoutQuestion[];
  answers: Record<string, AnswerState>;
  /** Nomor soal terakhir yang dibuka (dari server), untuk melanjutkan. */
  lastOrderNumber?: number;
  /** Sisa waktu (detik) bila sesi sedang dijeda; `deadline` lalu dihitung dari sekarang. */
  pausedRemainingSeconds?: number | null;
  /** Jumlah pelanggaran anti-curang saat ini dari server. */
  violationCount?: number;
  /** Mode ujian terkunci (anti-keluar & deteksi layar belah). */
  examMode?: boolean;
};

/** Pilihan jawaban di pembahasan; catatan hanya ada bila penyusun soal mengisinya. */
export type ReviewOption = QuestionOption & {
  explanation?: string;
};

export type ReviewQuestion = Omit<TryoutQuestion, "options"> & {
  options: ReviewOption[];
  correctOptionId: string;
  acceptedAnswers?: string[] | null;
  modelAnswer?: string | null;
  indicator?: string | null;
  explanation: string;
};

/** Satu baris riwayat nilai (tryout_sessions yang sudah selesai). */
export type ScoreHistoryEntry = {
  sessionId: string;
  title: string;
  subjectId?: string;
  subjectName: string;
  difficulty: Difficulty;
  score: number;
  correct: number;
  total: number;
  requestedQuestions?: number;
  durationSeconds?: number;
  finishedAt: string;
};

/** Data hasil penilaian server per soal (termasuk analisis cerdas & koreksi admin). */
export type ServerGradedEntry = {
  outcome: QuestionOutcome;
  similarityPercent: number | null;
  analysis: SmartGradeAnalysis | null;
  earnedPoints: number | null;
  maxPoints: number | null;
  reviewedByAdmin?: boolean;
};

/** Data halaman hasil & pembahasan untuk satu sesi yang sudah selesai. */
export type TryoutReview = {
  sessionId: string;
  title: string;
  subject: Subject;
  difficulty: Difficulty;
  durationSeconds: number;
  startedAt: string;
  finishedAt: string;
  questions: ReviewQuestion[];
  answers: Record<string, AnswerState>;
  history: ScoreHistoryEntry[];
  submitReason?: SubmitReason;
  deadline?: string;
  usedSeconds?: number;
  serverScore?: number;
  serverGraded?: Record<string, ServerGradedEntry>;
  violationCount?: number;
  splitScreenDetected?: boolean;
};

/** Ringkasan hasil satu sesi (respons endpoint hasil). */
export type TryoutResultSummary = {
  sessionId: string;
  title: string;
  subject: Subject;
  difficulty: Difficulty;
  score: number;
  correct: number;
  wrong: number;
  empty: number;
  total: number;
  requestedQuestions: number;
  submitReason: SubmitReason;
  autoSubmitted: boolean;
  violationCount?: number;
  splitScreenDetected?: boolean;
  durationSeconds: number;
  startedAt: string;
  deadline: string;
  finishedAt: string;
  usedSeconds: number;
  outcomes: Record<string, QuestionOutcome>;
};

export type QuestionOutcome = "benar" | "salah" | "kosong";

/** Status satu soal pada detail hasil (tanpa teks soal maupun kunci jawaban). */
export type ResultItem = {
  number: number;
  questionId: string;
  questionType?: QuestionType;
  similarityPercent?: number | null;
  outcome: QuestionOutcome;
  flagged: boolean;
};

/** Satu soal di pembahasan: soal, pilihan + kunci, jawaban pengguna, analisis cerdas, dan penjelasan. */
export type ReviewItem = {
  number: number;
  questionId: string;
  questionType: QuestionType;
  bab?: string | null;
  indicator?: string | null;
  cognitiveLevel?: string | null;
  stimulusText?: string | null;
  visualKey?: string | null;
  text: string;
  options: (ReviewOption & { isCorrect: boolean })[];
  correctOptionId: string;
  selectedOptionId: string | null;
  textAnswer?: string | null;
  acceptedAnswers?: string[] | null;
  modelAnswer?: string | null;
  similarityPercent?: number | null;
  analysis?: SmartGradeAnalysis | null;
  earnedPoints?: number | null;
  maxPoints?: number | null;
  outcome: QuestionOutcome;
  flagged: boolean;
  explanation: string;
};

/** Pembahasan satu sesi yang sudah selesai (respons endpoint pembahasan). */
export type TryoutReviewDetail = {
  sessionId: string;
  title: string;
  subject: Subject;
  difficulty: Difficulty;
  score: number;
  finishedAt: string;
  counts: Record<QuestionOutcome, number> & { semua: number };
  filter: "semua" | QuestionOutcome;
  items: ReviewItem[];
};

/** Detail hasil satu sesi: ringkasan + status per soal + pembanding riwayat nilai. */
export type TryoutResultDetail = TryoutResultSummary & {
  accuracy: number;
  items: ResultItem[];
  history: ScoreHistoryEntry[];
  scoreChange: number | null;
};

export type TryoutScore = {
  score: number;
  correct: number;
  wrong: number;
  empty: number;
  total: number;
  outcomes: Record<string, QuestionOutcome>;
};

/** Satu baris di halaman Riwayat Latihan (selesai maupun belum). */
export type PracticeHistoryItem = {
  sessionId: string;
  title: string;
  subject: Subject;
  difficulty: Difficulty;
  status: SessionStatus;
  totalQuestions: number;
  answeredCount: number;
  startedAt: string;
  finishedAt: string | null;
  score: number | null;
  correctCount: number | null;
  usedSeconds: number | null;
  remainingSeconds: number | null;
  paused?: boolean;
  lastOrderNumber?: number;
  violationCount?: number;
  submitReason?: SubmitReason | null;
};

/** Profil pengguna (tabel `users`, tanpa password). */
export type UserProfile = {
  id: string;
  name: string;
  username: string | null;
  role: "student" | "admin";
  className: string;
  email: string;
  phone: string | null;
  createdAt: string;
};

/** Pengaturan pribadi (tabel `user_settings`). */
export type UserSettings = {
  defaultQuestionCount: number;
  defaultDurationSeconds: number;
  reminderEnabled: boolean;
  reminderTime: string;
};
