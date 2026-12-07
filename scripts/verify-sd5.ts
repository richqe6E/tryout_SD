import assert from "node:assert/strict";
import { SD5_SEM1_MODULES } from "../src/db/seed-data/sd5-sem1";
import { validateLogin, validatePassword, validateRegister } from "../src/lib/auth/validation";
import {
  pickStratifiedSlots,
  shuffleOptionsForSession,
  type StratifiedCandidate,
} from "../src/lib/tryout/randomize";
import { parseAnswerSegments, smartGradeTextAnswer } from "../src/lib/tryout/smart-grader";

const VALID_VISUALS = new Set([
  "en-price-tag",
  "en-illness-toothache",
  "en-illness-headache",
  "en-clothes-uniform",
  "en-clothes-rainy",
  "id-tabel-teman",
  "id-prosedur-cuci-tangan",
  "id-grafik-penjualan",
  "ipas-jaring-makanan",
  "ipas-magnet",
  "ipas-siklus-air",
  "mtk-pecahan-model",
  "mtk-segitiga",
  "mtk-trapesium",
  "mtk-jajargenjang",
  "mtk-keliling-gabungan",
  "mtk-luas-gabungan",
  "sr-warna-sekunder",
  "sr-pagar",
  "sr-ritme-pengulangan",
  "sr-ritme-transisi",
  "sr-bangunan",
  "sr-pemandangan",
]);

const EXPECTED_SLOTS_BY_SLUG: Record<string, number> = {
  "bahasa-inggris": 25,
  "bahasa-indonesia": 25,
  ipas: 25,
  matematika: 20,
  "pendidikan-pancasila": 25,
  "seni-rupa": 25,
};

// 1. Verifikasi integritas 6 modul & 435 soal (3 variasi unik per indikator kisi-kisi)
assert.equal(SD5_SEM1_MODULES.length, 6, "Harus ada tepat 6 modul");
let total = 0;
let pg = 0;
let isian = 0;
let esai = 0;

for (const mod of SD5_SEM1_MODULES) {
  const seenText = new Set<string>();
  const slotCounts = new Map<string, number>();

  for (const q of mod.questions) {
    total += 1;
    assert.ok(q.questionText.trim().length > 5, `Teks soal kosong di ${mod.slug} #${q.kisiNumber}`);
    assert.ok(q.explanation.trim().length > 10, `Pembahasan kosong di ${mod.slug} #${q.kisiNumber}`);
    const norm = q.questionText.trim().toLowerCase();
    assert.ok(!seenText.has(norm), `Duplikat soal di ${mod.slug}: ${q.questionText}`);
    seenText.add(norm);

    const slotKey = `${q.questionType}:${q.kisiNumber}`;
    slotCounts.set(slotKey, (slotCounts.get(slotKey) ?? 0) + 1);

    if (q.visualKey) {
      assert.ok(VALID_VISUALS.has(q.visualKey), `visualKey tidak dikenal: ${q.visualKey}`);
    }

    if (q.questionType === "pg") {
      pg += 1;
      assert.ok(q.options && q.options.length === 4, `PG harus 4 pilihan di ${mod.slug} #${q.kisiNumber}`);
      const correctCount = q.options.filter((o) => o.isCorrect).length;
      assert.equal(correctCount, 1, `PG harus tepat 1 kunci benar di ${mod.slug} #${q.kisiNumber}`);
    } else if (q.questionType === "isian") {
      isian += 1;
      assert.ok(
        (q.acceptedAnswers && q.acceptedAnswers.length > 0) || q.rubric,
        `Isian tanpa kunci di ${mod.slug} #${q.kisiNumber}`,
      );
      const sample = q.acceptedAnswers?.[0] ?? q.modelAnswer ?? "";
      const graded = smartGradeTextAnswer({
        studentText: sample,
        questionType: "isian",
        acceptedAnswers: q.acceptedAnswers,
        modelAnswer: q.modelAnswer,
        rubric: q.rubric,
      });
      assert.equal(
        graded.isCorrect,
        true,
        `Kunci isian tidak lolos Smart Grader di ${mod.slug} #${q.kisiNumber}: "${sample}" (${graded.similarityPercent}%)`,
      );
    } else {
      esai += 1;
      assert.ok(q.modelAnswer && q.rubric, `Esai tanpa rubrik di ${mod.slug} #${q.kisiNumber}`);
      const graded = smartGradeTextAnswer({
        studentText: q.modelAnswer,
        questionType: "esai",
        modelAnswer: q.modelAnswer,
        rubric: q.rubric,
      });
      assert.equal(
        graded.isCorrect,
        true,
        `Model jawaban esai tidak lolos Smart Grader di ${mod.slug} #${q.kisiNumber} (${graded.similarityPercent}%)`,
      );
    }
  }

  const expectedSlots = EXPECTED_SLOTS_BY_SLUG[mod.slug];
  assert.equal(
    slotCounts.size,
    expectedSlots,
    `Jumlah indikator unik di ${mod.slug} harus ${expectedSlots}, ditemukan ${slotCounts.size}`,
  );
  for (const [slotKey, count] of slotCounts) {
    assert.equal(
      count,
      3,
      `Slot ${slotKey} di ${mod.slug} harus punya tepat 3 variasi, ditemukan ${count}`,
    );
  }
}

assert.equal(total, 435, `Total soal harus 435, ditemukan ${total}`);
assert.equal(pg, 255, `Total PG harus 255, ditemukan ${pg}`);
assert.equal(isian, 90, `Total Isian harus 90, ditemukan ${isian}`);
assert.equal(esai, 90, `Total Esai harus 90, ditemukan ${esai}`);

// 2. Uji Stratified Anti-Repeat Picker: 3 sesi berurutan menghabiskan 3 variasi tanpa tumpang tindih
const syntheticPool: StratifiedCandidate[] = [];
for (let k = 1; k <= 25; k += 1) {
  const questionType = k <= 15 ? "pg" : k <= 20 ? "isian" : "esai";
  for (const variant of ["A", "B", "C"]) {
    syntheticPool.push({ id: `q-${k}-${variant}`, questionType, kisiNumber: k, lastSeenMs: null });
  }
}
const seenInRun = new Set<string>();
for (let sessionNo = 1; sessionNo <= 3; sessionNo += 1) {
  const picked = pickStratifiedSlots(syntheticPool, 25);
  assert.equal(picked.length, 25, `Sesi #${sessionNo} harus memilih 25 soal`);
  const byId = new Map(syntheticPool.map((item) => [item.id, item]));
  for (let i = 0; i < 15; i += 1) assert.equal(byId.get(picked[i])?.questionType, "pg");
  for (let i = 15; i < 20; i += 1) assert.equal(byId.get(picked[i])?.questionType, "isian");
  for (let i = 20; i < 25; i += 1) assert.equal(byId.get(picked[i])?.questionType, "esai");
  for (const id of picked) {
    assert.ok(!seenInRun.has(id), `Soal ${id} terulang pada sesi #${sessionNo} sebelum 3 variasi habis`);
    seenInRun.add(id);
    byId.get(id)!.lastSeenMs = sessionNo * 1000;
  }
}
assert.equal(seenInRun.size, 75, "3 sesi harus menghabiskan tepat 75 soal unik");

// 3. Uji pengacakan opsi A-D deterministik per sesi
const opts = ["opt-1", "opt-2", "opt-3", "opt-4"];
const s1a = shuffleOptionsForSession("session-alpha", "q-10", opts);
const s1b = shuffleOptionsForSession("session-alpha", "q-10", opts);
assert.deepEqual(s1a, s1b, "Urutan opsi harus deterministik untuk sesi & soal yang sama");
const uniquePerms = new Set(
  Array.from({ length: 12 }, (_, idx) =>
    shuffleOptionsForSession(`session-${idx}`, "q-10", opts).join(","),
  ),
);
assert.ok(uniquePerms.size >= 4, "Urutan opsi harus bervariasi antar sesi/siswa");

// 4. Uji Pendeteksi Cerdas Per Kata & Per Kalimat (ambang > 60%)
const siklusAirQ = SD5_SEM1_MODULES.find((m) => m.slug === "ipas")!.questions.find(
  (q) => q.kisiNumber === 24,
)!;

const goodEssay = smartGradeTextAnswer({
  studentText:
    "Pertama evaporasi yaitu air laut menguap, lalu kondesasi membentuk awan. Setelah itu presipitasi turun hujan, dan infiltrasi air meresap ke tanah.",
  questionType: "esai",
  modelAnswer: siklusAirQ.modelAnswer,
  rubric: siklusAirQ.rubric,
});
assert.ok(goodEssay.similarityPercent > 60, `Seharusnya > 60%, dapat ${goodEssay.similarityPercent}%`);
assert.equal(goodEssay.isCorrect, true);
assert.ok(goodEssay.detectedSentences >= 2);
assert.ok(goodEssay.detectedClauses >= 4);

const badEssay = smartGradeTextAnswer({
  studentText: "Air di rumah saya sangat dingin saat pagi hari.",
  questionType: "esai",
  modelAnswer: siklusAirQ.modelAnswer,
  rubric: siklusAirQ.rubric,
});
assert.ok(badEssay.similarityPercent <= 60, `Seharusnya <= 60%, dapat ${badEssay.similarityPercent}%`);
assert.equal(badEssay.isCorrect, false);

const emptyEssay = smartGradeTextAnswer({
  studentText: "   ",
  questionType: "esai",
  modelAnswer: siklusAirQ.modelAnswer,
  rubric: siklusAirQ.rubric,
});
assert.equal(emptyEssay.similarityPercent, 0);
assert.equal(emptyEssay.isCorrect, false);

// 5. Uji normalisasi angka/rupiah pada Isian Singkat & segmentasi koma/titik
const mtkIsian = SD5_SEM1_MODULES.find((m) => m.slug === "matematika")!.questions.find(
  (q) => q.kisiNumber === 11,
)!;
const shortNum = smartGradeTextAnswer({
  studentText: "Rp 43.500",
  questionType: "isian",
  acceptedAnswers: mtkIsian.acceptedAnswers,
  rubric: mtkIsian.rubric,
});
assert.equal(shortNum.isCorrect, true);

const segs = parseAnswerSegments("Harga buku Rp22.500, harga pensil Rp8.000. Totalnya Rp30.500.");
assert.equal(segs.sentences.length, 2, "Titik ribuan tidak boleh memutus kalimat");
assert.equal(segs.clauses.length, 3);

// 6. Uji validasi username & password >= 6 karakter
assert.equal(validatePassword("123456"), undefined);
assert.ok(validatePassword("12345"));
assert.deepEqual(
  validateRegister({ name: "Budi Santoso", identifier: "budi.5a", className: "Kelas 5A", password: "budi12" }),
  {},
);
assert.ok(validateLogin({ identifier: "bad user!", password: "abc" }).identifier);

console.log(
  `✓ Semua verifikasi lolos! (6 modul, ${total} soal [3x lipat]: ${pg} PG, ${isian} Isian, ${esai} Esai; Anti-Repeat Picker, Option Shuffle, Smart Grader & Auth OK)`,
);
