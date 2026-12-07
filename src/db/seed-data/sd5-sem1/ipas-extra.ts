import type { SeedQuestionItem } from "./types";

export const IPAS_EXTRA_QUESTIONS: SeedQuestionItem[] = [
  // === PILIHAN GANDA — VARIASI B & C (kisiNumber 1–15, total 30 soal) ===

  // Kisi 1 — Bab 1: Sifat cahaya (pembiasan)
  {
    kisiNumber: 1,
    questionType: "pg",
    bab: "Bab 1: Sifat cahaya (pembiasan)",
    indicator: "Peserta didik menentukan sifat cahaya pada peristiwa sendok tampak bengkok di dalam air",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Saat berdiri di tepi kolam renang berair jernih, dasar kolam tampak lebih dangkal daripada kedalaman sebenarnya. Gejala ini menunjukkan sifat cahaya yang sama seperti sendok tampak bengkok di dalam gelas air, yaitu cahaya ...",
    options: [
      {
        text: "dapat dibiaskan ketika melewati dua medium berbeda kerapatan",
        isCorrect: true,
        explanation: "Cahaya membelok (dibiaskan) saat merambat dari air ke udara sehingga dasar kolam tampak lebih dangkal.",
      },
      {
        text: "selalu merambat lurus tanpa pernah berbelok",
        explanation: "Cahaya merambat lurus dalam satu medium homogen, namun membelok saat berpindah medium.",
      },
      {
        text: "dapat diuraikan menjadi tujuh warna pelangi",
        explanation: "Penguraian (dispersi) menghasilkan spektrum warna, bukan ilusi kedalaman.",
      },
      {
        text: "dapat diserap habis oleh air jernih",
        explanation: "Air jernih justru meneruskan dan membiaskan cahaya.",
      },
    ],
    explanation:
      "Peristiwa dasar kolam tampak dangkal dan sendok tampak bengkok sama-sama disebabkan oleh pembiasan cahaya saat melewati dua medium berbeda kerapatan (air dan udara).",
  },
  {
    kisiNumber: 1,
    questionType: "pg",
    bab: "Bab 1: Sifat cahaya (pembiasan)",
    indicator: "Peserta didik menentukan sifat cahaya pada peristiwa sendok tampak bengkok di dalam air",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText:
      "DATA PERCOBAAN — Sinta meletakkan sedotan plastik di dalam gelas kaca bening berisi air, lalu mengamatinya dari samping. Bagian sedotan yang tercelup air tampak bergeser dan seolah patah di batas permukaan air.",
    questionText:
      "Berdasarkan data percobaan Sinta di atas, sifat cahaya yang terbukti dari pengamatan tersebut adalah ...",
    options: [
      {
        text: "cahaya dapat dipantulkan secara teratur",
        explanation: "Pemantulan teratur terjadi pada cermin datar atau permukaan licin mengilap.",
      },
      {
        text: "cahaya dapat menembus semua benda padat",
        explanation: "Cahaya hanya menembus benda bening, tidak semua benda padat.",
      },
      {
        text: "cahaya dapat dibiaskan",
        isCorrect: true,
        explanation: "Perpindahan cahaya antara udara dan air membelokkan arah rambatnya sehingga sedotan tampak patah.",
      },
      {
        text: "cahaya dapat merambat tanpa arah",
        explanation: "Cahaya memiliki arah rambat yang teratur sesuai hukum optik.",
      },
    ],
    explanation:
      "Bagian sedotan atau sendok di dalam air tampak bengkok/patah karena cahaya mengalami pembiasan (pembelokan arah) saat berpindah antara udara dan air.",
  },

  // Kisi 2 — Bab 1: Bagian mata dan fungsinya
  {
    kisiNumber: 2,
    questionType: "pg",
    bab: "Bab 1: Bagian mata dan fungsinya",
    indicator: "Peserta didik menentukan perubahan pupil saat berpindah dari tempat terang ke tempat gelap",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Setelah bermain di halaman yang diterangi terik matahari, Rafa masuk ke dalam ruang bioskop yang sangat redup. Perubahan yang terjadi pada pupil mata Rafa adalah ...",
    options: [
      {
        text: "pupil menyempit supaya tidak silau",
        explanation: "Pupil menyempit saat berada di tempat terang, bukan di ruangan redup.",
      },
      {
        text: "pupil melebar agar cahaya yang masuk ke mata lebih banyak",
        isCorrect: true,
        explanation: "Di tempat redup/gelap, iris melebarkan pupil sehingga lebih banyak cahaya mencapai retina.",
      },
      {
        text: "pupil berubah warna mengikuti cahaya ruangan",
        explanation: "Pupil adalah celah masuknya cahaya dan tidak berubah warna.",
      },
      {
        text: "pupil berhenti meneruskan cahaya ke lensa mata",
        explanation: "Pupil tetap terbuka dan justru melebar agar mata tetap dapat melihat benda di sekitar.",
      },
    ],
    explanation:
      "Saat berpindah dari tempat terang ke tempat gelap/redup, iris otomatis melebarkan pupil (membesar) agar jumlah cahaya yang masuk ke mata meningkat.",
  },
  {
    kisiNumber: 2,
    questionType: "pg",
    bab: "Bab 1: Bagian mata dan fungsinya",
    indicator: "Peserta didik menentukan perubahan pupil saat berpindah dari tempat terang ke tempat gelap",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "PENGAMATAN HARIAN — Malam itu listrik di rumah Lani tiba-tiba padam saat ia sedang belajar di bawah lampu terang. Awalnya kamar tampak gelap gulita, tetapi beberapa saat kemudian mata Lani mulai bisa mengenali bentuk meja dan lemari.",
    questionText:
      "Hal tersebut dapat terjadi karena pada kondisi gelap, bagian pupil mata Lani mengalami perubahan berupa ...",
    options: [
      {
        text: "mengecil drastis untuk menghemat energi mata",
        explanation: "Mengecilnya pupil justru mengurangi jumlah cahaya yang masuk.",
      },
      {
        text: "menebal seperti cermin cembung",
        explanation: "Bagian yang menebal dan menipis adalah lensa mata, bukan pupil.",
      },
      {
        text: "tetap sama ukurannya seperti saat lampu menyala",
        explanation: "Ukuran pupil selalu menyesuaikan intensitas cahaya sekitar.",
      },
      {
        text: "membesar untuk menangkap lebih banyak cahaya yang tersisa",
        isCorrect: true,
        explanation: "Pupil membesar di tempat gelap sehingga cahaya redup yang tersisa tetap dapat masuk ke retina.",
      },
    ],
    explanation:
      "Dalam kondisi gelap, pupil membesar atas pengaturan iris supaya cahaya redup sebanyak mungkin masuk ke mata dan kita perlahan dapat melihat sekitar.",
  },

  // Kisi 3 — Bab 1: Sifat bunyi (pemantulan)
  {
    kisiNumber: 3,
    questionType: "pg",
    bab: "Bab 1: Sifat bunyi (pemantulan)",
    indicator: "Peserta didik membedakan gema dan gaung",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "DATA PENGAMATAN BUNYI — (1) Dani berteriak di tepi tebing lembah, lalu suara teriakannya terdengar kembali dengan jelas setelah ia selesai berteriak. (2) Dani berbicara di dalam aula kosong berdinding beton, lalu bunyi pantulnya langsung bercampur dengan ucapannya sehingga kalimatnya kurang jelas.",
    questionText:
      "Berdasarkan data pengamatan tersebut, peristiwa (1) dan peristiwa (2) secara berturut-turut disebut ...",
    options: [
      {
        text: "gema dan gaung",
        isCorrect: true,
        explanation: "Peristiwa (1) adalah gema (terdengar utuh sesudah bunyi asli pada jarak pantul jauh) dan (2) adalah gaung (bertumpuk dengan bunyi asli di ruang tertutup).",
      },
      {
        text: "gaung dan gema",
        explanation: "Urutannya terbalik; bunyi pantul yang terdengar lengkap setelah bunyi asli adalah gema.",
      },
      {
        text: "penyerapan bunyi dan gema",
        explanation: "Keduanya merupakan peristiwa pemantulan bunyi, bukan penyerapan.",
      },
      {
        text: "gaung dan peredaman bunyi",
        explanation: "Aula berdinding beton memantulkan bunyi (gaung), bukan meredamnya.",
      },
    ],
    explanation:
      "Gema terjadi ketika dinding pantul jauh sehingga bunyi pantul terdengar lengkap sesudah bunyi asli. Gaung terjadi di ruangan sempit/kosong sehingga bunyi pantul datang hampir bersamaan dan mengganggu bunyi asli.",
  },
  {
    kisiNumber: 3,
    questionType: "pg",
    bab: "Bab 1: Sifat bunyi (pemantulan)",
    indicator: "Peserta didik membedakan gema dan gaung",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Dinding studio musik dan gedung bioskop dilapisi busa serta karpet tebal untuk mencegah timbulnya gaung. Pernyataan berikut yang tepat membedakan gaung dengan gema adalah ...",
    options: [
      {
        text: "Gaung terjadi di ruang terbuka yang sangat luas, sedangkan gema terjadi di kamar kecil.",
        explanation: "Terbalik: gaung terjadi di ruang tertutup/jarak pantul dekat, sedangkan gema di jarak pantul jauh.",
      },
      {
        text: "Gaung memperjelas suara asli pembicara, sedangkan gema merusak suara asli.",
        explanation: "Justru gaung yang membuat suara asli terdengar kabur karena tumpang tindih.",
      },
      {
        text: "Gaung terdengar sebagian bersamaan dengan bunyi asli sehingga suara tidak jelas, sedangkan gema terdengar lengkap setelah bunyi asli selesai.",
        isCorrect: true,
        explanation: "Ciri utama gaung adalah bertumpuk dengan bunyi asli, sedangkan gema datang sesudah bunyi asli selesai.",
      },
      {
        text: "Gaung hanya dapat merambat di air, sedangkan gema hanya merambat di kayu.",
        explanation: "Baik gaung maupun gema umumnya diamati melalui udara.",
      },
    ],
    explanation:
      "Gaung mengganggu kejelasan suara karena bunyi pantul datang sebelum bunyi asli selesai, sedangkan gema terdengar utuh sesudah bunyi asli selesai karena jarak bidang pantulnya jauh.",
  },

  // Kisi 4 — Bab 1: Mendengar karena bunyi
  {
    kisiNumber: 4,
    questionType: "pg",
    bab: "Bab 1: Mendengar karena bunyi",
    indicator: "Peserta didik mengurutkan bagian telinga yang dilalui getaran bunyi",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "BAGIAN TELINGA MANUSIA — (1) Gendang telinga, (2) Koklea (rumah siput), (3) Daun telinga, (4) Tulang-tulang pendengaran, (5) Saluran telinga, (6) Saraf pendengaran.",
    questionText:
      "Urutan nomor bagian telinga yang benar saat getaran bunyi masuk hingga dikirim menuju otak adalah ...",
    options: [
      {
        text: "(3) → (1) → (5) → (4) → (2) → (6)",
        explanation: "Saluran telinga (5) dilalui sebelum gendang telinga (1).",
      },
      {
        text: "(3) → (5) → (1) → (4) → (2) → (6)",
        isCorrect: true,
        explanation: "Urutan tepat: daun telinga (3) → saluran telinga (5) → gendang telinga (1) → tulang pendengaran (4) → koklea (2) → saraf pendengaran (6).",
      },
      {
        text: "(5) → (3) → (1) → (2) → (4) → (6)",
        explanation: "Bunyi masuk pertama lewat daun telinga (3), dan tulang pendengaran (4) berada sebelum koklea (2).",
      },
      {
        text: "(3) → (5) → (4) → (1) → (6) → (2)",
        explanation: "Gendang telinga (1) bergetar sebelum tulang pendengaran (4), dan koklea (2) sebelum saraf pendengaran (6).",
      },
    ],
    explanation:
      "Gelombang bunyi ditangkap daun telinga (3) → melewati saluran telinga (5) → menggetarkan gendang telinga (1) → diteruskan tulang pendengaran (4) → diterima koklea (2) → dikirim saraf pendengaran (6) ke otak.",
  },
  {
    kisiNumber: 4,
    questionType: "pg",
    bab: "Bab 1: Mendengar karena bunyi",
    indicator: "Peserta didik mengurutkan bagian telinga yang dilalui getaran bunyi",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Ketika bel sekolah berbunyi, getaran suara merambat melalui bagian-bagian telinga kita. Jalur perambatan getaran bunyi yang benar hingga diterjemahkan oleh otak adalah ...",
    options: [
      {
        text: "Daun telinga → saluran telinga → gendang telinga → koklea → tulang pendengaran → otak",
        explanation: "Tulang pendengaran berada di telinga tengah sebelum koklea di telinga dalam.",
      },
      {
        text: "Saluran telinga → gendang telinga → daun telinga → tulang pendengaran → koklea → otak",
        explanation: "Daun telinga adalah bagian paling luar yang pertama menangkap bunyi.",
      },
      {
        text: "Daun telinga → saluran telinga → gendang telinga → tulang pendengaran → koklea → saraf pendengaran → otak",
        isCorrect: true,
        explanation: "Urutan ini sesuai susunan telinga luar, telinga tengah, telinga dalam, hingga saraf menuju otak.",
      },
      {
        text: "Daun telinga → gendang telinga → saraf pendengaran → koklea → tulang pendengaran → otak",
        explanation: "Saraf pendengaran menerima rangsangan setelah koklea, bukan sebelum tulang pendengaran.",
      },
    ],
    explanation:
      "Getaran bunyi merambat urut dari daun telinga → saluran telinga → gendang telinga → tulang-tulang pendengaran → koklea (rumah siput) → saraf pendengaran → otak.",
  },

  // Kisi 5 — Bab 1: Jenis cermin
  {
    kisiNumber: 5,
    questionType: "pg",
    bab: "Bab 1: Jenis cermin",
    indicator: "Peserta didik menyebutkan tiga jenis cermin yang sering digunakan",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText:
      "CONTOH PENGGUNAAN CERMIN — (1) Cermin di ruang ganti pakaian yang menghasilkan bayangan sama besar. (2) Cermin pengaman di tikungan jalan raya agar jangkauan pandang luas. (3) Reflektor di bagian dalam lampu senter untuk memusatkan cahaya.",
    questionText:
      "Ketiga contoh alat pada data di atas secara berturut-turut memanfaatkan tiga jenis cermin yang sering digunakan, yaitu ...",
    options: [
      {
        text: "cermin datar, cermin cembung, dan cermin cekung",
        isCorrect: true,
        explanation: "Cermin ruang ganti = datar, cermin tikungan = cembung, reflektor lampu senter = cekung.",
      },
      {
        text: "cermin cekung, cermin datar, dan cermin cembung",
        explanation: "Cermin ruang ganti menggunakan cermin datar, bukan cermin cekung.",
      },
      {
        text: "cermin datar, cermin prisma, dan cermin lensa",
        explanation: "Prisma dan lensa bukan jenis cermin.",
      },
      {
        text: "cermin cembung, cermin datar, dan cermin bening",
        explanation: "Cermin bening bukan jenis cermin.",
      },
    ],
    explanation:
      "Tiga jenis cermin utama berdasarkan bentuk permukaan pantulnya adalah cermin datar (cermin hias), cermin cembung (spion/tikungan jalan), dan cermin cekung (reflektor lampu senter/mobil).",
  },
  {
    kisiNumber: 5,
    questionType: "pg",
    bab: "Bab 1: Jenis cermin",
    indicator: "Peserta didik menyebutkan tiga jenis cermin yang sering digunakan",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Dalam pelajaran IPA tentang sifat pemantulan cahaya, cermin dikelompokkan berdasarkan bentuk permukaan pantulnya (rata, melengkung ke dalam, dan melengkung ke luar) menjadi tiga jenis, yaitu ...",
    options: [
      {
        text: "cermin lurus, cermin miring, dan cermin lengkung",
        explanation: "Istilah tersebut bukan klasifikasi resmi jenis cermin.",
      },
      {
        text: "cermin datar, cermin cekung, dan cermin cembung",
        isCorrect: true,
        explanation: "Permukaan rata = cermin datar, melengkung ke dalam = cermin cekung, melengkung ke luar = cermin cembung.",
      },
      {
        text: "cermin kaca, cermin plastik, dan cermin logam",
        explanation: "Itu pengelompokan bahan, bukan jenis cermin berdasarkan bentuk permukaannya.",
      },
      {
        text: "cermin dekat, cermin jauh, dan cermin ganda",
        explanation: "Bukan nama jenis cermin dalam optik.",
      },
    ],
    explanation:
      "Tiga jenis cermin yang dikenal dan sering dipakai sehari-hari adalah cermin datar, cermin cekung, dan cermin cembung.",
  },

  // Kisi 6 — Bab 2: Rantai makanan
  {
    kisiNumber: 6,
    questionType: "pg",
    bab: "Bab 2: Rantai makanan",
    indicator: "Peserta didik menjelaskan alasan tumbuhan hijau berperan sebagai produsen",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Pada rantai makanan di padang rumput (Rumput → Zebra → Singa), rumput menempati posisi awal sebagai produsen karena ...",
    options: [
      {
        text: "jumlah rumput paling sedikit di padang rumput",
        explanation: "Justru jumlah produsen biasanya paling melimpah untuk menopang ekosistem.",
      },
      {
        text: "rumput mampu menghasilkan makanannya sendiri melalui fotosintesis",
        isCorrect: true,
        explanation: "Tumbuhan hijau berklorofil dapat mengubah cahaya matahari, air, dan karbon dioksida menjadi makanan sendiri.",
      },
      {
        text: "rumput dapat berpindah tempat untuk mencari mangsa",
        explanation: "Tumbuhan tidak berpindah tempat atau memangsa hewan lain.",
      },
      {
        text: "rumput berfungsi menguraikan bangkai singa menjadi tanah",
        explanation: "Menguraikan bangkai adalah peran dekomposer (pengurai).",
      },
    ],
    explanation:
      "Tumbuhan hijau (seperti rumput) disebut produsen karena memiliki klorofil untuk membuat makanannya sendiri melalui proses fotosintesis.",
  },
  {
    kisiNumber: 6,
    questionType: "pg",
    bab: "Bab 2: Rantai makanan",
    indicator: "Peserta didik menjelaskan alasan tumbuhan hijau berperan sebagai produsen",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Mengapa tumbuhan hijau dan ganggang berklorofil selalu menjadi sumber energi awal (produsen) dalam setiap rantai makanan?",
    options: [
      {
        text: "Karena hanya tumbuhan hijau yang memerlukan oksigen untuk bernapas",
        explanation: "Hewan dan manusia juga memerlukan oksigen untuk bernapas.",
      },
      {
        text: "Karena tumbuhan hijau memakan jamur dan bakteri di dalam tanah",
        explanation: "Tumbuhan hijau menyerap air dan zat hara, bukan memangsa jamur/bakteri sebagai makanan utama.",
      },
      {
        text: "Karena tumbuhan hijau memiliki klorofil untuk mengolah bahan anorganik menjadi makanan dengan bantuan cahaya matahari",
        isCorrect: true,
        explanation: "Proses fotosintesis membuat tumbuhan hijau mampu memproduksi cadangan makanan sendiri bagi dirinya dan konsumen.",
      },
      {
        text: "Karena tumbuhan hijau selalu hidup di daratan yang kering",
        explanation: "Produsen seperti ganggang dan fitoplankton juga hidup di perairan.",
      },
    ],
    explanation:
      "Produsen adalah makhluk hidup penghasil makanan. Tumbuhan hijau berperan sebagai produsen karena mampu melakukan fotosintesis untuk membuat makanannya sendiri.",
  },

  // Kisi 7 — Bab 2: Peran dekomposer
  {
    kisiNumber: 7,
    questionType: "pg",
    bab: "Bab 2: Peran dekomposer",
    indicator: "Peserta didik menentukan tugas pengurai dalam ekosistem",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText:
      "PENGAMATAN HUTAN — Di lantai hutan tropis, daun-daun kering yang gugur dan dahan pohon tumbang lama-kelamaan melapuk lalu hancur menyatu dengan tanah karena aktivitas jamur serta bakteri tanah.",
    questionText:
      "Berdasarkan pengamatan tersebut, tugas pengurai (dekomposer) bagi kelangsungan ekosistem hutan adalah ...",
    options: [
      {
        text: "menguraikan sisa makhluk hidup yang mati menjadi zat hara yang menyuburkan tanah",
        isCorrect: true,
        explanation: "Dekomposer mengurai bahan organik mati menjadi unsur hara yang dapat diserap kembali oleh tumbuhan.",
      },
      {
        text: "memakan daun hijau segar agar pohon tidak tumbuh terlalu tinggi",
        explanation: "Pemakan daun segar adalah hewan herbivora (konsumen tingkat 1).",
      },
      {
        text: "menangkap cahaya matahari untuk melakukan fotosintesis",
        explanation: "Jamur tidak memiliki klorofil sehingga tidak melakukan fotosintesis.",
      },
      {
        text: "menahan air hujan agar tidak pernah meresap ke tanah",
        explanation: "Pengurai tidak bertugas menahan air hujan agar tidak meresap.",
      },
    ],
    explanation:
      "Jamur dan bakteri berperan sebagai dekomposer yang menguraikan bangkai serta sisa tumbuhan mati menjadi mineral/zat hara penyubur tanah bagi produsen.",
  },
  {
    kisiNumber: 7,
    questionType: "pg",
    bab: "Bab 2: Peran dekomposer",
    indicator: "Peserta didik menentukan tugas pengurai dalam ekosistem",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Apabila di suatu ekosistem kebun tidak ada sama sekali pengurai (dekomposer) seperti bakteri dan jamur, akibat langsung yang menunjukkan hilangnya tugas pengurai adalah ...",
    options: [
      {
        text: "cahaya matahari berhenti menyinari kebun",
        explanation: "Cahaya matahari tidak bergantung pada keberadaan dekomposer.",
      },
      {
        text: "sampah daun mati dan bangkai hewan menumpuk karena tidak terurai menjadi zat hara",
        isCorrect: true,
        explanation: "Tugas utama pengurai adalah memecah sisa makhluk hidup mati menjadi unsur hara kembali ke tanah.",
      },
      {
        text: "hewan pemangsa berubah menjadi tumbuhan hijau",
        explanation: "Hewan tidak dapat berubah menjadi produsen.",
      },
      {
        text: "air hujan tidak lagi turun di wilayah tersebut",
        explanation: "Siklus hujan tidak ditentukan secara langsung oleh ada tidaknya jamur kebun.",
      },
    ],
    explanation:
      "Tanpa dekomposer, sisa tumbuhan dan bangkai hewan tidak dapat diuraikan menjadi humus dan zat hara, sehingga menumpuk dan tanah menjadi kurang subur.",
  },

  // Kisi 8 — Bab 2: Jaring-jaring makanan (Gambar 1)
  {
    kisiNumber: 8,
    questionType: "pg",
    bab: "Bab 2: Jaring-jaring makanan (Gambar 1)",
    indicator: "Peserta didik menentukan konsumen tingkat 1 berdasarkan gambar jaring-jaring makanan",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "JARING-JARING MAKANAN KEBUN — Tanaman sawi dimakan oleh ulat dan siput. Ulat dimakan oleh burung pipit dan kadal. Siput dimakan oleh kadal dan ayam. Burung pipit serta kadal dimakan oleh ular. Ular dimakan oleh burung hantu.",
    questionText:
      "Berdasarkan data jaring-jaring makanan kebun di atas, makhluk hidup yang berperan sebagai konsumen tingkat 1 adalah ...",
    options: [
      {
        text: "tanaman sawi",
        explanation: "Tanaman sawi adalah produsen, bukan konsumen.",
      },
      {
        text: "ulat dan siput",
        isCorrect: true,
        explanation: "Ulat dan siput memakan langsung produsen (tanaman sawi), sehingga keduanya konsumen tingkat 1.",
      },
      {
        text: "burung pipit dan kadal",
        explanation: "Burung pipit dan kadal memakan konsumen tingkat 1 sehingga keduanya konsumen tingkat 2.",
      },
      {
        text: "ular dan burung hantu",
        explanation: "Ular dan burung hantu berada pada tingkat konsumen yang lebih tinggi (predator).",
      },
    ],
    explanation:
      "Konsumen tingkat 1 adalah hewan yang memakan produsen secara langsung. Pada jaring-jaring makanan kebun tersebut, sawi (produsen) dimakan langsung oleh ulat dan siput.",
  },
  {
    kisiNumber: 8,
    questionType: "pg",
    bab: "Bab 2: Jaring-jaring makanan (Gambar 1)",
    indicator: "Peserta didik menentukan konsumen tingkat 1 berdasarkan gambar jaring-jaring makanan",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "JARING-JARING MAKANAN LAUT — Fitoplankton (produsen) dimakan oleh udang kecil dan ikan teri. Udang kecil dimakan oleh cumi-cumi dan ikan kembung. Ikan teri dimakan oleh ikan kembung dan ikan tuna. Cumi-cumi serta ikan kembung dimakan oleh ikan hiu.",
    questionText:
      "Berdasarkan jaring-jaring makanan laut di atas, organisme yang menempati peran konsumen tingkat 1 adalah ...",
    options: [
      {
        text: "fitoplankton",
        explanation: "Fitoplankton adalah produsen penghasil makanan di laut.",
      },
      {
        text: "cumi-cumi dan ikan kembung",
        explanation: "Cumi-cumi dan ikan kembung memakan udang kecil/ikan teri (konsumen tingkat 2).",
      },
      {
        text: "udang kecil dan ikan teri",
        isCorrect: true,
        explanation: "Udang kecil dan ikan teri memakan langsung fitoplankton (produsen), sehingga menjadi konsumen tingkat 1.",
      },
      {
        text: "ikan tuna dan ikan hiu",
        explanation: "Ikan tuna dan hiu merupakan predator di tingkat trofik lebih atas.",
      },
    ],
    explanation:
      "Pada ekosistem laut tersebut, fitoplankton berperan sebagai produsen dan dimakan langsung oleh udang kecil serta ikan teri (konsumen tingkat 1).",
  },

  // Kisi 9 — Bab 2: Hubungan antarmakhluk hidup dalam ekosistem
  {
    kisiNumber: 9,
    questionType: "pg",
    bab: "Bab 2: Hubungan antarmakhluk hidup dalam ekosistem",
    indicator: "Peserta didik menentukan jenis simbiosis dari kasus ikan remora dan ikan hiu",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText:
      "DOKUMENTER LAUT — Seekor ikan remora selalu berenang menempel dekat tubuh ikan hiu. Ikan remora memperoleh perlindungan dari pemangsa besar sekaligus memakan remah-remah sisa mangsa hiu, sedangkan ikan hiu tetap berenang normal tanpa merasa dirugikan ataupun diuntungkan.",
    questionText:
      "Interaksi antara ikan remora dan ikan hiu dalam tayangan dokumenter tersebut merupakan contoh simbiosis ...",
    options: [
      {
        text: "komensalisme, karena ikan remora untung sedangkan ikan hiu tidak untung dan tidak rugi",
        isCorrect: true,
        explanation: "Komensalisme terjadi saat satu pihak memperoleh manfaat dan pihak lainnya netral.",
      },
      {
        text: "mutualisme, karena kedua ikan saling bertukar makanan",
        explanation: "Ikan hiu tidak mendapat keuntungan dari keberadaan ikan remora.",
      },
      {
        text: "parasitisme, karena ikan remora melukai kulit ikan hiu",
        explanation: "Ikan remora tidak melukai atau merugikan ikan hiu.",
      },
      {
        text: "kompetisi, karena keduanya berebut tempat tinggal yang sama",
        explanation: "Keduanya tidak saling bersaing memperebutkan mangsa atau tempat.",
      },
    ],
    explanation:
      "Hubungan ikan remora dan ikan hiu termasuk simbiosis komensalisme karena remora mendapat sisa makanan dan perlindungan, sementara hiu tidak diuntungkan maupun dirugikan.",
  },
  {
    kisiNumber: 9,
    questionType: "pg",
    bab: "Bab 2: Hubungan antarmakhluk hidup dalam ekosistem",
    indicator: "Peserta didik menentukan jenis simbiosis dari kasus ikan remora dan ikan hiu",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Jenis simbiosis yang terjadi pada ikan remora yang mengikuti ikan hiu sama dengan jenis simbiosis antara tanaman anggrek yang menempel pada batang pohon mangga, yaitu simbiosis ...",
    options: [
      {
        text: "parasitisme",
        explanation: "Parasitisme merugikan salah satu pihak, misalnya benalu pada pohon mangga.",
      },
      {
        text: "mutualisme",
        explanation: "Mutualisme saling menguntungkan, misalnya lebah dan bunga.",
      },
      {
        text: "komensalisme",
        isCorrect: true,
        explanation: "Baik remora–hiu maupun anggrek–pohon mangga sama-sama menguntungkan satu pihak tanpa merugikan pihak lainnya.",
      },
      {
        text: "amensalisme",
        explanation: "Amensalisme adalah interaksi ketika satu pihak dirugikan dan pihak lain netral.",
      },
    ],
    explanation:
      "Ikan remora–hiu dan anggrek–pohon mangga sama-sama merupakan simbiosis komensalisme: satu makhluk hidup mendapat keuntungan dan yang lain tidak terpengaruh.",
  },

  // Kisi 10 — Bab 3: Magnet
  {
    kisiNumber: 10,
    questionType: "pg",
    bab: "Bab 3: Magnet",
    indicator: "Peserta didik menentukan benda yang ditarik oleh magnet",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText:
      "PERCOBAAN MAGNET — Siswa kelas 5 mendekatkan magnet ladam pada enam benda di meja: (1) peniti baja, (2) sedotan plastik, (3) mur besi, (4) kancing kayu, (5) gunting besi, dan (6) penghapus karet.",
    questionText:
      "Kelompok benda yang akan menempel kuat pada magnet ladam tersebut adalah ...",
    options: [
      {
        text: "peniti baja, mur besi, dan gunting besi",
        isCorrect: true,
        explanation: "Besi dan baja merupakan bahan magnetis (feromagnetik) yang ditarik kuat oleh magnet.",
      },
      {
        text: "sedotan plastik, kancing kayu, dan penghapus karet",
        explanation: "Plastik, kayu, dan karet adalah benda nonmagnetis yang tidak ditarik magnet.",
      },
      {
        text: "peniti baja, sedotan plastik, dan mur besi",
        explanation: "Sedotan plastik tidak dapat ditarik magnet.",
      },
      {
        text: "mur besi, kancing kayu, dan gunting besi",
        explanation: "Kancing kayu tidak dapat ditarik magnet.",
      },
    ],
    explanation:
      "Magnet menarik kuat benda-benda magnetis yang terbuat dari besi, baja, nikel, atau kobalt, yaitu peniti baja, mur besi, dan gunting besi.",
  },
  {
    kisiNumber: 10,
    questionType: "pg",
    bab: "Bab 3: Magnet",
    indicator: "Peserta didik menentukan benda yang ditarik oleh magnet",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Saat kotak alat jahit milik Ibu terjatuh dan isinya berserakan di lantai, Ibu menggunakan magnet batang untuk memungut benda-benda kecil yang tajam dengan cepat. Kelompok benda berikut yang semuanya dapat ditarik magnet adalah ...",
    options: [
      {
        text: "jarum jahit baja, peniti besi, dan paku payung besi",
        isCorrect: true,
        explanation: "Jarum baja, peniti besi, dan paku payung besi semuanya terbuat dari logam yang ditarik kuat oleh magnet.",
      },
      {
        text: "benang katun, kancing plastik, dan jarum jahit baja",
        explanation: "Benang katun dan kancing plastik tidak ditarik magnet.",
      },
      {
        text: "meteran kain, kapur jahit, dan potongan kertas",
        explanation: "Kain, kapur, dan kertas merupakan benda nonmagnetis.",
      },
      {
        text: "pita sutra, penggaris kayu, dan peniti besi",
        explanation: "Pita sutra dan penggaris kayu tidak ditarik magnet.",
      },
    ],
    explanation:
      "Benda yang terbuat dari besi dan baja seperti jarum jahit, peniti, dan paku payung merupakan benda magnetis sehingga dapat ditarik magnet.",
  },

  // Kisi 11 — Bab 3: Magnet (Gambar 2)
  {
    kisiNumber: 11,
    questionType: "pg",
    bab: "Bab 3: Magnet (Gambar 2)",
    indicator: "Peserta didik menentukan susunan magnet yang tolak-menolak berdasarkan gambar",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "DATA SUSUNAN MAGNET BATANG — Empat pasangan magnet batang didekatkan sejajar ujung ke ujung: Susunan (1): [U — S] didekatkan dengan [S — U]. Susunan (2): [U — S] didekatkan dengan [U — S]. Susunan (3): [S — U] didekatkan dengan [S — U]. Susunan (4): [S — U] didekatkan dengan [U — S].",
    questionText:
      "Berdasarkan data susunan magnet batang di atas, pasangan susunan magnet yang akan saling tolak-menolak adalah ...",
    options: [
      {
        text: "Susunan (1) dan (4)",
        isCorrect: true,
        explanation: "Pada Susunan (1) kutub S bertemu S, dan pada Susunan (4) kutub U bertemu U. Kutub senama selalu tolak-menolak.",
      },
      {
        text: "Susunan (2) dan (3)",
        explanation: "Pada Susunan (2) kutub S bertemu U dan pada (3) kutub U bertemu S; keduanya saling tarik-menarik.",
      },
      {
        text: "Susunan (1) dan (2)",
        explanation: "Susunan (2) mempertemukan kutub S dan U sehingga tarik-menarik.",
      },
      {
        text: "Susunan (3) dan (4)",
        explanation: "Susunan (3) mempertemukan kutub U dan S sehingga tarik-menarik.",
      },
    ],
    explanation:
      "Dua magnet akan tolak-menolak apabila kutub yang didekatkan senama (U dengan U atau S dengan S), yaitu pada Susunan (1) dan Susunan (4).",
  },
  {
    kisiNumber: 11,
    questionType: "pg",
    bab: "Bab 3: Magnet (Gambar 2)",
    indicator: "Peserta didik menentukan susunan magnet yang tolak-menolak berdasarkan gambar",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "DATA PERCOBAAN KUTUB MAGNET — Di atas meja disiapkan empat pasangan ujung magnet batang yang saling berhadapan: Pasangan P: kutub Utara berhadapan dengan kutub Selatan. Pasangan Q: kutub Utara berhadapan dengan kutub Utara. Pasangan R: kutub Selatan berhadapan dengan kutub Selatan. Pasangan S: kutub Selatan berhadapan dengan kutub Utara.",
    questionText:
      "Berdasarkan data percobaan tersebut, pasangan magnet yang akan saling mendorong menjauh (tolak-menolak) adalah ...",
    options: [
      {
        text: "Pasangan P dan S",
        explanation: "P dan S mempertemukan kutub tidak senama sehingga tarik-menarik.",
      },
      {
        text: "Pasangan P dan Q",
        explanation: "Pasangan P (Utara–Selatan) saling tarik-menarik.",
      },
      {
        text: "Pasangan Q dan R",
        isCorrect: true,
        explanation: "Pasangan Q (Utara–Utara) dan R (Selatan–Selatan) mempertemukan kutub senama sehingga tolak-menolak.",
      },
      {
        text: "Pasangan R dan S",
        explanation: "Pasangan S (Selatan–Utara) saling tarik-menarik.",
      },
    ],
    explanation:
      "Sifat kutub magnet menyatakan kutub senama (Utara–Utara pada Q dan Selatan–Selatan pada R) saling tolak-menolak, sedangkan kutub tidak senama saling tarik-menarik.",
  },

  // Kisi 12 — Bab 3: Teknologi
  {
    kisiNumber: 12,
    questionType: "pg",
    bab: "Bab 3: Teknologi",
    indicator: "Peserta didik menentukan pernyataan yang tepat tentang teknologi",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Saat berdiskusi di kelas tentang alat tradisional seperti timba katrol dan alat modern seperti mesin cuci, pernyataan berikut yang paling tepat mengenai teknologi adalah ...",
    options: [
      {
        text: "Teknologi mencakup berbagai alat dan cara kerja hasil penerapan ilmu yang memudahkan pekerjaan manusia, baik sederhana maupun modern.",
        isCorrect: true,
        explanation: "Katrol, roda, mesin cuci, hingga komputer semuanya adalah teknologi yang memudahkan manusia.",
      },
      {
        text: "Teknologi hanya terdiri dari benda elektronik yang terhubung ke internet.",
        explanation: "Alat non-elektronik seperti gunting, katrol, dan sepeda juga termasuk teknologi.",
      },
      {
        text: "Teknologi tradisional tidak dapat disebut teknologi karena tidak menggunakan baterai.",
        explanation: "Teknologi tidak harus memakai baterai atau listrik.",
      },
      {
        text: "Teknologi dibuat untuk mempersulit aktivitas agar manusia bekerja lebih lama.",
        explanation: "Tujuan teknologi justru meringankan dan mempercepat pekerjaan manusia.",
      },
    ],
    explanation:
      "Teknologi tidak terbatas pada perangkat digital; segala alat, teknik, atau sistem hasil penerapan pengetahuan untuk memudahkan pekerjaan manusia adalah teknologi.",
  },
  {
    kisiNumber: 12,
    questionType: "pg",
    bab: "Bab 3: Teknologi",
    indicator: "Peserta didik menentukan pernyataan yang tepat tentang teknologi",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Manakah pernyataan yang paling benar mengenai perkembangan dan manfaat teknologi bagi kehidupan manusia?",
    options: [
      {
        text: "Teknologi tidak pernah berkembang sejak zaman dahulu hingga sekarang.",
        explanation: "Teknologi terus berkembang mengikuti kebutuhan manusia, misalnya dari surat pos ke pesan digital.",
      },
      {
        text: "Teknologi hanya bermanfaat di bidang hiburan dan permainan.",
        explanation: "Teknologi bermanfaat luas di bidang kesehatan, pendidikan, pertanian, transportasi, dan komunikasi.",
      },
      {
        text: "Teknologi terus dikembangkan manusia untuk memecahkan masalah sehingga pekerjaan menjadi lebih cepat dan efisien.",
        isCorrect: true,
        explanation: "Inti penciptaan dan perkembangan teknologi adalah menyelesaikan persoalan serta mengefisienkan pekerjaan.",
      },
      {
        text: "Teknologi selalu menggantikan seluruh peran manusia dalam belajar di sekolah.",
        explanation: "Teknologi menjadi alat bantu belajar, bukan menggantikan seluruh peran guru dan siswa.",
      },
    ],
    explanation:
      "Teknologi berkembang dari waktu ke waktu sebagai wujud penerapan ilmu pengetahuan untuk memecahkan masalah dan membuat pekerjaan manusia lebih mudah, cepat, serta efisien.",
  },

  // Kisi 13 — Bab 4: Isi Bumi
  {
    kisiNumber: 13,
    questionType: "pg",
    bab: "Bab 4: Isi Bumi",
    indicator: "Peserta didik menentukan nama lapisan perairan yang menyelimuti permukaan Bumi",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    questionText:
      "Ketika mengamati globe di ruang kelas, sekitar 70% permukaan Bumi tampak berwarna biru yang menggambarkan samudra, laut, danau, sungai, serta es di kutub. Seluruh lapisan perairan yang menyelimuti Bumi tersebut disebut ...",
    options: [
      {
        text: "atmosfer",
        explanation: "Atmosfer adalah lapisan udara atau gas yang menyelimuti Bumi.",
      },
      {
        text: "litosfer",
        explanation: "Litosfer adalah lapisan batuan atau daratan penyusun kerak Bumi.",
      },
      {
        text: "hidrosfer",
        isCorrect: true,
        explanation: "Hidrosfer berasal dari kata 'hidro' (air) yang mencakup seluruh perairan di Bumi.",
      },
      {
        text: "stratosfer",
        explanation: "Stratosfer adalah salah satu sublapisan di dalam atmosfer.",
      },
    ],
    explanation:
      "Hidrosfer adalah seluruh lapisan air yang menyelimuti permukaan maupun bawah permukaan Bumi, meliputi samudra, laut, sungai, danau, gletser, dan air tanah.",
  },
  {
    kisiNumber: 13,
    questionType: "pg",
    bab: "Bab 4: Isi Bumi",
    indicator: "Peserta didik menentukan nama lapisan perairan yang menyelimuti permukaan Bumi",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    stimulusText:
      "DATA LAPISAN PERMUKAAN BUMI — Bumi memiliki tiga komponen utama di permukaannya: (1) lapisan batuan/daratan, (2) lapisan gas/udara, dan (3) lapisan perairan yang meliputi lautan, sungai, danau, rawa, serta air tanah.",
    questionText:
      "Istilah ilmiah yang tepat untuk komponen nomor (3) pada data di atas adalah ...",
    options: [
      {
        text: "hidrosfer",
        isCorrect: true,
        explanation: "Komponen nomor (3) adalah lapisan perairan Bumi yang disebut hidrosfer.",
      },
      {
        text: "litosfer",
        explanation: "Litosfer adalah istilah untuk komponen nomor (1), yaitu lapisan daratan/batuan.",
      },
      {
        text: "atmosfer",
        explanation: "Atmosfer adalah istilah untuk komponen nomor (2), yaitu lapisan udara.",
      },
      {
        text: "troposfer",
        explanation: "Troposfer adalah lapisan terbawah atmosfer tempat terjadinya cuaca.",
      },
    ],
    explanation:
      "Permukaan Bumi terdiri dari litosfer (daratan), atmosfer (udara), dan hidrosfer (lapisan perairan).",
  },

  // Kisi 14 — Bab 4: Siklus air (Gambar 3)
  {
    kisiNumber: 14,
    questionType: "pg",
    bab: "Bab 4: Siklus air (Gambar 3)",
    indicator: "Peserta didik menentukan nama proses pembentukan awan berdasarkan gambar siklus air",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "TAHAPAN SIKLUS AIR — Tahap (1): Air laut, sungai, dan danau menguap karena panas matahari. Tahap (2): Uap air naik ke atmosfer yang dingin lalu berubah menjadi titik-titik air halus dan berkumpul membentuk awan. Tahap (3): Titik air di awan jatuh ke permukaan Bumi sebagai hujan. Tahap (4): Air hujan meresap ke dalam tanah.",
    questionText:
      "Berdasarkan data tahapan siklus air di atas, proses pembentukan awan yang terjadi pada tahap (2) disebut ...",
    options: [
      {
        text: "evaporasi",
        explanation: "Evaporasi adalah proses penguapan air pada tahap (1).",
      },
      {
        text: "infiltrasi",
        explanation: "Infiltrasi adalah penyerapan air hujan ke dalam tanah pada tahap (4).",
      },
      {
        text: "kondensasi",
        isCorrect: true,
        explanation: "Kondensasi (pengembunan) adalah berubahnya uap air menjadi titik-titik air pembentuk awan.",
      },
      {
        text: "presipitasi",
        explanation: "Presipitasi adalah jatuhnya hujan ke permukaan Bumi pada tahap (3).",
      },
    ],
    explanation:
      "Proses berubahnya uap air yang mendingin di atmosfer menjadi titik-titik air halus pembentuk awan disebut kondensasi (pengembunan).",
  },
  {
    kisiNumber: 14,
    questionType: "pg",
    bab: "Bab 4: Siklus air (Gambar 3)",
    indicator: "Peserta didik menentukan nama proses pembentukan awan berdasarkan gambar siklus air",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    stimulusText:
      "PERCOBAAN SIKLUS AIR MINI — Siswa menuangkan air hangat ke dalam toples kaca bening, lalu meletakkan piring kecil berisi es batu di atas mulut toples. Beberapa menit kemudian, uap air yang naik menyentuh bagian bawah piring dingin dan berubah menjadi kumpulan titik-titik air seperti awan.",
    questionText:
      "Proses terbentuknya titik-titik air pada bagian bawah piring dingin yang menirukan pembentukan awan di langit disebut ...",
    options: [
      {
        text: "transpirasi",
        explanation: "Transpirasi adalah penguapan air melalui daun tumbuhan.",
      },
      {
        text: "kondensasi",
        isCorrect: true,
        explanation: "Uap air yang terkena suhu dingin berubah menjadi titik-titik air melalui proses kondensasi.",
      },
      {
        text: "presipitasi",
        explanation: "Presipitasi terjadi saat titik-titik air sudah cukup berat lalu jatuh menetes seperti hujan.",
      },
      {
        text: "evaporasi",
        explanation: "Evaporasi adalah proses menguapnya air hangat di dasar toples.",
      },
    ],
    explanation:
      "Pada siklus air, pendinginan uap air menjadi titik-titik air yang berkumpul membentuk awan dinamakan kondensasi.",
  },

  // Kisi 15 — Bab 4: Pergerakan lempeng
  {
    kisiNumber: 15,
    questionType: "pg",
    bab: "Bab 4: Pergerakan lempeng",
    indicator: "Peserta didik menentukan penyebab terjadinya gempa Bumi",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Indonesia terletak di pertemuan tiga lempeng besar dunia, yaitu Lempeng Indo-Australia, Eurasia, dan Pasifik. Kondisi ini menyebabkan Indonesia sering mengalami gempa Bumi tektonik yang dipicu oleh ...",
    options: [
      {
        text: "pergeseran, tumbukan, atau patahan lempeng-lempeng kerak Bumi secara tiba-tiba",
        isCorrect: true,
        explanation: "Pergerakan mendadak lempeng tektonik melepaskan energi getaran yang merambat sebagai gempa Bumi.",
      },
      {
        text: "berubahnya arah angin muson barat dan muson timur",
        explanation: "Angin muson memengaruhi musim hujan dan kemarau, bukan gempa tektonik.",
      },
      {
        text: "penguapan air laut yang sangat tinggi pada musim kemarau",
        explanation: "Penguapan air laut berkaitan dengan siklus air, bukan gempa Bumi.",
      },
      {
        text: "perputaran Bumi pada porosnya dari barat ke timur",
        explanation: "Rotasi Bumi menyebabkan siang dan malam, bukan gempa tektonik.",
      },
    ],
    explanation:
      "Gempa Bumi tektonik terjadi karena pelepasan energi secara mendadak akibat tumbukan, gesekan, atau pergeseran lempeng kerak Bumi.",
  },
  {
    kisiNumber: 15,
    questionType: "pg",
    bab: "Bab 4: Pergerakan lempeng",
    indicator: "Peserta didik menentukan penyebab terjadinya gempa Bumi",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    questionText:
      "Pada suatu siang yang cerah di daerah dataran rendah yang jauh dari gunung berapi, tanah tiba-tiba bergetar cukup kuat selama beberapa detik. Penyebab paling mungkin terjadinya gempa Bumi tersebut adalah ...",
    options: [
      {
        text: "tiupan angin puting beliung di langit",
        explanation: "Angin puting beliung terjadi di udara, bukan getaran dari kerak Bumi.",
      },
      {
        text: "tumbukan atau pergeseran lempeng tektonik di bawah kerak Bumi",
        isCorrect: true,
        explanation: "Gempa tektonik dapat terjadi kapan saja tanpa dipengaruhi cuaca maupun keberadaan gunung berapi karena bersumber dari pergerakan lempeng Bumi.",
      },
      {
        text: "pasang air laut yang masuk ke sungai",
        explanation: "Pasang air laut tidak menggetarkan kerak Bumi.",
      },
      {
        text: "proses kondensasi awan mendung di atmosfer",
        explanation: "Kondensasi adalah tahap pembentukan awan dalam siklus air.",
      },
    ],
    explanation:
      "Karena terjadi jauh dari gunung berapi dan bukan akibat cuaca, getaran tersebut merupakan gempa Bumi tektonik yang disebabkan oleh pergeseran atau tumbukan lempeng Bumi.",
  },

  // === ISIAN SINGKAT — VARIASI B & C (kisiNumber 16–20, total 10 soal) ===

  // Kisi 16 — Bab 1: Bagian mata dan fungsinya
  {
    kisiNumber: 16,
    questionType: "isian",
    bab: "Bab 1: Bagian mata dan fungsinya",
    indicator: "Peserta didik menyebutkan bagian mata yang memfokuskan cahaya ke retina",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Saat kita membaca buku dari jarak dekat lalu melihat papan tulis di depan kelas, ada bagian mata yang dapat menebal dan menipis untuk memfokuskan cahaya tepat ke retina. Bagian mata tersebut adalah ...",
    acceptedAnswers: ["lensa mata", "lensa"],
    modelAnswer: "lensa mata",
    rubric: {
      concepts: [{ label: "Lensa mata", variants: ["lensa mata", "lensa"] }],
      referenceAnswer: "lensa mata",
    },
    explanation:
      "Lensa mata memiliki daya akomodasi (menebal untuk benda dekat dan menipis untuk benda jauh) agar cahaya terfokus tepat jatuh di retina.",
  },
  {
    kisiNumber: 16,
    questionType: "isian",
    bab: "Bab 1: Bagian mata dan fungsinya",
    indicator: "Peserta didik menyebutkan bagian mata yang memfokuskan cahaya ke retina",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Di belakang pupil terdapat bagian mata bening berbentuk cembung yang bertugas mengumpulkan dan memfokuskan berkas cahaya menuju retina. Nama bagian mata tersebut adalah ...",
    acceptedAnswers: ["lensa mata", "lensa"],
    modelAnswer: "lensa mata",
    rubric: {
      concepts: [{ label: "Lensa mata", variants: ["lensa mata", "lensa"] }],
      referenceAnswer: "lensa mata",
    },
    explanation:
      "Lensa mata terletak tepat di belakang pupil dan berfungsi memfokuskan cahaya supaya bayangan benda terbentuk jelas pada retina.",
  },

  // Kisi 17 — Bab 1: Sifat bunyi
  {
    kisiNumber: 17,
    questionType: "isian",
    bab: "Bab 1: Sifat bunyi",
    indicator: "Peserta didik menyebutkan medium yang dapat dilalui bunyi",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Astronot di luar angkasa yang hampa udara tidak dapat mendengar suara secara langsung karena bunyi memerlukan zat perantara. Tuliskan tiga wujud zat (medium) yang dapat dilalui oleh bunyi!",
    acceptedAnswers: [
      "padat, cair, dan gas",
      "padat, cair, gas",
      "zat padat, cair, dan gas",
      "benda padat, cair, dan gas",
      "padat, cair, dan udara",
    ],
    modelAnswer: "padat, cair, dan gas",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Medium padat", variants: ["padat"] },
        { label: "Medium cair", variants: ["cair", "air"] },
        { label: "Medium gas/udara", variants: ["gas", "udara"] },
      ],
      referenceAnswer: "padat, cair, dan gas",
    },
    explanation:
      "Bunyi adalah gelombang mekanik yang memerlukan medium perantara untuk merambat, yaitu zat padat, zat cair, dan zat gas (udara).",
  },
  {
    kisiNumber: 17,
    questionType: "isian",
    bab: "Bab 1: Sifat bunyi",
    indicator: "Peserta didik menyebutkan medium yang dapat dilalui bunyi",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Kita dapat mendengar ketukan di ujung meja kayu, bunyi batu yang dibenturkan di dalam air, dan suara guru yang berbicara di kelas. Hal ini membuktikan bunyi dapat merambat melalui tiga medium wujud zat, yaitu ...",
    acceptedAnswers: [
      "padat, cair, dan gas",
      "padat, cair, gas",
      "benda padat, benda cair, dan gas",
      "padat, cair, udara",
    ],
    modelAnswer: "padat, cair, dan gas",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Medium padat", variants: ["padat"] },
        { label: "Medium cair", variants: ["cair", "air"] },
        { label: "Medium gas/udara", variants: ["gas", "udara"] },
      ],
      referenceAnswer: "padat, cair, dan gas",
    },
    explanation:
      "Meja kayu mewakili medium padat, air mewakili medium cair, dan udara di ruang kelas mewakili medium gas.",
  },

  // Kisi 18 — Bab 2: Rantai makanan
  {
    kisiNumber: 18,
    questionType: "isian",
    bab: "Bab 2: Rantai makanan",
    indicator: "Peserta didik menentukan tingkat konsumen suatu hewan dalam rantai makanan",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Perhatikan rantai makanan di ekosistem kolam berikut: Fitoplankton → Jentik nyamuk → Ikan mujair → Burung bangau. Pada rantai makanan tersebut, ikan mujair berperan sebagai konsumen tingkat ...",
    acceptedAnswers: ["2", "dua", "kedua", "tingkat 2", "tingkat dua", "konsumen tingkat 2", "konsumen 2"],
    modelAnswer: "konsumen tingkat 2 (kedua)",
    rubric: {
      concepts: [{ label: "Konsumen tingkat 2 / kedua", variants: ["2", "dua", "kedua", "ii"] }],
      referenceAnswer: "tingkat 2",
    },
    explanation:
      "Fitoplankton = produsen, jentik nyamuk = konsumen tingkat 1, ikan mujair = konsumen tingkat 2, dan burung bangau = konsumen tingkat 3.",
  },
  {
    kisiNumber: 18,
    questionType: "isian",
    bab: "Bab 2: Rantai makanan",
    indicator: "Peserta didik menentukan tingkat konsumen suatu hewan dalam rantai makanan",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Perhatikan rantai makanan di ekosistem hutan berikut: Daun tumbuhan → Ulat → Burung kutilang → Ular pohon → Elang jawa. Pada rantai makanan tersebut, ular pohon berperan sebagai konsumen tingkat ...",
    acceptedAnswers: ["3", "tiga", "ketiga", "tingkat 3", "tingkat tiga", "konsumen tingkat 3", "konsumen 3"],
    modelAnswer: "konsumen tingkat 3 (ketiga)",
    rubric: {
      concepts: [{ label: "Konsumen tingkat 3 / ketiga", variants: ["3", "tiga", "ketiga", "iii"] }],
      referenceAnswer: "tingkat 3",
    },
    explanation:
      "Daun tumbuhan = produsen, ulat = konsumen tingkat 1, burung kutilang = konsumen tingkat 2, ular pohon = konsumen tingkat 3, dan elang jawa = konsumen tingkat 4 (puncak).",
  },

  // Kisi 19 — Bab 3: Energi listrik
  {
    kisiNumber: 19,
    questionType: "isian",
    bab: "Bab 3: Energi listrik",
    indicator: "Peserta didik menyebutkan perubahan energi listrik pada setrika",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Ibu mencolokkan setrika ke stopkontak sehingga alas logamnya cepat menghangat dan mampu melicinkan seragam sekolah. Pada setrika tersebut terjadi perubahan energi listrik menjadi energi ...",
    acceptedAnswers: ["panas", "kalor", "energi panas", "energi kalor"],
    modelAnswer: "energi panas (kalor)",
    rubric: {
      concepts: [{ label: "Energi panas / kalor", variants: ["panas", "kalor"] }],
      referenceAnswer: "energi panas",
    },
    explanation:
      "Setrika listrik memiliki elemen pemanas yang mengubah energi listrik menjadi energi panas (kalor) untuk merapikan pakaian.",
  },
  {
    kisiNumber: 19,
    questionType: "isian",
    bab: "Bab 3: Energi listrik",
    indicator: "Peserta didik menyebutkan perubahan energi listrik pada setrika",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Sama seperti penanak nasi listrik (rice cooker) dan pemanggang roti, setrika listrik bekerja dengan mengubah energi listrik menjadi energi ...",
    acceptedAnswers: ["panas", "kalor", "energi panas", "energi kalor"],
    modelAnswer: "energi panas (kalor)",
    rubric: {
      concepts: [{ label: "Energi panas / kalor", variants: ["panas", "kalor"] }],
      referenceAnswer: "energi panas",
    },
    explanation:
      "Setrika listrik, rice cooker, dan pemanggang roti semuanya mengubah energi listrik menjadi energi panas (kalor).",
  },

  // Kisi 20 — Bab 4: Pergerakan lempeng
  {
    kisiNumber: 20,
    questionType: "isian",
    bab: "Bab 4: Pergerakan lempeng",
    indicator: "Peserta didik menyebutkan bencana alam akibat pergerakan lempeng",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Tumbukan kuat antarlempeng tektonik di dasar laut yang memicu gempa besar dapat menghasilkan gelombang laut raksasa yang menerjang pesisir pantai. Bencana alam tersebut adalah ...",
    acceptedAnswers: ["tsunami", "gelombang tsunami"],
    modelAnswer: "tsunami",
    rubric: {
      concepts: [{ label: "Tsunami", variants: ["tsunami"] }],
      referenceAnswer: "tsunami",
    },
    explanation:
      "Pergeseran atau tumbukan lempeng Bumi di dasar laut dapat menyebabkan gempa bawah laut yang memicu gelombang raksasa tsunami.",
  },
  {
    kisiNumber: 20,
    questionType: "isian",
    bab: "Bab 4: Pergerakan lempeng",
    indicator: "Peserta didik menyebutkan bencana alam akibat pergerakan lempeng",
    cognitiveLevel: "L1",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Pergeseran lempeng kerak Bumi di daratan secara tiba-tiba dapat mengakibatkan tanah bergetar hebat hingga merusak bangunan. Nama bencana alam tersebut adalah ...",
    acceptedAnswers: ["gempa bumi", "gempa", "gempa tektonik", "gempa bumi tektonik"],
    modelAnswer: "gempa bumi",
    rubric: {
      concepts: [{ label: "Gempa bumi / tektonik", variants: ["gempa bumi", "gempa", "gempa tektonik"] }],
      referenceAnswer: "gempa bumi",
    },
    explanation:
      "Pergerakan lempeng kerak Bumi di daratan secara mendadak melepaskan energi getaran yang menimbulkan bencana gempa Bumi tektonik.",
  },

  // === URAIAN / ESAI — VARIASI B & C (kisiNumber 21–25, total 10 soal) ===

  // Kisi 21 — Bab 1: Mendengar karena bunyi
  {
    kisiNumber: 21,
    questionType: "esai",
    bab: "Bab 1: Mendengar karena bunyi",
    indicator: "Peserta didik menyebutkan bagian telinga yang dilalui bunyi secara berurutan",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    questionText:
      "Ketika kamu mendengarkan alunan musik dari pengeras suara, getaran bunyi masuk dari luar hingga akhirnya dikenali oleh otak. Jelaskan secara berurutan bagian-bagian telinga yang dilalui getaran bunyi tersebut!",
    modelAnswer:
      "Getaran bunyi ditangkap daun telinga, masuk melalui saluran telinga, menggetarkan gendang telinga, diteruskan oleh tulang-tulang pendengaran, masuk ke koklea (rumah siput), lalu dikirim melalui saraf pendengaran ke otak.",
    rubric: {
      orderMatters: true,
      minSegments: 5,
      concepts: [
        { label: "Daun telinga", variants: ["daun telinga"] },
        { label: "Saluran/liang telinga", variants: ["saluran telinga", "liang telinga", "lubang telinga"] },
        { label: "Gendang telinga", variants: ["gendang telinga"] },
        { label: "Tulang pendengaran", variants: ["tulang pendengaran", "tulang martil", "tulang landasan", "tulang sanggurdi"] },
        { label: "Koklea / rumah siput", variants: ["koklea", "rumah siput"] },
        { label: "Saraf pendengaran dan otak", variants: ["saraf pendengaran", "saraf", "otak"] },
      ],
      referenceAnswer:
        "Daun telinga, saluran telinga, gendang telinga, tulang pendengaran, koklea (rumah siput), saraf pendengaran, lalu otak.",
    },
    explanation:
      "Proses mendengar terjadi berurutan: daun telinga menangkap bunyi → saluran telinga → gendang telinga bergetar → tulang pendengaran → koklea (rumah siput) → saraf pendengaran → diterjemahkan di otak.",
  },
  {
    kisiNumber: 21,
    questionType: "esai",
    bab: "Bab 1: Mendengar karena bunyi",
    indicator: "Peserta didik menyebutkan bagian telinga yang dilalui bunyi secara berurutan",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText:
      "SITUASI HARIAN — Saat pelajaran olahraga di lapangan, Pak Guru meniup peluit sebagai tanda siswa harus segera berbaris. Dalam sekejap, semua siswa mendengar suara peluit tersebut.",
    questionText:
      "Tuliskan secara berurutan bagian-bagian telinga manusia yang dilalui getaran suara peluit tersebut dari awal ditangkap hingga diproses di otak!",
    modelAnswer:
      "Urutan bagian telinga yang dilalui suara peluit adalah: daun telinga, saluran telinga, gendang telinga, tulang pendengaran, koklea atau rumah siput, saraf pendengaran, dan diteruskan ke otak.",
    rubric: {
      orderMatters: true,
      minSegments: 5,
      concepts: [
        { label: "Daun telinga", variants: ["daun telinga"] },
        { label: "Saluran/liang telinga", variants: ["saluran telinga", "liang telinga", "lubang telinga"] },
        { label: "Gendang telinga", variants: ["gendang telinga"] },
        { label: "Tulang pendengaran", variants: ["tulang pendengaran", "tulang martil", "tulang sanggurdi"] },
        { label: "Koklea / rumah siput", variants: ["koklea", "rumah siput"] },
        { label: "Saraf pendengaran dan otak", variants: ["saraf pendengaran", "saraf", "otak"] },
      ],
      referenceAnswer:
        "Daun telinga, saluran telinga, gendang telinga, tulang pendengaran, koklea, saraf pendengaran, menuju otak.",
    },
    explanation:
      "Getaran suara peluit merambat urut dari telinga luar (daun telinga dan saluran telinga) → telinga tengah (gendang telinga dan tulang pendengaran) → telinga dalam (koklea) → saraf pendengaran → otak.",
  },

  // Kisi 22 — Bab 2: Rantai makanan dan ekosistem
  {
    kisiNumber: 22,
    questionType: "esai",
    bab: "Bab 2: Rantai makanan dan ekosistem",
    indicator: "Peserta didik menyebutkan produsen dan dampak berkurangnya pemangsa pada rantai makanan",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    stimulusText:
      "RANTAI MAKANAN PADANG RUMPUT — Rumput → Belalang → Katak → Ular → Burung elang.",
    questionText:
      "Berdasarkan rantai makanan di atas, sebutkan makhluk hidup yang berperan sebagai produsen! Lalu jelaskan dampaknya bagi populasi belalang, rumput, dan ular apabila katak banyak ditangkap hingga jumlahnya berkurang drastis!",
    modelAnswer:
      "Produsennya adalah rumput. Jika populasi katak berkurang drastis, maka populasi belalang akan meningkat pesat karena pemangsanya berkurang. Akibatnya, rumput banyak dimakan belalang sehingga berkurang, dan populasi ular ikut menurun karena kekurangan makanan.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Produsen = rumput", variants: ["rumput"], weight: 1 },
        {
          label: "Populasi belalang meningkat/bertambah banyak",
          variants: ["belalang meningkat", "belalang bertambah", "belalang banyak", "belalang meledak"],
          weight: 2,
        },
        {
          label: "Rumput berkurang/habis atau ular berkurang/kelaparan",
          variants: [
            "rumput berkurang",
            "rumput habis",
            "rumput rusak",
            "ular berkurang",
            "ular menurun",
            "ular kelaparan",
            "ular kekurangan makanan",
          ],
          weight: 2,
        },
      ],
      referenceAnswer:
        "Produsennya adalah rumput. Jika katak berkurang, populasi belalang meningkat sehingga rumput berkurang dan ular kekurangan makanan.",
    },
    explanation:
      "Rumput berperan sebagai produsen. Saat katak (pemangsa belalang) berkurang drastis, belalang berkembang biak tak terkendali sehingga menghabiskan rumput, sedangkan ular kehilangan sumber makanannya.",
  },
  {
    kisiNumber: 22,
    questionType: "esai",
    bab: "Bab 2: Rantai makanan dan ekosistem",
    indicator: "Peserta didik menyebutkan produsen dan dampak berkurangnya pemangsa pada rantai makanan",
    cognitiveLevel: "L3",
    difficulty: "sulit",
    maxPoints: 4,
    stimulusText:
      "RANTAI MAKANAN KOLAM — Ganggang hijau → Ikan kecil → Ikan gabus → Burung bangau.",
    questionText:
      "Sebutkan produsen pada rantai makanan kolam di atas, lalu jelaskan dampak yang terjadi pada ekosistem kolam apabila ikan gabus habis dipancing oleh manusia!",
    modelAnswer:
      "Produsennya adalah ganggang hijau. Jika ikan gabus habis, maka populasi ikan kecil akan bertambah sangat banyak karena tidak ada yang memangsa. Akibatnya ganggang hijau cepat berkurang atau habis dimakan ikan kecil, dan burung bangau kekurangan makanan sehingga berpindah tempat atau jumlahnya menurun.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Produsen = ganggang hijau", variants: ["ganggang hijau", "ganggang"], weight: 1 },
        {
          label: "Populasi ikan kecil meningkat/banyak",
          variants: ["ikan kecil meningkat", "ikan kecil bertambah", "ikan kecil banyak", "ikan kecil melimpah"],
          weight: 2,
        },
        {
          label: "Ganggang berkurang/habis atau burung bangau kekurangan makanan",
          variants: [
            "ganggang berkurang",
            "ganggang habis",
            "bangau berkurang",
            "bangau kelaparan",
            "bangau kekurangan makanan",
            "bangau berpindah",
          ],
          weight: 2,
        },
      ],
      referenceAnswer:
        "Produsennya ganggang hijau. Jika ikan gabus habis, ikan kecil bertambah banyak sehingga ganggang hijau berkurang dan burung bangau kekurangan makanan.",
    },
    explanation:
      "Ganggang hijau adalah produsen karena melakukan fotosintesis. Hilangnya ikan gabus sebagai pemangsa membuat ikan kecil melonjak jumlahnya, menguras ganggang hijau, serta mengurangi pasokan makanan burung bangau.",
  },

  // Kisi 23 — Bab 3: Teknologi
  {
    kisiNumber: 23,
    questionType: "esai",
    bab: "Bab 3: Teknologi",
    indicator: "Peserta didik menyebutkan pengertian dan contoh teknologi",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    questionText:
      "Jelaskan dengan bahasamu sendiri apa yang dimaksud dengan teknologi, lalu sebutkan minimal 3 contoh teknologi yang sering digunakan di rumah atau sekolah beserta manfaatnya!",
    modelAnswer:
      "Teknologi adalah alat, mesin, atau cara kerja hasil penerapan ilmu pengetahuan yang dibuat untuk membantu dan mempermudah pekerjaan manusia. Contohnya: laptop atau komputer untuk belajar dan mengetik tugas, kulkas untuk menyimpan makanan agar awet, serta kipas angin atau AC untuk menyejukkan ruangan.",
    rubric: {
      minSegments: 2,
      concepts: [
        {
          label: "Pengertian: alat/cara/ilmu untuk memudahkan pekerjaan manusia",
          variants: ["memudahkan", "mempermudah", "membantu pekerjaan", "membantu manusia", "ilmu pengetahuan"],
          weight: 2,
        },
        {
          label: "Contoh teknologi sekolah/komunikasi",
          variants: ["komputer", "laptop", "proyektor", "printer", "ponsel", "hp", "internet", "kalkulator", "jam"],
          weight: 1,
        },
        {
          label: "Contoh teknologi rumah tangga",
          variants: ["kulkas", "mesin cuci", "setrika", "kipas angin", "ac", "kompor", "blender", "rice cooker", "lampu", "televisi"],
          weight: 1,
        },
      ],
      referenceAnswer:
        "Teknologi adalah penerapan ilmu pengetahuan untuk membuat alat yang memudahkan pekerjaan manusia. Contohnya laptop untuk belajar, kulkas untuk mengawetkan makanan, dan mesin cuci untuk mencuci baju.",
    },
    explanation:
      "Teknologi merupakan penerapan ilmu pengetahuan menjadi alat atau sistem untuk mempermudah aktivitas manusia, misalnya laptop/proyektor di sekolah serta kulkas, mesin cuci, dan kompor di rumah.",
  },
  {
    kisiNumber: 23,
    questionType: "esai",
    bab: "Bab 3: Teknologi",
    indicator: "Peserta didik menyebutkan pengertian dan contoh teknologi",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    questionText:
      "Manusia terus mengembangkan teknologi di berbagai bidang kehidupan. Tuliskan pengertian teknologi dan berikan minimal 3 contoh teknologi di bidang transportasi, komunikasi, atau pertanian!",
    modelAnswer:
      "Teknologi adalah penerapan ilmu pengetahuan untuk menciptakan alat atau cara yang mempermudah dan mempercepat pekerjaan manusia. Contohnya: kereta api atau pesawat terbang di bidang transportasi, telepon seluler di bidang komunikasi, dan traktor di bidang pertanian.",
    rubric: {
      minSegments: 2,
      concepts: [
        {
          label: "Pengertian: alat/cara/ilmu untuk memudahkan pekerjaan manusia",
          variants: ["memudahkan", "mempermudah", "mempercepat", "membantu manusia", "membantu pekerjaan", "ilmu pengetahuan"],
          weight: 2,
        },
        {
          label: "Contoh teknologi transportasi/pertanian",
          variants: ["sepeda", "motor", "mobil", "kereta", "pesawat", "kapal", "traktor", "mesin panen", "pompa air"],
          weight: 1,
        },
        {
          label: "Contoh teknologi komunikasi",
          variants: ["ponsel", "telepon", "hp", "handphone", "komputer", "internet", "radio", "televisi", "satelit"],
          weight: 1,
        },
      ],
      referenceAnswer:
        "Teknologi adalah penerapan ilmu pengetahuan untuk menciptakan alat yang memudahkan pekerjaan manusia. Contohnya kereta api, telepon seluler, dan traktor.",
    },
    explanation:
      "Teknologi membantu kehidupan manusia di berbagai sektor, seperti transportasi (kereta, mobil, pesawat), komunikasi (telepon seluler, internet), dan pertanian (traktor, mesin penggiling padi).",
  },

  // Kisi 24 — Bab 4: Siklus air
  {
    kisiNumber: 24,
    questionType: "esai",
    bab: "Bab 4: Siklus air",
    indicator: "Peserta didik menyebutkan tahapan siklus air secara berurutan",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    questionText:
      "Air di Bumi tidak pernah habis meskipun dipakai setiap hari karena terus berputar dalam siklus air. Tuliskan 4 tahapan utama siklus air secara berurutan mulai dari penguapan air permukaan hingga air kembali meresap ke tanah!",
    modelAnswer:
      "1. Evaporasi: air di laut, sungai, dan danau menguap karena panas matahari. 2. Kondensasi: uap air naik dan mendingin membentuk titik-titik air menjadi awan. 3. Presipitasi: titik-titik air di awan semakin berat lalu jatuh ke Bumi sebagai hujan. 4. Infiltrasi: air hujan meresap ke dalam tanah dan sebagian mengalir kembali ke sungai serta laut.",
    rubric: {
      orderMatters: true,
      minSegments: 4,
      concepts: [
        { label: "Evaporasi (penguapan)", variants: ["evaporasi", "penguapan", "menguap"] },
        { label: "Kondensasi (pengembunan/awan)", variants: ["kondensasi", "pengembunan", "mengembun", "membentuk awan"] },
        { label: "Presipitasi (hujan)", variants: ["presipitasi", "hujan", "jatuh ke bumi"] },
        { label: "Infiltrasi (penyerapan/kembali ke tanah)", variants: ["infiltrasi", "penyerapan", "meresap", "kembali ke laut"] },
      ],
      referenceAnswer:
        "Evaporasi (penguapan), kondensasi (pembentukan awan), presipitasi (hujan), dan infiltrasi (meresap ke tanah).",
    },
    explanation:
      "Empat tahapan utama siklus air secara berurutan adalah evaporasi (penguapan) → kondensasi (pengembunan membentuk awan) → presipitasi (turunnya hujan) → infiltrasi (penyerapan air ke dalam tanah).",
  },
  {
    kisiNumber: 24,
    questionType: "esai",
    bab: "Bab 4: Siklus air",
    indicator: "Peserta didik menyebutkan tahapan siklus air secara berurutan",
    cognitiveLevel: "L2",
    difficulty: "sedang",
    maxPoints: 4,
    questionText:
      "Air hujan yang membasahi halaman sekolah sebenarnya berasal dari perairan di permukaan Bumi yang mengalami daur ulang alami. Jelaskan secara berurutan proses siklus air tersebut beserta penjelasan singkat tiap tahapnya!",
    modelAnswer:
      "Pertama, evaporasi yaitu penguapan air laut dan sungai akibat panas sinar matahari. Kedua, kondensasi yaitu uap air yang dingin di udara mengembun menjadi awan. Ketiga, presipitasi yaitu turunnya titik-titik air dari awan sebagai hujan. Keempat, infiltrasi yaitu air hujan meresap ke dalam tanah dan kembali mengalir ke sungai serta laut.",
    rubric: {
      orderMatters: true,
      minSegments: 4,
      concepts: [
        { label: "Evaporasi (penguapan)", variants: ["evaporasi", "penguapan", "menguap"] },
        { label: "Kondensasi (pengembunan/awan)", variants: ["kondensasi", "pengembunan", "mengembun", "awan"] },
        { label: "Presipitasi (hujan)", variants: ["presipitasi", "hujan", "turun hujan"] },
        { label: "Infiltrasi / aliran kembali", variants: ["infiltrasi", "meresap", "penyerapan", "mengalir ke laut"] },
      ],
      referenceAnswer:
        "Evaporasi (penguapan air), kondensasi (uap air mengembun menjadi awan), presipitasi (turun hujan), lalu infiltrasi (air meresap ke tanah).",
    },
    explanation:
      "Siklus air berputar terus-menerus dalam urutan evaporasi → kondensasi → presipitasi → infiltrasi sehingga ketersediaan air di Bumi tetap terjaga.",
  },

  // Kisi 25 — Bab 4: Pergerakan lempeng
  {
    kisiNumber: 25,
    questionType: "esai",
    bab: "Bab 4: Pergerakan lempeng",
    indicator: "Peserta didik menyebutkan akibat pergerakan lempeng Bumi",
    cognitiveLevel: "L2",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      "Lempeng-lempeng kerak Bumi terus bergerak perlahan sepanjang waktu. Sebutkan minimal 3 akibat yang ditimbulkan oleh pergerakan lempeng Bumi terhadap bentuk permukaan Bumi maupun kehidupan manusia!",
    modelAnswer:
      "Akibat pergerakan lempeng Bumi antara lain: 1. Terjadinya gempa Bumi tektonik yang dapat merusak bangunan. 2. Terbentuknya pegunungan, palung laut, serta patahan di permukaan Bumi. 3. Memicu letusan gunung berapi dan gelombang tsunami bila gempa besar terjadi di dasar laut.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Gempa bumi", variants: ["gempa", "gempa bumi"] },
        { label: "Tsunami / gunung meletus", variants: ["tsunami", "gunung meletus", "gunung berapi", "erupsi"] },
        {
          label: "Perubahan permukaan bumi (pegunungan/palung/patahan/kerusakan)",
          variants: ["pegunungan", "gunung", "palung", "patahan", "retakan", "lembah", "kerusakan bangunan", "permukaan bumi berubah"],
        },
      ],
      referenceAnswer:
        "Gempa bumi, terbentuknya pegunungan atau palung laut, serta terjadinya tsunami dan letusan gunung berapi.",
    },
    explanation:
      "Pergerakan lempeng tektonik berdampak pada perubahan bentang alam (pegunungan, palung laut, patahan) dan juga memicu peristiwa besar seperti gempa Bumi, tsunami, serta erupsi gunung berapi.",
  },
  {
    kisiNumber: 25,
    questionType: "esai",
    bab: "Bab 4: Pergerakan lempeng",
    indicator: "Peserta didik menyebutkan akibat pergerakan lempeng Bumi",
    cognitiveLevel: "L2",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      "Indonesia berada di wilayah pertemuan lempeng tektonik aktif. Tuliskan minimal 3 peristiwa alam atau perubahan bentuk muka Bumi yang terjadi sebagai akibat pergerakan lempeng tersebut!",
    modelAnswer:
      "Tiga akibat pergerakan lempeng tektonik adalah: 1. Timbulnya gempa Bumi tektonik. 2. Terjadinya tsunami apabila gempa besar berpusat di dasar laut. 3. Terbentuknya rangkaian pegunungan, gunung berapi, atau palung laut yang mengubah bentuk muka Bumi.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Gempa bumi", variants: ["gempa", "gempa bumi"] },
        { label: "Tsunami / erupsi gunung berapi", variants: ["tsunami", "gunung berapi", "gunung meletus", "erupsi"] },
        {
          label: "Terbentuknya pegunungan / palung / patahan",
          variants: ["pegunungan", "palung", "patahan", "lembah", "pulau", "retakan", "muka bumi berubah"],
        },
      ],
      referenceAnswer:
        "Gempa bumi tektonik, tsunami, serta terbentuknya pegunungan, gunung berapi, atau palung laut.",
    },
    explanation:
      "Pertemuan dan pergerakan lempeng tektonik menyebabkan gempa Bumi, tsunami, aktivitas gunung berapi, serta terbentuknya bentang alam baru seperti pegunungan, palung laut, dan patahan.",
  },
];
