import type { SmartGradeAnalysis } from "./types";

/** Ambang batas persentase kesesuaian: di atas 60% dianggap benar. */
export const SMART_GRADE_PASS_THRESHOLD = 60;

export type RubricConcept = {
  /** Label konsep yang ditampilkan pada ringkasan pembahasan/admin. */
  label: string;
  /** Kata atau frasa sinonim yang dianggap mencakup konsep ini. */
  variants: string[];
  /** Bobot relatif konsep (default 1). */
  weight?: number;
};

export type SmartRubric = {
  /** Daftar konsep kunci (urut sesuai alur jawaban asli). */
  concepts: RubricConcept[];
  /** True bila urutan langkah/kalimat berpengaruh (siklus air, telinga, prosedur, dsb.). */
  orderMatters?: boolean;
  /** Jumlah kalimat/butir minimal yang diminta soal (mis. 3 kalimat, 4 langkah). */
  minSegments?: number;
  /** Jawaban rujukan asli untuk menghitung kemiripan frasa tambahan. */
  referenceAnswer?: string;
};

export type ParsedAnswer = {
  sentences: string[];
  clauses: string[];
  words: string[];
};

const STOPWORDS = new Set([
  "yang",
  "dan",
  "di",
  "ke",
  "dari",
  "pada",
  "untuk",
  "dengan",
  "adalah",
  "yaitu",
  "itu",
  "ini",
  "atau",
  "serta",
  "juga",
  "agar",
  "supaya",
  "karena",
  "sehingga",
  "dalam",
  "oleh",
  "saat",
  "ketika",
  "sebagai",
  "the",
  "and",
  "of",
  "to",
  "in",
  "for",
  "with",
]);

/** Normalisasi teks mentah sambil menjaga pemisah kalimat/klausa dan angka. */
export function normalizeTextBasic(raw: string): string {
  return raw
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[“”„‟]/g, '"')
    .replace(/[‘’`´]/g, "'")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Normalisasi angka/rupiah pada satu token, mis. "rp15.000,-" -> "15000". */
function normalizeToken(token: string): string {
  let clean = token.toLowerCase().replace(/^[^a-z0-9/]+|[^a-z0-9/%]+$/g, "");
  // Format rupiah seperti rp15.000 atau rp.15.000,00 -> 15000
  const rupiahMatch = clean.match(/^rp\.?(\d{1,3}(?:\.\d{3})+|\d+)(?:,00)?$/);
  if (rupiahMatch) {
    clean = rupiahMatch[1].replace(/\./g, "");
  } else if (/^\d{1,3}(?:\.\d{3})+$/.test(clean)) {
    // Angka ribuan bertitik seperti 15.000 -> 15000
    clean = clean.replace(/\./g, "");
  }
  return clean;
}

/** Tokenisasi string menjadi kata-kata berurutan yang sudah dinormalisasi. */
export function tokenizeWords(text: string): string[] {
  const normalized = normalizeTextBasic(text)
    // Pisahkan tanda panah, tanda baca selain titik/koma dalam angka dan garis miring pecahan
    .replace(/->|=>|→/g, " ")
    .replace(/(?<!\d)[.,;:!?()[\]{}"']+(?!\d)/g, " ")
    .replace(/[-–—]+/g, " ");
  return normalized
    .split(/\s+/)
    .map(normalizeToken)
    .filter((word) => word.length > 0);
}

/**
 * Pecah teks jawaban siswa secara urut menjadi kalimat (berdasarkan titik/tanda seru/tanda tanya/baris baru),
 * klausa/butir (berdasarkan koma/titik koma/penomoran/panah/konjungsi urutan), dan daftar kata berurutan.
 */
export function parseAnswerSegments(raw: string): ParsedAnswer {
  const trimmed = raw.normalize("NFKC").trim();
  if (!trimmed) return { sentences: [], clauses: [], words: [] };

  // Lindungi titik dalam angka (mis. 15.000) dan nomor urut awal baris (1. / 2.) sementara.
  const protectedText = trimmed
    .replace(/(\d)\.(\d)/g, "$1__DOT__$2")
    .replace(/(\d),(\d)/g, "$1__COMMA__$2")
    .replace(/(^|\n)\s*(\d+)\.\s+/g, "$1\n");

  const sentences = protectedText
    .split(/(?:\r?\n+|(?<=[.!?])\s+)+/)
    .map((s) => s.replace(/__DOT__/g, ".").replace(/__COMMA__/g, ",").trim())
    .filter((s) => tokenizeWords(s).length > 0);

  const clauses: string[] = [];
  for (const sentence of sentences) {
    const protectedSentence = sentence
      .replace(/(\d)\.(\d)/g, "$1__DOT__$2")
      .replace(/(\d),(\d)/g, "$1__COMMA__$2");
    const parts = protectedSentence
      .split(/(?:[,;]|->|=>|→|\b(?:lalu|kemudian|selanjutnya|setelah itu)\b)+/i)
      .map((part) => part.replace(/__DOT__/g, ".").replace(/__COMMA__/g, ",").trim())
      .filter((part) => tokenizeWords(part).length > 0);
    if (parts.length > 0) clauses.push(...parts);
    else clauses.push(sentence);
  }

  const words = tokenizeWords(trimmed);
  return { sentences, clauses, words };
}

/** Jarak Levenshtein untuk toleransi salah ketik ringan anak SD. */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j += 1) prev[j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j];
  }
  return prev[b.length];
}

/** Kemiripan 2 kata (0..1), mendukung stem sederhana & toleransi salah ketik ringan. */
function wordMatchScore(studentWord: string, targetWord: string): number {
  if (!studentWord || !targetWord) return 0;
  if (studentWord === targetWord) return 1;

  // Angka harus persis sama agar 12 tidak cocok dengan 13.
  if (/^\d+(?:\/\d+)?$/.test(targetWord) || /^\d+(?:\/\d+)?$/.test(studentWord)) {
    return studentWord === targetWord ? 1 : 0;
  }

  // Stem/imbuhan sederhana (min 4 huruf), mis. "menguap" ~ "uap", "membias" ~ "bias"
  if (
    targetWord.length >= 4 &&
    studentWord.length >= 4 &&
    (studentWord.includes(targetWord) || targetWord.includes(studentWord))
  ) {
    const ratio = Math.min(studentWord.length, targetWord.length) / Math.max(studentWord.length, targetWord.length);
    if (ratio >= 0.55) return 0.94;
  }

  const maxLen = Math.max(studentWord.length, targetWord.length);
  const dist = levenshtein(studentWord, targetWord);
  if (maxLen >= 8 && dist <= 2) return 0.88;
  if (maxLen >= 4 && dist <= 1) return 0.9;
  return 0;
}

/** Cari kecocokan terbaik satu varian frasa di daftar kata siswa, beserta posisi kemunculan pertamanya. */
function matchVariantInWords(
  studentWords: string[],
  variant: string,
): { score: number; position: number } {
  const rawTokens = tokenizeWords(variant);
  if (rawTokens.length === 0 || studentWords.length === 0) return { score: 0, position: -1 };

  // Untuk frasa >= 3 kata, fokus pada kata bermakna jika ada; untuk frasa pendek pertahankan semua kata.
  const meaningful = rawTokens.filter((w) => !STOPWORDS.has(w));
  const targetTokens = rawTokens.length >= 3 && meaningful.length >= 2 ? meaningful : rawTokens;

  // Cek jendela berurutan terlebih dahulu (memberi skor penuh jika kata kunci muncul berdekatan & urut).
  if (targetTokens.length === 1) {
    let bestScore = 0;
    let bestPos = -1;
    for (let i = 0; i < studentWords.length; i += 1) {
      const s = wordMatchScore(studentWords[i], targetTokens[0]);
      if (s > bestScore) {
        bestScore = s;
        bestPos = i;
        if (s === 1) break;
      }
    }
    return { score: bestScore, position: bestPos };
  }

  // Multi-kata: cari pasangan terbaik setiap kata target dengan menjaga urutan kemunculan.
  let matchedSum = 0;
  let firstPos = -1;
  let lastPos = -1;
  let inOrderHits = 0;

  for (const target of targetTokens) {
    let bestWordScore = 0;
    let bestIndex = -1;
    for (let i = 0; i < studentWords.length; i += 1) {
      const s = wordMatchScore(studentWords[i], target);
      if (s > bestWordScore) {
        bestWordScore = s;
        bestIndex = i;
      }
    }
    if (bestWordScore > 0) {
      matchedSum += bestWordScore;
      if (firstPos === -1) firstPos = bestIndex;
      if (lastPos === -1 || bestIndex >= lastPos) inOrderHits += 1;
      lastPos = Math.max(lastPos, bestIndex);
    }
  }

  const coverage = matchedSum / targetTokens.length;
  const orderBonus = inOrderHits / targetTokens.length;
  // Syarat minimal separuh kata frasa cocok agar tidak salah klaim.
  if (coverage < 0.5) return { score: 0, position: -1 };
  const combined = coverage * 0.85 + orderBonus * 0.15;
  return { score: Math.min(1, combined), position: firstPos };
}

/** Hitung rasio pasangan berurutan (0..100) dari posisi kemunculan konsep yang cocok. */
function computeOrderScore(positions: number[]): number {
  if (positions.length <= 1) return positions.length === 1 ? 100 : 0;
  let totalPairs = 0;
  let orderedPairs = 0;
  for (let i = 0; i < positions.length; i += 1) {
    for (let j = i + 1; j < positions.length; j += 1) {
      totalPairs += 1;
      if (positions[i] <= positions[j]) orderedPairs += 1;
    }
  }
  return totalPairs > 0 ? Math.round((orderedPairs / totalPairs) * 100) : 100;
}

/** Kemiripan kata bermakna terhadap jawaban rujukan asli (0..100). */
function computeReferenceOverlap(studentWords: string[], referenceAnswer?: string): number {
  if (!referenceAnswer) return 0;
  const refTokens = tokenizeWords(referenceAnswer).filter((w) => !STOPWORDS.has(w) || w.length <= 3);
  if (refTokens.length === 0 || studentWords.length === 0) return 0;
  let hits = 0;
  for (const refWord of refTokens) {
    let best = 0;
    for (const sWord of studentWords) {
      const s = wordMatchScore(sWord, refWord);
      if (s > best) best = s;
      if (best === 1) break;
    }
    hits += best;
  }
  return Math.round((hits / refTokens.length) * 100);
}

/**
 * Nilai jawaban teks (Isian Singkat atau Esai/Uraian) dengan Pendeteksi Cerdas:
 * - Memecah jawaban per kalimat (titik/tanda tanya/tanda seru/baris baru), per klausa (koma/panah/urutan),
 *   dan per kata secara berurutan.
 * - Mengembalikan persentase kesesuaian 0–100%.
 * - Jika > 60% dianggap BENAR (`isCorrect = true`), selain itu dianggap BELUM SESUAI (`isCorrect = false`).
 */
export function smartGradeTextAnswer(input: {
  studentText: string;
  questionType: "isian" | "esai";
  acceptedAnswers?: string[] | null;
  modelAnswer?: string | null;
  rubric?: SmartRubric | null;
}): SmartGradeAnalysis {
  const raw = input.studentText?.trim() ?? "";
  const parsed = parseAnswerSegments(raw);

  if (parsed.words.length === 0) {
    return {
      similarityPercent: 0,
      isCorrect: false,
      conceptScore: 0,
      orderScore: 0,
      structureScore: 0,
      detectedSentences: 0,
      detectedClauses: 0,
      matchedConcepts: [],
      missingConcepts: input.rubric?.concepts.map((c) => c.label) ?? [],
    };
  }

  // 1. Evaluasi langsung untuk Isian Singkat terhadap daftar `acceptedAnswers`.
  let directShortAnswerScore = 0;
  if (input.acceptedAnswers && input.acceptedAnswers.length > 0) {
    const normalizedStudent = parsed.words.join(" ");
    for (const candidate of input.acceptedAnswers) {
      const candidateWords = tokenizeWords(candidate);
      const normalizedCandidate = candidateWords.join(" ");
      if (!normalizedCandidate) continue;
      if (normalizedStudent === normalizedCandidate) {
        directShortAnswerScore = 100;
        break;
      }
      const match = matchVariantInWords(parsed.words, candidate);
      const lengthRatio =
        Math.min(parsed.words.length, candidateWords.length) /
        Math.max(parsed.words.length, candidateWords.length);
      // Toleransi anak SD menjawab kalimat lengkap pada isian singkat (mis. "jawabannya adalah panas").
      const score = Math.round(match.score * (0.78 + 0.22 * lengthRatio) * 100);
      if (score > directShortAnswerScore) directShortAnswerScore = score;
    }
  }

  // 2. Evaluasi berbasis Rubrik Konsep + Urutan + Struktur Kalimat/Koma/Titik.
  const rubric = input.rubric;
  let conceptScore = directShortAnswerScore;
  let orderScore = directShortAnswerScore > 0 ? 100 : 0;
  let structureScore = directShortAnswerScore;
  const matchedConcepts: string[] = [];
  const missingConcepts: string[] = [];

  if (rubric && rubric.concepts.length > 0) {
    let totalWeight = 0;
    let earnedWeight = 0;
    const matchedPositions: number[] = [];

    for (const concept of rubric.concepts) {
      const weight = concept.weight ?? 1;
      totalWeight += weight;
      let bestScore = 0;
      let bestPos = -1;

      for (const variant of concept.variants) {
        const res = matchVariantInWords(parsed.words, variant);
        if (res.score > bestScore) {
          bestScore = res.score;
          bestPos = res.position;
        }
      }

      if (bestScore >= 0.65) {
        earnedWeight += weight * bestScore;
        matchedConcepts.push(concept.label);
        if (bestPos >= 0) matchedPositions.push(bestPos);
      } else {
        missingConcepts.push(concept.label);
      }
    }

    conceptScore = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;
    orderScore = computeOrderScore(matchedPositions);

    const refOverlap = computeReferenceOverlap(parsed.words, rubric.referenceAnswer ?? input.modelAnswer ?? undefined);
    const segmentCount = Math.max(parsed.sentences.length, parsed.clauses.length);
    if (rubric.minSegments && rubric.minSegments > 1) {
      const segmentRatio = Math.min(1, segmentCount / rubric.minSegments);
      // Gabungkan kelengkapan jumlah kalimat/butir + cakupan makna supaya tidak lulus hanya dengan titik/koma kosong.
      structureScore = Math.round(segmentRatio * 60 + Math.min(100, Math.max(refOverlap, conceptScore)) * 0.4);
    } else {
      structureScore = Math.max(refOverlap, conceptScore);
    }

    let rubricTotal: number;
    if (rubric.orderMatters) {
      rubricTotal = Math.round(conceptScore * 0.65 + orderScore * 0.2 + structureScore * 0.15);
    } else {
      rubricTotal = Math.round(conceptScore * 0.75 + orderScore * 0.1 + structureScore * 0.15);
    }

    // Pengaman: bila tidak ada satu pun konsep inti yang tercakup, batasi persentase di bawah ambang.
    if (matchedConcepts.length === 0) {
      rubricTotal = Math.min(rubricTotal, 25);
    }

    const similarityPercent = Math.min(100, Math.max(rubricTotal, directShortAnswerScore));
    return {
      similarityPercent,
      isCorrect: similarityPercent > SMART_GRADE_PASS_THRESHOLD,
      conceptScore,
      orderScore,
      structureScore,
      detectedSentences: parsed.sentences.length,
      detectedClauses: parsed.clauses.length,
      matchedConcepts,
      missingConcepts,
    };
  }

  // Fallback jika soal tidak punya rubric JSON tetapi punya modelAnswer / acceptedAnswers.
  const refOverlap = computeReferenceOverlap(parsed.words, input.modelAnswer ?? undefined);
  const similarityPercent = Math.min(100, Math.max(directShortAnswerScore, refOverlap));
  return {
    similarityPercent,
    isCorrect: similarityPercent > SMART_GRADE_PASS_THRESHOLD,
    conceptScore: similarityPercent,
    orderScore: 100,
    structureScore: similarityPercent,
    detectedSentences: parsed.sentences.length,
    detectedClauses: parsed.clauses.length,
    matchedConcepts: similarityPercent > SMART_GRADE_PASS_THRESHOLD ? ["Sesuai kunci jawaban"] : [],
    missingConcepts: similarityPercent > SMART_GRADE_PASS_THRESHOLD ? [] : ["Belum mencakup kata kunci utama"],
  };
}

export function parseRubricJson(raw: string | null | undefined): SmartRubric | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SmartRubric;
  } catch {
    return null;
  }
}
