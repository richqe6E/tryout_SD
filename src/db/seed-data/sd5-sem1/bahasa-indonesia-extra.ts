import type { SeedQuestionItem } from "./types";

const TEKS_B1 = [
  "TEKS BACAAN — Kakakku, Dimas",
  "Dimas adalah siswa kelas 5 yang sabar, jujur, dan pemberani. Tubuhnya jangkung dengan kulit sawo matang serta rambut hitam pendek. Pada hari Minggu, Dimas biasanya berlatih lari di lapangan atau memetik gitar di teras rumah. Selain pandai bermusik, Dimas dikenal sebagai pelari andal yang sering mewakili sekolah dalam perlombaan atletik.",
].join("\n");

const TEKS_C1 = [
  "TEKS BACAAN — Teman Baruku, Galih",
  "Galih adalah siswa pindahan dari Yogyakarta yang kini duduk di sebelahku. Ia anak yang santun, tekun, dan ceria saat bergaul dengan semua teman. Rambutnya ikal pendek dan ia selalu memakai kacamata berbingkai biru. Galih sangat suka berolahraga di lapangan, sedangkan adiknya lebih gemar membaca komik di rumah. Di sekolah barunya, Galih cepat dikenal sebagai penyair cilik karena puisinya sering dimuat di majalah dinding.",
].join("\n");

const TEKS_B2 = [
  "TEKS BACAAN — Lentera di Tepi Sungai",
  'Pada suatu malam yang cerah, Raka dan Tari berkemah di tepi Sungai Citarik bersama Kak Bagas. Bulan purnama tersenyum ramah di langit malam dan suara arus sungai bernyanyi pelan menemani tenda mereka. Tari dijuluki bintang kelas karena selalu meraih nilai terbaik dan tekun membantu temannya belajar. Ketika melihat sampah plastik berserakan di dekat tenda, Kak Bagas berseru, "Mari kita kumpulkan semua sampah ini sebelum tidur agar sungai tetap bersih!" Raka dan Tari segera memungut sampah bersama dengan penuh semangat.',
].join("\n");

const TEKS_C2 = [
  "TEKS BACAAN — Pagi di Pasar Terapung",
  'Menjelang fajar, Citra ikut Kakek Rahman mendayung perahu menuju Pasar Terapung di tepi Sungai Barito. Matahari pagi mulai mengintip malu-malu di balik awan tipis dan ombak kecil menari-nari di samping perahu kayu mereka. Kakek Rahman dikenal sebagai tangan kanan ketua paguyuban petani buah karena kejujuran dan tanggung jawabnya. Saat perahu merapat di pasar, Kakek berkata, "Tolong susun buah jeruk ini dengan rapi supaya pembeli mudah memilihnya!" Citra segera membantu dengan cekatan tanpa mengeluh sedikit pun.',
].join("\n");

const TEKS_B3 = [
  "TEKS PROSEDUR — Cara Membuat Teh Jahe Hangat",
  "Tujuan: Membuat minuman teh jahe hangat untuk menjaga kesehatan tubuh saat musim hujan.",
  "Alat dan Bahan: 1 kantong teh celup, 2 ruas jahe segar, 2 sendok makan madu, 250 ml air panas, gelas, sendok, dan pisau.",
  "Langkah-langkah:",
  "1. Cuci jahe hingga bersih, lalu kupas dan memarkan menggunakan sisi pisau.",
  "2. Masukkan jahe yang sudah dimemarkan dan kantong teh celup ke dalam gelas.",
  "3. Seduh dengan air panas, lalu diamkan selama tiga menit hingga air menghangat dan harum.",
  "4. Tambahkan madu, aduk hingga merata, dan sajikan selagi hangat.",
].join("\n");

const TEKS_C3 = [
  "TEKS PROSEDUR — Cara Membuat Pembatas Buku dari Kardus Bekas",
  "Tujuan: Membuat pembatas buku kreatif yang ramah lingkungan dari kardus bekas kemasan.",
  "Alat dan Bahan: Kardus bekas kemasan sereal, kertas warna, gunting, lem kertas, penggaris, spidol, dan pita.",
  "Langkah-langkah:",
  "1. Ukur kardus bekas sepanjang 15 cm dan lebar 5 cm menggunakan penggaris.",
  "2. Guntinglah kardus mengikuti garis ukur dengan rapi dan hati-hati.",
  "3. Tempelkan kertas warna pada kedua sisi kardus menggunakan lem kertas.",
  "4. Hias permukaan pembatas buku dengan spidol dan ikatkan pita di bagian atasnya.",
].join("\n");

const TEKS_B4 = [
  "TEKS BACAAN — Kisah Pengrajin Batik Tulis Ibu Sari",
  "Ibu Sari adalah seorang pengrajin batik tulis asal Pekalongan yang merintis usahanya sejak delapan tahun lalu. Pada mulanya, ia harus memeras keringat siang dan malam karena modalnya sangat terbatas. Berkat ketekunan dan kejujurannya, kain batik bermotif bunga melati buatannya kini digemari pembeli hingga mancanegara. Meski usahanya sukses, Ibu Sari tetap ringan tangan melatih para pemuda kampung agar tradisi batik tetap lestari. Ia juga menggunakan pewarna alami dari daun dan kulit kayu sehingga limbahnya tidak mencemari sungai.",
].join("\n");

const TEKS_C4 = [
  "TEKS BACAAN — Usaha Keripik Singkong Pak Arman",
  "Pak Arman adalah pengusaha makanan ringan keripik singkong di Kabupaten Garut. Sepuluh tahun lalu, ia memulai usaha rumahan dengan mengolah singkong dari hasil kebun sendiri. Meskipun sempat mengalami kerugian saat harga bahan naik, Pak Arman tidak pernah patah arang dan terus memperbaiki rasa produknya. Kini ia mampu mempekerjakan lima belas tetangganya dan memasarkan keripik ke berbagai toko oleh-oleh. Seluruh keripik buatannya diolah tanpa pengawet buatan sehingga aman dikonsumsi anak-anak maupun orang dewasa.",
].join("\n");

export const BAHASA_INDONESIA_EXTRA_QUESTIONS: SeedQuestionItem[] = [
  // === PILIHAN GANDA (Kisi 1–15, Variasi B & C) ===
  {
    kisiNumber: 1,
    questionType: "pg",
    bab: "Bab 1: Kata sifat",
    indicator: "Menentukan kata sifat yang menggambarkan watak tokoh dalam teks deskripsi",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText: TEKS_B1,
    questionText:
      'Berdasarkan teks "Kakakku, Dimas" di atas, kelompok kata sifat yang menggambarkan watak Dimas adalah ...',
    options: [
      { text: "sabar, jujur, dan pemberani", isCorrect: true, explanation: "Ketiga kata tersebut tertulis langsung menggambarkan watak/kepribadian Dimas." },
      { text: "jangkung, sawo matang, dan pendek", explanation: "Itu merupakan ciri fisik tubuh dan rambut, bukan watak." },
      { text: "gitar, lapangan, dan sekolah", explanation: "Ketiganya adalah kata benda, bukan kata sifat." },
      { text: "pemarah, penakut, dan ceroboh", explanation: "Bertentangan dengan sifat Dimas dalam teks." },
    ],
    explanation:
      "Watak menggambarkan sifat batin atau kepribadian tokoh. Pada teks tersebut, watak Dimas adalah sabar, jujur, dan pemberani.",
  },
  {
    kisiNumber: 1,
    questionType: "pg",
    bab: "Bab 1: Kata sifat",
    indicator: "Menentukan kata sifat yang menggambarkan watak tokoh dalam teks deskripsi",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText: TEKS_C1,
    questionText:
      'Berdasarkan teks "Teman Baruku, Galih" di atas, kata sifat yang menunjukkan watak tokoh Galih adalah ...',
    options: [
      { text: "ikal, pendek, dan biru", explanation: "Itu ciri fisik rambut dan warna bingkai kacamata, bukan watak." },
      { text: "santun, tekun, dan ceria", isCorrect: true, explanation: "Ketiganya adalah kata sifat yang menggambarkan kepribadian baik Galih." },
      { text: "komik, puisi, dan kacamata", explanation: "Itu kelompok kata benda, bukan kata sifat." },
      { text: "pemalu, pendiam, dan pemalas", explanation: "Tidak sesuai dengan gambaran Galih yang ceria dan tekun." },
    ],
    explanation:
      "Pada kalimat kedua teks disebutkan langsung bahwa Galih adalah anak yang santun, tekun, dan ceria.",
  },
  {
    kisiNumber: 2,
    questionType: "pg",
    bab: "Bab 1: Sinonim dan antonim",
    indicator: "Menentukan antonim suatu kata",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText: TEKS_B1,
    questionText: 'Antonim (lawan kata) dari kata "pemberani" pada teks tentang Dimas adalah ...',
    options: [
      { text: "tangguh", explanation: "Tangguh memiliki makna sejalan (mirip) dengan pemberani." },
      { text: "perkasa", explanation: "Perkasa artinya kuat dan gagah, bukan lawan kata pemberani." },
      { text: "penakut", isCorrect: true, explanation: "Lawan kata dari pemberani adalah penakut." },
      { text: "cekatan", explanation: "Cekatan berarti cepat dan terampil, lawan katanya lamban." },
    ],
    explanation:
      "Antonim adalah kata yang maknanya berlawanan. Lawan kata dari 'pemberani' adalah 'penakut'.",
  },
  {
    kisiNumber: 2,
    questionType: "pg",
    bab: "Bab 1: Sinonim dan antonim",
    indicator: "Menentukan antonim suatu kata",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText: TEKS_C1,
    questionText: 'Antonim (lawan kata) dari kata "santun" pada teks tentang Galih adalah ...',
    options: [
      { text: "sopan", explanation: "Sopan adalah sinonim (persamaan kata) dari santun." },
      { text: "ramah", explanation: "Ramah memiliki makna positif yang dekat dengan santun." },
      { text: "halus", explanation: "Halus adalah sifat yang sejalan dengan tutur kata santun." },
      { text: "kasar", isCorrect: true, explanation: "Kasar (tidak sopan) adalah lawan kata dari santun." },
    ],
    explanation:
      "'Santun' berarti halus dan baik budi bahasanya. Lawan katanya (antonim) adalah 'kasar'.",
  },
  {
    kisiNumber: 3,
    questionType: "pg",
    bab: "Bab 1: Kalimat majemuk setara",
    indicator: "Menentukan hubungan kalimat berdasarkan kata penghubung",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_B1,
    questionText:
      'Perhatikan kalimat pada teks: "Pada hari Minggu, Dimas biasanya berlatih lari di lapangan atau memetik gitar di teras rumah." Kata penghubung "atau" menyatakan hubungan ...',
    options: [
      { text: "pilihan", isCorrect: true, explanation: "Kata penghubung 'atau' menandai kalimat majemuk setara pilihan." },
      { text: "sejalan / penambahan", explanation: "Hubungan penambahan biasanya memakai kata 'dan' atau 'serta'." },
      { text: "pertentangan", explanation: "Hubungan pertentangan memakai kata 'tetapi', 'namun', atau 'sedangkan'." },
      { text: "sebab-akibat", explanation: "Hubungan sebab-akibat memakai kata 'karena' atau 'sehingga'." },
    ],
    explanation:
      "Kata penghubung 'atau' digunakan pada kalimat majemuk setara yang menyatakan hubungan pemilihan (pilihan) di antara dua kegiatan.",
  },
  {
    kisiNumber: 3,
    questionType: "pg",
    bab: "Bab 1: Kalimat majemuk setara",
    indicator: "Menentukan hubungan kalimat berdasarkan kata penghubung",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_C1,
    questionText:
      'Perhatikan kalimat pada teks: "Galih sangat suka berolahraga di lapangan, sedangkan adiknya lebih gemar membaca komik di rumah." Kata penghubung "sedangkan" menyatakan hubungan ...',
    options: [
      { text: "pilihan", explanation: "Hubungan pilihan menggunakan kata hubung 'atau'." },
      { text: "berlawanan / pertentangan", isCorrect: true, explanation: "Kata hubung 'sedangkan' membandingkan dua hal yang berbeda/berlawanan." },
      { text: "penambahan", explanation: "Hubungan penambahan menggunakan kata 'dan' atau 'serta'." },
      { text: "urutan waktu", explanation: "Urutan waktu menggunakan kata 'lalu', 'kemudian', atau 'setelah itu'." },
    ],
    explanation:
      "Kata penghubung 'sedangkan' menandai kalimat majemuk setara berlawanan/pertentangan yang membandingkan dua kebiasaan berbeda.",
  },
  {
    kisiNumber: 4,
    questionType: "pg",
    bab: "Bab 1: Awalan pe-",
    indicator: "Menentukan bentuk kata berawalan pe- yang benar",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_B1,
    questionText:
      'Kata "pelari" pada teks dibentuk dari awalan pe- + lari. Jika awalan pe- digabungkan dengan kata dasar "sapu", bentuk kata yang benar adalah ...',
    options: [
      { text: "pesapu", explanation: "Huruf 's' pada kata dasar sapu harus mengalami peluluhan." },
      { text: "pensapu", explanation: "Bentuk tidak baku; huruf 's' luluh menjadi 'ny'." },
      { text: "penyapu", isCorrect: true, explanation: "Sesuai kaidah K-T-S-P, pe- + sapu meluluhkan huruf 's' menjadi 'penyapu'." },
      { text: "pemsapu", explanation: "Awalan pem- hanya untuk huruf b, p, f, v, bukan s." },
    ],
    explanation:
      "Kata dasar 'sapu' diawali huruf 's' (termasuk K-T-S-P) sehingga huruf 's' luluh ketika diberi awalan pe- dan menjadi 'penyapu'.",
  },
  {
    kisiNumber: 4,
    questionType: "pg",
    bab: "Bab 1: Awalan pe-",
    indicator: "Menentukan bentuk kata berawalan pe- yang benar",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_C1,
    questionText:
      'Pada teks terdapat kata "penyair" yang berawalan pe-. Jika awalan pe- digabungkan dengan kata dasar "potong", bentuk kata yang benar adalah ...',
    options: [
      { text: "pepotong", explanation: "Huruf 'p' seharusnya luluh saat bertemu awalan pe-." },
      { text: "pempotong", explanation: "Huruf 'p' tidak dipertahankan melainkan luluh." },
      { text: "penpotong", explanation: "Bentuk tidak baku." },
      { text: "pemotong", isCorrect: true, explanation: "Sesuai kaidah peluluhan K-T-S-P, pe- + potong menjadi 'pemotong'." },
    ],
    explanation:
      "Kata dasar 'potong' berawalan huruf 'p' (kelompok K-T-S-P), sehingga huruf 'p' luluh saat diberi awalan pe- menjadi 'pemotong'.",
  },
  {
    kisiNumber: 5,
    questionType: "pg",
    bab: "Bab 2: Unsur intrinsik (latar)",
    indicator: "Menentukan latar tempat cerita",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText: TEKS_B2,
    questionText: 'Latar tempat terjadinya cerita "Lentera di Tepi Sungai" adalah ...',
    options: [
      { text: "di halaman sekolah", explanation: "Cerita tidak menyebutkan kegiatan di sekolah." },
      { text: "di tepi Sungai Citarik", isCorrect: true, explanation: "Tertulis jelas pada kalimat pertama bahwa Raka dan Tari berkemah di tepi Sungai Citarik." },
      { text: "di Pasar Terapung", explanation: "Pasar Terapung tidak terdapat dalam teks ini." },
      { text: "di lereng gunung berapi", explanation: "Tidak disebutkan dalam teks cerita." },
    ],
    explanation:
      "Latar tempat menunjukkan lokasi peristiwa. Pada kalimat pertama dijelaskan mereka berkemah di tepi Sungai Citarik.",
  },
  {
    kisiNumber: 5,
    questionType: "pg",
    bab: "Bab 2: Unsur intrinsik (latar)",
    indicator: "Menentukan latar tempat cerita",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText: TEKS_C2,
    questionText: 'Latar tempat berlangsungnya peristiwa pada cerita "Pagi di Pasar Terapung" adalah ...',
    options: [
      { text: "di Pasar Terapung tepi Sungai Barito", isCorrect: true, explanation: "Sesuai kalimat pertama teks, Citra dan Kakek mendayung perahu ke Pasar Terapung di tepi Sungai Barito." },
      { text: "di kebun sayur belakang rumah", explanation: "Tidak ada peristiwa di kebun belakang rumah dalam teks." },
      { text: "di ruang kelas sekolah dasar", explanation: "Cerita berlangsung di perairan/pasar, bukan di sekolah." },
      { text: "di stasiun kereta api", explanation: "Tidak disebutkan dalam cerita." },
    ],
    explanation:
      "Teks menyebutkan secara eksplisit bahwa peristiwa terjadi saat menuju dan merapat di Pasar Terapung tepi Sungai Barito.",
  },
  {
    kisiNumber: 6,
    questionType: "pg",
    bab: "Bab 2: Unsur intrinsik (amanat)",
    indicator: "Menyimpulkan amanat cerita",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    stimulusText: TEKS_B2,
    questionText:
      'Amanat (pesan moral) yang dapat dipetik dari cerita "Lentera di Tepi Sungai" adalah ...',
    options: [
      { text: "Kita harus peduli menjaga kebersihan alam dan bekerja sama membersihkan sampah.", isCorrect: true, explanation: "Tindakan Kak Bagas, Raka, dan Tari memungut sampah plastik bersama mengajarkan tanggung jawab menjaga lingkungan." },
      { text: "Berkemah di tepi sungai sebaiknya hanya dilakukan saat siang hari.", explanation: "Bukan pesan moral yang disampaikan cerita." },
      { text: "Hanya anak yang menjadi bintang kelas yang boleh ikut berkemah.", explanation: "Tidak sesuai dengan isi cerita." },
      { text: "Sampah plastik boleh dibiarkan di sekitar tenda hingga pagi hari.", explanation: "Bertentangan dengan sikap tokoh dalam cerita." },
    ],
    explanation:
      "Sikap Raka, Tari, dan Kak Bagas yang langsung bekerja sama mengumpulkan sampah sebelum tidur mengajarkan pentingnya menjaga kebersihan lingkungan.",
  },
  {
    kisiNumber: 6,
    questionType: "pg",
    bab: "Bab 2: Unsur intrinsik (amanat)",
    indicator: "Menyimpulkan amanat cerita",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    stimulusText: TEKS_C2,
    questionText:
      'Pesan moral (amanat) yang paling sesuai dengan cerita "Pagi di Pasar Terapung" adalah ...',
    options: [
      { text: "Anak-anak sebaiknya tidak perlu ikut ke pasar bersama kakeknya.", explanation: "Bertentangan dengan sikap Citra yang senang membantu kakek." },
      { text: "Menjual jeruk hanya menguntungkan jika menggunakan perahu besar.", explanation: "Bukan pesan moral cerita." },
      { text: "Kita harus jujur, bertanggung jawab, dan cekatan membantu orang tua tanpa mengeluh.", isCorrect: true, explanation: "Kakek Rahman teladan kejujuran dan tanggung jawab, sedangkan Citra ringan membantu tanpa mengeluh." },
      { text: "Membeli buah di pasar terapung selalu lebih murah daripada di toko.", explanation: "Tidak dibahas sebagai nilai moral dalam teks." },
    ],
    explanation:
      "Cerita meneladankan kejujuran dan tanggung jawab Kakek Rahman serta kerelaan Citra membantu dengan cekatan tanpa mengeluh.",
  },
  {
    kisiNumber: 7,
    questionType: "pg",
    bab: "Bab 2: Majas personifikasi",
    indicator: "Mengidentifikasi majas pada kalimat",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_B2,
    questionText:
      'Perhatikan kalimat pada teks: "Bulan purnama tersenyum ramah di langit malam dan suara arus sungai bernyanyi pelan menemani tenda mereka." Majas yang digunakan pada kalimat tersebut adalah ...',
    options: [
      { text: "hiperbola", explanation: "Hiperbola menyatakan sesuatu secara berlebih-lebihan." },
      { text: "personifikasi", isCorrect: true, explanation: "Benda alam (bulan purnama dan arus sungai) diberi perilaku seperti manusia (tersenyum, bernyanyi)." },
      { text: "metafora", explanation: "Metafora adalah pembandingan langsung berupa ungkapan kiasan." },
      { text: "simile", explanation: "Simile memakai kata pembanding seperti 'bagai', 'bak', atau 'laksana'." },
    ],
    explanation:
      "Majas personifikasi mengumpamakan benda mati atau gejala alam seolah-olah hidup dan bertindak seperti manusia ('tersenyum', 'bernyanyi').",
  },
  {
    kisiNumber: 7,
    questionType: "pg",
    bab: "Bab 2: Majas personifikasi",
    indicator: "Mengidentifikasi majas pada kalimat",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_C2,
    questionText:
      'Perhatikan kalimat: "Matahari pagi mulai mengintip malu-malu di balik awan tipis dan ombak kecil menari-nari di samping perahu kayu mereka." Kalimat tersebut mengandung majas ...',
    options: [
      { text: "metafora", explanation: "Metafora menggunakan ungkapan kiasan langsung, bukan memberi sifat manusia pada alam." },
      { text: "asosiasi", explanation: "Asosiasi menggunakan kata pembanding eksplisit seperti 'bagaikan' atau 'seperti'." },
      { text: "hiperbola", explanation: "Hiperbola melebih-lebihkan ukuran atau keadaan secara ekstrem." },
      { text: "personifikasi", isCorrect: true, explanation: "Matahari ('mengintip malu-malu') dan ombak ('menari-nari') digambarkan beraktivitas layaknya manusia." },
    ],
    explanation:
      "Menggambarkan matahari mengintip malu-malu dan ombak menari-nari termasuk majas personifikasi karena melekatkan sifat manusia pada benda alam.",
  },
  {
    kisiNumber: 8,
    questionType: "pg",
    bab: "Bab 2: Majas metafora",
    indicator: "Menentukan makna ungkapan kiasan",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_B2,
    questionText:
      'Makna ungkapan kiasan "bintang kelas" yang disematkan kepada Tari dalam cerita adalah ...',
    options: [
      { text: "hiasan berbentuk bintang yang ditempel di dinding kelas", explanation: "Itu makna harfiah, bukan makna kiasan." },
      { text: "siswa yang paling pandai dan berprestasi di kelas", isCorrect: true, explanation: "'Bintang kelas' adalah metafora untuk murid yang paling pintar/berprestasi." },
      { text: "siswa yang suka mengamati bintang di malam hari", explanation: "Tidak sesuai dengan arti kiasan 'bintang kelas'." },
      { text: "ketua kelompok pramuka di sekolah", explanation: "Bukan arti dari ungkapan bintang kelas." },
    ],
    explanation:
      "Ungkapan metafora 'bintang kelas' bermakna siswa yang paling pandai, menonjol, dan berprestasi di kelasnya.",
  },
  {
    kisiNumber: 8,
    questionType: "pg",
    bab: "Bab 2: Majas metafora",
    indicator: "Menentukan makna ungkapan kiasan",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_C2,
    questionText:
      'Makna ungkapan kiasan "tangan kanan" yang menggambarkan Kakek Rahman pada teks adalah ...',
    options: [
      { text: "anggota tubuh sebelah kanan untuk mendayung", explanation: "Itu makna sebenarnya (harfiah), bukan makna kiasan." },
      { text: "orang yang suka memetik buah dengan tangan", explanation: "Bukan arti kiasan 'tangan kanan'." },
      { text: "orang kepercayaan yang sangat diandalkan", isCorrect: true, explanation: "'Tangan kanan' merupakan metafora yang berarti orang kepercayaan." },
      { text: "pedagang yang menjual perahu kayu", explanation: "Tidak berhubungan dengan makna ungkapan tersebut." },
    ],
    explanation:
      "Dalam bahasa Indonesia, ungkapan kiasan 'tangan kanan' berarti orang kepercayaan atau pembantu utama yang diandalkan.",
  },
  {
    kisiNumber: 9,
    questionType: "pg",
    bab: "Bab 2: Kalimat langsung dan tidak langsung",
    indicator: "Mengubah kalimat langsung menjadi tidak langsung",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_B2,
    questionText:
      'Ubahlah kalimat langsung pada teks: Kak Bagas berseru, "Mari kita kumpulkan semua sampah ini sebelum tidur agar sungai tetap bersih!" menjadi kalimat tidak langsung yang tepat!',
    options: [
      { text: 'Kak Bagas berseru, "Mereka harus mengumpulkan sampah sebelum tidur."', explanation: "Masih menggunakan tanda petik sehingga tetap kalimat langsung." },
      { text: "Kak Bagas mengajak mereka untuk mengumpulkan semua sampah itu sebelum tidur agar sungai tetap bersih.", isCorrect: true, explanation: "Tanda petik dihilangkan, kata ajakan 'Mari' diubah menjadi 'mengajak', dan 'ini' disesuaikan menjadi 'itu'." },
      { text: "Raka berkata bahwa Kak Bagas sudah mengumpulkan semua sampah sendiri.", explanation: "Mengubah pelaku dan isi pesan kalimat asli." },
      { text: "Kak Bagas bertanya mengapa sampah berserakan di tepi sungai.", explanation: "Kalimat asli berupa ajakan, bukan kalimat tanya." },
    ],
    explanation:
      "Kalimat langsung ajakan ('Mari...') diubah ke kalimat tidak langsung dengan menghilangkan tanda petik dan mengubahnya menjadi kalimat berita 'Kak Bagas mengajak mereka untuk...'.",
  },
  {
    kisiNumber: 9,
    questionType: "pg",
    bab: "Bab 2: Kalimat langsung dan tidak langsung",
    indicator: "Mengubah kalimat langsung menjadi tidak langsung",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_C2,
    questionText:
      'Ubahlah kalimat langsung pada teks: Kakek berkata, "Tolong susun buah jeruk ini dengan rapi supaya pembeli mudah memilihnya!" menjadi kalimat tidak langsung yang benar!',
    options: [
      { text: "Kakek meminta Citra untuk menyusun buah jeruk itu dengan rapi supaya pembeli mudah memilihnya.", isCorrect: true, explanation: "Tanda petik dihapus, kata permintaan 'Tolong' diubah menjadi 'meminta', dan pesan tetap utuh." },
      { text: 'Kakek berkata, "Citra harus menyusun buah jeruk dengan rapi."', explanation: "Masih berbentuk kalimat langsung karena memakai tanda petik." },
      { text: "Citra meminta Kakek menyusun semua buah jeruk di perahu.", explanation: "Membalik pelaku yang memberi dan menerima permintaan." },
      { text: "Kakek bertanya apakah pembeli menyukai buah jeruk tersebut.", explanation: "Kalimat aslinya adalah permintaan tolong, bukan pertanyaan." },
    ],
    explanation:
      "Kalimat langsung permintaan ('Tolong...') diubah menjadi kalimat tidak langsung dengan menghapus tanda petik dan memakai verba 'meminta'.",
  },
  {
    kisiNumber: 10,
    questionType: "pg",
    bab: "Bab 3: Teks prosedur",
    indicator: "Menentukan struktur teks prosedur",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText: TEKS_B3,
    questionText:
      'Pada teks prosedur "Cara Membuat Teh Jahe Hangat", bagian yang memuat daftar "1 kantong teh celup, 2 ruas jahe segar, madu, gelas, sendok, dan pisau" termasuk struktur ...',
    options: [
      { text: "Tujuan", explanation: "Tujuan menjelaskan maksud atau hasil akhir pembuatan minuman." },
      { text: "Alat dan Bahan", isCorrect: true, explanation: "Daftar perlengkapan dan bahan yang diperlukan termasuk bagian Alat dan Bahan." },
      { text: "Langkah-langkah", explanation: "Langkah-langkah berisi urutan tahapan pengerjaan." },
      { text: "Penutup", explanation: "Penutup berisi simpulan atau ucapan selamat mencoba." },
    ],
    explanation:
      "Struktur teks prosedur meliputi Tujuan, Alat dan Bahan, serta Langkah-langkah. Rincian bahan dan perkakas masuk ke bagian Alat dan Bahan.",
  },
  {
    kisiNumber: 10,
    questionType: "pg",
    bab: "Bab 3: Teks prosedur",
    indicator: "Menentukan struktur teks prosedur",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText: TEKS_C3,
    questionText:
      'Pada teks prosedur pembuatan pembatas buku, kalimat "Membuat pembatas buku kreatif yang ramah lingkungan dari kardus bekas kemasan" merupakan bagian struktur ...',
    options: [
      { text: "Langkah-langkah", explanation: "Langkah-langkah berisi urutan instruksi kerja bernomor." },
      { text: "Alat dan Bahan", explanation: "Alat dan Bahan mencantumkan benda seperti kardus, gunting, dan lem." },
      { text: "Tujuan", isCorrect: true, explanation: "Kalimat tersebut menjelaskan maksud atau target hasil dari teks prosedur (Tujuan)." },
      { text: "Orientasi", explanation: "Orientasi adalah struktur pembuka teks narasi/cerita, bukan teks prosedur." },
    ],
    explanation:
      "Bagian Tujuan dalam teks prosedur memaparkan hal yang ingin dicapai atau dibuat melalui panduan tersebut.",
  },
  {
    kisiNumber: 11,
    questionType: "pg",
    bab: "Bab 3: Awalan me-",
    indicator: "Menentukan makna awalan me- pada kata kerja",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_B3,
    questionText:
      'Pada langkah ketiga teks prosedur teh jahe terdapat kata "menghangat" (awalan me- + hangat). Makna awalan me- pada kata "menghangat" adalah ...',
    options: [
      { text: "melakukan pekerjaan dengan alat", explanation: "Contoh makna alat adalah menyendok atau menggunting." },
      { text: "menuju ke suatu tempat", explanation: "Contoh makna menuju tempat adalah mendarat atau melaut." },
      { text: "menjadi (bersifat seperti kata dasar)", isCorrect: true, explanation: "Menghangat berarti menjadi hangat (sama seperti menguning, membeku)." },
      { text: "mengeluarkan bunyi", explanation: "Contoh makna mengeluarkan bunyi adalah mengeong atau mencicit." },
    ],
    explanation:
      "Awalan me- yang melekat pada kata sifat seperti 'hangat' -> 'menghangat' bermakna 'menjadi' (menjadi hangat).",
  },
  {
    kisiNumber: 11,
    questionType: "pg",
    bab: "Bab 3: Awalan me-",
    indicator: "Menentukan makna awalan me- pada kata kerja",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_C3,
    questionText:
      'Pada pembuatan pembatas buku kita menggunakan gunting untuk "menggunting" kardus bekas. Makna awalan me- pada kata "menggunting" adalah ...',
    options: [
      { text: "melakukan tindakan dengan menggunakan alat tersebut", isCorrect: true, explanation: "Menggunting berarti memotong menggunakan alat berupa gunting." },
      { text: "menjadi seperti benda tertentu", explanation: "Contoh makna menjadi adalah membatu atau mencair." },
      { text: "menuju ke arah tempat", explanation: "Contoh makna menuju adalah menepi atau mengudara." },
      { text: "mencari atau mengumpulkan", explanation: "Contoh makna mencari adalah merotan atau mendamar." },
    ],
    explanation:
      "Awalan me- + kata benda alat (gunting -> menggunting) memiliki makna melakukan pekerjaan menggunakan alat tersebut.",
  },
  {
    kisiNumber: 12,
    questionType: "pg",
    bab: "Bab 3: Akhiran -kan dan -lah",
    indicator: "Melengkapi kalimat perintah dengan kata kerja berakhiran -kan yang tepat",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_B3,
    questionText: "____ madu secukupnya ke dalam gelas teh jahe hangat, lalu aduk hingga merata!",
    options: [
      { text: "Menambah", explanation: "Kata kerja aktif berita, bukan bentuk perintah." },
      { text: "Tambahkan", isCorrect: true, explanation: "Kata dasar 'tambah' + akhiran '-kan' membentuk kalimat perintah yang tepat: 'Tambahkan'." },
      { text: "Tertambah", explanation: "Menyatakan keadaan tidak sengaja atau pasif, bukan perintah." },
      { text: "Tambahan", explanation: "Merupakan kata benda, bukan kata kerja perintah." },
    ],
    explanation:
      "Kalimat perintah pada teks prosedur menggunakan kata dasar diikuti akhiran -kan tanpa awalan me-, yaitu 'Tambahkan'.",
  },
  {
    kisiNumber: 12,
    questionType: "pg",
    bab: "Bab 3: Akhiran -kan dan -lah",
    indicator: "Melengkapi kalimat perintah dengan kata kerja berakhiran -kan yang tepat",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_C3,
    questionText: "____ kertas warna pada kedua sisi kardus bekas dengan lem hingga rapat!",
    options: [
      { text: "Menempel", explanation: "Kata kerja aktif pernyataan, bukan kata kerja perintah." },
      { text: "Tertempel", explanation: "Menunjukkan keadaan sudah menempel, bukan perintah." },
      { text: "Tempelan", explanation: "Kata benda, tidak tepat mengawali kalimat perintah." },
      { text: "Tempelkan", isCorrect: true, explanation: "Kata kerja perintah berakhiran -kan yang tepat adalah 'Tempelkan'." },
    ],
    explanation:
      "Untuk memberi instruksi langsung dalam teks prosedur, digunakan kata kerja imperatif berakhiran -kan, yaitu 'Tempelkan'.",
  },
  {
    kisiNumber: 13,
    questionType: "pg",
    bab: "Bab 4: Ide pokok",
    indicator: "Menentukan ide pokok paragraf",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_B4,
    questionText: 'Ide pokok paragraf pada teks "Kisah Pengrajin Batik Tulis Ibu Sari" adalah ...',
    options: [
      { text: "Ibu Sari adalah pengrajin batik tulis Pekalongan yang gigih hingga usahanya sukses.", isCorrect: true, explanation: "Keseluruhan paragraf membahas perjuangan, keberhasilan, dan kepedulian usaha batik tulis Ibu Sari." },
      { text: "Bunga melati banyak tumbuh di pinggir sungai Pekalongan.", explanation: "Hanya meleset dari rincian motif batik, bukan inti paragraf." },
      { text: "Pemuda kampung tidak boleh bekerja di luar kota.", explanation: "Tidak disebutkan dalam teks." },
      { text: "Limbah pewarna tekstil berbahaya bagi ikan di laut.", explanation: "Bukan gagasan utama yang merangkum paragraf." },
    ],
    explanation:
      "Ide pokok merangkum isi seluruh paragraf. Paragraf tersebut berfokus pada sosok Ibu Sari sebagai pengrajin batik tulis yang merintis usaha hingga sukses.",
  },
  {
    kisiNumber: 13,
    questionType: "pg",
    bab: "Bab 4: Ide pokok",
    indicator: "Menentukan ide pokok paragraf",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_C4,
    questionText: 'Ide pokok paragraf pada teks "Usaha Keripik Singkong Pak Arman" adalah ...',
    options: [
      { text: "Harga bahan makanan di Garut selalu naik setiap tahun.", explanation: "Kenaikan harga bahan hanya disebut sekilas sebagai tantangan." },
      { text: "Pak Arman berhasil mengembangkan usaha keripik singkong rumahan di Garut dengan pantang menyerah.", isCorrect: true, explanation: "Gagasan ini merangkum seluruh kalimat penjelas tentang rintisan hingga perkembangan usaha Pak Arman." },
      { text: "Anak-anak lebih menyukai keripik kentang daripada singkong.", explanation: "Tidak terdapat dalam teks." },
      { text: "Lima belas tetangga Pak Arman membuka kebun singkong baru.", explanation: "Tetangga bekerja di usaha keripik Pak Arman, bukan membuka kebun baru." },
    ],
    explanation:
      "Seluruh kalimat pada paragraf menjelaskan perjalanan Pak Arman merintis dan mengembangkan usaha keripik singkong di Kabupaten Garut.",
  },
  {
    kisiNumber: 14,
    questionType: "pg",
    bab: "Bab 4: Idiom",
    indicator: "Menentukan makna idiom dalam kalimat",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText: TEKS_B4,
    questionText: 'Makna idiom "memeras keringat" pada teks tentang Ibu Sari adalah ...',
    options: [
      { text: "mengelap wajah dengan handuk basah", explanation: "Itu makna harfiah, bukan makna idiom." },
      { text: "bekerja keras dengan sekuat tenaga", isCorrect: true, explanation: "'Memeras keringat' adalah idiom yang bermakna bekerja sangat keras." },
      { text: "berolahraga di siang hari", explanation: "Bukan arti dari idiom 'memeras keringat'." },
      { text: "menjemur kain batik di bawah matahari", explanation: "Tidak sesuai makna ungkapan tersebut." },
    ],
    explanation:
      "Idiom 'memeras keringat' bermakna bekerja keras dengan penuh perjuangan untuk mencapai tujuan.",
  },
  {
    kisiNumber: 14,
    questionType: "pg",
    bab: "Bab 4: Idiom",
    indicator: "Menentukan makna idiom dalam kalimat",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText: TEKS_C4,
    questionText: 'Makna idiom "patah arang" pada teks tentang Pak Arman adalah ...',
    options: [
      { text: "membakar kayu hingga menjadi arang", explanation: "Itu makna harfiah dari kata arang." },
      { text: "mengalami kerusakan alat penggorengan", explanation: "Tidak berkaitan dengan arti idiom." },
      { text: "putus asa atau mudah menyerah", isCorrect: true, explanation: "'Patah arang' berarti putus asa; 'tidak pernah patah arang' artinya pantang menyerah." },
      { text: "mendapat keuntungan sangat besar", explanation: "Bukan makna dari idiom patah arang." },
    ],
    explanation:
      "Idiom 'patah arang' berarti putus asa atau patah semangat. Jadi 'tidak pernah patah arang' berarti pantang menyerah.",
  },
  {
    kisiNumber: 15,
    questionType: "pg",
    bab: "Bab 4: Kata tanya dan wawancara",
    indicator: "Menentukan kalimat tanya yang sesuai untuk menggali informasi",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_B4,
    questionText:
      "Jika kamu mewawancarai Ibu Sari untuk mengetahui cara mengolah daun dan kulit kayu menjadi pewarna batik alami, kalimat tanya yang paling tepat adalah ...",
    options: [
      { text: "Siapa yang merancang motif bunga melati pada batik Ibu Sari?", explanation: "'Siapa' menanyakan orang, bukan cara pengolahan." },
      { text: "Kapan Ibu Sari mulai membuka usaha batik tulis?", explanation: "'Kapan' menanyakan waktu." },
      { text: "Bagaimana cara Ibu Sari mengolah daun dan kulit kayu menjadi pewarna batik alami?", isCorrect: true, explanation: "Kata tanya 'Bagaimana' tepat untuk menanyakan proses atau cara." },
      { text: "Di mana Ibu Sari menjual kain batik tulisnya?", explanation: "'Di mana' menanyakan tempat/lokasi." },
    ],
    explanation:
      "Untuk menggali informasi mengenai cara atau proses pembuatan sesuatu dalam wawancara, digunakan kata tanya 'Bagaimana'.",
  },
  {
    kisiNumber: 15,
    questionType: "pg",
    bab: "Bab 4: Kata tanya dan wawancara",
    indicator: "Menentukan kalimat tanya yang sesuai untuk menggali informasi",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText: TEKS_C4,
    questionText:
      "Jika kamu mewawancarai Pak Arman untuk mengetahui waktu ia mulai merintis usaha keripik singkong, kalimat tanya yang paling tepat adalah ...",
    options: [
      { text: "Kapan Pak Arman mulai merintis usaha keripik singkong di Garut?", isCorrect: true, explanation: "Kata tanya 'Kapan' digunakan untuk menanyakan waktu terjadinya suatu peristiwa." },
      { text: "Mengapa Pak Arman memilih singkong dari kebun sendiri?", explanation: "'Mengapa' menanyakan alasan/sebab." },
      { text: "Berapa jumlah tetangga yang bekerja di rumah produksi Pak Arman?", explanation: "'Berapa' menanyakan jumlah/bilangan." },
      { text: "Apa saja rasa keripik singkong yang dijual Pak Arman?", explanation: "'Apa' menanyakan jenis/hal, bukan waktu." },
    ],
    explanation:
      "Kata tanya 'Kapan' digunakan dalam wawancara untuk menanyakan waktu berlangsungnya suatu kejadian.",
  },

  // === ISIAN SINGKAT (Kisi 16–20, Variasi B & C) ===
  {
    kisiNumber: 16,
    questionType: "isian",
    bab: "Bab 1: Kalimat majemuk setara",
    indicator: "Melengkapi kalimat dengan kata penghubung sebab-akibat",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Lengkapilah kalimat berikut dengan kata penghubung sebab-akibat yang tepat: Hujan turun sangat deras sepanjang malam, ____ halaman sekolah tergenang air.",
    acceptedAnswers: ["sehingga", "maka", "akibatnya", "oleh karena itu"],
    modelAnswer: "sehingga",
    rubric: {
      concepts: [
        {
          label: "Kata hubung sebab-akibat (sehingga/akibatnya/maka)",
          variants: ["sehingga", "maka", "akibatnya", "oleh karena itu"],
        },
      ],
      referenceAnswer: "sehingga",
    },
    explanation:
      "Kata penghubung 'sehingga' (atau 'akibatnya'/'maka') menghubungkan sebab (hujan deras) dengan akibat (halaman sekolah tergenang air).",
  },
  {
    kisiNumber: 16,
    questionType: "isian",
    bab: "Bab 1: Kalimat majemuk setara",
    indicator: "Melengkapi kalimat dengan kata penghubung sebab-akibat",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Lengkapilah kalimat berikut dengan kata penghubung sebab-akibat yang tepat: Salsa lupa membawa payung saat pulang sekolah, ____ seragamnya basah kuyup terkena hujan.",
    acceptedAnswers: ["sehingga", "akibatnya", "maka", "oleh karena itu"],
    modelAnswer: "sehingga",
    rubric: {
      concepts: [
        {
          label: "Kata hubung sebab-akibat (sehingga/akibatnya/maka)",
          variants: ["sehingga", "akibatnya", "maka", "oleh karena itu"],
        },
      ],
      referenceAnswer: "sehingga",
    },
    explanation:
      "Lupa membawa payung adalah sebab dan seragam basah kuyup adalah akibat, sehingga kata hubung yang tepat adalah 'sehingga' atau 'akibatnya'.",
  },
  {
    kisiNumber: 17,
    questionType: "isian",
    bab: "Bab 2: Teks fiksi dan nonfiksi",
    indicator: "Menentukan jenis teks berdasarkan isinya",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    stimulusText: TEKS_B2,
    questionText:
      'Berdasarkan isinya yang berupa cerita rekaan tentang petualangan berkemah dengan bulan tersenyum dan arus sungai bernyanyi, teks "Lentera di Tepi Sungai" termasuk jenis teks ...',
    acceptedAnswers: ["fiksi", "teks fiksi", "cerita fiksi"],
    modelAnswer: "fiksi",
    rubric: {
      concepts: [{ label: "Jenis teks fiksi", variants: ["fiksi", "teks fiksi", "cerita fiksi"] }],
      referenceAnswer: "teks fiksi",
    },
    explanation:
      "Teks yang berisi cerita rekaan atau imajinasi pengarang dengan bahasa kiasan dan tokoh cerita disebut teks fiksi.",
  },
  {
    kisiNumber: 17,
    questionType: "isian",
    bab: "Bab 2: Teks fiksi dan nonfiksi",
    indicator: "Menentukan jenis teks berdasarkan isinya",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    stimulusText: TEKS_C4,
    questionText:
      'Berdasarkan isinya yang memaparkan fakta nyata tentang usaha keripik singkong di Kabupaten Garut, teks "Usaha Keripik Singkong Pak Arman" termasuk jenis teks ...',
    acceptedAnswers: ["nonfiksi", "teks nonfiksi", "non fiksi", "teks non fiksi"],
    modelAnswer: "nonfiksi",
    rubric: {
      concepts: [{ label: "Jenis teks nonfiksi", variants: ["nonfiksi", "non fiksi"] }],
      referenceAnswer: "teks nonfiksi",
    },
    explanation:
      "Teks yang memuat informasi nyata dan fakta kehidupan sehari-hari (bukan khayalan) disebut teks nonfiksi.",
  },
  {
    kisiNumber: 18,
    questionType: "isian",
    bab: "Bab 3: Awalan me-",
    indicator: "Membentuk kata kerja berawalan me-",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Ubahlah kata dasar dalam kurung dengan awalan me- yang tepat: Kakak sedang (sapu) daun kering di halaman depan rumah.",
    acceptedAnswers: ["menyapu"],
    modelAnswer: "menyapu",
    rubric: {
      concepts: [{ label: "Kata kerja menyapu", variants: ["menyapu"] }],
      referenceAnswer: "menyapu",
    },
    explanation:
      "Kata dasar 'sapu' diawali huruf 's' (termasuk K-T-S-P), sehingga huruf 's' luluh ketika diberi awalan me- menjadi 'menyapu'.",
  },
  {
    kisiNumber: 18,
    questionType: "isian",
    bab: "Bab 3: Awalan me-",
    indicator: "Membentuk kata kerja berawalan me-",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Ubahlah kata dasar dalam kurung dengan awalan me- yang tepat: Adik sedang belajar (tulis) surat ucapan terima kasih untuk nenek.",
    acceptedAnswers: ["menulis"],
    modelAnswer: "menulis",
    rubric: {
      concepts: [{ label: "Kata kerja menulis", variants: ["menulis"] }],
      referenceAnswer: "menulis",
    },
    explanation:
      "Kata dasar 'tulis' berawalan huruf 't' (termasuk K-T-S-P), sehingga huruf 't' luluh saat diberi awalan me- menjadi 'menulis'.",
  },
  {
    kisiNumber: 19,
    questionType: "isian",
    bab: "Bab 4: Kata tanya",
    indicator: "Melengkapi kalimat tanya dengan kata tanya yang tepat",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Lengkapilah kalimat tanya berikut dengan kata tanya yang tepat: ____ lokasi sanggar pembuatan batik tulis milik Ibu Sari?",
    acceptedAnswers: ["di mana", "dimana"],
    modelAnswer: "Di mana",
    rubric: {
      concepts: [{ label: "Kata tanya Di mana", variants: ["di mana", "dimana"] }],
      referenceAnswer: "Di mana",
    },
    explanation:
      "Kata tanya 'Di mana' digunakan untuk menanyakan tempat atau lokasi suatu kejadian maupun usaha.",
  },
  {
    kisiNumber: 19,
    questionType: "isian",
    bab: "Bab 4: Kata tanya",
    indicator: "Melengkapi kalimat tanya dengan kata tanya yang tepat",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Lengkapilah kalimat tanya berikut dengan kata tanya yang tepat: ____ keripik singkong buatan Pak Arman aman dikonsumsi oleh anak-anak?",
    acceptedAnswers: ["mengapa", "kenapa"],
    modelAnswer: "Mengapa",
    rubric: {
      concepts: [{ label: "Kata tanya Mengapa", variants: ["mengapa", "kenapa"] }],
      referenceAnswer: "Mengapa",
    },
    explanation:
      "Kata tanya 'Mengapa' dipakai untuk menanyakan sebab atau alasan (karena diolah tanpa pengawet buatan).",
  },
  {
    kisiNumber: 20,
    questionType: "isian",
    bab: "Bab 4: Idiom",
    indicator: "Menentukan makna idiom pada teks",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    stimulusText: TEKS_B4,
    questionText:
      'Pada teks tentang Ibu Sari terdapat idiom "ringan tangan" dalam kalimat melatih para pemuda kampung. Arti idiom "ringan tangan" pada konteks tersebut adalah ...',
    acceptedAnswers: [
      "suka menolong",
      "suka membantu",
      "gemar menolong",
      "rajin membantu",
      "cepat membantu",
    ],
    modelAnswer: "suka menolong / suka membantu",
    rubric: {
      concepts: [
        {
          label: "Makna suka menolong/membantu",
          variants: ["suka menolong", "suka membantu", "gemar menolong", "rajin membantu", "menolong", "membantu"],
        },
      ],
      referenceAnswer: "suka menolong",
    },
    explanation:
      "Dalam konteks positif membantu sesama, idiom 'ringan tangan' bermakna suka menolong atau cepat membantu orang lain.",
  },
  {
    kisiNumber: 20,
    questionType: "isian",
    bab: "Bab 4: Idiom",
    indicator: "Menentukan makna idiom pada teks",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    stimulusText: TEKS_C4,
    questionText:
      'Idiom "buah tangan" sering digunakan saat seseorang membeli keripik di toko oleh-oleh seperti pada teks Pak Arman. Arti idiom "buah tangan" adalah ...',
    acceptedAnswers: ["oleh-oleh", "oleh oleh", "cendera mata", "cenderamata", "bingkisan"],
    modelAnswer: "oleh-oleh",
    rubric: {
      concepts: [
        {
          label: "Makna oleh-oleh",
          variants: ["oleh-oleh", "oleh oleh", "cendera mata", "cenderamata", "bingkisan"],
        },
      ],
      referenceAnswer: "oleh-oleh",
    },
    explanation:
      "Idiom 'buah tangan' berarti oleh-oleh atau barang bawaan yang diberikan kepada keluarga/teman sepulang bepergian.",
  },

  // === ESAI (Kisi 21–25, Variasi B & C) ===
  {
    kisiNumber: 21,
    questionType: "esai",
    bab: "Bab 1: Teks deskripsi",
    indicator: "Menulis tiga kalimat deskripsi tentang teman dengan kata sifat",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText: [
      "TABEL DATA TEMAN — Profil Kirana:",
      "- Nama       : Kirana",
      "- Watak      : jujur, penyabar",
      "- Ciri fisik : berambut panjang",
      "- Hobi       : melukis pemandangan",
    ].join("\n"),
    questionText:
      "Perhatikan tabel data teman tentang Kirana di atas. Tulislah 3 kalimat deskripsi tentang Kirana menggunakan kata sifat dan informasi pada tabel!",
    modelAnswer:
      "Kirana adalah teman sekelasku yang berambut panjang. Ia memiliki watak yang jujur dan penyabar kepada semua teman. Di waktu luang, Kirana gemar melukis pemandangan alam.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Menyebut nama Kirana", variants: ["kirana"] },
        { label: "Kata sifat jujur", variants: ["jujur"] },
        { label: "Kata sifat penyabar/sabar", variants: ["penyabar", "sabar"] },
        { label: "Ciri fisik berambut panjang / hobi melukis", variants: ["rambut panjang", "berambut panjang", "melukis", "pemandangan"] },
      ],
      referenceAnswer:
        "Kirana berambut panjang. Ia anak yang jujur dan penyabar. Kirana juga suka melukis pemandangan.",
    },
    explanation:
      "Deskripsi yang baik ditulis minimal 3 kalimat lengkap berakhiran titik serta memuat nama tokoh (Kirana), kata sifat (jujur, penyabar), ciri fisik (rambut panjang), dan hobinya (melukis pemandangan).",
  },
  {
    kisiNumber: 21,
    questionType: "esai",
    bab: "Bab 1: Teks deskripsi",
    indicator: "Menulis tiga kalimat deskripsi tentang teman dengan kata sifat",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText: [
      "TABEL DATA TEMAN — Profil Fajar:",
      "- Nama       : Fajar",
      "- Watak      : disiplin, berani",
      "- Ciri fisik : bertubuh tegap",
      "- Hobi       : berenang",
    ].join("\n"),
    questionText:
      "Perhatikan tabel data teman tentang Fajar di atas. Tulislah 3 kalimat deskripsi tentang Fajar dengan memanfaatkan kata sifat dan ciri yang tercantum!",
    modelAnswer:
      "Fajar adalah sahabatku yang bertubuh tegap. Ia dikenal sebagai anak yang disiplin dan berani saat tampil di depan kelas. Selain itu, Fajar sangat gemar berenang setiap akhir pekan.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Menyebut nama Fajar", variants: ["fajar"] },
        { label: "Kata sifat disiplin", variants: ["disiplin"] },
        { label: "Kata sifat berani", variants: ["berani", "pemberani"] },
        { label: "Ciri fisik tegap / hobi berenang", variants: ["tegap", "berenang", "renang"] },
      ],
      referenceAnswer:
        "Fajar bertubuh tegap. Ia anak yang disiplin dan berani. Fajar juga memiliki hobi berenang.",
    },
    explanation:
      "Tulislah minimal 3 kalimat deskriptif lengkap yang memuat data tabel: Fajar, watak disiplin dan berani, ciri fisik bertubuh tegap, serta hobi berenang.",
  },
  {
    kisiNumber: 22,
    questionType: "esai",
    bab: "Bab 2: Kalimat langsung dan tidak langsung",
    indicator: "Mengubah kalimat langsung menjadi tidak langsung dan sebaliknya",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText: TEKS_B2,
    questionText:
      '1) Ubah menjadi kalimat tidak langsung: Tari berkata, "Aku senang melihat bulan purnama di tepi sungai."\n2) Ubah menjadi kalimat langsung: Raka mengatakan bahwa ia akan membawa kantong sampah.',
    modelAnswer:
      '1) Tari berkata bahwa ia senang melihat bulan purnama di tepi sungai. 2) Raka berkata, "Aku akan membawa kantong sampah."',
    rubric: {
      minSegments: 2,
      concepts: [
        {
          label: "Kalimat tidak langsung (Tari berkata bahwa ia senang...)",
          variants: [
            "tari berkata bahwa ia senang",
            "tari mengatakan bahwa dia senang",
            "bahwa ia senang melihat bulan",
            "bahwa dia senang melihat bulan",
          ],
          weight: 2,
        },
        {
          label: "Kalimat langsung (Raka berkata, Aku akan membawa...)",
          variants: [
            "aku akan membawa kantong sampah",
            "saya akan membawa kantong sampah",
            "aku akan membawa",
          ],
          weight: 2,
        },
      ],
      referenceAnswer:
        'Tari berkata bahwa ia senang melihat bulan purnama di tepi sungai. Raka berkata, "Aku akan membawa kantong sampah."',
    },
    explanation:
      "Pada nomor 1, hapus tanda petik, tambahkan kata 'bahwa', dan ubah 'Aku' menjadi 'ia/dia'. Pada nomor 2, tambahkan tanda petik ganda dan ubah kata ganti 'ia' menjadi 'Aku' atau 'Saya'.",
  },
  {
    kisiNumber: 22,
    questionType: "esai",
    bab: "Bab 2: Kalimat langsung dan tidak langsung",
    indicator: "Mengubah kalimat langsung menjadi tidak langsung dan sebaliknya",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText: TEKS_C2,
    questionText:
      '1) Ubah menjadi kalimat tidak langsung: Citra berkata, "Aku ingin belajar mendayung perahu bersama Kakek."\n2) Ubah menjadi kalimat langsung: Kakek mengatakan bahwa ia membawa banyak jeruk manis.',
    modelAnswer:
      '1) Citra berkata bahwa ia ingin belajar mendayung perahu bersama Kakek. 2) Kakek berkata, "Aku membawa banyak jeruk manis."',
    rubric: {
      minSegments: 2,
      concepts: [
        {
          label: "Kalimat tidak langsung (Citra berkata bahwa ia ingin...)",
          variants: [
            "citra berkata bahwa ia ingin",
            "citra mengatakan bahwa dia ingin",
            "bahwa ia ingin belajar mendayung",
            "bahwa dia ingin belajar mendayung",
          ],
          weight: 2,
        },
        {
          label: "Kalimat langsung (Kakek berkata, Aku/Kakek membawa...)",
          variants: [
            "aku membawa banyak jeruk manis",
            "saya membawa banyak jeruk manis",
            "kakek membawa banyak jeruk manis",
            "membawa banyak jeruk",
          ],
          weight: 2,
        },
      ],
      referenceAnswer:
        'Citra berkata bahwa ia ingin belajar mendayung perahu bersama Kakek. Kakek berkata, "Aku membawa banyak jeruk manis."',
    },
    explanation:
      "Kalimat langsung diubah menjadi tidak langsung dengan menghilangkan tanda petik dan mengubah kata ganti orang pertama menjadi orang ketiga ('ia/dia'). Sebaliknya, kalimat tidak langsung diubah ke langsung dengan tanda petik serta kata ganti orang pertama ('Aku/Saya/Kakek').",
  },
  {
    kisiNumber: 23,
    questionType: "esai",
    bab: "Bab 3: Teks prosedur",
    indicator: "Menulis empat langkah prosedur berdasarkan urutan gambar",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText: [
      "URUTAN GAMBAR PROSEDUR — Cara Menyikat Gigi yang Benar:",
      "- Gambar 1: Mengoleskan pasta gigi secukupnya ke bulu sikat gigi.",
      "- Gambar 2: Menyikat seluruh permukaan gigi secara merata.",
      "- Gambar 3: Berkumur dengan air bersih hingga busa hilang.",
      "- Gambar 4: Membilas sikat gigi dan menyimpannya di tempat bersih.",
    ].join("\n"),
    questionText:
      "Perhatikan 4 urutan gambar cara menyikat gigi di atas. Tulislah 4 langkah teks prosedur secara berurutan menggunakan kalimat perintah yang tepat!",
    modelAnswer:
      "1. Oleskan pasta gigi secukupnya ke atas bulu sikat gigi. 2. Sikatlah seluruh permukaan gigi secara merata. 3. Berkumurlah dengan air bersih sampai busa hilang. 4. Bilas sikat gigi dan simpan kembali di tempat yang bersih.",
    rubric: {
      orderMatters: true,
      minSegments: 4,
      concepts: [
        { label: "Langkah 1: Oleskan pasta gigi ke sikat", variants: ["pasta gigi", "oleskan", "tuangkan pasta", "odol"] },
        { label: "Langkah 2: Sikat seluruh permukaan gigi", variants: ["sikat", "gosok gigi", "permukaan gigi"] },
        { label: "Langkah 3: Berkumur dengan air bersih", variants: ["kumur", "berkumur", "air bersih"] },
        { label: "Langkah 4: Bilas dan simpan sikat gigi", variants: ["bilas sikat", "cuci sikat", "simpan"] },
      ],
      referenceAnswer:
        "Oleskan pasta gigi pada bulu sikat. Sikat seluruh permukaan gigi dengan merata. Berkumurlah dengan air bersih. Bilas sikat gigi lalu simpan di tempatnya.",
    },
    explanation:
      "Langkah prosedur harus urut mengikuti gambar (oleskan pasta gigi -> sikat gigi -> berkumur -> bilas dan simpan sikat) memakai kata kerja perintah.",
  },
  {
    kisiNumber: 23,
    questionType: "esai",
    bab: "Bab 3: Teks prosedur",
    indicator: "Menulis empat langkah prosedur berdasarkan urutan gambar",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText: [
      "URUTAN GAMBAR PROSEDUR — Cara Menanam Bibit Bunga di Pot:",
      "- Gambar 1: Mengisi pot kosong dengan tanah subur.",
      "- Gambar 2: Membuat lubang kecil lalu meletakkan bibit bunga di tengah pot.",
      "- Gambar 3: Menutup kembali bagian akar bibit dengan tanah.",
      "- Gambar 4: Menyiram bibit bunga menggunakan air secukupnya.",
    ].join("\n"),
    questionText:
      "Perhatikan 4 urutan gambar cara menanam bibit bunga di pot di atas. Tulislah 4 langkah teks prosedur secara runtut menggunakan kalimat perintah yang tepat!",
    modelAnswer:
      "1. Isilah pot dengan tanah yang subur. 2. Buat lubang kecil di tengah tanah lalu masukkan bibit bunga. 3. Tutup kembali bagian akar bibit dengan tanah hingga rapi. 4. Siram bibit bunga dengan air secukupnya.",
    rubric: {
      orderMatters: true,
      minSegments: 4,
      concepts: [
        { label: "Langkah 1: Isi pot dengan tanah subur", variants: ["isi pot", "isilah pot", "tanah subur", "masukkan tanah"] },
        { label: "Langkah 2: Buat lubang dan masukkan bibit", variants: ["lubang", "masukkan bibit", "letakkan bibit", "tanam bibit"] },
        { label: "Langkah 3: Tutup akar bibit dengan tanah", variants: ["tutup", "timbun", "akar"] },
        { label: "Langkah 4: Siram bibit dengan air", variants: ["siram", "air secukupnya"] },
      ],
      referenceAnswer:
        "Isilah pot dengan tanah subur. Buat lubang kecil lalu masukkan bibit bunga. Tutup kembali akar bibit dengan tanah. Siram bibit bunga dengan air secukupnya.",
    },
    explanation:
      "Empat langkah prosedur harus runtut (isi tanah -> masukkan bibit -> tutup dengan tanah -> siram air) menggunakan kalimat perintah (isilah, buat, tutup, siram).",
  },
  {
    kisiNumber: 24,
    questionType: "esai",
    bab: "Bab 3 & 4: Surat pribadi",
    indicator: "Menulis surat pendek kepada tokoh pada teks",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText: TEKS_B4,
    questionText:
      "Tulislah surat pribadi singkat kepada Ibu Sari (tokoh pengrajin batik tulis pada teks di atas) yang memuat salam pembuka, rasa kagum atas karya batik ramah lingkungannya, dan salam penutup!",
    modelAnswer:
      "Halo Ibu Sari yang saya hormati. Saya sangat kagum melihat kegigihan Ibu Sari membuat batik tulis dengan pewarna alami yang ramah lingkungan serta melatih pemuda kampung. Semoga usaha batik Ibu Sari terus berkembang hingga mendunia. Salam hangat dari saya.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Sapaan/salam kepada Ibu Sari", variants: ["ibu sari", "bu sari", "halo ibu sari", "yth ibu sari", "untuk ibu sari"] },
        {
          label: "Isi pujian/kagum pada batik tulis ramah lingkungan",
          variants: ["batik", "batik tulis", "pewarna alami", "ramah lingkungan", "kagum", "hebat", "pemuda"],
          weight: 2,
        },
        { label: "Salam penutup / doa harapan", variants: ["salam", "terima kasih", "semoga", "hormat saya", "sahabatmu"] },
      ],
      referenceAnswer:
        "Halo Ibu Sari. Saya sangat kagum dengan batik tulis pewarna alami buatan Ibu Sari yang ramah lingkungan. Semoga usaha Ibu Sari semakin maju. Salam hangat.",
    },
    explanation:
      "Surat pribadi memuat salam pembuka kepada Ibu Sari, isi kekaguman terhadap batik tulis berpewarna alami dan kepeduliannya melatih pemuda, serta salam penutup yang santun.",
  },
  {
    kisiNumber: 24,
    questionType: "esai",
    bab: "Bab 3 & 4: Surat pribadi",
    indicator: "Menulis surat pendek kepada tokoh pada teks",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText: TEKS_C4,
    questionText:
      "Tulislah surat pribadi singkat kepada Pak Arman (pengusaha keripik singkong pada teks di atas) yang berisi salam pembuka, rasa kagum atas semangat pantang menyerahnya dalam membuat keripik tanpa pengawet, dan salam penutup!",
    modelAnswer:
      "Halo Pak Arman yang saya hormati. Saya sangat kagum dengan semangat pantang menyerah Pak Arman dalam mengembangkan usaha keripik singkong sehat tanpa pengawet dan membuka lapangan kerja bagi tetangga. Semoga usaha Pak Arman semakin laris dan sukses selalu. Salam hangat dari saya.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Sapaan/salam kepada Pak Arman", variants: ["pak arman", "bapak arman", "halo pak arman", "untuk pak arman"] },
        {
          label: "Isi pujian/kagum pada usaha keripik singkong tanpa pengawet",
          variants: ["keripik singkong", "keripik", "tanpa pengawet", "pantang menyerah", "kagum", "hebat", "tetangga"],
          weight: 2,
        },
        { label: "Salam penutup / doa harapan", variants: ["salam", "terima kasih", "semoga", "hormat saya", "sahabatmu"] },
      ],
      referenceAnswer:
        "Halo Pak Arman. Saya sangat kagum dengan semangat pantang menyerah Pak Arman membuat keripik singkong tanpa pengawet. Semoga usaha Pak Arman semakin sukses. Salam hangat.",
    },
    explanation:
      "Surat pribadi yang lengkap mencakup salam pembuka kepada Pak Arman, isi apresiasi atas ketekunan dan produk keripik singkong sehatnya, serta salam penutup.",
  },
  {
    kisiNumber: 25,
    questionType: "esai",
    bab: "Bab 4: Wawancara dan kata tanya",
    indicator: "Membaca grafik dan menyusun dua pertanyaan wawancara",
    cognitiveLevel: "L2",
    difficulty: "sulit",
    maxPoints: 4,
    stimulusText: [
      "TABEL DATA GRAFIK — Penjualan Batik Tulis Ibu Sari:",
      "- Mei     : 15 lembar kain",
      "- Juni    : 22 lembar kain",
      "- Juli    : 40 lembar kain",
      "- Agustus : 32 lembar kain",
    ].join("\n"),
    questionText:
      "Perhatikan data grafik penjualan batik tulis Ibu Sari di atas. Tulislah 2 pertanyaan wawancara yang tepat menggunakan kata tanya ADIKSIMBA (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana) berdasarkan data grafik tersebut!",
    modelAnswer:
      "1. Mengapa penjualan batik tulis Ibu Sari melonjak tajam hingga 40 lembar pada bulan Juli? 2. Bagaimana cara Ibu Sari memenuhi pesanan saat penjualan meningkat di bulan Juli?",
    rubric: {
      minSegments: 2,
      concepts: [
        {
          label: "Kata tanya ADIKSIMBA",
          variants: ["apa", "siapa", "kapan", "di mana", "mengapa", "kenapa", "bagaimana", "berapa"],
          weight: 2,
        },
        {
          label: "Berkaitan dengan data grafik penjualan batik/bulan",
          variants: ["penjualan", "batik", "kain", "mei", "juni", "juli", "agustus", "meningkat", "turun", "grafik", "40"],
          weight: 2,
        },
      ],
      referenceAnswer:
        "Mengapa penjualan batik tulis meningkat tinggi pada bulan Juli? Bagaimana strategi Ibu Sari meningkatkan penjualan kain batik pada bulan berikutnya?",
    },
    explanation:
      "Pertanyaan wawancara yang baik diawali kata tanya ADIKSIMBA, diakhiri tanda tanya (?), dan mengacu pada data grafik penjualan batik Ibu Sari bulan Mei–Agustus.",
  },
  {
    kisiNumber: 25,
    questionType: "esai",
    bab: "Bab 4: Wawancara dan kata tanya",
    indicator: "Membaca grafik dan menyusun dua pertanyaan wawancara",
    cognitiveLevel: "L2",
    difficulty: "sulit",
    maxPoints: 4,
    stimulusText: [
      "TABEL DATA GRAFIK — Penjualan Keripik Singkong Pak Arman:",
      "- September : 120 bungkus",
      "- Oktober   : 150 bungkus",
      "- November  : 135 bungkus",
      "- Desember  : 210 bungkus",
    ].join("\n"),
    questionText:
      "Perhatikan data grafik penjualan keripik singkong Pak Arman di atas. Susunlah 2 pertanyaan wawancara yang tepat menggunakan kata tanya ADIKSIMBA (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana) berdasarkan data tersebut!",
    modelAnswer:
      "1. Mengapa penjualan keripik singkong Pak Arman mencapai angka tertinggi sebanyak 210 bungkus pada bulan Desember? 2. Apa penyebab penjualan sempat sedikit menurun pada bulan November?",
    rubric: {
      minSegments: 2,
      concepts: [
        {
          label: "Kata tanya ADIKSIMBA",
          variants: ["apa", "siapa", "kapan", "di mana", "mengapa", "kenapa", "bagaimana", "berapa"],
          weight: 2,
        },
        {
          label: "Berkaitan dengan data grafik penjualan keripik/bulan",
          variants: ["penjualan", "keripik", "singkong", "bungkus", "september", "oktober", "november", "desember", "meningkat", "turun", "210"],
          weight: 2,
        },
      ],
      referenceAnswer:
        "Mengapa penjualan keripik singkong melonjak tinggi pada bulan Desember? Bagaimana cara Pak Arman menjaga stok singkong saat pesanan meningkat?",
    },
    explanation:
      "Dua pertanyaan wawancara harus memakai kata tanya ADIKSIMBA, bertanda tanya (?), dan relevan dengan naik-turunnya data penjualan keripik singkong bulan September–Desember.",
  },
];
