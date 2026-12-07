import { createHash, randomInt } from "node:crypto";
import type { QuestionType } from "@/lib/tryout/types";

export type StratifiedCandidate = {
  id: string;
  questionType: QuestionType;
  kisiNumber: number | null;
  /** Timestamp (ms) terakhir kali siswa melihat soal ini, atau null jika belum pernah. */
  lastSeenMs: number | null;
};

/** Fisher–Yates dengan sumber acak kriptografis. */
export function cryptoShuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swap = randomInt(index + 1);
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

/**
 * Pilih 1 variasi acak per slot indikator `(questionType, kisiNumber)` dengan prioritas
 * soal yang belum pernah dikerjakan siswa (atau dikerjakan paling lama), lalu acak urutan
 * soal di dalam masing-masing bagian: PG acak -> Isian acak -> Esai acak.
 */
export function pickStratifiedSlots(
  candidates: readonly StratifiedCandidate[],
  count: number,
): string[] {
  if (candidates.length === 0 || count <= 0) return [];

  const slots = new Map<string, StratifiedCandidate[]>();
  for (const item of candidates) {
    const key =
      item.kisiNumber !== null ? `${item.questionType}:${item.kisiNumber}` : `${item.questionType}:${item.id}`;
    const bucket = slots.get(key);
    if (bucket) bucket.push(item);
    else slots.set(key, [item]);
  }

  const pickedByType: Record<QuestionType, string[]> = { pg: [], isian: [], esai: [] };

  for (const bucket of slots.values()) {
    const unseen = bucket.filter((item) => item.lastSeenMs === null);
    let pool: StratifiedCandidate[];
    if (unseen.length > 0) {
      pool = unseen;
    } else {
      const oldestMs = Math.min(...bucket.map((item) => item.lastSeenMs ?? 0));
      pool = bucket.filter((item) => (item.lastSeenMs ?? 0) === oldestMs);
    }
    const chosen = pool[randomInt(pool.length)];
    pickedByType[chosen.questionType].push(chosen.id);
  }

  const ordered = [
    ...cryptoShuffle(pickedByType.pg),
    ...cryptoShuffle(pickedByType.isian),
    ...cryptoShuffle(pickedByType.esai),
  ];

  return ordered.slice(0, count);
}

/**
 * Acak urutan pilihan A–D secara deterministik per `(sessionId, questionId)`.
 * Hasilnya berbeda antar siswa/sesi, tetapi 100% konsisten antara halaman ujian dan pembahasan.
 */
export function shuffleOptionsForSession<T>(
  sessionId: string,
  questionId: string,
  items: readonly T[],
): T[] {
  if (items.length <= 1) return [...items];
  const digest = createHash("sha256").update(`${sessionId}:${questionId}`).digest();
  const result = [...items];
  let offset = 0;
  for (let index = result.length - 1; index > 0; index -= 1) {
    const raw = digest.readUInt32BE(offset % (digest.length - 4));
    offset += 4;
    const swap = raw % (index + 1);
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}
