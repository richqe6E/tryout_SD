import type { SeedQuestionItem } from "./types";

const MENU_WARUNG_B = [
  "DAFTAR MENU WARUNG NUSANTARA:",
  "- Chicken Soto (Soto Ayam)    : Rp16.000",
  "- Chicken Satay (Sate Ayam)   : Rp26.500",
  "- Savory Rice (Nasi Uduk)     : Rp14.000",
  "- Iced Orange (Es Jeruk)      : Rp7.000",
  "- Warm Tea (Teh Hangat)       : Rp4.500",
].join("\n");

const MENU_BAKERY_C = [
  "DAFTAR MENU TOKO ROTI CERIA:",
  "- Glazed Donut (Donat)        : Rp9.500",
  "- Cheese Sandwich (Roti Keju) : Rp17.000",
  "- Chocolate Muffin (Mufin)    : Rp12.500",
  "- Strawberry Tart (Tart)      : Rp29.000",
  "- Vanilla Milkshake (Susu)    : Rp15.000",
].join("\n");

export const BAHASA_INGGRIS_EXTRA_QUESTIONS: SeedQuestionItem[] = [
  // === PILIHAN GANDA (Kisi 1–15, Variasi B & C) ===
  {
    kisiNumber: 1,
    questionType: "pg",
    bab: "Rasa (Tastes)",
    indicator: "Menentukan kata sifat rasa yang tepat dalam dialog pendek",
    cognitiveLevel: "C1",
    difficulty: "mudah",
    stimulusText:
      'DIALOG — Di Warung Bakso\nFajar: "How does the red chili sauce taste?"\nToby: "Whoa, it tastes very ____! Please pass me a glass of water."',
    questionText:
      "Kata sifat rasa yang tepat untuk mengisi bagian rumpang pada dialog di warung bakso tersebut adalah ...",
    options: [
      { text: "spicy", isCorrect: true, explanation: "Saus cabai merah terasa pedas ('spicy'), sehingga Toby langsung meminta air." },
      { text: "sweet", explanation: "'Sweet' artinya manis, bukan rasa saus cabai." },
      { text: "bitter", explanation: "'Bitter' artinya pahit, misalnya kopi tanpa gula atau pare." },
      { text: "sour", explanation: "'Sour' artinya asam, misalnya jeruk nipis atau cuka." },
    ],
    explanation:
      "Saus cabai (chili sauce) memiliki rasa pedas. Dalam bahasa Inggris, pedas adalah 'spicy'.",
  },
  {
    kisiNumber: 1,
    questionType: "pg",
    bab: "Rasa (Tastes)",
    indicator: "Menentukan kata sifat rasa yang tepat dalam dialog pendek",
    cognitiveLevel: "C1",
    difficulty: "mudah",
    stimulusText:
      'DIALOG — Di Meja Makan\nNadia: "Why don\'t you finish that dark herbal drink?"\nSari: "I cannot drink it all because it tastes too ____."',
    questionText:
      "Kata sifat rasa yang paling sesuai untuk melengkapi percakapan Nadia dan Sari adalah ...",
    options: [
      { text: "salty", explanation: "'Salty' artinya asin, seperti sup yang terlalu banyak garam." },
      { text: "bitter", isCorrect: true, explanation: "Minuman jamu tradisional yang pekat umumnya terasa pahit ('bitter')." },
      { text: "sweet", explanation: "'Sweet' berarti manis, biasanya mudah dihabiskan anak-anak." },
      { text: "spicy", explanation: "'Spicy' berarti pedas, seperti sambal atau lada." },
    ],
    explanation:
      "Minuman herbal pekat (jamu) memiliki rasa pahit, yang dalam bahasa Inggris disebut 'bitter'.",
  },
  {
    kisiNumber: 2,
    questionType: "pg",
    bab: "Rasa (Tastes)",
    indicator: "Melengkapi kalimat dengan to be (are) untuk subjek jamak",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    questionText: "Those green limes in the wicker basket ____ very sour.",
    options: [
      { text: "am", explanation: "'am' hanya digunakan untuk subjek 'I'." },
      { text: "is", explanation: "'is' dipakai untuk subjek tunggal, sedangkan 'limes' berbentuk jamak." },
      { text: "are", isCorrect: true, explanation: "Subjek jamak 'Those green limes' memakai to be 'are'." },
      { text: "was", explanation: "'was' digunakan untuk subjek tunggal bentuk lampau." },
    ],
    explanation:
      "Frasa 'Those green limes' menunjukkan subjek jamak (lebih dari satu jeruk nipis), sehingga to be Simple Present yang benar adalah 'are'.",
  },
  {
    kisiNumber: 2,
    questionType: "pg",
    bab: "Rasa (Tastes)",
    indicator: "Melengkapi kalimat dengan to be (are) untuk subjek jamak",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    questionText: "The fried cassava chips in the glass jar ____ crispy and salty.",
    options: [
      { text: "are", isCorrect: true, explanation: "'The fried cassava chips' adalah subjek jamak (berakhiran -s), jadi to be yang tepat adalah 'are'." },
      { text: "is", explanation: "'is' hanya untuk subjek tunggal." },
      { text: "am", explanation: "'am' khusus untuk subjek 'I'." },
      { text: "has", explanation: "'has' bukan to be untuk menghubungkan subjek dengan kata sifat 'crispy and salty'." },
    ],
    explanation:
      "Kata benda 'chips' berbentuk jamak. Untuk menghubungkan subjek jamak dengan kata sifat dalam Simple Present Tense, gunakan 'are'.",
  },
  {
    kisiNumber: 3,
    questionType: "pg",
    bab: "Rasa (Tastes)",
    indicator: "Memilih bentuk jamak nomina (-s) yang benar",
    cognitiveLevel: "C2",
    difficulty: "mudah",
    questionText: "Uncle picks five ripe ____ from the backyard tree.",
    options: [
      { text: "orange", explanation: "Bentuk tunggal, tidak sesuai dengan jumlah 'five'." },
      { text: "oranges", isCorrect: true, explanation: "Karena berjumlah lima (jamak), 'orange' ditambah akhiran -s menjadi 'oranges'." },
      { text: "orangees", explanation: "Penambahan akhiran tidak tepat karena 'orange' sudah berakhiran huruf e." },
      { text: "oranging", explanation: "Bukan bentuk kata benda jamak." },
    ],
    explanation:
      "Kata 'five' menyatakan jumlah lebih dari satu (jamak). Bentuk jamak dari 'orange' cukup ditambah akhiran -s menjadi 'oranges'.",
  },
  {
    kisiNumber: 3,
    questionType: "pg",
    bab: "Rasa (Tastes)",
    indicator: "Memilih bentuk jamak nomina (-s) yang benar",
    cognitiveLevel: "C2",
    difficulty: "mudah",
    questionText: "My younger sister eats two sweet ____ after dinner.",
    options: [
      { text: "banana", explanation: "Bentuk tunggal, belum menunjukkan jumlah dua." },
      { text: "bananaes", explanation: "Bentuk jamak 'banana' hanya ditambah -s, bukan -es." },
      { text: "bananas", isCorrect: true, explanation: "Jumlah 'two' menuntut bentuk jamak berakhiran -s: 'bananas'." },
      { text: "bananing", explanation: "Bukan bentuk kata benda jamak yang benar." },
    ],
    explanation:
      "Kata 'two' menandakan benda berjumlah jamak. Bentuk jamak yang benar untuk 'banana' adalah 'bananas'.",
  },
  {
    kisiNumber: 4,
    questionType: "pg",
    bab: "Satuan Jumlah Makanan (Food Quantities)",
    indicator: "Memilih kata satuan yang tepat (a slice of)",
    cognitiveLevel: "C1",
    difficulty: "mudah",
    questionText: "Nadia is celebrating her birthday. She serves ____ chocolate cake to each guest.",
    options: [
      { text: "a slice of", isCorrect: true, explanation: "'a slice of' berarti sepotong/seiris, tepat untuk kue bolu atau kue ulang tahun." },
      { text: "a bottle of", explanation: "'a bottle of' (sebotol) digunakan untuk minuman dalam botol." },
      { text: "a cup of", explanation: "'a cup of' (secangkir) digunakan untuk minuman hangat seperti teh atau kopi." },
      { text: "a bowl of", explanation: "'a bowl of' (semangkuk) digunakan untuk makanan berkuah atau sup." },
    ],
    explanation:
      "Kue ulang tahun disajikan dalam potongan. Satuan jumlah makanan yang tepat adalah 'a slice of' (sepotong).",
  },
  {
    kisiNumber: 4,
    questionType: "pg",
    bab: "Satuan Jumlah Makanan (Food Quantities)",
    indicator: "Memilih kata satuan yang tepat (a slice of)",
    cognitiveLevel: "C1",
    difficulty: "mudah",
    questionText: "Before leaving for school, Dani eats ____ toasted bread with peanut butter.",
    options: [
      { text: "a glass of", explanation: "'a glass of' (segelas) dipakai untuk minuman." },
      { text: "a jug of", explanation: "'a jug of' (seteko) dipakai untuk minuman dalam teko." },
      { text: "a slice of", isCorrect: true, explanation: "Roti tawar panggang dihitung per lembar/potong menggunakan 'a slice of'." },
      { text: "a scoop of", explanation: "'a scoop of' (sesendok skup) biasanya dipakai untuk es krim." },
    ],
    explanation:
      "Satuan jumlah yang tepat untuk sepotong/selembar roti panggang (toasted bread) adalah 'a slice of'.",
  },
  {
    kisiNumber: 5,
    questionType: "pg",
    bab: "Satuan Jumlah Makanan (Food Quantities)",
    indicator: "Melengkapi kalimat dengan verba simple present yang sesuai (wants)",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    questionText: "Farhan feels very hungry after football practice. He ____ a bowl of hot soto.",
    options: [
      { text: "want", explanation: "'want' tanpa -s dipakai untuk subjek I, you, we, atau they." },
      { text: "wants", isCorrect: true, explanation: "Subjek orang ketiga tunggal 'He' memerlukan akhiran -s menjadi 'wants'." },
      { text: "wanting", explanation: "Bentuk -ing tidak dapat berdiri sendiri tanpa to be." },
      { text: "wanted", explanation: "Bentuk lampau, padahal kalimat sebelumnya memakai Simple Present ('feels')." },
    ],
    explanation:
      "Pada Simple Present Tense, subjek tunggal 'He' membuat kata kerja 'want' wajib ditambah akhiran -s menjadi 'wants'.",
  },
  {
    kisiNumber: 5,
    questionType: "pg",
    bab: "Satuan Jumlah Makanan (Food Quantities)",
    indicator: "Melengkapi kalimat dengan verba simple present yang sesuai (wants)",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    questionText: "The weather is hot today. My little brother ____ a scoop of strawberry ice cream.",
    options: [
      { text: "wants", isCorrect: true, explanation: "'My little brother' adalah subjek tunggal (setara 'he'), sehingga kata kerjanya 'wants'." },
      { text: "want", explanation: "'want' digunakan untuk subjek jamak atau 'I/you'." },
      { text: "wanted", explanation: "Bentuk lampau, tidak selaras dengan konteks 'today' dan 'is'." },
      { text: "wanting", explanation: "Tidak dapat dipakai langsung sebagai predikat tanpa to be." },
    ],
    explanation:
      "Subjek 'My little brother' berjumlah tunggal (he). Dalam Simple Present Tense, kata kerja 'want' berubah menjadi 'wants'.",
  },
  {
    kisiNumber: 6,
    questionType: "pg",
    bab: "Satuan Jumlah Makanan (Food Quantities)",
    indicator: "Memilih pronomina jamak yang sesuai dengan verba (they)",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    questionText: "Sinta and Maya are standing at the juice stall. ____ order two glasses of mango juice.",
    options: [
      { text: "She", explanation: "'She' hanya untuk satu orang perempuan dan kata kerjanya harus berakhiran -s." },
      { text: "He", explanation: "'He' hanya untuk satu orang laki-laki." },
      { text: "They", isCorrect: true, explanation: "Sinta dan Maya berjumlah dua orang (jamak), maka kata gantinya 'They' yang cocok dengan 'order'." },
      { text: "It", explanation: "'It' dipakai untuk benda atau hewan tunggal." },
    ],
    explanation:
      "Sinta dan Maya terdiri atas dua orang (jamak), sehingga pronomina penggantinya adalah 'They' dan sesuai dengan verba 'order'.",
  },
  {
    kisiNumber: 6,
    questionType: "pg",
    bab: "Satuan Jumlah Makanan (Food Quantities)",
    indicator: "Memilih pronomina jamak yang sesuai dengan verba (they)",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    questionText: "Aldo, Bagas, and Tito bring lunchboxes from home. ____ share three slices of watermelon.",
    options: [
      { text: "It", explanation: "'It' digunakan untuk satu benda atau hewan." },
      { text: "He", explanation: "'He' hanya menggantikan satu anak laki-laki." },
      { text: "She", explanation: "'She' hanya menggantikan satu anak perempuan." },
      { text: "They", isCorrect: true, explanation: "Tiga orang (Aldo, Bagas, Tito) bersifat jamak sehingga memakai pronomina 'They'." },
    ],
    explanation:
      "Karena subjek terdiri dari tiga anak (jamak), kata ganti yang tepat adalah 'They' yang dipasangkan dengan kata kerja dasar 'share'.",
  },
  {
    kisiNumber: 7,
    questionType: "pg",
    bab: "Uang dan Harga (Money and Prices)",
    indicator: "Membaca harga pada label barang dan memilih tulisan katanya",
    cognitiveLevel: "C2",
    difficulty: "mudah",
    stimulusText: "PRICE TAG / LABEL HARGA — Sports Shoes (Sepatu Olahraga): Rp85.000",
    questionText:
      "Berdasarkan label harga sepatu olahraga di atas (Rp85.000), penulisan nominal harga dalam bahasa Inggris yang tepat adalah ...",
    options: [
      { text: "Eighteen thousand rupiahs", explanation: "Eighteen thousand berarti Rp18.000." },
      { text: "Eighty-five thousand rupiahs", isCorrect: true, explanation: "85.000 dibaca 'eighty-five thousand rupiahs'." },
      { text: "Fifty-eight thousand rupiahs", explanation: "Fifty-eight thousand berarti Rp58.000." },
      { text: "Eighty-five hundred rupiahs", explanation: "'Hundred' berarti ratus, bukan ribu." },
    ],
    explanation:
      "Angka 85 adalah 'eighty-five' dan ribuan adalah 'thousand'. Jadi Rp85.000 ditulis 'eighty-five thousand rupiahs'.",
  },
  {
    kisiNumber: 7,
    questionType: "pg",
    bab: "Uang dan Harga (Money and Prices)",
    indicator: "Membaca harga pada label barang dan memilih tulisan katanya",
    cognitiveLevel: "C2",
    difficulty: "mudah",
    stimulusText: "PRICE TAG / LABEL HARGA — Rain Jacket (Jaket Hujan): Rp63.000",
    questionText:
      "Perhatikan label harga jaket hujan di atas (Rp63.000). Cara membaca harga tersebut dalam bahasa Inggris adalah ...",
    options: [
      { text: "Sixty-three thousand rupiahs", isCorrect: true, explanation: "63 adalah 'sixty-three' dan ribu adalah 'thousand', jadi Rp63.000 = sixty-three thousand rupiahs." },
      { text: "Thirty-six thousand rupiahs", explanation: "Thirty-six thousand berarti Rp36.000." },
      { text: "Sixteen thousand three hundred rupiahs", explanation: "Sixteen thousand three hundred berarti Rp16.300." },
      { text: "Sixty-three hundred rupiahs", explanation: "'Hundred' artinya ratus, bukan ribu." },
    ],
    explanation:
      "Angka 63 dalam bahasa Inggris adalah 'sixty-three' dan ribuan adalah 'thousand', sehingga Rp63.000 dibaca 'sixty-three thousand rupiahs'.",
  },
  {
    kisiNumber: 8,
    questionType: "pg",
    bab: "Uang dan Harga (Money and Prices)",
    indicator: "Mengubah bilangan dalam kata menjadi angka rupiah",
    cognitiveLevel: "C2",
    difficulty: "mudah",
    questionText:
      "A hardcover notebook costs thirty-four thousand five hundred rupiahs. Harga buku catatan tersebut dalam angka rupiah adalah ...",
    options: [
      { text: "Rp34.050", explanation: "Rp34.050 dibaca thirty-four thousand fifty rupiahs." },
      { text: "Rp43.500", explanation: "43 adalah forty-three, bukan thirty-four." },
      { text: "Rp34.500", isCorrect: true, explanation: "Thirty-four thousand (34.000) + five hundred (500) = Rp34.500." },
      { text: "Rp35.400", explanation: "Rp35.400 adalah thirty-five thousand four hundred." },
    ],
    explanation:
      "'Thirty-four thousand' = 34.000 dan 'five hundred' = 500. Jika digabung menjadi Rp34.500.",
  },
  {
    kisiNumber: 8,
    questionType: "pg",
    bab: "Uang dan Harga (Money and Prices)",
    indicator: "Mengubah bilangan dalam kata menjadi angka rupiah",
    cognitiveLevel: "C2",
    difficulty: "mudah",
    questionText:
      "A box of colored pencils costs nineteen thousand two hundred rupiahs. Nominal harga tersebut jika ditulis dengan angka adalah ...",
    options: [
      { text: "Rp19.200", isCorrect: true, explanation: "Nineteen thousand (19.000) + two hundred (200) = Rp19.200." },
      { text: "Rp90.200", explanation: "90 adalah ninety, bukan nineteen." },
      { text: "Rp19.020", explanation: "Rp19.020 adalah nineteen thousand twenty." },
      { text: "Rp12.900", explanation: "Rp12.900 adalah twelve thousand nine hundred." },
    ],
    explanation:
      "'Nineteen thousand' berarti 19.000 dan 'two hundred' berarti 200, sehingga totalnya adalah Rp19.200.",
  },
  {
    kisiNumber: 9,
    questionType: "pg",
    bab: "Uang dan Harga (Money and Prices)",
    indicator: "Membandingkan harga pada menu untuk menentukan yang termahal",
    cognitiveLevel: "C4",
    difficulty: "sulit",
    stimulusText: MENU_WARUNG_B,
    questionText: "Look at the Warung Nusantara menu above. Which item is the most expensive?",
    options: [
      { text: "Chicken Soto", explanation: "Harga Chicken Soto Rp16.000, lebih murah dari Chicken Satay." },
      { text: "Chicken Satay", isCorrect: true, explanation: "Chicken Satay seharga Rp26.500, paling mahal dibandingkan semua menu lainnya." },
      { text: "Savory Rice", explanation: "Harga Savory Rice Rp14.000." },
      { text: "Iced Orange", explanation: "Harga Iced Orange Rp7.000." },
    ],
    explanation:
      "'The most expensive' berarti paling mahal. Dari daftar menu Warung Nusantara, Chicken Satay (Rp26.500) memiliki harga tertinggi.",
  },
  {
    kisiNumber: 9,
    questionType: "pg",
    bab: "Uang dan Harga (Money and Prices)",
    indicator: "Membandingkan harga pada menu untuk menentukan yang termahal",
    cognitiveLevel: "C4",
    difficulty: "sulit",
    stimulusText: MENU_BAKERY_C,
    questionText: "According to the Toko Roti Ceria menu above, which food or drink is the most expensive?",
    options: [
      { text: "Cheese Sandwich", explanation: "Harga Cheese Sandwich Rp17.000." },
      { text: "Vanilla Milkshake", explanation: "Harga Vanilla Milkshake Rp15.000." },
      { text: "Chocolate Muffin", explanation: "Harga Chocolate Muffin Rp12.500." },
      { text: "Strawberry Tart", isCorrect: true, explanation: "Strawberry Tart berharga Rp29.000, yang tertinggi pada daftar menu." },
    ],
    explanation:
      "Dengan membandingkan seluruh harga (Rp9.500, Rp12.500, Rp15.000, Rp17.000, dan Rp29.000), item termahal adalah Strawberry Tart (Rp29.000).",
  },
  {
    kisiNumber: 10,
    questionType: "pg",
    bab: "Sakit (Illness)",
    indicator: "Menggunakan has/have yang tepat dengan subjek she dalam dialog",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    stimulusText:
      'DIALOG — Di Ruang Musik\nMusic Teacher: "Why isn\'t Nina joining choir practice today?"\nCici: "She ____ a bad cough and is drinking warm honey water."',
    questionText: "Kata kerja yang benar untuk melengkapi jawaban Cici pada dialog tersebut adalah ...",
    options: [
      { text: "have", explanation: "'have' dipakai untuk subjek I, you, we, atau they." },
      { text: "has", isCorrect: true, explanation: "Subjek tunggal 'She' harus dipasangkan dengan 'has'." },
      { text: "having", explanation: "Tidak tepat dipakai langsung tanpa to be." },
      { text: "is", explanation: "'She is a bad cough' salah makna; keluhan penyakit memakai 'has'." },
    ],
    explanation:
      "Untuk menyatakan keluhan sakit dengan subjek orang ketiga tunggal 'She', kata kerja yang tepat adalah 'has' (She has a bad cough).",
  },
  {
    kisiNumber: 10,
    questionType: "pg",
    bab: "Sakit (Illness)",
    indicator: "Menggunakan has/have yang tepat dengan subjek she dalam dialog",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    stimulusText:
      'DIALOG — Di Lapangan Sekolah\nCoach: "Where is Putri? She didn\'t join the warm-up."\nDewi: "She ____ a sore throat, Coach. She is resting in the health room."',
    questionText: "Kata kerja yang tepat untuk melengkapi kalimat Dewi di atas adalah ...",
    options: [
      { text: "has", isCorrect: true, explanation: "Subjek 'She' menggunakan 'has' untuk menyatakan keluhan sakit." },
      { text: "have", explanation: "'have' hanya untuk subjek I, you, we, dan they." },
      { text: "are", explanation: "'are' dipakai untuk subjek jamak dan bukan kata kerja untuk 'a sore throat'." },
      { text: "having", explanation: "Tidak bisa berdiri sendiri tanpa to be." },
    ],
    explanation:
      "Pola kalimat menyatakan sakit untuk subjek tunggal 'She' adalah 'She has + nama penyakit' (She has a sore throat).",
  },
  {
    kisiNumber: 11,
    questionType: "pg",
    bab: "Sakit (Illness)",
    indicator: "Menentukan bagian tubuh yang sakit berdasarkan gambar",
    cognitiveLevel: "C2",
    difficulty: "mudah",
    stimulusText:
      "DESKRIPSI GAMBAR — Seorang anak laki-laki duduk membungkuk sambil memegangi perutnya dengan kedua tangan, wajahnya tampak kesakitan, dan di meja sampingnya ada semangkuk mi yang sangat pedas.",
    questionText: "Based on the picture description above, what is wrong with the boy?",
    options: [
      { text: "He has a stomachache", isCorrect: true, explanation: "Memegangi perut sambil meringis menunjukkan sakit perut ('stomachache')." },
      { text: "He has an earache", explanation: "'Earache' berarti sakit telinga." },
      { text: "He has a toothache", explanation: "'Toothache' berarti sakit gigi." },
      { text: "He has a sore eye", explanation: "'Sore eye' berarti sakit mata." },
    ],
    explanation:
      "Anak pada ilustrasi memegangi perutnya setelah makan makanan sangat pedas, yang menandakan sakit perut ('stomachache').",
  },
  {
    kisiNumber: 11,
    questionType: "pg",
    bab: "Sakit (Illness)",
    indicator: "Menentukan bagian tubuh yang sakit berdasarkan gambar",
    cognitiveLevel: "C2",
    difficulty: "mudah",
    stimulusText:
      "DESKRIPSI GAMBAR — Seorang anak perempuan berselimut tebal di sofa, hidungnya memerah, dan ia terus bersin sambil memegang sekotak tisu.",
    questionText: "Read the picture description above. What illness does the girl have?",
    options: [
      { text: "She has a toothache", explanation: "'Toothache' adalah sakit gigi." },
      { text: "She has an earache", explanation: "'Earache' adalah sakit telinga." },
      { text: "She has a cold", isCorrect: true, explanation: "Bersin-bersin dan hidung merah memakai tisu menandakan flu/pilek ('a cold')." },
      { text: "She has a backache", explanation: "'Backache' adalah sakit punggung." },
    ],
    explanation:
      "Gejala bersin-bersin dan hidung memerah yang memerlukan banyak tisu menunjukkan flu/pilek ('a cold').",
  },
  {
    kisiNumber: 12,
    questionType: "pg",
    bab: "Sakit (Illness)",
    indicator: "Menjawab pertanyaan Does he have ...? berdasarkan gambar",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    stimulusText:
      "DESKRIPSI GAMBAR — Seorang anak laki-laki berbaring di tempat tidur dengan kompres dingin di dahinya dan termometer di sampingnya menunjukkan suhu 39°C (demam).",
    questionText: "Look at the picture description above. Does he have a fever?",
    options: [
      { text: "Yes, he does.", isCorrect: true, explanation: "Suhu tubuh 39°C dan kompres dahi menunjukkan demam (fever), jadi jawabannya 'Yes, he does.'." },
      { text: "No, he doesn't.", explanation: "Salah, ciri-ciri pada gambar jelas menunjukkan demam." },
      { text: "Yes, he is.", explanation: "Pertanyaan diawali 'Does he...', maka jawabannya harus memakai 'does', bukan 'is'." },
      { text: "Yes, she does.", explanation: "Subjek pada gambar adalah anak laki-laki ('he'), bukan 'she'." },
    ],
    explanation:
      "Karena anak laki-laki tersebut memang mengalami demam (fever), pertanyaan 'Does he have a fever?' dijawab positif dengan 'Yes, he does.'",
  },
  {
    kisiNumber: 12,
    questionType: "pg",
    bab: "Sakit (Illness)",
    indicator: "Menjawab pertanyaan Does he have ...? berdasarkan gambar",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    stimulusText:
      "DESKRIPSI GAMBAR — Seorang anak laki-laki menutup telinga kirinya dengan telapak tangan sambil mengerutkan kening karena telinganya nyeri (sakit telinga).",
    questionText: "Based on the picture description above, does he have a toothache?",
    options: [
      { text: "Yes, he does.", explanation: "Salah, ia mengalami sakit telinga (earache), bukan sakit gigi (toothache)." },
      { text: "No, he isn't.", explanation: "Pertanyaan 'Does he...' dijawab dengan 'doesn't', bukan 'isn't'." },
      { text: "No, he doesn't.", isCorrect: true, explanation: "Ia sakit telinga, bukan sakit gigi, sehingga jawaban negatif yang benar adalah 'No, he doesn't.'." },
      { text: "No, they don't.", explanation: "Subjeknya tunggal ('he'), bukan jamak ('they')." },
    ],
    explanation:
      "Anak laki-laki itu sakit telinga (earache), bukan sakit gigi (toothache). Maka jawaban yang benar untuk 'Does he have...?' adalah 'No, he doesn't.'",
  },
  {
    kisiNumber: 13,
    questionType: "pg",
    bab: "Pakaian (Clothes)",
    indicator: "Mendeskripsikan pakaian yang dikenakan seseorang berdasarkan gambar",
    cognitiveLevel: "C2",
    difficulty: "mudah",
    stimulusText:
      "DESKRIPSI GAMBAR — Rina hendak mengikuti latihan Pramuka di sekolah. Ia mengenakan kemeja cokelat (brown shirt), rok cokelat (brown skirt), dan sepatu hitam (black shoes).",
    questionText: "Based on the picture description above, what is Rina wearing?",
    options: [
      { text: "She is wearing a brown shirt and a brown skirt.", isCorrect: true, explanation: "Sesuai deskripsi seragam Pramuka Rina: kemeja cokelat dan rok cokelat." },
      { text: "She is wearing a white dress and yellow sandals.", explanation: "Tidak sesuai jenis maupun warna pakaian Rina." },
      { text: "He is wearing a brown T-shirt and blue shorts.", explanation: "Salah kata ganti subjek ('He') dan jenis pakaian." },
      { text: "She is wearing a red raincoat and green boots.", explanation: "Raincoat dan boots dipakai saat hujan, bukan latihan Pramuka." },
    ],
    explanation:
      "Rina (perempuan -> She) mengenakan kemeja cokelat ('a brown shirt') dan rok cokelat ('a brown skirt').",
  },
  {
    kisiNumber: 13,
    questionType: "pg",
    bab: "Pakaian (Clothes)",
    indicator: "Mendeskripsikan pakaian yang dikenakan seseorang berdasarkan gambar",
    cognitiveLevel: "C2",
    difficulty: "mudah",
    stimulusText:
      "DESKRIPSI GAMBAR — Dimas sedang berolahraga di lapangan sekolah. Ia memakai kaus hijau (green T-shirt), celana pendek hitam (black shorts), dan sepatu kets putih (white sneakers).",
    questionText: "Read the picture description above. What is Dimas wearing?",
    options: [
      { text: "He is wearing a purple jacket and brown trousers.", explanation: "Warna dan jenis pakaian tidak sesuai dengan deskripsi." },
      { text: "He is wearing a green T-shirt and black shorts.", isCorrect: true, explanation: "Tepat menggambarkan kaus hijau ('green T-shirt') dan celana pendek hitam ('black shorts')." },
      { text: "She is wearing a green skirt and white socks.", explanation: "Dimas anak laki-laki ('He'), bukan perempuan ('She')." },
      { text: "He is wearing blue pajamas and slippers.", explanation: "Pajamas adalah baju tidur, bukan pakaian olahraga." },
    ],
    explanation:
      "Dimas mengenakan pakaian olahraga berupa kaus hijau ('a green T-shirt') dan celana pendek hitam ('black shorts').",
  },
  {
    kisiNumber: 14,
    questionType: "pg",
    bab: "Pakaian (Clothes)",
    indicator: "Menjawab pertanyaan Is he wearing ...? berdasarkan gambar",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    stimulusText:
      "DESKRIPSI GAMBAR — Arya berlibur ke pegunungan yang sejuk. Ia memakai jaket biru tua, syal merah di lehernya, dan celana panjang abu-abu. Kepalanya tidak memakai topi apa pun.",
    questionText: "Look at the picture description of Arya above. Is he wearing a hat?",
    options: [
      { text: "Yes, he is.", explanation: "Salah, pada deskripsi disebutkan kepalanya tidak memakai topi." },
      { text: "No, he isn't.", isCorrect: true, explanation: "Arya tidak memakai topi, sehingga jawaban negatif yang tepat untuk 'Is he...' adalah 'No, he isn't.'." },
      { text: "No, he doesn't.", explanation: "Pertanyaan memakai 'Is he...', jadi jawaban singkatnya harus memakai 'isn't', bukan 'doesn't'." },
      { text: "No, she isn't.", explanation: "Arya laki-laki, sehingga kata gantinya 'he'." },
    ],
    explanation:
      "Karena Arya tidak mengenakan topi, pertanyaan 'Is he wearing a hat?' dijawab negatif menggunakan 'No, he isn't.'",
  },
  {
    kisiNumber: 14,
    questionType: "pg",
    bab: "Pakaian (Clothes)",
    indicator: "Menjawab pertanyaan Is he wearing ...? berdasarkan gambar",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    stimulusText:
      "DESKRIPSI GAMBAR — Gilang bersiap mengikuti upacara bendera hari Senin. Ia mengenakan kemeja putih rapi, sabuk hitam (black belt), celana merah, dan topi merah putih.",
    questionText: "Based on the picture description of Gilang above, is he wearing a black belt?",
    options: [
      { text: "Yes, he does.", explanation: "Pertanyaan diawali 'Is he...', sehingga jawabannya memakai 'is', bukan 'does'." },
      { text: "No, he isn't.", explanation: "Salah, pada deskripsi tertulis Gilang mengenakan sabuk hitam." },
      { text: "Yes, he is.", isCorrect: true, explanation: "Gilang memakai sabuk hitam (black belt), maka jawabannya 'Yes, he is.'." },
      { text: "Yes, she is.", explanation: "Subjek Gilang adalah laki-laki ('he')." },
    ],
    explanation:
      "Gilang mengenakan sabuk hitam sesuai keterangan gambar, sehingga jawaban singkat yang tepat adalah 'Yes, he is.'",
  },
  {
    kisiNumber: 15,
    questionType: "pg",
    bab: "Pakaian (Clothes)",
    indicator: "Memilih kalimat yang tepat untuk mendeskripsikan pakaian berdasarkan gambar",
    cognitiveLevel: "C2",
    difficulty: "sedang",
    stimulusText:
      "DESKRIPSI GAMBAR — Seorang anak perempuan hadir di acara ulang tahun temannya. Ia mengenakan gaun merah muda (pink dress) dan sepatu putih (white shoes).",
    questionText:
      "Kalimat bahasa Inggris yang paling tepat untuk mendeskripsikan pakaian anak perempuan pada deskripsi gambar tersebut adalah ...",
    options: [
      { text: "She is wearing a pink dress and white shoes.", isCorrect: true, explanation: "Urutan kata sifat + benda tepat: 'pink dress' (gaun merah muda) dan 'white shoes' (sepatu putih)." },
      { text: "She is wearing a dress pink and shoes white.", explanation: "Urutan kata sifat dalam bahasa Inggris harus berada sebelum kata benda." },
      { text: "He is wearing a pink shirt and white boots.", explanation: "Salah subjek ('He') serta jenis pakaian." },
      { text: "She is wearing a blue sweater and black sandals.", explanation: "Warna dan jenis pakaian tidak sesuai dengan deskripsi." },
    ],
    explanation:
      "Dalam bahasa Inggris, kata sifat warna mendahului kata benda: 'pink dress' dan 'white shoes', dengan subjek perempuan 'She'.",
  },
  {
    kisiNumber: 15,
    questionType: "pg",
    bab: "Pakaian (Clothes)",
    indicator: "Memilih kalimat yang tepat untuk mendeskripsikan pakaian berdasarkan gambar",
    cognitiveLevel: "C2",
    difficulty: "sedang",
    stimulusText:
      "DESKRIPSI GAMBAR — Seorang anak laki-laki hendak tidur malam. Ia mengenakan piyama biru (blue pajamas) dan kaus kaki abu-abu (grey socks).",
    questionText:
      "Kalimat deskripsi yang tepat sesuai keterangan pakaian anak laki-laki di atas adalah ...",
    options: [
      { text: "He is wearing pajamas blue and socks grey.", explanation: "Kata sifat warna harus diletakkan sebelum kata benda." },
      { text: "She is wearing blue pajamas and grey socks.", explanation: "Salah subjek; anak pada gambar adalah laki-laki ('He')." },
      { text: "He is wearing a red uniform and black shoes.", explanation: "Tidak sesuai dengan pakaian tidur pada deskripsi." },
      { text: "He is wearing blue pajamas and grey socks.", isCorrect: true, explanation: "Subjek 'He' tepat dan susunan kata sifat + benda benar ('blue pajamas' dan 'grey socks')." },
    ],
    explanation:
      "Anak laki-laki ('He') mengenakan piyama biru ('blue pajamas') dan kaus kaki abu-abu ('grey socks').",
  },

  // === ISIAN SINGKAT (Kisi 16–20, Variasi B & C) ===
  {
    kisiNumber: 16,
    questionType: "isian",
    bab: "Rasa (Tastes)",
    indicator: "Mengubah kalimat tunggal menjadi kalimat jamak (candy -> candies)",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      'Ubahlah kalimat tunggal berikut menjadi bentuk jamak (plural): "This strawberry is sour." -> "These ____ are sour." (Tulis bentuk jamak dari strawberry atau seluruh kalimatnya)',
    acceptedAnswers: [
      "strawberries",
      "these strawberries are sour",
      "these strawberries are sour.",
    ],
    modelAnswer: "These strawberries are sour.",
    rubric: {
      concepts: [{ label: "Bentuk jamak strawberries", variants: ["strawberries"] }],
      referenceAnswer: "These strawberries are sour.",
    },
    explanation:
      "Kata benda 'strawberry' berakhiran konsonan + 'y'. Saat diubah menjadi jamak, huruf 'y' berubah menjadi 'ies' -> 'strawberries'.",
  },
  {
    kisiNumber: 16,
    questionType: "isian",
    bab: "Rasa (Tastes)",
    indicator: "Mengubah kalimat tunggal menjadi kalimat jamak (candy -> candies)",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      'Ubahlah kalimat tunggal berikut menjadi bentuk jamak (plural): "This cherry is sweet." -> "These ____ are sweet." (Tulis bentuk jamak dari cherry atau seluruh kalimatnya)',
    acceptedAnswers: [
      "cherries",
      "these cherries are sweet",
      "these cherries are sweet.",
    ],
    modelAnswer: "These cherries are sweet.",
    rubric: {
      concepts: [{ label: "Bentuk jamak cherries", variants: ["cherries"] }],
      referenceAnswer: "These cherries are sweet.",
    },
    explanation:
      "Karena 'cherry' diakhiri huruf konsonan 'r' + 'y', bentuk jamaknya mengubah 'y' menjadi 'ies' sehingga menjadi 'cherries'.",
  },
  {
    kisiNumber: 17,
    questionType: "isian",
    bab: "Satuan Jumlah Makanan (Food Quantities)",
    indicator: "Menerjemahkan kalimat sederhana dengan satuan 'a cup of'",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      'Terjemahkan ke dalam bahasa Inggris dengan satuan yang tepat: "Ibu minum secangkir teh hangat."',
    acceptedAnswers: [
      "mother drinks a cup of warm tea",
      "my mother drinks a cup of warm tea",
      "mom drinks a cup of warm tea",
      "mother drinks a cup of hot tea",
      "a cup of warm tea",
    ],
    modelAnswer: "Mother drinks a cup of warm tea.",
    rubric: {
      orderMatters: true,
      concepts: [
        { label: "Subjek Mother/Mom", variants: ["mother", "mom", "my mother"] },
        { label: "Verba drinks", variants: ["drinks", "drink"] },
        { label: "Satuan a cup of warm tea", variants: ["a cup of warm tea", "cup of warm tea", "a cup of hot tea"], weight: 2 },
      ],
      referenceAnswer: "Mother drinks a cup of warm tea.",
    },
    explanation:
      "'Secangkir teh hangat' adalah 'a cup of warm tea'. Dengan subjek tunggal 'Mother', kata kerja menjadi 'drinks': 'Mother drinks a cup of warm tea.'",
  },
  {
    kisiNumber: 17,
    questionType: "isian",
    bab: "Satuan Jumlah Makanan (Food Quantities)",
    indicator: "Menerjemahkan kalimat sederhana dengan satuan 'a cup of'",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      'Terjemahkan ke dalam bahasa Inggris dengan satuan yang tepat: "Nenek minum secangkir cokelat panas."',
    acceptedAnswers: [
      "grandmother drinks a cup of hot chocolate",
      "grandma drinks a cup of hot chocolate",
      "my grandmother drinks a cup of hot chocolate",
      "a cup of hot chocolate",
    ],
    modelAnswer: "Grandmother drinks a cup of hot chocolate.",
    rubric: {
      orderMatters: true,
      concepts: [
        { label: "Subjek Grandmother/Grandma", variants: ["grandmother", "grandma", "my grandmother"] },
        { label: "Verba drinks", variants: ["drinks", "drink"] },
        { label: "Satuan a cup of hot chocolate", variants: ["a cup of hot chocolate", "cup of hot chocolate"], weight: 2 },
      ],
      referenceAnswer: "Grandmother drinks a cup of hot chocolate.",
    },
    explanation:
      "'Secangkir cokelat panas' dalam bahasa Inggris adalah 'a cup of hot chocolate'. Kalimat lengkapnya: 'Grandmother drinks a cup of hot chocolate.'",
  },
  {
    kisiNumber: 18,
    questionType: "isian",
    bab: "Uang dan Harga (Money and Prices)",
    indicator: "Menuliskan nominal rupiah dalam bahasa Inggris",
    cognitiveLevel: "C2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText: "Tuliskan nominal harga Rp15.000 dalam kata bahasa Inggris!",
    acceptedAnswers: [
      "fifteen thousand rupiahs",
      "fifteen thousand rupiah",
      "fifteen thousand",
    ],
    modelAnswer: "Fifteen thousand rupiahs",
    rubric: {
      orderMatters: true,
      concepts: [
        { label: "Fifteen (15)", variants: ["fifteen"] },
        { label: "Thousand (ribu)", variants: ["thousand"] },
        { label: "Rupiah(s)", variants: ["rupiah", "rupiahs"] },
      ],
      referenceAnswer: "Fifteen thousand rupiahs",
    },
    explanation:
      "Angka 15 adalah 'fifteen', ribuan adalah 'thousand', dan mata uangnya 'rupiahs'. Jadi Rp15.000 ditulis 'fifteen thousand rupiahs'.",
  },
  {
    kisiNumber: 18,
    questionType: "isian",
    bab: "Uang dan Harga (Money and Prices)",
    indicator: "Menuliskan nominal rupiah dalam bahasa Inggris",
    cognitiveLevel: "C2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText: "Tuliskan nominal harga Rp38.000 dalam kata bahasa Inggris!",
    acceptedAnswers: [
      "thirty-eight thousand rupiahs",
      "thirty eight thousand rupiahs",
      "thirty-eight thousand rupiah",
      "thirty eight thousand rupiah",
      "thirty-eight thousand",
      "thirty eight thousand",
    ],
    modelAnswer: "Thirty-eight thousand rupiahs",
    rubric: {
      orderMatters: true,
      concepts: [
        { label: "Thirty-eight (38)", variants: ["thirty eight", "thirty-eight"] },
        { label: "Thousand (ribu)", variants: ["thousand"] },
        { label: "Rupiah(s)", variants: ["rupiah", "rupiahs"] },
      ],
      referenceAnswer: "Thirty-eight thousand rupiahs",
    },
    explanation:
      "Angka 38 adalah 'thirty-eight' dan ribuan adalah 'thousand'. Jadi Rp38.000 ditulis 'thirty-eight thousand rupiahs'.",
  },
  {
    kisiNumber: 19,
    questionType: "isian",
    bab: "Sakit (Illness)",
    indicator: "Melengkapi kalimat dengan nama penyakit (earache)",
    cognitiveLevel: "C1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText: "Tania ate too much spicy food and now her stomach hurts. She has a ____.",
    acceptedAnswers: ["stomachache", "stomach ache"],
    modelAnswer: "stomachache",
    rubric: {
      concepts: [{ label: "Nama penyakit stomachache", variants: ["stomachache", "stomach ache"] }],
      referenceAnswer: "stomachache",
    },
    explanation:
      "Sakit perut dalam bahasa Inggris disebut 'stomachache' (stomach = perut, ache = sakit/nyeri).",
  },
  {
    kisiNumber: 19,
    questionType: "isian",
    bab: "Sakit (Illness)",
    indicator: "Melengkapi kalimat dengan nama penyakit (earache)",
    cognitiveLevel: "C1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Bagus ate too many sweet candies and forgot to brush his teeth. Now his tooth hurts. He has a ____.",
    acceptedAnswers: ["toothache", "tooth ache"],
    modelAnswer: "toothache",
    rubric: {
      concepts: [{ label: "Nama penyakit toothache", variants: ["toothache", "tooth ache"] }],
      referenceAnswer: "toothache",
    },
    explanation:
      "Sakit gigi dalam bahasa Inggris adalah 'toothache' (tooth = gigi, ache = nyeri/sakit).",
  },
  {
    kisiNumber: 20,
    questionType: "isian",
    bab: "Pakaian (Clothes)",
    indicator: "Melengkapi kalimat dengan nama pakaian (hat/cap)",
    cognitiveLevel: "C1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "It is raining heavily outside. Put on your ____ before walking home so your uniform stays dry!",
    acceptedAnswers: ["raincoat", "rain coat"],
    modelAnswer: "raincoat",
    rubric: {
      concepts: [{ label: "Nama pakaian raincoat", variants: ["raincoat", "rain coat"] }],
      referenceAnswer: "raincoat",
    },
    explanation:
      "Pakaian pelindung yang dikenakan saat hujan deras adalah jas hujan, dalam bahasa Inggris disebut 'raincoat'.",
  },
  {
    kisiNumber: 20,
    questionType: "isian",
    bab: "Pakaian (Clothes)",
    indicator: "Melengkapi kalimat dengan nama pakaian (hat/cap)",
    cognitiveLevel: "C1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "The air in the mountain village is very cold tonight. Wear your thick ____ to keep your body warm!",
    acceptedAnswers: ["jacket", "sweater", "coat", "jacket/sweater"],
    modelAnswer: "jacket / sweater",
    rubric: {
      concepts: [{ label: "Nama pakaian hangat jacket/sweater/coat", variants: ["jacket", "sweater", "coat"] }],
      referenceAnswer: "jacket",
    },
    explanation:
      "Untuk menghangatkan tubuh di udara dingin, kita memakai jaket ('jacket'), sweter ('sweater'), atau mantel ('coat').",
  },

  // === ESAI (Kisi 21–25, Variasi B & C) ===
  {
    kisiNumber: 21,
    questionType: "esai",
    bab: "Uang dan Harga (Money and Prices)",
    indicator: "Menjumlahkan dua harga pada menu dan menuliskan hasilnya dalam kata",
    cognitiveLevel: "C4",
    difficulty: "sulit",
    maxPoints: 4,
    stimulusText: MENU_WARUNG_B,
    questionText:
      "Bayu orders one plate of Savory Rice and one glass of Iced Orange from the Warung Nusantara menu above. Calculate the total price and write the total in English words!",
    modelAnswer:
      "Rp14.000 + Rp7.000 = Rp21.000. The total price is twenty-one thousand rupiahs.",
    rubric: {
      concepts: [
        { label: "Total angka Rp21.000 / 21000", variants: ["21000", "21.000", "rp21000", "rp21.000"], weight: 1 },
        { label: "Kata twenty one", variants: ["twenty one", "twenty-one"], weight: 2 },
        { label: "Kata thousand", variants: ["thousand"], weight: 1 },
        { label: "Kata rupiah(s)", variants: ["rupiah", "rupiahs"], weight: 1 },
      ],
      referenceAnswer: "The total price is twenty-one thousand rupiahs.",
    },
    explanation:
      "Harga Savory Rice Rp14.000 + Iced Orange Rp7.000 = Rp21.000. Dalam kata bahasa Inggris ditulis 'twenty-one thousand rupiahs'.",
  },
  {
    kisiNumber: 21,
    questionType: "esai",
    bab: "Uang dan Harga (Money and Prices)",
    indicator: "Menjumlahkan dua harga pada menu dan menuliskan hasilnya dalam kata",
    cognitiveLevel: "C4",
    difficulty: "sulit",
    maxPoints: 4,
    stimulusText: MENU_BAKERY_C,
    questionText:
      "Lestari buys one Cheese Sandwich and one Vanilla Milkshake from the Toko Roti Ceria menu above. Calculate the total price and write the result in English words!",
    modelAnswer:
      "Rp17.000 + Rp15.000 = Rp32.000. The total price is thirty-two thousand rupiahs.",
    rubric: {
      concepts: [
        { label: "Total angka Rp32.000 / 32000", variants: ["32000", "32.000", "rp32000", "rp32.000"], weight: 1 },
        { label: "Kata thirty two", variants: ["thirty two", "thirty-two"], weight: 2 },
        { label: "Kata thousand", variants: ["thousand"], weight: 1 },
        { label: "Kata rupiah(s)", variants: ["rupiah", "rupiahs"], weight: 1 },
      ],
      referenceAnswer: "The total price is thirty-two thousand rupiahs.",
    },
    explanation:
      "Harga Cheese Sandwich Rp17.000 + Vanilla Milkshake Rp15.000 = Rp32.000. Dalam kata bahasa Inggris ditulis 'thirty-two thousand rupiahs'.",
  },
  {
    kisiNumber: 22,
    questionType: "esai",
    bab: "Sakit (Illness)",
    indicator: "Menjawab pertanyaan tentang keluhan sakit berdasarkan gambar dengan kalimat lengkap",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText:
      "DESKRIPSI GAMBAR — Sinta duduk di kursi sambil menutup mulutnya dan batuk terus-menerus (cough). Di meja di depannya ada segelas air hangat.",
    questionText:
      'Read the picture description above. Answer the question in a complete English sentence: "What is the matter with Sinta?"',
    modelAnswer: "She has a cough.",
    rubric: {
      orderMatters: true,
      concepts: [
        { label: "Subjek She / Sinta", variants: ["she", "sinta", "the girl"] },
        { label: "Verba has", variants: ["has"] },
        { label: "Keluhan cough", variants: ["cough", "a cough"], weight: 2 },
      ],
      referenceAnswer: "She has a cough.",
    },
    explanation:
      "Sinta mengalami batuk ('a cough'). Kalimat lengkap yang tepat dalam bahasa Inggris adalah 'She has a cough.' atau 'Sinta has a cough.'",
  },
  {
    kisiNumber: 22,
    questionType: "esai",
    bab: "Sakit (Illness)",
    indicator: "Menjawab pertanyaan tentang keluhan sakit berdasarkan gambar dengan kalimat lengkap",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText:
      "DESKRIPSI GAMBAR — Beni terbaring lemah di kasur dengan kompres air hangat di dahinya karena badannya panas tinggi (fever).",
    questionText:
      'Read the picture description above. Answer the question in a complete English sentence: "What is the matter with Beni?"',
    modelAnswer: "He has a fever.",
    rubric: {
      orderMatters: true,
      concepts: [
        { label: "Subjek He / Beni", variants: ["he", "beni", "the boy"] },
        { label: "Verba has", variants: ["has"] },
        { label: "Keluhan fever", variants: ["fever", "a fever"], weight: 2 },
      ],
      referenceAnswer: "He has a fever.",
    },
    explanation:
      "Beni mengalami demam ('a fever'). Kalimat lengkap yang tepat adalah 'He has a fever.' atau 'Beni has a fever.'",
  },
  {
    kisiNumber: 23,
    questionType: "esai",
    bab: "Pakaian (Clothes)",
    indicator: "Menyusun kalimat seru What a ...! dengan urutan kata sifat yang benar",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    maxPoints: 4,
    questionText:
      "Susunlah kata-kata acak berikut menjadi kalimat seru bahasa Inggris yang benar: [jacket / cool / blue / What / a / !]",
    modelAnswer: "What a cool blue jacket!",
    rubric: {
      orderMatters: true,
      concepts: [
        { label: "What a", variants: ["what a"] },
        { label: "Kata sifat opini (cool)", variants: ["cool"] },
        { label: "Kata sifat warna (blue)", variants: ["blue"] },
        { label: "Kata benda (jacket)", variants: ["jacket"] },
      ],
      referenceAnswer: "What a cool blue jacket!",
    },
    explanation:
      "Urutan kalimat seru yang benar: What + a + opinion adjective (cool) + color adjective (blue) + noun (jacket) + ! -> 'What a cool blue jacket!'",
  },
  {
    kisiNumber: 23,
    questionType: "esai",
    bab: "Pakaian (Clothes)",
    indicator: "Menyusun kalimat seru What a ...! dengan urutan kata sifat yang benar",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    maxPoints: 4,
    questionText:
      "Susunlah kata-kata acak berikut menjadi kalimat seru bahasa Inggris yang benar: [hat / beautiful / yellow / What / a / !]",
    modelAnswer: "What a beautiful yellow hat!",
    rubric: {
      orderMatters: true,
      concepts: [
        { label: "What a", variants: ["what a"] },
        { label: "Kata sifat opini (beautiful)", variants: ["beautiful"] },
        { label: "Kata sifat warna (yellow)", variants: ["yellow"] },
        { label: "Kata benda (hat)", variants: ["hat"] },
      ],
      referenceAnswer: "What a beautiful yellow hat!",
    },
    explanation:
      "Pola kalimat seru: What + a + kata sifat opini (beautiful) + kata sifat warna (yellow) + kata benda (hat) + ! -> 'What a beautiful yellow hat!'",
  },
  {
    kisiNumber: 24,
    questionType: "esai",
    bab: "Satuan Jumlah Makanan (Food Quantities)",
    indicator: "Menerjemahkan kalimat dengan satuan 'slices', 'bottle', dan 'a hand of'",
    cognitiveLevel: "C3",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      'Terjemahkan kalimat berikut ke dalam bahasa Inggris menggunakan satuan "slices", "bottle", dan "a hand of": "Ayah membeli tiga potong kue, sebotol air, dan sesisir pisang."',
    modelAnswer:
      "Father buys three slices of cake, a bottle of water, and a hand of bananas.",
    rubric: {
      orderMatters: true,
      minSegments: 3,
      concepts: [
        { label: "Subjek & verba (Father buys)", variants: ["father buys", "dad buys", "father bought", "my father buys"] },
        { label: "three slices of cake", variants: ["three slices of cake", "3 slices of cake"], weight: 2 },
        { label: "a bottle of water", variants: ["a bottle of water", "one bottle of water"], weight: 2 },
        { label: "a hand of bananas", variants: ["a hand of bananas", "a hand of banana"], weight: 2 },
      ],
      referenceAnswer:
        "Father buys three slices of cake, a bottle of water, and a hand of bananas.",
    },
    explanation:
      "Tiga potong kue = 'three slices of cake', sebotol air = 'a bottle of water', dan sesisir pisang = 'a hand of bananas'.",
  },
  {
    kisiNumber: 24,
    questionType: "esai",
    bab: "Satuan Jumlah Makanan (Food Quantities)",
    indicator: "Menerjemahkan kalimat dengan satuan 'slices', 'bottle', dan 'a hand of'",
    cognitiveLevel: "C3",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      'Terjemahkan kalimat berikut ke dalam bahasa Inggris menggunakan satuan "slices", "bottle", dan "a hand of": "Kakak membawa dua potong keju, sebotol jus apel, dan sesisir pisang."',
    modelAnswer:
      "My sister brings two slices of cheese, a bottle of apple juice, and a hand of bananas.",
    rubric: {
      orderMatters: true,
      minSegments: 3,
      concepts: [
        { label: "Subjek & verba (Sister/Brother brings)", variants: ["sister brings", "brother brings", "my sister brings", "my brother brings", "brings"] },
        { label: "two slices of cheese", variants: ["two slices of cheese", "2 slices of cheese"], weight: 2 },
        { label: "a bottle of apple juice", variants: ["a bottle of apple juice", "one bottle of apple juice"], weight: 2 },
        { label: "a hand of bananas", variants: ["a hand of bananas", "a hand of banana"], weight: 2 },
      ],
      referenceAnswer:
        "My sister brings two slices of cheese, a bottle of apple juice, and a hand of bananas.",
    },
    explanation:
      "Dua potong keju = 'two slices of cheese', sebotol jus apel = 'a bottle of apple juice', dan sesisir pisang = 'a hand of bananas'.",
  },
  {
    kisiNumber: 25,
    questionType: "esai",
    bab: "Sakit (Illness)",
    indicator: "Melengkapi dialog dokter dan pasien tentang keluhan sakit",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText:
      'DIALOG — Di Ruang UKS Sekolah\nNurse  : "Hello, you look pale. What is wrong with you?"\nStudent: "Hello, Nurse. (1) ________"\nNurse  : "How long have you felt this way?"\nStudent: "(2) ________"\nNurse  : "Please lie down here and drink some warm water."',
    questionText:
      "Lengkapilah dialog di ruang UKS tersebut: bagian (1) keluhan sakit (misalnya sakit kepala/perut/demam) dan bagian (2) lama waktunya (misalnya sejak pagi ini/sejak kemarin) dalam bahasa Inggris!",
    modelAnswer: "(1) I have a headache. (2) Since this morning.",
    rubric: {
      minSegments: 2,
      concepts: [
        {
          label: "Keluhan sakit (I have a ...)",
          variants: [
            "i have a",
            "have a headache",
            "have a stomachache",
            "have a fever",
            "have a cold",
            "have a cough",
            "have a toothache",
            "have a sore throat",
          ],
          weight: 2,
        },
        {
          label: "Keterangan waktu (since this morning / yesterday / for ...)",
          variants: [
            "since this morning",
            "this morning",
            "since yesterday",
            "yesterday",
            "since last night",
            "for two days",
            "for an hour",
            "since morning",
          ],
          weight: 2,
        },
      ],
      referenceAnswer: "I have a headache. Since this morning.",
    },
    explanation:
      "Pertanyaan 'What is wrong with you?' dijawab dengan 'I have a + nama penyakit' (mis. 'I have a headache.'). Pertanyaan 'How long...?' dijawab keterangan waktu seperti 'Since this morning.' atau 'For two days.'",
  },
  {
    kisiNumber: 25,
    questionType: "esai",
    bab: "Sakit (Illness)",
    indicator: "Melengkapi dialog dokter dan pasien tentang keluhan sakit",
    cognitiveLevel: "C3",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText:
      'DIALOG — Di Klinik Dokter\nDoctor : "Good afternoon. How do you feel today?"\nPatient: "Good afternoon, Doctor. (1) ________"\nDoctor : "When did it start?"\nPatient: "(2) ________"\nDoctor : "Alright, avoid cold drinks and take this medicine twice a day."',
    questionText:
      "Lengkapilah percakapan di klinik dokter tersebut: bagian (1) keluhan sakit pasien (misalnya batuk/pilek/sakit tenggorokan) dan bagian (2) waktu mulai sakit (misalnya tadi malam/dua hari lalu) dalam bahasa Inggris!",
    modelAnswer: "(1) I have a cough. (2) It started last night.",
    rubric: {
      minSegments: 2,
      concepts: [
        {
          label: "Keluhan sakit pasien (I have a ...)",
          variants: [
            "i have a",
            "have a cough",
            "have a cold",
            "have a sore throat",
            "have a fever",
            "have a toothache",
            "have a headache",
            "have a stomachache",
          ],
          weight: 2,
        },
        {
          label: "Waktu mulai sakit (last night / two days ago / yesterday)",
          variants: [
            "last night",
            "since last night",
            "two days ago",
            "yesterday",
            "since yesterday",
            "this morning",
            "three days ago",
          ],
          weight: 2,
        },
      ],
      referenceAnswer: "I have a cough. It started last night.",
    },
    explanation:
      "Pasien menyampaikan keluhannya dengan pola 'I have a + nama penyakit' (mis. 'I have a cough.') lalu menyebutkan waktu mulainya saat ditanya 'When did it start?' (mis. 'It started last night.' atau 'Two days ago.').",
  },
];
