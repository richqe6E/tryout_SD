import type { SeedQuestionItem } from "./types";

export const MATEMATIKA_EXTRA_QUESTIONS: SeedQuestionItem[] = [
  // === PILIHAN GANDA — VARIASI B & C (kisiNumber 1–10, total 20 soal) ===

  // Kisi 1 — Bab 1: Komposisi bilangan
  {
    kisiNumber: 1,
    questionType: "pg",
    bab: "Bab 1: Komposisi bilangan",
    indicator: "Peserta didik dapat menyusun (komposisi) bilangan cacah dari kumpulan nilai uang.",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Di dalam dompet Bima terdapat 4 lembar uang Rp10.000, 3 lembar uang Rp5.000, 6 lembar uang Rp2.000, dan 3 koin Rp500. Jumlah seluruh uang Bima adalah ...",
    options: [
      { text: "Rp66.500", explanation: "Periksa lagi hasil 6 × Rp2.000 = Rp12.000." },
      { text: "Rp67.000", explanation: "Belum ditambahkan 3 koin Rp500 (Rp1.500)." },
      { text: "Rp68.500", isCorrect: true, explanation: "40.000 + 15.000 + 12.000 + 1.500 = Rp68.500." },
      { text: "Rp73.500", explanation: "3 × Rp5.000 adalah Rp15.000, bukan Rp20.000." },
    ],
    explanation:
      "Komposisi nilai uang: (4 × 10.000) + (3 × 5.000) + (6 × 2.000) + (3 × 500) = 40.000 + 15.000 + 12.000 + 1.500 = Rp68.500.",
  },
  {
    kisiNumber: 1,
    questionType: "pg",
    bab: "Bab 1: Komposisi bilangan",
    indicator: "Peserta didik dapat menyusun (komposisi) bilangan cacah dari kumpulan nilai uang.",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Nabila membuka celengannya dan menemukan 1 lembar uang Rp50.000, 1 lembar uang Rp20.000, 2 lembar uang Rp10.000, 3 lembar uang Rp1.000, dan 4 koin Rp200. Jumlah seluruh uang Nabila adalah ...",
    options: [
      { text: "Rp83.800", explanation: "Ada 2 lembar uang Rp10.000 (= Rp20.000), bukan 1 lembar." },
      { text: "Rp93.200", explanation: "4 koin Rp200 bernilai Rp800, bukan Rp200." },
      { text: "Rp93.800", isCorrect: true, explanation: "50.000 + 20.000 + 20.000 + 3.000 + 800 = Rp93.800." },
      { text: "Rp94.800", explanation: "3 × Rp1.000 = Rp3.000, bukan Rp4.000." },
    ],
    explanation:
      "Komposisi nilai uang: 50.000 + 20.000 + (2 × 10.000) + (3 × 1.000) + (4 × 200) = 50.000 + 20.000 + 20.000 + 3.000 + 800 = Rp93.800.",
  },

  // Kisi 2 — Bab 1: Operasi hitung
  {
    kisiNumber: 2,
    questionType: "pg",
    bab: "Bab 1: Operasi hitung",
    indicator: "Peserta didik dapat menyelesaikan masalah penjumlahan dan pengurangan bilangan cacah sampai 100.000.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Koperasi sekolah mula-mula memiliki kas sebesar Rp58.750. Pada hari Senin, koperasi memperoleh tambahan hasil penjualan sebesar Rp34.500. Keesokan harinya, koperasi membeli stok buku tulis seharga Rp46.800. Sisa kas koperasi sekolah sekarang adalah ...",
    options: [
      { text: "Rp45.450", explanation: "Periksa pengurangan ribuan: 92 − 46 = 46, bukan 45." },
      { text: "Rp46.450", isCorrect: true, explanation: "58.750 + 34.500 = 93.250; lalu 93.250 − 46.800 = Rp46.450." },
      { text: "Rp46.550", explanation: "1.250 − 800 = 450, bukan 550." },
      { text: "Rp47.450", explanation: "Lupa meminjam 1 ribuan saat menghitung 250 − 800." },
    ],
    explanation:
      "Kas setelah penjualan: Rp58.750 + Rp34.500 = Rp93.250. Setelah membeli stok buku: Rp93.250 − Rp46.800 = Rp46.450.",
  },
  {
    kisiNumber: 2,
    questionType: "pg",
    bab: "Bab 1: Operasi hitung",
    indicator: "Peserta didik dapat menyelesaikan masalah penjumlahan dan pengurangan bilangan cacah sampai 100.000.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Pak Hadi memiliki 72.400 ekor bibit ikan lele di kolamnya. Ia menjual sebanyak 28.650 ekor kepada petani lain, kemudian membeli lagi 19.850 ekor bibit baru. Banyak bibit ikan lele Pak Hadi sekarang adalah ...",
    options: [
      { text: "62.600 ekor", explanation: "Periksa penyimpanan saat menjumlahkan 750 + 850 = 1.600." },
      { text: "63.500 ekor", explanation: "750 + 850 = 1.600, bukan 1.500." },
      { text: "63.600 ekor", isCorrect: true, explanation: "72.400 − 28.650 = 43.750; lalu 43.750 + 19.850 = 63.600 ekor." },
      { text: "64.600 ekor", explanation: "43.000 + 19.000 + 1.600 = 63.600, bukan 64.600." },
    ],
    explanation:
      "Sisa setelah dijual: 72.400 − 28.650 = 43.750 ekor. Setelah membeli lagi: 43.750 + 19.850 = 63.600 ekor.",
  },

  // Kisi 3 — Bab 2: KPK
  {
    kisiNumber: 3,
    questionType: "pg",
    bab: "Bab 2: KPK",
    indicator: "Peserta didik dapat menyelesaikan masalah kontekstual yang berkaitan dengan KPK (jadwal kegiatan berulang).",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Di sebuah taman kota, lampu hias merah menyala setiap 6 detik sekali dan lampu hias biru menyala setiap 8 detik sekali. Jika kedua lampu menyala bersamaan pada pukul 18.00.10, pada pukul berapa keduanya menyala bersamaan lagi untuk berikutnya?",
    options: [
      { text: "18.00.24", explanation: "Selisih 14 detik bukan kelipatan 6 maupun 8." },
      { text: "18.00.34", isCorrect: true, explanation: "KPK(6, 8) = 24 detik, sehingga 18.00.10 + 24 detik = 18.00.34." },
      { text: "18.00.38", explanation: "28 detik bukan kelipatan 6 maupun 8." },
      { text: "18.00.58", explanation: "48 detik memang kelipatan persekutuan, tetapi bukan kelipatan persekutuan terkecil (KPK = 24)." },
    ],
    explanation:
      "Faktorisasi prima: 6 = 2 × 3 dan 8 = 2³. Maka KPK(6, 8) = 2³ × 3 = 24 detik. Keduanya menyala bersamaan lagi pada 18.00.10 + 24 detik = 18.00.34.",
  },
  {
    kisiNumber: 3,
    questionType: "pg",
    bab: "Bab 2: KPK",
    indicator: "Peserta didik dapat menyelesaikan masalah kontekstual yang berkaitan dengan KPK (jadwal kegiatan berulang).",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Bu Sinta berbelanja ke pasar setiap 6 hari sekali, sedangkan Bu Dewi berbelanja ke pasar setiap 9 hari sekali. Jika keduanya bertemu di pasar pada tanggal 7 Oktober, pada tanggal berapa mereka akan bertemu lagi di pasar?",
    options: [
      { text: "22 Oktober", explanation: "15 hari bukan kelipatan 6 maupun 9." },
      { text: "24 Oktober", explanation: "7 + 18 = 25, bukan 24." },
      { text: "25 Oktober", isCorrect: true, explanation: "KPK(6, 9) = 18 hari; 7 Oktober + 18 hari = 25 Oktober." },
      { text: "31 Oktober", explanation: "24 hari adalah kelipatan 6, tetapi bukan kelipatan 9." },
    ],
    explanation:
      "Kelipatan 6: 6, 12, 18, ... dan kelipatan 9: 9, 18, 27, ... KPK dari 6 dan 9 adalah 18. Maka mereka bertemu lagi pada 7 Oktober + 18 hari = 25 Oktober.",
  },

  // Kisi 4 — Bab 2: Faktorisasi prima
  {
    kisiNumber: 4,
    questionType: "pg",
    bab: "Bab 2: Faktorisasi prima",
    indicator: "Peserta didik dapat menyatakan suatu bilangan sebagai hasil kali faktor-faktor prima.",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText: "Faktorisasi prima dari bilangan 90 adalah ...",
    options: [
      { text: "2² × 3 × 5", explanation: "2² × 3 × 5 = 4 × 3 × 5 = 60." },
      { text: "2 × 3² × 5", isCorrect: true, explanation: "2 × 3² × 5 = 2 × 9 × 5 = 90." },
      { text: "2 × 3 × 5²", explanation: "2 × 3 × 5² = 2 × 3 × 25 = 150." },
      { text: "2 × 5 × 9", explanation: "Bilangan 9 bukan bilangan prima karena masih bisa dibagi 3." },
    ],
    explanation:
      "Dengan pohon faktor: 90 = 2 × 45 = 2 × 3 × 15 = 2 × 3 × 3 × 5 = 2 × 3² × 5.",
  },
  {
    kisiNumber: 4,
    questionType: "pg",
    bab: "Bab 2: Faktorisasi prima",
    indicator: "Peserta didik dapat menyatakan suatu bilangan sebagai hasil kali faktor-faktor prima.",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText: "Bentuk faktorisasi prima yang tepat untuk bilangan 84 adalah ...",
    options: [
      { text: "2² × 3 × 7", isCorrect: true, explanation: "2² × 3 × 7 = 4 × 3 × 7 = 84." },
      { text: "2³ × 3 × 7", explanation: "2³ × 3 × 7 = 8 × 3 × 7 = 168." },
      { text: "2² × 3² × 7", explanation: "2² × 3² × 7 = 4 × 9 × 7 = 252." },
      { text: "4 × 3 × 7", explanation: "Bilangan 4 bukan bilangan prima." },
    ],
    explanation:
      "Dengan pohon faktor: 84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7 = 2² × 3 × 7.",
  },

  // Kisi 5 — Bab 3: Membandingkan dan mengurutkan pecahan
  {
    kisiNumber: 5,
    questionType: "pg",
    bab: "Bab 3: Membandingkan dan mengurutkan pecahan",
    indicator: "Peserta didik dapat mengurutkan pecahan berpenyebut berbeda dari yang terbesar ke yang terkecil.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText: "Urutan pecahan 3/5, 7/10, 1/2, dan 4/5 dari yang TERBESAR ke yang TERKECIL adalah ...",
    options: [
      { text: "7/10, 4/5, 3/5, 1/2", explanation: "4/5 (8/10) lebih besar daripada 7/10." },
      { text: "4/5, 3/5, 7/10, 1/2", explanation: "7/10 lebih besar daripada 3/5 (6/10)." },
      { text: "4/5, 7/10, 3/5, 1/2", isCorrect: true, explanation: "Dengan penyebut 10: 8/10, 7/10, 6/10, 5/10." },
      { text: "1/2, 3/5, 7/10, 4/5", explanation: "Ini urutan dari terkecil ke terbesar." },
    ],
    explanation:
      "Samakan penyebut ke KPK(5, 10, 2) = 10: 4/5 = 8/10, 7/10 = 7/10, 3/5 = 6/10, dan 1/2 = 5/10. Urutan terbesar ke terkecil adalah 4/5, 7/10, 3/5, 1/2.",
  },
  {
    kisiNumber: 5,
    questionType: "pg",
    bab: "Bab 3: Membandingkan dan mengurutkan pecahan",
    indicator: "Peserta didik dapat mengurutkan pecahan berpenyebut berbeda dari yang terbesar ke yang terkecil.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Empat potong pita memiliki panjang masing-masing 5/8 m, 3/4 m, 1/2 m, dan 7/8 m. Urutan panjang pita dari yang TERPANJANG ke yang TERPENDEK adalah ...",
    options: [
      { text: "7/8 m, 3/4 m, 5/8 m, 1/2 m", isCorrect: true, explanation: "Dengan penyebut 8: 7/8, 6/8, 5/8, 4/8." },
      { text: "7/8 m, 5/8 m, 3/4 m, 1/2 m", explanation: "3/4 (6/8) lebih panjang daripada 5/8." },
      { text: "3/4 m, 7/8 m, 5/8 m, 1/2 m", explanation: "7/8 lebih panjang daripada 3/4 (6/8)." },
      { text: "1/2 m, 5/8 m, 3/4 m, 7/8 m", explanation: "Ini urutan dari terpendek ke terpanjang." },
    ],
    explanation:
      "Samakan penyebut ke 8: 7/8 = 7/8, 3/4 = 6/8, 5/8 = 5/8, dan 1/2 = 4/8. Maka urutan terpanjang ke terpendek adalah 7/8 m, 3/4 m, 5/8 m, 1/2 m.",
  },

  // Kisi 6 — Bab 3: Penjumlahan pecahan
  {
    kisiNumber: 6,
    questionType: "pg",
    bab: "Bab 3: Penjumlahan pecahan",
    indicator: "Peserta didik dapat menjumlahkan pecahan dengan bantuan model gambar.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "MODEL BATANG PECAHAN — Batang pertama dibagi 4 bagian sama besar dan 1 bagian diarsir (mewakili 1/4). Batang kedua berukuran sama, dibagi 8 bagian sama besar dan 3 bagian diarsir (mewakili 3/8).",
    questionText:
      "Berdasarkan model batang pecahan di atas, hasil penjumlahan 1/4 + 3/8 dalam bentuk paling sederhana adalah ...",
    options: [
      { text: "4/12", explanation: "Penjumlahan pecahan tidak boleh langsung menjumlahkan pembilang dengan pembilang dan penyebut dengan penyebut." },
      { text: "1/2", explanation: "1/2 sama dengan 4/8, sedangkan 2/8 + 3/8 = 5/8." },
      { text: "5/8", isCorrect: true, explanation: "1/4 = 2/8, sehingga 2/8 + 3/8 = 5/8." },
      { text: "3/4", explanation: "3/4 sama dengan 6/8, terlalu besar 1/8." },
    ],
    explanation:
      "Pada model batang, 1/4 setara dengan 2/8. Maka 1/4 + 3/8 = 2/8 + 3/8 = 5/8 (sudah dalam bentuk paling sederhana).",
  },
  {
    kisiNumber: 6,
    questionType: "pg",
    bab: "Bab 3: Penjumlahan pecahan",
    indicator: "Peserta didik dapat menjumlahkan pecahan dengan bantuan model gambar.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "MODEL LINGKARAN PECAHAN — Lingkaran pertama dibagi 5 juring sama besar dengan 2 juring diwarnai biru (mewakili 2/5). Lingkaran kedua berukuran sama, dibagi 10 juring sama besar dengan 3 juring diwarnai biru (mewakili 3/10).",
    questionText:
      "Berdasarkan model lingkaran pecahan di atas, hasil penjumlahan 2/5 + 3/10 adalah ...",
    options: [
      { text: "5/15", explanation: "Penyebut harus disamakan terlebih dahulu, bukan dijumlahkan." },
      { text: "1/2", explanation: "1/2 = 5/10, padahal 4/10 + 3/10 = 7/10." },
      { text: "7/10", isCorrect: true, explanation: "2/5 = 4/10, sehingga 4/10 + 3/10 = 7/10." },
      { text: "9/10", explanation: "2/5 senilai dengan 4/10, bukan 6/10." },
    ],
    explanation:
      "Ubah 2/5 menjadi pecahan berpenyebut 10: 2/5 = 4/10. Lalu jumlahkan: 4/10 + 3/10 = 7/10.",
  },

  // Kisi 7 — Bab 4: Keliling persegi panjang
  {
    kisiNumber: 7,
    questionType: "pg",
    bab: "Bab 4: Keliling persegi panjang",
    indicator: "Peserta didik dapat menentukan keliling persegi panjang dalam konteks sehari-hari.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Sebuah lapangan futsal berbentuk persegi panjang memiliki panjang 26 meter dan lebar 16 meter. Di sekeliling tepi lapangan akan dicat garis putih. Panjang seluruh garis tepi lapangan tersebut adalah ...",
    options: [
      { text: "42 meter", explanation: "42 meter baru setengah keliling (26 + 16)." },
      { text: "68 meter", explanation: "Cek kembali: 2 × (26 + 16) = 2 × 42 = 84 meter." },
      { text: "84 meter", isCorrect: true, explanation: "Keliling persegi panjang = 2 × (26 + 16) = 2 × 42 = 84 meter." },
      { text: "416 meter", explanation: "416 m² adalah luas lapangan (26 × 16), bukan keliling." },
    ],
    explanation:
      "Keliling persegi panjang = 2 × (panjang + lebar) = 2 × (26 + 16) = 2 × 42 = 84 meter.",
  },
  {
    kisiNumber: 7,
    questionType: "pg",
    bab: "Bab 4: Keliling persegi panjang",
    indicator: "Peserta didik dapat menentukan keliling persegi panjang dalam konteks sehari-hari.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Ibu akan menjahit renda di sekeliling taplak meja berbentuk persegi panjang yang panjangnya 145 cm dan lebarnya 85 cm. Panjang minimal renda yang dibutuhkan Ibu adalah ...",
    options: [
      { text: "230 cm", explanation: "230 cm baru panjang + lebar (belum dikali 2)." },
      { text: "375 cm", explanation: "Baru menghitung 2 sisi panjang + 1 sisi lebar." },
      { text: "460 cm", isCorrect: true, explanation: "Keliling = 2 × (145 + 85) = 2 × 230 = 460 cm." },
      { text: "480 cm", explanation: "145 + 85 = 230, lalu 2 × 230 = 460, bukan 480." },
    ],
    explanation:
      "Panjang renda sama dengan keliling taplak meja: K = 2 × (145 + 85) = 2 × 230 = 460 cm.",
  },

  // Kisi 8 — Bab 4: Keliling persegi
  {
    kisiNumber: 8,
    questionType: "pg",
    bab: "Bab 4: Keliling persegi",
    indicator: "Peserta didik dapat menentukan panjang sisi persegi jika kelilingnya diketahui.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Sebuah ubin keramik berbentuk persegi memiliki keliling 120 cm. Panjang setiap sisi ubin keramik tersebut adalah ...",
    options: [
      { text: "25 cm", explanation: "4 × 25 = 100 cm, bukan 120 cm." },
      { text: "30 cm", isCorrect: true, explanation: "Sisi persegi = Keliling ÷ 4 = 120 ÷ 4 = 30 cm." },
      { text: "40 cm", explanation: "Persegi memiliki 4 sisi sama panjang, bukan 3 sisi." },
      { text: "60 cm", explanation: "Keliling dibagi 4, bukan dibagi 2." },
    ],
    explanation:
      "Karena persegi memiliki 4 sisi sama panjang (K = 4 × s), maka s = 120 ÷ 4 = 30 cm.",
  },
  {
    kisiNumber: 8,
    questionType: "pg",
    bab: "Bab 4: Keliling persegi",
    indicator: "Peserta didik dapat menentukan panjang sisi persegi jika kelilingnya diketahui.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Pak RT memagari sebidang kebun cabai berbentuk persegi menggunakan kawat sepanjang 76 meter tepat satu putaran penuh. Panjang sisi kebun cabai tersebut adalah ...",
    options: [
      { text: "18 meter", explanation: "4 × 18 = 72 meter." },
      { text: "19 meter", isCorrect: true, explanation: "Sisi persegi = 76 ÷ 4 = 19 meter." },
      { text: "21 meter", explanation: "4 × 21 = 84 meter." },
      { text: "38 meter", explanation: "76 harus dibagi 4, bukan dibagi 2." },
    ],
    explanation:
      "Panjang kawat satu putaran adalah keliling persegi (76 m). Panjang sisinya = 76 ÷ 4 = 19 meter.",
  },

  // Kisi 9 — Bab 5: Luas segitiga
  {
    kisiNumber: 9,
    questionType: "pg",
    bab: "Bab 5: Luas segitiga",
    indicator: "Peserta didik dapat menentukan luas daerah segitiga dari gambar.",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText:
      "DATA BANGUN SEGITIGA — Sebuah bendera hias berbentuk segitiga memiliki panjang alas 18 cm dan tinggi 12 cm.",
    questionText: "Berdasarkan data bangun datar di atas, luas daerah bendera segitiga tersebut adalah ...",
    options: [
      { text: "30 cm²", explanation: "30 adalah hasil penjumlahan 18 + 12." },
      { text: "96 cm²", explanation: "Periksa perkalian 9 × 12 = 108." },
      { text: "108 cm²", isCorrect: true, explanation: "Luas segitiga = 1/2 × 18 × 12 = 9 × 12 = 108 cm²." },
      { text: "216 cm²", explanation: "Lupa dikalikan 1/2 (18 × 12 = 216)." },
    ],
    explanation:
      "Rumus luas segitiga = 1/2 × alas × tinggi = 1/2 × 18 cm × 12 cm = 9 × 12 = 108 cm².",
  },
  {
    kisiNumber: 9,
    questionType: "pg",
    bab: "Bab 5: Luas segitiga",
    indicator: "Peserta didik dapat menentukan luas daerah segitiga dari gambar.",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText:
      "DATA BANGUN SEGITIGA — Bagian atap depan rumah mainan berbentuk segitiga sama kaki dengan panjang alas 22 cm dan tinggi 15 cm.",
    questionText: "Berdasarkan data bangun datar di atas, luas daerah segitiga atap rumah mainan tersebut adalah ...",
    options: [
      { text: "37 cm²", explanation: "37 adalah hasil penjumlahan 22 + 15." },
      { text: "155 cm²", explanation: "Periksa perkalian 11 × 15 = 165." },
      { text: "165 cm²", isCorrect: true, explanation: "Luas segitiga = 1/2 × 22 × 15 = 11 × 15 = 165 cm²." },
      { text: "330 cm²", explanation: "Lupa dibagi 2 (22 × 15 = 330)." },
    ],
    explanation:
      "Luas segitiga = 1/2 × alas × tinggi = 1/2 × 22 cm × 15 cm = 11 × 15 = 165 cm².",
  },

  // Kisi 10 — Bab 5: Luas trapesium
  {
    kisiNumber: 10,
    questionType: "pg",
    bab: "Bab 5: Luas trapesium",
    indicator: "Peserta didik dapat menentukan luas daerah trapesium dari gambar.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "DATA BANGUN TRAPESIUM — Sebuah papan nama berbentuk trapesium memiliki panjang sisi atas 12 cm, panjang sisi bawah 20 cm, dan tinggi 9 cm.",
    questionText: "Berdasarkan data bangun trapesium di atas, luas daerah papan nama tersebut adalah ...",
    options: [
      { text: "108 cm²", explanation: "12 × 9 = 108; belum menggunakan jumlah kedua sisi sejajar." },
      { text: "144 cm²", isCorrect: true, explanation: "Luas = 1/2 × (12 + 20) × 9 = 1/2 × 32 × 9 = 16 × 9 = 144 cm²." },
      { text: "180 cm²", explanation: "20 × 9 = 180, bukan rumus luas trapesium." },
      { text: "288 cm²", explanation: "Lupa dikalikan 1/2 pada rumus luas trapesium." },
    ],
    explanation:
      "Luas trapesium = 1/2 × (jumlah sisi sejajar) × tinggi = 1/2 × (12 + 20) × 9 = 16 × 9 = 144 cm².",
  },
  {
    kisiNumber: 10,
    questionType: "pg",
    bab: "Bab 5: Luas trapesium",
    indicator: "Peserta didik dapat menentukan luas daerah trapesium dari gambar.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "DATA BANGUN TRAPESIUM — Sepetak kebun sayur berbentuk trapesium memiliki dua sisi sejajar sepanjang 14 m dan 22 m, dengan tinggi (jarak tegak lurus antara kedua sisi sejajar) sebesar 10 m.",
    questionText: "Berdasarkan data bangun trapesium di atas, luas daerah kebun sayur tersebut adalah ...",
    options: [
      { text: "140 m²", explanation: "14 × 10 = 140; belum menjumlahkan kedua sisi sejajar lalu dibagi 2." },
      { text: "180 m²", isCorrect: true, explanation: "Luas = 1/2 × (14 + 22) × 10 = 1/2 × 36 × 10 = 18 × 10 = 180 m²." },
      { text: "220 m²", explanation: "22 × 10 = 220, bukan luas trapesium." },
      { text: "360 m²", explanation: "Lupa dikalikan 1/2." },
    ],
    explanation:
      "Luas trapesium = 1/2 × (14 + 22) × 10 = 1/2 × 36 × 10 = 18 × 10 = 180 m².",
  },

  // === ISIAN SINGKAT — VARIASI B & C (kisiNumber 11–15, total 10 soal) ===

  // Kisi 11 — Bab 1: Operasi hitung
  {
    kisiNumber: 11,
    questionType: "isian",
    bab: "Bab 1: Operasi hitung",
    indicator: "Peserta didik dapat menghitung hasil operasi penjumlahan dan pengurangan secara berurutan.",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText: "Hitunglah hasil operasi bilangan cacah berikut secara berurutan: 46.800 + 35.450 − 27.650 = ...",
    acceptedAnswers: ["54600", "54.600"],
    modelAnswer: "54.600",
    rubric: {
      concepts: [{ label: "Hasil 54.600", variants: ["54600", "54.600"] }],
      referenceAnswer: "54.600",
    },
    explanation:
      "Kerjakan dari kiri ke kanan: 46.800 + 35.450 = 82.250, lalu 82.250 − 27.650 = 54.600.",
  },
  {
    kisiNumber: 11,
    questionType: "isian",
    bab: "Bab 1: Operasi hitung",
    indicator: "Peserta didik dapat menghitung hasil operasi penjumlahan dan pengurangan secara berurutan.",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText: "Hitunglah hasil operasi bilangan cacah berikut secara berurutan: 81.300 − 29.750 + 18.450 = ...",
    acceptedAnswers: ["70000", "70.000"],
    modelAnswer: "70.000",
    rubric: {
      concepts: [{ label: "Hasil 70.000", variants: ["70000", "70.000"] }],
      referenceAnswer: "70.000",
    },
    explanation:
      "Kerjakan dari kiri ke kanan: 81.300 − 29.750 = 51.550, kemudian 51.550 + 18.450 = 70.000.",
  },

  // Kisi 12 — Bab 2: KPK
  {
    kisiNumber: 12,
    questionType: "isian",
    bab: "Bab 2: KPK",
    indicator: "Peserta didik dapat menentukan KPK dari tiga bilangan.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText: "Tentukan KPK dari tiga bilangan berikut: 6, 9, dan 12!",
    acceptedAnswers: ["36"],
    modelAnswer: "36",
    rubric: {
      concepts: [{ label: "KPK = 36", variants: ["36"] }],
      referenceAnswer: "36",
    },
    explanation:
      "Faktorisasi prima: 6 = 2 × 3, 9 = 3², dan 12 = 2² × 3. KPK mengambil semua faktor prima dengan pangkat terbesar = 2² × 3² = 4 × 9 = 36.",
  },
  {
    kisiNumber: 12,
    questionType: "isian",
    bab: "Bab 2: KPK",
    indicator: "Peserta didik dapat menentukan KPK dari tiga bilangan.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText: "Tentukan KPK dari tiga bilangan berikut: 5, 10, dan 15!",
    acceptedAnswers: ["30"],
    modelAnswer: "30",
    rubric: {
      concepts: [{ label: "KPK = 30", variants: ["30"] }],
      referenceAnswer: "30",
    },
    explanation:
      "Faktorisasi prima: 5 = 5, 10 = 2 × 5, dan 15 = 3 × 5. Maka KPK = 2 × 3 × 5 = 30.",
  },

  // Kisi 13 — Bab 3: Penjumlahan pecahan campuran
  {
    kisiNumber: 13,
    questionType: "isian",
    bab: "Bab 3: Penjumlahan pecahan campuran",
    indicator: "Peserta didik dapat menjumlahkan dua pecahan campuran berpenyebut berbeda.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText: "Hitunglah hasil penjumlahan pecahan campuran berikut dalam bentuk paling sederhana: 2 1/3 + 1 1/6 = ...",
    acceptedAnswers: ["3 1/2", "3 3/6", "7/2", "3,5"],
    modelAnswer: "3 1/2",
    rubric: {
      concepts: [{ label: "Hasil 3 1/2 (atau 7/2)", variants: ["3 1/2", "3 3/6", "7/2", "3,5"] }],
      referenceAnswer: "3 1/2",
    },
    explanation:
      "Jumlahkan bilangan bulat: 2 + 1 = 3. Samakan penyebut pecahan: 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2. Jadi hasilnya 3 1/2.",
  },
  {
    kisiNumber: 13,
    questionType: "isian",
    bab: "Bab 3: Penjumlahan pecahan campuran",
    indicator: "Peserta didik dapat menjumlahkan dua pecahan campuran berpenyebut berbeda.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText: "Hitunglah hasil penjumlahan pecahan campuran berikut: 3 2/5 + 1 3/10 = ...",
    acceptedAnswers: ["4 7/10", "47/10", "4,7"],
    modelAnswer: "4 7/10",
    rubric: {
      concepts: [{ label: "Hasil 4 7/10 (atau 47/10)", variants: ["4 7/10", "47/10", "4,7"] }],
      referenceAnswer: "4 7/10",
    },
    explanation:
      "Jumlahkan bilangan bulat: 3 + 1 = 4. Samakan penyebut pecahan: 2/5 + 3/10 = 4/10 + 3/10 = 7/10. Jadi hasilnya 4 7/10.",
  },

  // Kisi 14 — Bab 4: Keliling jajargenjang
  {
    kisiNumber: 14,
    questionType: "isian",
    bab: "Bab 4: Keliling jajargenjang",
    indicator: "Peserta didik dapat menentukan keliling jajargenjang dari gambar.",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    stimulusText:
      "DATA BANGUN JAJARGENJANG — Sebuah bingkai hiasan berbentuk jajargenjang memiliki panjang sisi alas 18 cm dan panjang sisi miring 11 cm.",
    questionText:
      "Berdasarkan data bingkai jajargenjang di atas (sisi alas 18 cm, sisi miring 11 cm), keliling bingkai tersebut adalah ... cm.",
    acceptedAnswers: ["58", "58 cm"],
    modelAnswer: "58 cm",
    rubric: {
      concepts: [{ label: "Keliling 58 cm", variants: ["58", "58 cm"] }],
      referenceAnswer: "58 cm",
    },
    explanation:
      "Keliling jajargenjang = 2 × (sisi alas + sisi miring) = 2 × (18 + 11) = 2 × 29 = 58 cm.",
  },
  {
    kisiNumber: 14,
    questionType: "isian",
    bab: "Bab 4: Keliling jajargenjang",
    indicator: "Peserta didik dapat menentukan keliling jajargenjang dari gambar.",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    stimulusText:
      "DATA BANGUN JAJARGENJANG — Sebuah papan petunjuk berbentuk jajargenjang memiliki panjang sisi mendatar (alas) 24 cm dan panjang sisi miring 13 cm.",
    questionText:
      "Berdasarkan data papan jajargenjang di atas (alas 24 cm, sisi miring 13 cm), keliling seluruh tepi papan tersebut adalah ... cm.",
    acceptedAnswers: ["74", "74 cm"],
    modelAnswer: "74 cm",
    rubric: {
      concepts: [{ label: "Keliling 74 cm", variants: ["74", "74 cm"] }],
      referenceAnswer: "74 cm",
    },
    explanation:
      "Jajargenjang memiliki dua pasang sisi sejajar sama panjang. Keliling = 2 × (24 + 13) = 2 × 37 = 74 cm.",
  },

  // Kisi 15 — Bab 5: Luas belah ketupat
  {
    kisiNumber: 15,
    questionType: "isian",
    bab: "Bab 5: Luas belah ketupat",
    indicator: "Peserta didik dapat menentukan luas daerah belah ketupat dari panjang diagonalnya.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Sebuah hiasan dinding berbentuk belah ketupat memiliki panjang diagonal 14 cm dan 20 cm. Luas daerah belah ketupat tersebut adalah ... cm².",
    acceptedAnswers: ["140", "140 cm2", "140 cm²"],
    modelAnswer: "140 cm²",
    rubric: {
      concepts: [{ label: "Luas 140 cm²", variants: ["140"] }],
      referenceAnswer: "140 cm²",
    },
    explanation:
      "Luas belah ketupat = 1/2 × d1 × d2 = 1/2 × 14 × 20 = 7 × 20 = 140 cm².",
  },
  {
    kisiNumber: 15,
    questionType: "isian",
    bab: "Bab 5: Luas belah ketupat",
    indicator: "Peserta didik dapat menentukan luas daerah belah ketupat dari panjang diagonalnya.",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Sebuah motif batik berbentuk belah ketupat pada sehelai kain memiliki panjang diagonal 18 cm dan 24 cm. Luas daerah motif belah ketupat tersebut adalah ... cm².",
    acceptedAnswers: ["216", "216 cm2", "216 cm²"],
    modelAnswer: "216 cm²",
    rubric: {
      concepts: [{ label: "Luas 216 cm²", variants: ["216"] }],
      referenceAnswer: "216 cm²",
    },
    explanation:
      "Luas belah ketupat = 1/2 × d1 × d2 = 1/2 × 18 × 24 = 9 × 24 = 216 cm².",
  },

  // === URAIAN / ESAI — VARIASI B & C (kisiNumber 16–20, total 10 soal) ===

  // Kisi 16 — Bab 1: Operasi hitung
  {
    kisiNumber: 16,
    questionType: "esai",
    bab: "Bab 1: Operasi hitung",
    indicator:
      "Peserta didik dapat menyelesaikan masalah kontekstual yang melibatkan perkalian, penjumlahan, pengurangan, dan membandingkan jumlah uang.",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      "Bagas membawa uang Rp75.000 ke toko buku. Ia membeli 4 spidol warna seharga Rp8.500 per buah dan 3 buku gambar seharga Rp9.000 per buku. Hitunglah total belanja dan sisa uang Bagas! Apakah sisa uangnya cukup untuk membeli kotak pensil seharga Rp16.000?",
    modelAnswer:
      "Harga 4 spidol = 4 × Rp8.500 = Rp34.000. Harga 3 buku gambar = 3 × Rp9.000 = Rp27.000. Total belanja = Rp34.000 + Rp27.000 = Rp61.000. Sisa uang = Rp75.000 − Rp61.000 = Rp14.000. Karena Rp14.000 lebih kecil dari Rp16.000, maka sisa uang Bagas tidak cukup untuk membeli kotak pensil (kurang Rp2.000).",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Total belanja Rp61.000", variants: ["61000", "61.000"], weight: 2 },
        { label: "Sisa uang Rp14.000", variants: ["14000", "14.000"], weight: 2 },
        { label: "Kesimpulan tidak cukup", variants: ["tidak cukup", "belum cukup", "kurang"], weight: 1 },
      ],
      referenceAnswer:
        "Total belanja Rp61.000. Sisa uang Rp14.000. Sisa uang tidak cukup untuk membeli kotak pensil seharga Rp16.000.",
    },
    explanation:
      "4 × 8.500 = 34.000; 3 × 9.000 = 27.000; total belanja = 34.000 + 27.000 = Rp61.000. Sisa uang = 75.000 − 61.000 = Rp14.000. Karena 14.000 < 16.000, uangnya tidak cukup (kurang Rp2.000).",
  },
  {
    kisiNumber: 16,
    questionType: "esai",
    bab: "Bab 1: Operasi hitung",
    indicator:
      "Peserta didik dapat menyelesaikan masalah kontekstual yang melibatkan perkalian, penjumlahan, pengurangan, dan membandingkan jumlah uang.",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      "Ibu memberi Nisa uang Rp80.000 untuk berbelanja di koperasi sekolah. Nisa membeli 5 pak kertas lipat seharga Rp6.500 per pak dan 2 botol lem kertas seharga Rp11.500 per botol. Berapakah total belanja dan sisa uang Nisa? Apakah sisa uangnya cukup untuk membeli gunting seharga Rp20.000?",
    modelAnswer:
      "Harga 5 pak kertas lipat = 5 × Rp6.500 = Rp32.500. Harga 2 botol lem = 2 × Rp11.500 = Rp23.000. Total belanja = Rp32.500 + Rp23.000 = Rp55.500. Sisa uang = Rp80.000 − Rp55.500 = Rp24.500. Karena Rp24.500 lebih besar dari Rp20.000, maka sisa uang Nisa cukup untuk membeli gunting.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Total belanja Rp55.500", variants: ["55500", "55.500"], weight: 2 },
        { label: "Sisa uang Rp24.500", variants: ["24500", "24.500"], weight: 2 },
        { label: "Kesimpulan cukup membeli gunting", variants: ["cukup", "ya cukup", "bisa membeli"], weight: 1 },
      ],
      referenceAnswer:
        "Total belanja Rp55.500. Sisa uang Rp24.500. Sisa uang cukup untuk membeli gunting seharga Rp20.000.",
    },
    explanation:
      "5 × 6.500 = 32.500; 2 × 11.500 = 23.000; total belanja = 32.500 + 23.000 = Rp55.500. Sisa uang = 80.000 − 55.500 = Rp24.500. Karena 24.500 > 20.000, uangnya cukup (masih bersisa Rp4.500).",
  },

  // Kisi 17 — Bab 2: FPB
  {
    kisiNumber: 17,
    questionType: "esai",
    bab: "Bab 2: FPB",
    indicator:
      "Peserta didik dapat menentukan FPB dengan faktorisasi prima dan menggunakannya untuk menyelesaikan masalah pembagian kelompok.",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      "Panitia bakti sosial menyiapkan 45 bungkus roti dan 60 kotak susu untuk dibagikan sama banyak ke dalam beberapa paket bingkisan. Tentukan jumlah paket bingkisan terbanyak yang dapat dibuat menggunakan faktorisasi prima, serta berapa bungkus roti dan kotak susu pada setiap paket!",
    modelAnswer:
      "Faktorisasi prima: 45 = 3² × 5 dan 60 = 2² × 3 × 5. FPB = 3 × 5 = 15 paket bingkisan. Setiap paket berisi 45 ÷ 15 = 3 bungkus roti dan 60 ÷ 15 = 4 kotak susu.",
    rubric: {
      minSegments: 2,
      concepts: [
        { label: "FPB = 15 paket", variants: ["15", "15 paket"], weight: 2 },
        { label: "3 bungkus roti per paket", variants: ["3 roti", "3 bungkus"], weight: 1 },
        { label: "4 kotak susu per paket", variants: ["4 susu", "4 kotak"], weight: 1 },
      ],
      referenceAnswer:
        "FPB dari 45 dan 60 adalah 15 paket. Setiap paket berisi 3 bungkus roti dan 4 kotak susu.",
    },
    explanation:
      "45 = 3² × 5 dan 60 = 2² × 3 × 5. FPB mengambil faktor prima yang sama dengan pangkat terkecil = 3 × 5 = 15 paket. Isi tiap paket: 45 ÷ 15 = 3 roti dan 60 ÷ 15 = 4 susu.",
  },
  {
    kisiNumber: 17,
    questionType: "esai",
    bab: "Bab 2: FPB",
    indicator:
      "Peserta didik dapat menentukan FPB dengan faktorisasi prima dan menggunakannya untuk menyelesaikan masalah pembagian kelompok.",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      "Pak Danu memanen 42 buah mangga dan 56 buah jeruk yang akan dimasukkan ke beberapa keranjang dengan jumlah tiap jenis sama banyak. Tentukan jumlah keranjang terbanyak yang dibutuhkan menggunakan faktorisasi prima, serta banyak mangga dan jeruk di tiap keranjang!",
    modelAnswer:
      "Faktorisasi prima: 42 = 2 × 3 × 7 dan 56 = 2³ × 7. FPB = 2 × 7 = 14 keranjang. Setiap keranjang berisi 42 ÷ 14 = 3 mangga dan 56 ÷ 14 = 4 jeruk.",
    rubric: {
      minSegments: 2,
      concepts: [
        { label: "FPB = 14 keranjang", variants: ["14", "14 keranjang"], weight: 2 },
        { label: "3 mangga per keranjang", variants: ["3 mangga", "3 buah mangga"], weight: 1 },
        { label: "4 jeruk per keranjang", variants: ["4 jeruk", "4 buah jeruk"], weight: 1 },
      ],
      referenceAnswer:
        "FPB dari 42 dan 56 adalah 14 keranjang. Setiap keranjang berisi 3 mangga dan 4 jeruk.",
    },
    explanation:
      "42 = 2 × 3 × 7 dan 56 = 2³ × 7. FPB = 2 × 7 = 14 keranjang. Banyak buah tiap keranjang: 42 ÷ 14 = 3 mangga dan 56 ÷ 14 = 4 jeruk.",
  },

  // Kisi 18 — Bab 3: Penjumlahan dan pengurangan pecahan
  {
    kisiNumber: 18,
    questionType: "esai",
    bab: "Bab 3: Penjumlahan dan pengurangan pecahan",
    indicator:
      "Peserta didik dapat menyelesaikan masalah kontekstual penjumlahan dan pengurangan pecahan campuran serta menarik kesimpulan.",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      "Paman memiliki persediaan 3 1/4 liter minyak goreng, lalu membeli lagi 1 1/2 liter. Sebanyak 2 1/4 liter digunakan untuk menggoreng kerupuk. Berapa liter sisa minyak goreng Paman? Jika Paman membutuhkan 2 liter lagi untuk acara keluarga, apakah sisanya cukup?",
    modelAnswer:
      "Total minyak goreng = 3 1/4 + 1 1/2 = 3 1/4 + 1 2/4 = 4 3/4 liter. Sisa minyak goreng = 4 3/4 − 2 1/4 = 2 2/4 = 2 1/2 liter. Karena 2 1/2 liter lebih banyak daripada 2 liter, maka sisa minyak goreng Paman cukup.",
    rubric: {
      minSegments: 2,
      concepts: [
        { label: "Total minyak 4 3/4 liter", variants: ["4 3/4", "4,75"], weight: 1 },
        { label: "Sisa minyak 2 1/2 liter", variants: ["2 1/2", "2 2/4", "2,5"], weight: 2 },
        { label: "Kesimpulan cukup", variants: ["cukup", "ya cukup", "lebih dari cukup"], weight: 2 },
      ],
      referenceAnswer:
        "Total minyak 4 3/4 liter. Sisa minyak 2 1/2 liter. Jadi sisa minyak cukup untuk kebutuhan 2 liter.",
    },
    explanation:
      "3 1/4 + 1 1/2 = 3 1/4 + 1 2/4 = 4 3/4 liter. Setelah dipakai 2 1/4 liter, sisanya = 4 3/4 − 2 1/4 = 2 2/4 = 2 1/2 liter. Karena 2 1/2 > 2, sisa minyak goreng cukup (lebih 1/2 liter).",
  },
  {
    kisiNumber: 18,
    questionType: "esai",
    bab: "Bab 3: Penjumlahan dan pengurangan pecahan",
    indicator:
      "Peserta didik dapat menyelesaikan masalah kontekstual penjumlahan dan pengurangan pecahan campuran serta menarik kesimpulan.",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      "Ibu menyimpan 2 2/3 kg gula pasir di dapur dan baru saja membeli tambahan 1 1/6 kg. Sebanyak 2 1/2 kg digunakan untuk membuat sirup. Berapa kg sisa gula pasir Ibu? Jika Ibu ingin membuat puding yang memerlukan 1 1/2 kg gula pasir, apakah sisanya cukup?",
    modelAnswer:
      "Total gula pasir = 2 2/3 + 1 1/6 = 2 4/6 + 1 1/6 = 3 5/6 kg. Sisa gula pasir = 3 5/6 − 2 1/2 = 3 5/6 − 2 3/6 = 1 2/6 = 1 1/3 kg. Karena 1 1/3 kg lebih kecil daripada 1 1/2 kg, maka sisa gula pasir Ibu tidak cukup (kurang 1/6 kg).",
    rubric: {
      minSegments: 2,
      concepts: [
        { label: "Total gula 3 5/6 kg", variants: ["3 5/6"], weight: 1 },
        { label: "Sisa gula 1 1/3 kg", variants: ["1 1/3", "1 2/6", "4/3"], weight: 2 },
        { label: "Kesimpulan tidak cukup", variants: ["tidak cukup", "belum cukup", "kurang"], weight: 2 },
      ],
      referenceAnswer:
        "Total gula pasir 3 5/6 kg. Sisa gula pasir 1 1/3 kg. Jadi sisa gula tidak cukup untuk membuat puding 1 1/2 kg.",
    },
    explanation:
      "2 2/3 + 1 1/6 = 2 4/6 + 1 1/6 = 3 5/6 kg. Sisa = 3 5/6 − 2 3/6 = 1 2/6 = 1 1/3 kg. Karena 1 1/3 (1 2/6) < 1 1/2 (1 3/6), maka tidak cukup (kurang 1/6 kg).",
  },

  // Kisi 19 — Bab 4: Keliling bangun gabungan
  {
    kisiNumber: 19,
    questionType: "esai",
    bab: "Bab 4: Keliling bangun gabungan",
    indicator:
      "Peserta didik dapat menentukan panjang sisi yang belum diketahui dan keliling bangun gabungan, serta menyelesaikan masalah biaya.",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    stimulusText:
      "DATA DENAH BANGUN GABUNGAN (BENTUK HURUF L) — Sebuah pekarangan berbentuk huruf L memiliki sisi bawah = 15 m, sisi kiri = 10 m, sisi atas kiri = 6 m, dan sisi kanan bawah = 4 m. Dua sisi bagian dalam (sisi mendatar dalam dan sisi tegak dalam) belum diketahui panjangnya.",
    questionText:
      "Berdasarkan data denah pekarangan berbentuk huruf L di atas, tentukan panjang dua sisi yang belum diketahui, hitung keliling total pekarangan, dan hitung total biaya pagar jika harga pagar Rp60.000 per meter!",
    modelAnswer:
      "Sisi mendatar dalam = 15 − 6 = 9 m. Sisi tegak dalam = 10 − 4 = 6 m. Keliling total pekarangan = 15 + 10 + 6 + 6 + 9 + 4 = 50 meter. Total biaya pagar = 50 × Rp60.000 = Rp3.000.000.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Sisi belum diketahui: 9 m dan 6 m", variants: ["9", "6"], weight: 1 },
        { label: "Keliling total 50 meter", variants: ["50", "50 m", "50 meter"], weight: 2 },
        { label: "Biaya pagar Rp3.000.000", variants: ["3000000", "3.000.000", "3 juta"], weight: 2 },
      ],
      referenceAnswer:
        "Sisi belum diketahui 9 m dan 6 m. Keliling pekarangan 50 meter. Total biaya pagar Rp3.000.000.",
    },
    explanation:
      "Sisi mendatar dalam = 15 − 6 = 9 m; sisi tegak dalam = 10 − 4 = 6 m. Keliling = 15 + 10 + 6 + 6 + 9 + 4 = 50 m. Total biaya = 50 × Rp60.000 = Rp3.000.000.",
  },
  {
    kisiNumber: 19,
    questionType: "esai",
    bab: "Bab 4: Keliling bangun gabungan",
    indicator:
      "Peserta didik dapat menentukan panjang sisi yang belum diketahui dan keliling bangun gabungan, serta menyelesaikan masalah biaya.",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    stimulusText:
      "DATA DENAH KOLAM IKAN (BENTUK HURUF L) — Tepi sebuah kolam ikan berbentuk huruf L memiliki sisi bawah = 14 m, sisi kiri = 9 m, sisi atas kiri = 8 m, dan sisi kanan bawah = 5 m. Panjang sisi mendatar dalam dan sisi tegak dalam belum diketahui.",
    questionText:
      "Berdasarkan data denah kolam ikan di atas, tentukan panjang dua sisi yang belum diketahui, hitung keliling seluruh tepi kolam, dan hitung biaya pemasangan keramik pembatas jika biayanya Rp40.000 per meter!",
    modelAnswer:
      "Sisi mendatar dalam = 14 − 8 = 6 m. Sisi tegak dalam = 9 − 5 = 4 m. Keliling tepi kolam = 14 + 9 + 8 + 4 + 6 + 5 = 46 meter. Total biaya keramik pembatas = 46 × Rp40.000 = Rp1.840.000.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Sisi belum diketahui: 6 m dan 4 m", variants: ["6", "4"], weight: 1 },
        { label: "Keliling total 46 meter", variants: ["46", "46 m", "46 meter"], weight: 2 },
        { label: "Biaya keramik Rp1.840.000", variants: ["1840000", "1.840.000"], weight: 2 },
      ],
      referenceAnswer:
        "Sisi belum diketahui 6 m dan 4 m. Keliling kolam 46 meter. Total biaya pemasangan keramik Rp1.840.000.",
    },
    explanation:
      "Sisi mendatar dalam = 14 − 8 = 6 m; sisi tegak dalam = 9 − 5 = 4 m. Keliling = 14 + 9 + 8 + 4 + 6 + 5 = 46 m. Biaya = 46 × Rp40.000 = Rp1.840.000.",
  },

  // Kisi 20 — Bab 5: Luas bangun gabungan
  {
    kisiNumber: 20,
    questionType: "esai",
    bab: "Bab 5: Luas bangun gabungan",
    indicator:
      "Peserta didik dapat menentukan luas daerah bangun gabungan (persegi panjang dan segitiga) dan menyelesaikan masalah biaya.",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    stimulusText:
      "DATA BANGUN GABUNGAN — Sebuah halaman bermain merupakan gabungan persegi panjang berukuran panjang 12 m dan lebar 7 m, dengan sebuah segitiga yang menempel pada sisinya (alas = 12 m, tinggi = 5 m).",
    questionText:
      "Berdasarkan data bangun gabungan di atas, hitunglah luas masing-masing bangun, luas seluruh halaman bermain, dan total biaya pemasangan paving jika harga paving Rp30.000 per m²!",
    modelAnswer:
      "Luas persegi panjang = 12 × 7 = 84 m². Luas segitiga = 1/2 × 12 × 5 = 30 m². Luas seluruh halaman bermain = 84 + 30 = 114 m². Total biaya paving = 114 × Rp30.000 = Rp3.420.000.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Luas persegi panjang 84 m² & segitiga 30 m²", variants: ["84", "30"], weight: 1 },
        { label: "Luas total 114 m²", variants: ["114", "114 m2", "114 m²"], weight: 2 },
        { label: "Biaya paving Rp3.420.000", variants: ["3420000", "3.420.000"], weight: 2 },
      ],
      referenceAnswer:
        "Luas persegi panjang 84 m² dan luas segitiga 30 m². Luas total 114 m². Total biaya paving Rp3.420.000.",
    },
    explanation:
      "Luas persegi panjang = 12 × 7 = 84 m². Luas segitiga = 1/2 × 12 × 5 = 30 m². Luas gabungan = 84 + 30 = 114 m². Total biaya = 114 × Rp30.000 = Rp3.420.000.",
  },
  {
    kisiNumber: 20,
    questionType: "esai",
    bab: "Bab 5: Luas bangun gabungan",
    indicator:
      "Peserta didik dapat menentukan luas daerah bangun gabungan (persegi panjang dan segitiga) dan menyelesaikan masalah biaya.",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    stimulusText:
      "DATA BANGUN GABUNGAN — Dinding depan sebuah panggung sekolah terdiri dari bagian bawah berbentuk persegi panjang (panjang 8 m, tinggi 5 m) dan bagian atas berbentuk segitiga sama kaki (alas 8 m, tinggi 3 m).",
    questionText:
      "Berdasarkan data bangun gabungan di atas, hitunglah luas seluruh dinding depan panggung dan total biaya pengecatan jika biayanya Rp20.000 per m²!",
    modelAnswer:
      "Luas persegi panjang = 8 × 5 = 40 m². Luas segitiga = 1/2 × 8 × 3 = 12 m². Luas total dinding panggung = 40 + 12 = 52 m². Total biaya pengecatan = 52 × Rp20.000 = Rp1.040.000.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Luas persegi panjang 40 m² & segitiga 12 m²", variants: ["40", "12"], weight: 1 },
        { label: "Luas total 52 m²", variants: ["52", "52 m2", "52 m²"], weight: 2 },
        { label: "Biaya pengecatan Rp1.040.000", variants: ["1040000", "1.040.000"], weight: 2 },
      ],
      referenceAnswer:
        "Luas persegi panjang 40 m² dan luas segitiga 12 m². Luas total dinding 52 m². Total biaya pengecatan Rp1.040.000.",
    },
    explanation:
      "Luas persegi panjang = 8 × 5 = 40 m². Luas segitiga = 1/2 × 8 × 3 = 12 m². Luas gabungan = 40 + 12 = 52 m². Total biaya = 52 × Rp20.000 = Rp1.040.000.",
  },
];
