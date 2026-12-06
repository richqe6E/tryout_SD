import assert from "node:assert/strict";
import { SD5_SEM1_MODULES } from "../src/db/seed-data/sd5-sem1";
import { validateLogin, validatePassword, validateRegister } from "../src/lib/auth/validation";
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

// 1. Verifikasi integritas 6 modul & 145 soal
assert.equal(SD5_SEM1_MODULES.length, 6, "Harus ada tepat 6 modul");
let total = 0;
let pg = 0;
let isian = 0;
let esai = 0;

for (const mod of SD5_SEM1_MODULES) {
  const seenText = new Set<string>();
  for (const q of mod.questions) {
    total += 1;
    assert.ok(q.questionText.trim().length > 5, `Teks soal kosong di ${mod.slug} #${q.kisiNumber}`);
    assert.ok(q.explanation.trim().length > 10, `Pembahasan kosong di ${mod.slug} #${q.kisiNumber}`);
    const norm = q.questionText.trim().toLowerCase();
    assert.ok(!seenText.has(norm), `Duplikat soal di ${mod.slug}: ${q.questionText}`);
    seenText.add(norm);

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
    } else {
      esai += 1;
      assert.ok(q.modelAnswer && q.rubric, `Esai tanpa rubrik di ${mod.slug} #${q.kisiNumber}`);
    }
  }
}

assert.equal(total, 145, `Total soal harus 145, ditemukan ${total}`);
assert.equal(pg, 85, `Total PG harus 85, ditemukan ${pg}`);
assert.equal(isian, 30, `Total Isian harus 30, ditemukan ${isian}`);
assert.equal(esai, 30, `Total Esai harus 30, ditemukan ${esai}`);

// 2. Uji Pendeteksi Cerdas Per Kata & Per Kalimat (ambang > 60%)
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

// 3. Uji normalisasi angka/rupiah pada Isian Singkat & segmentasi koma/titik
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

// 4. Uji validasi username & password >= 6 karakter
assert.equal(validatePassword("123456"), undefined);
assert.ok(validatePassword("12345"));
assert.deepEqual(
  validateRegister({ name: "Budi Santoso", identifier: "budi.5a", className: "Kelas 5A", password: "budi12" }),
  {},
);
assert.ok(validateLogin({ identifier: "bad user!", password: "abc" }).identifier);

console.log(`✓ Semua verifikasi lolos! (6 modul, ${total} soal: ${pg} PG, ${isian} Isian, ${esai} Esai; Smart Grader & Auth OK)`);
