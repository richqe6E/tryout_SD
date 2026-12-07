import type { SeedQuestionItem } from "./types";

export const SENI_RUPA_EXTRA_QUESTIONS: SeedQuestionItem[] = [
  // === PILIHAN GANDA (Kisi 1–15, Variasi B & C = 30 soal) ===

  // Kisi 1 — Unsur seni rupa (Mudah)
  {
    kisiNumber: 1,
    questionType: "pg",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menyebutkan unsur seni rupa yang paling kecil (titik).",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    stimulusText:
      "TEKNIK POINTILISME — Dalam pameran karya siswa, Dito menggambar buah apel hanya dengan menorehkan ribuan noktah kecil dari spidol warna secara rapat di bagian gelap dan renggang di bagian terang tanpa menarik goresan panjang sama sekali.",
    questionText:
      "Unsur seni rupa paling kecil dan mendasar yang menjadi bahan utama teknik menggambar Dito tersebut adalah ...",
    options: [
      {
        text: "bidang geometris",
        explanation: "Bidang terbentuk dari pertemuan garis yang membatasi ruang datar.",
      },
      {
        text: "titik",
        isCorrect: true,
        explanation: "Titik adalah unsur seni rupa paling kecil yang menjadi dasar teknik pointilisme.",
      },
      {
        text: "ruang tiga dimensi",
        explanation: "Ruang memberi kesan volume atau kedalaman, bukan unsur terkecil.",
      },
      {
        text: "tekstur nyata",
        explanation: "Tekstur nyata adalah sifat kasar/halus permukaan yang dapat diraba.",
      },
    ],
    explanation:
      "Titik merupakan unsur seni rupa paling kecil. Dalam teknik pointilisme, susunan banyak titik kecil dapat membentuk gambar, tekstur semu, hingga gelap terang.",
  },
  {
    kisiNumber: 1,
    questionType: "pg",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menyebutkan unsur seni rupa yang paling kecil (titik).",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    questionText:
      "Ketika ujung pensil warna baru saja disentuhkan sekali pada kertas gambar sebelum digerakkan ke samping, bekas paling kecil yang pertama kali terbentuk disebut unsur ...",
    options: [
      {
        text: "titik",
        isCorrect: true,
        explanation: "Sentuhan pertama ujung alat gambar pada kertas menghasilkan unsur terkecil, yaitu titik.",
      },
      {
        text: "garis zig-zag",
        explanation: "Garis zig-zag baru terbentuk jika pensil digerakkan memanjang dan berbelok tajam.",
      },
      {
        text: "bentuk kubistis",
        explanation: "Bentuk kubistis merupakan bangun bervolume seperti kubus atau balok.",
      },
      {
        text: "gelap terang",
        explanation: "Gelap terang muncul dari perbedaan intensitas cahaya atau arsiran.",
      },
    ],
    explanation:
      "Setiap karya gambar dimulai dari unsur paling dasar dan kecil, yaitu titik. Saat titik digerakkan atau disambungkan memanjang, barulah terbentuk garis.",
  },

  // Kisi 2 — Unsur seni rupa (Mudah)
  {
    kisiNumber: 2,
    questionType: "pg",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menentukan warna sekunder hasil campuran dua warna primer pada gambar.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    stimulusText:
      "PERCOBAAN PALET CAT AIR — Saat melukis buah jeruk dan matahari terbenam, Sinta mencampurkan dua warna primer, yaitu MERAH dan KUNING dengan perbandingan yang sama banyak di atas palet.",
    questionText:
      "Warna sekunder yang dihasilkan dari pencampuran cat Sinta tersebut adalah ...",
    options: [
      {
        text: "hijau",
        explanation: "Hijau dihasilkan dari campuran warna primer biru dan kuning.",
      },
      {
        text: "ungu",
        explanation: "Ungu dihasilkan dari campuran warna primer merah dan biru.",
      },
      {
        text: "oranye (jingga)",
        isCorrect: true,
        explanation: "Campuran dua warna primer merah dan kuning menghasilkan warna sekunder oranye atau jingga.",
      },
      {
        text: "abu-abu",
        explanation: "Abu-abu terbentuk dari campuran warna netral hitam dan putih.",
      },
    ],
    explanation:
      "Tiga warna primer adalah merah, kuning, dan biru. Jika merah dicampur kuning dengan porsi seimbang, terbentuk warna sekunder oranye (jingga).",
  },
  {
    kisiNumber: 2,
    questionType: "pg",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menentukan warna sekunder hasil campuran dua warna primer pada gambar.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    stimulusText:
      "PERCOBAAN WARNA SEKUNDER — Rafi hanya membawa tiga tabung cat warna primer (merah, kuning, biru). Ia ingin mewarnai buah anggur dan bunga lavender sehingga mencampur cat MERAH dan BIRU secara merata.",
    questionText:
      "Warna sekunder yang terbentuk dari campuran cat merah dan biru tersebut adalah ...",
    options: [
      {
        text: "ungu",
        isCorrect: true,
        explanation: "Pencampuran warna primer merah dan biru menghasilkan warna sekunder ungu.",
      },
      {
        text: "hijau",
        explanation: "Hijau adalah hasil campuran warna biru dan kuning.",
      },
      {
        text: "jingga",
        explanation: "Jingga adalah hasil campuran warna merah dan kuning.",
      },
      {
        text: "kuning muda",
        explanation: "Kuning adalah warna primer, bukan hasil campuran merah dan biru.",
      },
    ],
    explanation:
      "Pencampuran dua warna primer menghasilkan tiga warna sekunder: merah + kuning = oranye, biru + kuning = hijau, dan merah + biru = ungu.",
  },

  // Kisi 3 — Unsur seni rupa (Sedang)
  {
    kisiNumber: 3,
    questionType: "pg",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menemukan unsur seni rupa yang paling dominan pada gambar objek di sekitar (pagar).",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    stimulusText:
      "PENGAMATAN OBJEK SEKITAR — Perhatikan jaring laba-laba di ranting taman dan teralis besi jendela rumah yang tersusun atas kerangka tipis membujur, melintang, serta melengkung saling terhubung.",
    questionText:
      "Unsur seni rupa yang tampak paling dominan membentuk struktur objek-objek tersebut adalah ...",
    options: [
      {
        text: "garis lurus dan garis lengkung",
        isCorrect: true,
        explanation: "Benang jaring laba-laba dan batang besi teralis paling menonjolkan unsur garis.",
      },
      {
        text: "gradasi warna pelangi",
        explanation: "Objek jaring dan teralis tidak didominasi gradasi warna pelangi.",
      },
      {
        text: "tekstur licin berair",
        explanation: "Yang membentuk kerangka utamanya adalah garis, bukan tekstur cair.",
      },
      {
        text: "titik-titik terpisah yang tidak saling menyambung",
        explanation: "Jaring dan teralis tersusun dari goresan memanjang yang menyambung (garis).",
      },
    ],
    explanation:
      "Objek berkerangka tipis seperti pagar, teralis jendela, dan jaring laba-laba sangat menonjolkan unsur garis (vertikal, horizontal, diagonal, atau lengkung).",
  },
  {
    kisiNumber: 3,
    questionType: "pg",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menemukan unsur seni rupa yang paling dominan pada gambar objek di sekitar (pagar).",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    stimulusText:
      "PENGAMATAN OBJEK SEKITAR — Di teras sekolah terdapat susunan papan petunjuk arah berbentuk persegi panjang, papan rambu berbentuk segitiga, dan jam dinding berbentuk lingkaran.",
    questionText:
      "Unsur seni rupa yang paling dominan tampak pada ketiga objek datar tersebut adalah ...",
    options: [
      {
        text: "tekstur kasar",
        explanation: "Ciri yang disebutkan adalah bentuk datar dua dimensi, bukan sifat raba permukaan.",
      },
      {
        text: "bidang (geometris)",
        isCorrect: true,
        explanation: "Persegi panjang, segitiga, dan lingkaran merupakan contoh unsur bidang geometris.",
      },
      {
        text: "titik tunggal",
        explanation: "Benda-benda tersebut sudah memiliki luas permukaan datar, bukan sekadar titik.",
      },
      {
        text: "gelap terang bayangan",
        explanation: "Deskripsi objek menekankan bentuk datar (bidang), bukan bayangan cahaya.",
      },
    ],
    explanation:
      "Bidang adalah permukaan datar yang dibatasi garis, seperti persegi panjang, segitiga, dan lingkaran (bidang geometris) maupun bentuk daun (bidang organis).",
  },

  // Kisi 4 — Unsur seni rupa (Mudah)
  {
    kisiNumber: 4,
    questionType: "pg",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menentukan unsur seni rupa yang menunjukkan kesan kasar dan halus pada permukaan benda (tekstur).",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    stimulusText:
      "KEGIATAN MERABA BENDA — Saat pelajaran Seni Rupa, siswa diminta menutup mata lalu meraba tiga benda: kulit buah salak, anyaman tikar pandan, dan permukaan kaca jendela. Hasilnya terasa bergerigi, bergelombang, dan sangat licin.",
    questionText:
      "Perbedaan kesan permukaan yang dirasakan langsung oleh indra peraba siswa tersebut menunjukkan unsur ...",
    options: [
      {
        text: "tekstur nyata",
        isCorrect: true,
        explanation: "Tekstur nyata adalah sifat permukaan benda yang benar-benar terasa kasar, bergelombang, atau licin saat diraba.",
      },
      {
        text: "warna primer",
        explanation: "Warna hanya dapat diamati dengan indra penglihatan, bukan peraba.",
      },
      {
        text: "keseimbangan asimetris",
        explanation: "Keseimbangan adalah prinsip penyusunan komposisi, bukan nilai raba permukaan.",
      },
      {
        text: "ritme transisi",
        explanation: "Ritme transisi adalah pengulangan unsur yang berubah bertahap.",
      },
    ],
    explanation:
      "Tekstur nyata adalah keadaan permukaan benda yang dapat dilihat sekaligus dirasakan langsung ketika diraba, seperti kulit salak (kasar) dan kaca (halus/licin).",
  },
  {
    kisiNumber: 4,
    questionType: "pg",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menentukan unsur seni rupa yang menunjukkan kesan kasar dan halus pada permukaan benda (tekstur).",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    stimulusText:
      "PENGAMATAN LUKISAN — Pada sebuah lukisan dinding di atas kertas datar, pelukis menggambar batang pohon jati dan tumpukan batu kali sehingga tampak sangat kasar ketika dilihat. Namun, saat kertas itu diraba dengan jari, permukaannya ternyata tetap rata dan halus.",
    questionText:
      "Kesan kasar yang hanya tampak oleh mata tetapi terasa rata saat diraba pada lukisan tersebut disebut ...",
    options: [
      {
        text: "tekstur semu",
        isCorrect: true,
        explanation: "Tekstur semu menampilkan kesan permukaan kasar/berbulu secara visual, meski aslinya rata saat diraba.",
      },
      {
        text: "warna tersier",
        explanation: "Warna tersier berkaitan dengan campuran warna, bukan kesan permukaan.",
      },
      {
        text: "bidang organis",
        explanation: "Bidang organis adalah bentuk datar lengkung menyerupai bentuk alam.",
      },
      {
        text: "ruang nyata",
        explanation: "Ruang nyata memiliki volume tiga dimensi yang dapat ditempati.",
      },
    ],
    explanation:
      "Unsur tekstur terbagi dua: tekstur nyata (kasar/halus saat dilihat maupun diraba) dan tekstur semu (tampak bertekstur pada gambar datar, tetapi halus ketika diraba).",
  },

  // Kisi 5 — Ritme (pengulangan dan transisi) (Mudah)
  {
    kisiNumber: 5,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menentukan contoh ritme pengulangan di sekitar.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    questionText:
      "Benda di lingkungan sekitar berikut yang paling jelas memperlihatkan prinsip ritme PENGULANGAN (repetisi) adalah ...",
    options: [
      {
        text: "barisan tiang lampu jalan yang bentuk, tinggi, dan jaraknya seragam sepanjang trotoar",
        isCorrect: true,
        explanation: "Tiang lampu dengan bentuk, ukuran, dan jarak yang diulang sama persis adalah contoh ritme pengulangan.",
      },
      {
        text: "sebuah bola basket yang tergeletak sendirian di pinggir lapangan",
        explanation: "Satu objek tunggal tidak membentuk pengulangan atau ritme.",
      },
      {
        text: "potongan kertas warna yang tercecer acak di lantai kelas",
        explanation: "Susunan acak tanpa keteraturan tidak menciptakan ritme.",
      },
      {
        text: "sebatang pohon beringin tunggal di tengah alun-alun",
        explanation: "Tidak ada unsur berulang pada satu pohon saja.",
      },
    ],
    explanation:
      "Ritme pengulangan (repetisi) terlihat pada benda yang disusun berulang secara teratur dengan ukuran dan bentuk konsisten, seperti tiang lampu jalan, genteng rumah, atau ubin keramik.",
  },
  {
    kisiNumber: 5,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menentukan contoh ritme pengulangan di sekitar.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    questionText:
      "Pada bagian rumah tradisional dan kerajinan Indonesia, contoh penerapan ritme PENGULANGAN yang paling tepat adalah ...",
    options: [
      {
        text: "tumpukan kayu bakar dengan panjang dan ketebalan yang sembarangan",
        explanation: "Susunan sembarangan tidak menunjukkan pola ritme teratur.",
      },
      {
        text: "deretan genteng tanah liat di atap rumah dan motif batik kawung yang diulang seragam",
        isCorrect: true,
        explanation: "Genteng atap dan motif batik kawung mengulang bentuk dan ukuran yang sama secara teratur.",
      },
      {
        text: "satu buah kendi gerabah polos di atas meja tamu",
        explanation: "Satu kendi polos tidak memperlihatkan pengulangan unsur.",
      },
      {
        text: "sehelai daun kering yang jatuh di halaman",
        explanation: "Hanya satu objek tunggal sehingga belum membentuk ritme.",
      },
    ],
    explanation:
      "Deretan genteng yang seragam dan motif batik tradisional seperti kawung atau parang merupakan contoh nyata ritme pengulangan dalam kehidupan sehari-hari.",
  },

  // Kisi 6 — Prinsip seni rupa (Sedang)
  {
    kisiNumber: 6,
    questionType: "pg",
    bab: "Prinsip seni rupa",
    indicator: "Siswa dapat menentukan jenis keseimbangan (simetris) pada objek di sekitar.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    stimulusText:
      "PENGAMATAN BENTUK ALAM & BUDAYA — Jika ditarik garis lurus tepat di bagian tengah secara vertikal, bentuk daun waru dan bentuk depan rumah adat Gadang memiliki sisi kiri serta sisi kanan yang sama persis ukuran, bentuk, dan hiasannya.",
    questionText:
      "Prinsip seni rupa yang tampak pada kedua objek tersebut adalah keseimbangan ...",
    options: [
      {
        text: "asimetris",
        explanation: "Keseimbangan asimetris memiliki bentuk kiri dan kanan yang berbeda namun tetap terasa seimbang.",
      },
      {
        text: "simetris",
        isCorrect: true,
        explanation: "Sisi kiri dan kanan yang identik seperti bayangan cermin merupakan ciri keseimbangan simetris.",
      },
      {
        text: "kontras ekstrem",
        explanation: "Kontras adalah perbedaan mencolok, bukan kesamaan dua sisi.",
      },
      {
        text: "transisi warna",
        explanation: "Transisi warna adalah perubahan warna secara bertahap.",
      },
    ],
    explanation:
      "Keseimbangan simetris (formal) ditandai oleh kesamaan bentuk, ukuran, dan susunan antara sisi kiri dan kanan bila dibagi oleh garis sumbu di tengah.",
  },
  {
    kisiNumber: 6,
    questionType: "pg",
    bab: "Prinsip seni rupa",
    indicator: "Siswa dapat menentukan jenis keseimbangan (simetris) pada objek di sekitar.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    questionText:
      "Objek kerajinan atau benda di sekitar kita berikut yang menerapkan prinsip keseimbangan SIMETRIS adalah ...",
    options: [
      {
        text: "lukisan satu pohon besar di ujung kiri yang diimbangi tiga burung kecil di kanan atas",
        explanation: "Susunan bentuk kiri dan kanan tidak sama persis, sehingga itu keseimbangan asimetris.",
      },
      {
        text: "guci keramik bertangkai dua di kiri-kanan dengan motif sama persis pada kedua sisinya",
        isCorrect: true,
        explanation: "Guci dengan bentuk, tangkai, dan motif yang sama persis di sisi kiri dan kanan adalah keseimbangan simetris.",
      },
      {
        text: "coretan abstrak bebas yang hanya menumpuk di pojok bawah kertas",
        explanation: "Penumpukan di satu sudut membuat komposisi tidak seimbang.",
      },
      {
        text: "sketsa tebing tinggi di sisi kanan dan laut datar kosong di sisi kiri",
        explanation: "Bentuk kedua sisi sangat berbeda, bukan keseimbangan simetris.",
      },
    ],
    explanation:
      "Keseimbangan simetris memberi kesan rapi, tenang, dan kokoh karena bagian kiri serta kanan memiliki bobot, bentuk, dan detail yang identik.",
  },

  // Kisi 7 — Ritme (pengulangan dan transisi) (Mudah)
  {
    kisiNumber: 7,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menjelaskan pengertian ritme (irama).",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    questionText:
      "Manfaat utama penerapan prinsip ritme (irama) dalam sebuah gambar dekoratif atau motif hias kain adalah ...",
    options: [
      {
        text: "membuat karya terlihat kacau dan sulit diamati mata",
        explanation: "Sebaliknya, ritme menciptakan keteraturan dan keindahan visual.",
      },
      {
        text: "menghilangkan seluruh unsur warna pada karya seni",
        explanation: "Ritme justru sering memanfaatkan pengulangan atau peralihan warna.",
      },
      {
        text: "menghadirkan kesan gerak yang teratur, selaras, dan membuat karya tampak hidup",
        isCorrect: true,
        explanation: "Pengulangan teratur dalam ritme menuntun pandangan mata sehingga karya tampak selaras dan hidup.",
      },
      {
        text: "memaksa seluruh benda dalam gambar berukuran raksasa",
        explanation: "Ritme tidak mengharuskan benda berukuran besar, melainkan berulang teratur.",
      },
    ],
    explanation:
      "Ritme (irama) adalah pengulangan unsur seni rupa secara teratur yang bertujuan menciptakan keselarasan, alur pandang, dan kesan gerak yang hidup.",
  },
  {
    kisiNumber: 7,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menjelaskan pengertian ritme (irama).",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    stimulusText:
      "PERBANDINGAN DUA KARYA — Karya 1 menempelkan potongan kertas berbagai bentuk secara acak tanpa pola. Karya 2 menyusun motif daun dan garis lengkung secara berulang teratur dari tepi kiri ke tepi kanan.",
    questionText:
      "Berdasarkan perbandingan tersebut, Karya 2 disebut menerapkan prinsip ritme karena ...",
    options: [
      {
        text: "unsur bentuk dan garisnya diulang secara teratur sehingga membentuk alur visual yang harmonis",
        isCorrect: true,
        explanation: "Syarat utama ritme adalah pengulangan unsur seni rupa secara teratur dan berkesinambungan.",
      },
      {
        text: "menggunakan lem kertas yang lebih mahal daripada Karya 1",
        explanation: "Harga bahan tidak menentukan prinsip ritme dalam seni rupa.",
      },
      {
        text: "hanya memakai satu buah potongan kertas saja",
        explanation: "Karya 2 justru mengulang motif daun dan garis berkali-kali.",
      },
      {
        text: "tidak memiliki garis tepi pada kertas gambarnya",
        explanation: "Garis tepi bukan penentu utama ada tidaknya ritme.",
      },
    ],
    explanation:
      "Keteraturan pengulangan unsur (bentuk, garis, warna, atau jarak) membedakan karya yang memiliki ritme dari susunan benda yang acak.",
  },

  // Kisi 8 — Ritme (pengulangan dan transisi) (Mudah)
  {
    kisiNumber: 8,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat mengidentifikasi ritme pengulangan pada gambar.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    stimulusText:
      "POLA RITME HIASAN TEPI — Perhatikan susunan motif hias berikut: ◆ ■ ◆ ■ ◆ ■ ◆ ■ (belah ketupat merah dan persegi biru dengan ukuran serta jarak antar-bentuk yang selalu sama).",
    questionText:
      "Pola hiasan tepi pada stimulus di atas merupakan contoh prinsip ritme ...",
    options: [
      {
        text: "pengulangan (repetisi) secara selang-seling",
        isCorrect: true,
        explanation: "Kedua bentuk dan warnanya diulang terus-menerus dengan ukuran dan jarak yang tetap sama.",
      },
      {
        text: "transisi ukuran mengecil",
        explanation: "Ukuran bentuk pada pola tersebut tetap seragam, tidak mengecil bertahap.",
      },
      {
        text: "komposisi acak tanpa aturan",
        explanation: "Pola tersebut sangat teratur (belah ketupat lalu persegi berulang).",
      },
      {
        text: "gradasi gelap terang",
        explanation: "Tidak ada perubahan warna bertahap dari terang ke gelap.",
      },
    ],
    explanation:
      "Ritme pengulangan dapat berupa pengulangan satu bentuk yang sama persis maupun pengulangan dua bentuk secara selang-seling (alternatif) dengan ukuran konsisten.",
  },
  {
    kisiNumber: 8,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat mengidentifikasi ritme pengulangan pada gambar.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    stimulusText:
      "POLA MOTIF TAPLAK MEJA — Di sepanjang pinggiran taplak meja, terlukis 10 motif bunga melati putih berdiameter 4 cm yang berjajar lurus dengan jarak antarbunga selalu 3 cm.",
    questionText:
      "Jenis ritme yang diterapkan pada deretan motif bunga melati tersebut adalah ...",
    options: [
      {
        text: "ritme transisi",
        explanation: "Pada ritme transisi, ukuran, warna, atau jarak berubah secara bertahap.",
      },
      {
        text: "ritme pengulangan (repetisi)",
        isCorrect: true,
        explanation: "Bentuk bunga, warna putih, diameter 4 cm, dan jarak 3 cm seluruhnya diulang sama persis.",
      },
      {
        text: "keseimbangan asimetris",
        explanation: "Susunan seragam berulang sepanjang tepi adalah ciri ritme pengulangan.",
      },
      {
        text: "tekstur semu",
        explanation: "Motif berulang ini menunjukkan prinsip ritme, bukan tekstur semu.",
      },
    ],
    explanation:
      "Karena bentuk, warna, ukuran, dan jarak motif bunga tidak berubah dari awal hingga akhir, pola tersebut adalah ritme pengulangan (repetisi).",
  },

  // Kisi 9 — Ritme (pengulangan dan transisi) (Sedang)
  {
    kisiNumber: 9,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat mengidentifikasi ritme transisi pada gambar.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    stimulusText:
      "POLA RITME GRADASI — Pada poster bertema laut, deretan garis ombak digambar berulang dari atas ke bawah dengan perubahan warna secara bertahap: biru sangat muda → biru muda → biru sedang → biru tua → biru dongker.",
    questionText:
      "Perubahan warna bertahap pada deretan ombak tersebut merupakan penerapan prinsip ...",
    options: [
      {
        text: "ritme pengulangan seragam",
        explanation: "Pada pengulangan seragam, warna tidak mengalami perubahan bertahap.",
      },
      {
        text: "ritme transisi",
        isCorrect: true,
        explanation: "Ritme transisi ditandai oleh peralihan bertahap, termasuk gradasi warna dari muda ke tua.",
      },
      {
        text: "keseimbangan simetris",
        explanation: "Perubahan warna dari terang ke gelap di bagian bawah bukan cerminan simetris.",
      },
      {
        text: "unsur titik murni",
        explanation: "Poster menggunakan deretan garis ombak dan perubahan warna bertahap.",
      },
    ],
    explanation:
      "Ritme transisi tidak hanya terjadi pada perubahan ukuran bentuk, tetapi juga pada perubahan warna secara bertahap (gradasi) maupun perubahan jarak antarobjek.",
  },
  {
    kisiNumber: 9,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat mengidentifikasi ritme transisi pada gambar.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    stimulusText:
      "POLA RITME BENTUK — Seorang siswa menggambar 6 segitiga berjajar rapi dari kiri ke kanan dengan tinggi berturut-turut: 2 cm, 3 cm, 4 cm, 5 cm, 6 cm, dan 7 cm.",
    questionText:
      "Susunan enam segitiga tersebut menunjukkan jenis ritme ...",
    options: [
      {
        text: "ritme transisi, karena tinggi segitiga berubah secara bertahap dan teratur",
        isCorrect: true,
        explanation: "Kenaikan tinggi 1 cm secara bertahap pada bentuk yang berulang adalah ciri khas ritme transisi.",
      },
      {
        text: "ritme pengulangan murni, karena semua segitiga tingginya sama",
        explanation: "Tinggi segitiga berbeda-beda secara bertahap, bukan sama.",
      },
      {
        text: "tekstur nyata, karena segitiga memiliki sudut tajam",
        explanation: "Segitiga yang digambar di kertas tidak membentuk tekstur nyata.",
      },
      {
        text: "warna primer, karena jumlah segitiganya enam buah",
        explanation: "Jumlah bentuk tidak menentukan warna primer.",
      },
    ],
    explanation:
      "Setiap segitiga bertambah tinggi secara bertahap (2 cm hingga 7 cm), sehingga menghasilkan kesan peralihan gerak naik yang disebut ritme transisi.",
  },

  // Kisi 10 — Ritme (pengulangan dan transisi) (Sulit)
  {
    kisiNumber: 10,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat mendeteksi unsur seni rupa yang membentuk ritme pada gambar bangunan.",
    cognitiveLevel: "Sulit",
    difficulty: "sulit",
    stimulusText:
      "PENGAMATAN ARSITEKTUR — Sebuah serambi masjid dan bangunan bersejarah memiliki deretan lengkungan pintu berbentuk busur setengah lingkaran yang berjajar rapi sepanjang koridor serta deretan tegel lantai bermotif persegi.",
    questionText:
      "Unsur seni rupa yang paling jelas membentuk ritme pada koridor bangunan tersebut adalah pengulangan ...",
    options: [
      {
        text: "titik-titik acak dan tekstur berbulu",
        explanation: "Bangunan koridor tidak dibentuk dari titik acak maupun tekstur berbulu.",
      },
      {
        text: "garis lengkung (busur pintu) dan bidang persegi (tegel lantai)",
        isCorrect: true,
        explanation: "Lengkungan pintu menonjolkan pengulangan garis lengkung, sedangkan tegel menonjolkan bidang persegi.",
      },
      {
        text: "garis zig-zag miring dan bidang segitiga",
        explanation: "Tidak ada bentuk zig-zag maupun segitiga pada deskripsi bangunan tersebut.",
      },
      {
        text: "warna hangat menyala tanpa bentuk bidang",
        explanation: "Ritme arsitektur yang disebutkan terutama terbentuk oleh busur lengkung dan tegel persegi.",
      },
    ],
    explanation:
      "Pada arsitektur koridor tersebut, ritme visual tercipta dari pengulangan teratur unsur garis lengkung pada deretan pintu busur serta bidang persegi pada tegel lantai.",
  },
  {
    kisiNumber: 10,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat mendeteksi unsur seni rupa yang membentuk ritme pada gambar bangunan.",
    cognitiveLevel: "Sulit",
    difficulty: "sulit",
    stimulusText:
      "PENGAMATAN BANGUNAN — Sebuah gedung perpustakaan modern memiliki deretan kisi-kisi kayu mendatar (horizontal) yang tersusun rapi dari bawah ke atas pada dinding depan, serta barisan kaca jendela berbentuk belah ketupat di lantai dua.",
    questionText:
      "Unsur seni rupa yang membentuk ritme pada bagian depan gedung perpustakaan tersebut adalah ...",
    options: [
      {
        text: "garis horizontal (kisi-kisi kayu) dan bidang belah ketupat (kaca jendela)",
        isCorrect: true,
        explanation: "Kisi-kisi kayu mendatar membentuk ritme garis horizontal, sedangkan jendela membentuk ritme bidang belah ketupat.",
      },
      {
        text: "garis spiral melingkar dan titik-titik kecil",
        explanation: "Tidak ada unsur spiral atau titik kecil pada deskripsi dinding gedung.",
      },
      {
        text: "bidang lingkaran dan tekstur cair",
        explanation: "Bentuk jendela adalah belah ketupat, bukan lingkaran.",
      },
      {
        text: "warna sekunder tanpa pengulangan garis",
        explanation: "Kisi-kisi kayu jelas menonjolkan pengulangan garis horizontal.",
      },
    ],
    explanation:
      "Mendeteksi ritme pada bangunan dilakukan dengan melihat unsur rupa yang berulang rapi—dalam hal ini garis horizontal (kisi-kisi kayu) dan bidang belah ketupat (kaca).",
  },

  // Kisi 11 — Ritme (pengulangan dan transisi) (Sedang)
  {
    kisiNumber: 11,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menentukan contoh ritme transisi di sekitar.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    questionText:
      "Contoh objek di sekitar kita yang paling tepat menunjukkan prinsip ritme TRANSISI adalah ...",
    options: [
      {
        text: "susunan bilah bambu pada seperangkat alat musik angklung yang berjejer dari paling pendek hingga paling panjang",
        isCorrect: true,
        explanation: "Panjang tabung bambu angklung berubah secara bertahap dari pendek ke panjang sehingga membentuk ritme transisi.",
      },
      {
        text: "deretan meja siswa di kelas yang ukuran dan warnanya persis sama",
        explanation: "Ukuran dan bentuk yang persis sama adalah ritme pengulangan.",
      },
      {
        text: "satu buah penghapus karet di atas buku tulis",
        explanation: "Satu objek tunggal tidak membentuk ritme.",
      },
      {
        text: "barisan kancing kemeja yang besar dan jaraknya seragam",
        explanation: "Kancing seragam merupakan contoh ritme pengulangan.",
      },
    ],
    explanation:
      "Seperangkat angklung, kolintang, atau deretan buku yang disusun dari pendek ke tinggi memperlihatkan perubahan ukuran bertahap yang disebut ritme transisi.",
  },
  {
    kisiNumber: 11,
    questionType: "pg",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menentukan contoh ritme transisi di sekitar.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    questionText:
      "Di taman rumah, ibu menata 5 batu pijakan bulat berjejer menuju kolam ikan mulai dari diameter paling besar (40 cm) lalu bertahap mengecil hingga paling kecil (20 cm). Susunan batu pijakan tersebut menerapkan prinsip ...",
    options: [
      {
        text: "ritme pengulangan murni",
        explanation: "Ukuran batu tidak sama persis, melainkan mengecil bertahap.",
      },
      {
        text: "keseimbangan simetris",
        explanation: "Ujung awal besar dan ujung akhir kecil, sehingga tidak simetris.",
      },
      {
        text: "ritme transisi",
        isCorrect: true,
        explanation: "Perubahan ukuran diameter batu secara bertahap dari besar ke kecil merupakan ritme transisi.",
      },
      {
        text: "warna hangat",
        explanation: "Susunan tersebut membahas perubahan ukuran berulang, bukan kelompok warna.",
      },
    ],
    explanation:
      "Ritme transisi terjadi apabila unsur yang diulang mengalami perubahan bertahap, baik membesar, mengecil, maupun berubah warna secara halus.",
  },

  // Kisi 12 — Simpul dan makrame (Mudah)
  {
    kisiNumber: 12,
    questionType: "pg",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menjelaskan pengertian makrame.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    questionText:
      "Contoh benda pakai dan benda hias yang umumnya dibuat dengan teknik kerajinan makrame adalah ...",
    options: [
      {
        text: "gantungan pot tanaman, gelang tali, tas jaring, dan hiasan dinding berumbai",
        isCorrect: true,
        explanation: "Semua benda tersebut dibuat dengan merangkai dan menyimpul tali menggunakan teknik makrame.",
      },
      {
        text: "guci keramik, kendi air, dan celengan dari tanah liat bakar",
        explanation: "Benda-benda tanah liat dibuat dengan teknik putar/pijat gerabah.",
      },
      {
        text: "patung kayu jati dan relief pintu hasil pahatan",
        explanation: "Karya pahatan kayu termasuk seni ukir/pahat, bukan makrame.",
      },
      {
        text: "kain batik tulis dan kain jumputan celup",
        explanation: "Kain batik dibuat dengan teknik rintang malam, bukan menyimpul tali.",
      },
    ],
    explanation:
      "Makrame adalah seni menyimpul tali atau benang secara manual untuk menghasilkan benda fungsional maupun hiasan, seperti gelang, gantungan pot, tas, dan hiasan dinding.",
  },
  {
    kisiNumber: 12,
    questionType: "pg",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menjelaskan pengertian makrame.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    questionText:
      "Ciri khas utama teknik kerajinan makrame yang membedakannya dari teknik menjahit pakaian adalah ...",
    options: [
      {
        text: "harus menggunakan mesin jahit listrik berkecepatan tinggi",
        explanation: "Makrame justru dibuat secara manual dengan tangan tanpa mesin.",
      },
      {
        text: "mengandalkan keterampilan tangan menyimpul dan merangkai tali secara langsung tanpa jarum jahit",
        isCorrect: true,
        explanation: "Makrame membentuk pola dan struktur karya semata-mata melalui berbagai simpul tali menggunakan tangan.",
      },
      {
        text: "memerlukan pembakaran di dalam tungku bersuhu tinggi",
        explanation: "Pembakaran tungku digunakan pada kerajinan keramik/gerabah.",
      },
      {
        text: "menggunakan lem kayu untuk menempelkan potongan plastik",
        explanation: "Makrame memakai ikatan simpul tali, bukan menempel potongan dengan lem.",
      },
    ],
    explanation:
      "Keunikan makrame terletak pada pengerjaan manual menggunakan keterampilan jari untuk mengikat berbagai jenis simpul tali tanpa bantuan jarum atau mesin tenun.",
  },

  // Kisi 13 — Simpul dan makrame (Sedang)
  {
    kisiNumber: 13,
    questionType: "pg",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menentukan simpul yang digunakan untuk memasang tali pada penyangga (simpul kepala).",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    stimulusText:
      "LANGKAH PEMASANGAN TALI — Untuk memulai hiasan dinding makrame, Nita melipat sehelai tali katun menjadi dua sama panjang, meletakkan lengkungan lipatannya di atas ranting kayu, lalu memasukkan kedua ujung tali melalui lubang lipatan dan menariknya hingga erat.",
    questionText:
      "Nama simpul yang dibuat Nita untuk memasang tali pada ranting kayu tersebut adalah ...",
    options: [
      {
        text: "simpul kepala",
        isCorrect: true,
        explanation: "Melipat tali lalu mengaitkannya pada kayu/ring penyangga dengan cara tersebut adalah simpul kepala.",
      },
      {
        text: "simpul ganda (pipih)",
        explanation: "Simpul ganda dibuat setelah tali terpasang pada penyangga untuk membentuk badan hiasan.",
      },
      {
        text: "simpul rantai",
        explanation: "Simpul rantai membentuk rangkaian menyerupai rantai setelah tali terikat di penyangga.",
      },
      {
        text: "simpul gordin",
        explanation: "Simpul gordin biasanya dipakai membuat garis miring/mendatar di badan makrame, bukan pemasangan awal.",
      },
    ],
    explanation:
      "Simpul kepala (lark's head knot) adalah simpul dasar pembuka yang digunakan untuk mengaitkan helai tali pada batang kayu, tongkat, atau ring penyangga.",
  },
  {
    kisiNumber: 13,
    questionType: "pg",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menentukan simpul yang digunakan untuk memasang tali pada penyangga (simpul kepala).",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    questionText:
      "Saat membuat gantungan kunci makrame, Rina menyiapkan sebuah ring besi bundar sebagai gantungan utama. Jenis simpul yang tepat dipakai Rina pertama kali agar 4 helai tali terpasang rapi pada ring besi tersebut adalah ...",
    options: [
      {
        text: "simpul mati rangkap",
        explanation: "Simpul mati dipakai menyambung tali atau mengunci ujung akhir, bukan menggantung tali di ring.",
      },
      {
        text: "simpul kepala",
        isCorrect: true,
        explanation: "Simpul kepala mengaitkan lipatan tali dengan rapi dan kuat pada ring besi atau kayu penyangga.",
      },
      {
        text: "simpul pita sepatu",
        explanation: "Simpul pita mudah terlepas dan bukan simpul standar pemasangan makrame.",
      },
      {
        text: "simpul laso",
        explanation: "Simpul laso digunakan untuk jerat geser, bukan memasang tali makrame pada ring.",
      },
    ],
    explanation:
      "Setiap pembuatan makrame yang menggunakan penyangga (ring besi, ring kayu, atau ranting) diawali dengan memasang tali menggunakan simpul kepala.",
  },

  // Kisi 14 — Simpul dan makrame (Sedang)
  {
    kisiNumber: 14,
    questionType: "pg",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menjelaskan arti kata makrame (makrama) dari bahasa asalnya, yaitu bahasa Turki.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    questionText:
      'Istilah kerajinan "makrame" berasal dari kata "makrama" yang berarti rumbai-rumbai atau hiasan berumbai. Kata "makrama" tersebut berasal dari bahasa ...',
    options: [
      {
        text: "Jepang",
        explanation: "Seni melipat kertas (origami) berasal dari Jepang, bukan kata makrama.",
      },
      {
        text: "Turki",
        isCorrect: true,
        explanation: "Kata 'makrama' berasal dari bahasa Turki yang berarti rumbai-rumbai atau kain berumbai.",
      },
      {
        text: "Belanda",
        explanation: "Makrama bukan berasal dari bahasa Belanda.",
      },
      {
        text: "Spanyol",
        explanation: "Kata makrama berasal dari bahasa Turki (dan berakar pula dari bahasa Arab 'migramah').",
      },
    ],
    explanation:
      "Kata 'makrame' berasal dari bahasa Turki 'makrama' (berkaitan dengan bahasa Arab 'migramah') yang bermakna rumbai-rumbai atau hiasan tepi berumbai.",
  },
  {
    kisiNumber: 14,
    questionType: "pg",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menjelaskan arti kata makrame (makrama) dari bahasa asalnya, yaitu bahasa Turki.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    questionText:
      'Kaitan antara arti kata bahasa Turki "makrama" (rumbai-rumbai/penyimpul) dengan sejarah awal kerajinan makrame adalah ...',
    options: [
      {
        text: "pada awalnya teknik simpul dipakai untuk menghias dan merapikan ujung benang kain atau selendang agar menjadi rumbai indah",
        isCorrect: true,
        explanation: "Para penenun terdahulu menyimpul sisa benang di tepi kain/handuk menjadi rumbai hias agar tidak terurai.",
      },
      {
        text: "dahulu makrame dibuat dengan memahat batu marmer berwarna putih",
        explanation: "Makrame menggunakan tali/benang, bukan pahatan batu.",
      },
      {
        text: "pada awalnya makrame adalah nama tarian penyambutan tamu di istana",
        explanation: "Makrame adalah seni kerajinan simpul tali, bukan seni tari.",
      },
      {
        text: "kata makrama dahulu dipakai untuk menyebut cat air dari getah tumbuhan",
        explanation: "Makrama berarti rumbai-rumbai/hiasan simpul, bukan cat air.",
      },
    ],
    explanation:
      "Sejarah makrame berawal dari kebiasaan para penenun mengikat ujung benang tepi kain atau selendang menjadi rumbai-rumbai dekoratif agar kain tidak mudah terurai.",
  },

  // Kisi 15 — Simpul dan makrame (Sulit)
  {
    kisiNumber: 15,
    questionType: "pg",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat mengurutkan langkah-langkah membuat gelang makrame.",
    cognitiveLevel: "Sulit",
    difficulty: "sulit",
    stimulusText:
      "LANGKAH ACAK MEMBUAT GANTUNGAN KUNCI MAKRAME:\n(1) Merangkai simpul ganda/spiral secara berulang hingga mencapai panjang gantungan yang diinginkan.\n(2) Mengukur dan memotong 4 helai tali katun sesuai ukuran, serta menyiapkan ring gantungan kunci dan gunting.\n(3) Mengikat simpul pengunci di bagian bawah, memotong sisa ujung tali agar rata, lalu menyisir rumbainya.\n(4) Melipat setiap helai tali sama panjang dan memasangnya pada ring gantungan kunci dengan simpul kepala.",
    questionText:
      "Urutan langkah membuat gantungan kunci makrame yang paling runtut adalah ...",
    options: [
      {
        text: "(2) – (4) – (1) – (3)",
        isCorrect: true,
        explanation: "Siapkan & potong tali (2) -> pasang pada ring dengan simpul kepala (4) -> buat simpul berulang (1) -> kunci dan rapikan rumbai (3).",
      },
      {
        text: "(4) – (2) – (1) – (3)",
        explanation: "Tali harus diukur dan dipotong dahulu sebelum dilipat dan dipasang pada ring.",
      },
      {
        text: "(2) – (1) – (4) – (3)",
        explanation: "Tidak bisa merangkai simpul badan makrame sebelum tali dipasang pada ring.",
      },
      {
        text: "(1) – (4) – (2) – (3)",
        explanation: "Langkah persiapan alat dan bahan harus selalu di awal.",
      },
    ],
    explanation:
      "Tahapan pembuatan karya makrame selalu runtut: persiapan & pemotongan tali (2) → pemasangan pada penyangga dengan simpul kepala (4) → penyimpulan pola utama (1) → penguncian dan perapian akhir (3).",
  },
  {
    kisiNumber: 15,
    questionType: "pg",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat mengurutkan langkah-langkah membuat gelang makrame.",
    cognitiveLevel: "Sulit",
    difficulty: "sulit",
    stimulusText:
      "LANGKAH ACAK MEMBUAT HIASAN DINDING MAKRAME MINI:\n(1) Memasang seluruh helai tali yang sudah dilipat pada tongkat kayu kecil memakai simpul kepala.\n(2) Merapikan ujung tali bagian bawah membentuk pola huruf V menggunakan gunting tajam.\n(3) Menyiapkan tongkat kayu, gunting, penggaris, lalu memotong 6 helai tali katun sama panjang.\n(4) Membuat barisan simpul datar (simpul ganda) secara bergantian hingga terbentuk motif jaring yang rapi.",
    questionText:
      "Urutan langkah yang benar dalam membuat hiasan dinding makrame mini tersebut adalah ...",
    options: [
      {
        text: "(3) – (4) – (1) – (2)",
        explanation: "Tali harus dipasang ke tongkat kayu dulu sebelum dibuat barisan simpul datar.",
      },
      {
        text: "(1) – (3) – (4) – (2)",
        explanation: "Persiapan dan pemotongan tali dilakukan sebelum pemasangan ke tongkat kayu.",
      },
      {
        text: "(3) – (1) – (4) – (2)",
        isCorrect: true,
        explanation: "Siapkan & potong tali (3) -> pasang pada tongkat kayu (1) -> buat barisan simpul datar (4) -> gunting rapi bagian bawah (2).",
      },
      {
        text: "(3) – (1) – (2) – (4)",
        explanation: "Merapikan ujung bawah adalah tahap penyelesaian akhir setelah penyimpulan selesai.",
      },
    ],
    explanation:
      "Urutan kerja yang benar: menyiapkan & memotong tali (3) → memasang tali dengan simpul kepala (1) → menyimpul motif utama (4) → merapikan ujung rumbai di tahap akhir (2).",
  },

  // === ISIAN SINGKAT (Kisi 16–20, Variasi B & C = 10 soal) ===

  // Kisi 16 — Unsur seni rupa (Mudah)
  {
    kisiNumber: 16,
    questionType: "isian",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menyebutkan unsur seni rupa berupa goresan memanjang (garis).",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Goresan memanjang pada gambar yang dapat berbentuk lurus, lengkung, zig-zag, atau spiral merupakan unsur seni rupa ...",
    acceptedAnswers: ["garis", "unsur garis"],
    modelAnswer: "garis",
    rubric: {
      concepts: [{ label: "Garis", variants: ["garis"] }],
      referenceAnswer: "garis",
    },
    explanation:
      "Garis merupakan goresan memanjang hasil hubungan titik-titik yang memiliki berbagai wujud, seperti garis lurus, lengkung, patah-patah (zig-zag), dan spiral.",
  },
  {
    kisiNumber: 16,
    questionType: "isian",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menyebutkan unsur seni rupa berupa goresan memanjang (garis).",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Tarikan ujung pensil dari satu titik ke titik lain secara memanjang sehingga dapat membentuk batas suatu bidang disebut unsur ...",
    acceptedAnswers: ["garis", "unsur garis"],
    modelAnswer: "garis",
    rubric: {
      concepts: [{ label: "Garis", variants: ["garis"] }],
      referenceAnswer: "garis",
    },
    explanation:
      "Garis terbentuk dari tarikan memanjang antar-titik. Ketika beberapa garis bertemu ujungnya dan menutup permukaan, terbentuklah unsur bidang.",
  },

  // Kisi 17 — Unsur seni rupa (Mudah)
  {
    kisiNumber: 17,
    questionType: "isian",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat mengelompokkan warna hangat.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    maxPoints: 2,
    questionText:
      "Kelompok warna merah, kuning, dan oranye yang memberikan kesan semangat serta mengingatkan pada cahaya matahari atau api disebut warna ...",
    acceptedAnswers: ["hangat", "warna hangat", "panas", "warna panas"],
    modelAnswer: "warna hangat (panas)",
    rubric: {
      concepts: [{ label: "Warna hangat / panas", variants: ["hangat", "panas"] }],
      referenceAnswer: "warna hangat",
    },
    explanation:
      "Merah, kuning, dan oranye (jingga) tergolong warna hangat/panas karena memberi kesan ceria, bersemangat, dan hangat.",
  },
  {
    kisiNumber: 17,
    questionType: "isian",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat mengelompokkan warna hangat.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    maxPoints: 2,
    stimulusText: "DAFTAR WARNA: biru, merah, hijau, kuning, ungu, dan jingga.",
    questionText:
      "Dari daftar warna di atas, tuliskan tiga warna yang termasuk kelompok warna hangat!",
    acceptedAnswers: [
      "merah, kuning, dan jingga",
      "merah, kuning, jingga",
      "merah, jingga, kuning",
      "merah, kuning, dan oranye",
      "merah, kuning, oranye",
    ],
    modelAnswer: "merah, kuning, dan jingga (oranye)",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Merah", variants: ["merah"] },
        { label: "Kuning", variants: ["kuning"] },
        { label: "Jingga / oranye", variants: ["jingga", "oranye", "orange"] },
      ],
      referenceAnswer: "merah, kuning, dan jingga",
    },
    explanation:
      "Warna hangat terdiri dari merah, kuning, dan jingga (oranye), sedangkan biru, hijau, dan ungu termasuk kelompok warna dingin.",
  },

  // Kisi 18 — Ritme (pengulangan dan transisi) (Sedang)
  {
    kisiNumber: 18,
    questionType: "isian",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menyebutkan jenis ritme yang unsurnya berubah bertahap (transisi).",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Deretan 5 lingkaran berwarna biru muda hingga biru tua dengan ukuran yang makin membesar dari kiri ke kanan menerapkan prinsip ritme ...",
    acceptedAnswers: ["transisi", "ritme transisi", "peralihan"],
    modelAnswer: "transisi",
    rubric: {
      concepts: [{ label: "Ritme transisi", variants: ["transisi", "peralihan"] }],
      referenceAnswer: "transisi",
    },
    explanation:
      "Perubahan ukuran dan gradasi warna secara bertahap pada bentuk yang diulang merupakan ciri khas ritme transisi.",
  },
  {
    kisiNumber: 18,
    questionType: "isian",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menyebutkan jenis ritme yang unsurnya berubah bertahap (transisi).",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Berbeda dari ritme pengulangan yang bentuk dan ukurannya tetap sama, ritme yang memiliki peralihan ukuran, jarak, atau warna secara berangsur-angsur disebut ritme ...",
    acceptedAnswers: ["transisi", "ritme transisi", "peralihan"],
    modelAnswer: "transisi",
    rubric: {
      concepts: [{ label: "Ritme transisi", variants: ["transisi", "peralihan"] }],
      referenceAnswer: "transisi",
    },
    explanation:
      "Ritme transisi (peralihan) menghadirkan perubahan unsur secara berangsur-angsur sehingga tampak dinamis dan mengalir.",
  },

  // Kisi 19 — Simpul dan makrame (Sedang)
  {
    kisiNumber: 19,
    questionType: "isian",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menyebutkan bahan yang dapat digunakan untuk membuat tali makrame.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Bahan pembuat tali makrame yang diperoleh langsung dari tumbuhan seperti buah kapas, batang rami, dan serat goni termasuk kelompok bahan serat ...",
    acceptedAnswers: ["alami", "alam", "serat alami", "serat alam", "bahan alami"],
    modelAnswer: "serat alami (alam)",
    rubric: {
      concepts: [{ label: "Serat alami / alam", variants: ["alami", "alam", "serat alami", "serat alam", "tumbuhan"] }],
      referenceAnswer: "serat alami",
    },
    explanation:
      "Kapas (katun), rami, goni, dan linen berasal dari alam/tumbuhan sehingga disebut bahan serat alami.",
  },
  {
    kisiNumber: 19,
    questionType: "isian",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menyebutkan bahan yang dapat digunakan untuk membuat tali makrame.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Bahan pembuat tali makrame hasil olahan pabrik yang kuat serta tahan air seperti nilon dan poliester termasuk kelompok bahan serat ...",
    acceptedAnswers: ["sintetis", "buatan", "serat sintetis", "bahan sintetis", "serat buatan"],
    modelAnswer: "serat sintetis (buatan)",
    rubric: {
      concepts: [{ label: "Serat sintetis / buatan", variants: ["sintetis", "buatan", "serat sintetis", "serat buatan"] }],
      referenceAnswer: "serat sintetis",
    },
    explanation:
      "Nilon, poliester, dan akrilik dibuat melalui proses industri/kimia sehingga digolongkan sebagai bahan serat sintetis (buatan).",
  },

  // Kisi 20 — Simpul dan makrame (Sedang)
  {
    kisiNumber: 20,
    questionType: "isian",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menyebutkan jenis tali yang digunakan untuk membuat makrame.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Jenis tali berbahan serat kapas yang bertekstur lembut, nyaman di tangan, dan paling sering digunakan pemula untuk membuat hiasan dinding makrame adalah tali ...",
    acceptedAnswers: ["katun", "tali katun", "kapas", "tali kapas"],
    modelAnswer: "tali katun",
    rubric: {
      concepts: [{ label: "Tali katun / kapas", variants: ["katun", "tali katun", "kapas"] }],
      referenceAnswer: "tali katun",
    },
    explanation:
      "Tali katun (terbuat dari kapas) memiliki tekstur lembut, lentur, dan mudah disimpul sehingga sangat cocok untuk pemula dan hiasan dinding makrame.",
  },
  {
    kisiNumber: 20,
    questionType: "isian",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menyebutkan jenis tali yang digunakan untuk membuat makrame.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 2,
    questionText:
      "Jenis tali berwarna cokelat alami bertekstur agak kasar dari serat tumbuhan yang kuat dan sering dipakai membuat gantungan pot makrame adalah tali ...",
    acceptedAnswers: ["rami", "tali rami", "goni", "tali goni"],
    modelAnswer: "tali rami (tali goni)",
    rubric: {
      concepts: [{ label: "Tali rami / goni", variants: ["rami", "tali rami", "goni", "tali goni"] }],
      referenceAnswer: "tali rami atau tali goni",
    },
    explanation:
      "Tali rami atau tali goni memiliki warna cokelat alami yang estetik, kuat menopang beban pot tanaman, dan bertekstur agak kasar.",
  },

  // === ESSAY (Kisi 21–25, Variasi B & C = 10 soal) ===

  // Kisi 21 — Unsur seni rupa (Mudah)
  {
    kisiNumber: 21,
    questionType: "esai",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menemukan minimal tiga unsur seni rupa pada gambar pemandangan beserta contohnya.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    maxPoints: 4,
    stimulusText:
      "DESKRIPSI GAMBAR TAMAN BERMAIN — Sebuah gambar taman bermain memperlihatkan pagar kayu bergaris tegak lurus, rantai ayunan yang melengkung, papan perosotan berbentuk segitiga berwarna kuning cerah, rumput hijau bertekstur kasar, dan bola-bola bulat berwarna merah serta biru.",
    questionText:
      "Berdasarkan deskripsi gambar taman bermain di atas, sebutkan minimal 3 unsur seni rupa yang tampak beserta contoh bagian gambarnya!",
    modelAnswer:
      "1. Unsur garis: tampak pada pagar kayu bergaris lurus dan rantai ayunan yang melengkung. 2. Unsur bidang/bentuk: segitiga pada papan perosotan dan lingkaran/bulat pada bola. 3. Unsur warna: kuning pada perosotan, hijau pada rumput, serta merah dan biru pada bola. 4. Unsur tekstur: kesan kasar pada rumput taman.",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Unsur garis", variants: ["garis", "lurus", "lengkung"] },
        { label: "Unsur bidang / bentuk", variants: ["bidang", "bentuk", "segitiga", "bulat", "lingkaran"] },
        { label: "Unsur warna / tekstur", variants: ["warna", "kuning", "hijau", "merah", "biru", "tekstur", "kasar"] },
        {
          label: "Menyebut contoh bagian gambar taman bermain",
          variants: ["pagar", "ayunan", "perosotan", "rumput", "bola"],
        },
      ],
      referenceAnswer:
        "Unsur garis pada pagar kayu dan ayunan, unsur bentuk segitiga pada perosotan dan bulat pada bola, unsur warna kuning hijau merah biru, serta unsur tekstur kasar pada rumput.",
    },
    explanation:
      "Gambar taman bermain tersebut memuat unsur garis (pagar & ayunan), bidang/bentuk (perosotan segitiga & bola bulat), warna (kuning, hijau, merah, biru), serta tekstur (rumput kasar).",
  },
  {
    kisiNumber: 21,
    questionType: "esai",
    bab: "Unsur seni rupa",
    indicator: "Siswa dapat menemukan minimal tiga unsur seni rupa pada gambar pemandangan beserta contohnya.",
    cognitiveLevel: "Mudah",
    difficulty: "mudah",
    maxPoints: 4,
    stimulusText:
      "DESKRIPSI LUKISAN PANTAI — Sebuah lukisan pemandangan pantai menggambarkan hamparan pasir krem bertitik-titik halus, ombak laut bergaris lengkung biru tua dan biru muda, matahari berbentuk lingkaran jingga, batang pohon kelapa bertekstur kasar, serta bayangan gelap di bawah payung pantai.",
    questionText:
      "Sebutkan minimal 3 unsur seni rupa yang ada pada lukisan pantai tersebut lengkap dengan contoh bagian objeknya!",
    modelAnswer:
      "1. Unsur titik: tampak pada bintik-bintik halus di hamparan pasir pantai. 2. Unsur garis: tampak pada garis lengkung ombak laut. 3. Unsur bentuk/bidang: bentuk lingkaran pada matahari. 4. Unsur warna: biru tua, biru muda pada laut, krem pada pasir, dan jingga pada matahari (atau unsur tekstur pada batang kelapa dan gelap terang pada bayangan payung).",
    rubric: {
      minSegments: 3,
      concepts: [
        { label: "Unsur titik atau garis", variants: ["titik", "garis", "lengkung"] },
        { label: "Unsur bentuk / bidang atau tekstur / gelap terang", variants: ["bentuk", "bidang", "lingkaran", "tekstur", "gelap terang", "bayangan"] },
        { label: "Unsur warna", variants: ["warna", "biru", "jingga", "oranye", "krem"] },
        {
          label: "Menyebut contoh bagian lukisan pantai",
          variants: ["pasir", "ombak", "laut", "matahari", "pohon kelapa", "kelapa", "payung"],
        },
      ],
      referenceAnswer:
        "Unsur titik pada pasir pantai, garis lengkung pada ombak laut, bentuk lingkaran pada matahari, warna biru dan jingga, serta tekstur kasar pada batang kelapa dan gelap terang pada bayangan payung.",
    },
    explanation:
      "Lukisan pemandangan pantai memadukan banyak unsur seni rupa: titik (pasir), garis (ombak), bentuk (matahari), warna (biru, jingga, krem), tekstur (batang kelapa), dan gelap terang (bayangan payung).",
  },

  // Kisi 22 — Ritme (pengulangan dan transisi) (Sedang)
  {
    kisiNumber: 22,
    questionType: "esai",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menentukan jenis ritme pada gambar dan menjelaskan alasannya.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText:
      "POLA DEKORASI DINDING KELAS — Di sepanjang dinding kelas 5, ditempel 12 hiasan kertas berbentuk bintang emas berukuran 10 cm yang berjajar lurus dengan jarak antarbintang selalu 15 cm.",
    questionText:
      "Tentukan jenis ritme yang digunakan pada hiasan dinding kelas tersebut dan jelaskan alasannya!",
    modelAnswer:
      "Hiasan dinding tersebut menggunakan ritme pengulangan (repetisi), karena bentuk bintang, warna emas, ukuran 10 cm, dan jarak 15 cm diulang secara sama persis dan teratur dari awal sampai akhir.",
    rubric: {
      minSegments: 2,
      concepts: [
        {
          label: "Jenis: ritme pengulangan (repetisi)",
          variants: ["pengulangan", "repetisi", "ritme pengulangan"],
          weight: 2,
        },
        {
          label: "Alasan: bentuk/ukuran/warna/jarak diulang sama persis dan seragam",
          variants: ["sama", "seragam", "tidak berubah", "tetap", "konsisten", "berulang sama", "teratur"],
          weight: 2,
        },
      ],
      referenceAnswer:
        "Ritme pengulangan atau repetisi, karena bentuk bintang, ukuran, warna, dan jaraknya diulang sama persis secara teratur.",
    },
    explanation:
      "Karena bentuk, warna, ukuran, dan jarak seluruh bintang tidak berubah sama sekali, pola dekorasi tersebut termasuk ritme pengulangan (repetisi).",
  },
  {
    kisiNumber: 22,
    questionType: "esai",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menentukan jenis ritme pada gambar dan menjelaskan alasannya.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText:
      "POLA SUSUNAN POT BUNGA — Di teras sekolah terdapat 5 pot tanah liat yang berjejer rapi ke kanan: pot pertama tinggi 15 cm berwarna krem muda, pot kedua 20 cm krem sedang, pot ketiga 25 cm cokelat muda, pot keempat 30 cm cokelat sedang, dan pot kelima 35 cm cokelat tua.",
    questionText:
      "Tentukan jenis ritme yang tampak pada susunan 5 pot bunga tersebut, lalu jelaskan alasannya!",
    modelAnswer:
      "Susunan pot bunga tersebut menggunakan ritme transisi, karena bentuk pot yang diulang mengalami perubahan secara bertahap baik dari segi ukuran tingginya (15 cm menjadi 35 cm) maupun gradasi warnanya (dari krem muda hingga cokelat tua).",
    rubric: {
      minSegments: 2,
      concepts: [
        {
          label: "Jenis: ritme transisi (peralihan)",
          variants: ["transisi", "peralihan", "ritme transisi"],
          weight: 2,
        },
        {
          label: "Alasan: tinggi/ukuran dan warna berubah secara bertahap",
          variants: ["bertahap", "berubah", "semakin tinggi", "membesar", "gradasi", "pendek ke tinggi", "muda ke tua"],
          weight: 2,
        },
      ],
      referenceAnswer:
        "Ritme transisi, karena ukuran tinggi pot dan warnanya berubah secara bertahap dari pendek krem muda menjadi tinggi cokelat tua.",
    },
    explanation:
      "Susunan pot mengalami peralihan bertahap pada dua unsur sekaligus—ukuran tinggi dan gradasi warna—sehingga merupakan contoh jelas ritme transisi.",
  },

  // Kisi 23 — Ritme (pengulangan dan transisi) (Sedang)
  {
    kisiNumber: 23,
    questionType: "esai",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menyimpulkan konsep ritme pengulangan dan transisi disertai contoh di sekitar.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 4,
    questionText:
      "Kamu diminta menghias tepi papan mading kelas dengan potongan kertas origami berbentuk daun. Jelaskan cara menyusun kertas origami itu agar membentuk ritme pengulangan DAN cara mengubahnya menjadi ritme transisi, lalu sebutkan masing-masing 1 contoh benda di rumah yang sesuai!",
    modelAnswer:
      "Untuk ritme pengulangan, tempelkan kertas origami daun dengan bentuk, ukuran, dan warna yang sama persis secara berjajar rapi, contoh benda di rumah seperti ubin lantai atau genteng atap. Untuk ritme transisi, susun kertas origami daun dengan ukuran yang berubah bertahap dari kecil ke besar atau gradasi warna hijau muda ke hijau tua, contoh benda di rumah seperti anak tangga atau susunan buku dari pendek ke tinggi.",
    rubric: {
      minSegments: 3,
      concepts: [
        {
          label: "Cara/konsep ritme pengulangan (ukuran/bentuk sama seragam)",
          variants: ["sama", "seragam", "tetap", "berulang sama"],
          weight: 1,
        },
        {
          label: "Contoh benda ritme pengulangan",
          variants: ["ubin", "keramik", "genteng", "pagar", "jendela", "batik", "pintu", "tiang"],
          weight: 1,
        },
        {
          label: "Cara/konsep ritme transisi (berubah bertahap/kecil ke besar/gradasi)",
          variants: ["bertahap", "kecil ke besar", "besar ke kecil", "gradasi", "berubah", "peralihan"],
          weight: 1,
        },
        {
          label: "Contoh benda ritme transisi",
          variants: ["tangga", "pot", "buku", "angklung", "tanaman", "gelas", "toples", "piring"],
          weight: 1,
        },
      ],
      referenceAnswer:
        "Ritme pengulangan disusun dengan ukuran dan bentuk daun yang sama persis seperti ubin lantai atau pagar. Ritme transisi disusun berubah bertahap dari kecil ke besar atau warna muda ke tua seperti anak tangga atau susunan pot.",
    },
    explanation:
      "Perbedaan kuncinya terletak pada konsistensi unsur: ritme pengulangan mempertahankan ukuran/bentuk tetap sama, sedangkan ritme transisi mengubah ukuran, jarak, atau warna secara bertahap.",
  },
  {
    kisiNumber: 23,
    questionType: "esai",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menyimpulkan konsep ritme pengulangan dan transisi disertai contoh di sekitar.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText:
      "DUA FOTO PENGAMATAN — Foto A memperlihatkan deretan jendela sekolah yang ukuran, warna bingkai, dan jaraknya persis sama sepanjang koridor. Foto B memperlihatkan susunan bilah bambu alat musik angklung yang berjejer dari paling pendek hingga paling panjang.",
    questionText:
      "Simpulkan jenis ritme pada Foto A dan Foto B, lalu jelaskan perbedaan konsep antara kedua jenis ritme tersebut!",
    modelAnswer:
      "Foto A merupakan contoh ritme pengulangan (repetisi), sedangkan Foto B merupakan contoh ritme transisi. Perbedaan konsepnya: ritme pengulangan mengulang unsur seni rupa dengan bentuk dan ukuran yang tetap sama/seragam, sedangkan ritme transisi mengulang unsur dengan perubahan bertahap seperti pendek ke panjang, kecil ke besar, atau warna muda ke tua.",
    rubric: {
      minSegments: 3,
      concepts: [
        {
          label: "Foto A = ritme pengulangan",
          variants: ["pengulangan", "repetisi"],
          weight: 1,
        },
        {
          label: "Foto B = ritme transisi",
          variants: ["transisi", "peralihan"],
          weight: 1,
        },
        {
          label: "Konsep pengulangan (tetap sama / seragam)",
          variants: ["sama", "seragam", "tetap", "konsisten"],
          weight: 1,
        },
        {
          label: "Konsep transisi (berubah bertahap)",
          variants: ["bertahap", "berubah", "pendek ke panjang", "kecil ke besar", "perubahan"],
          weight: 1,
        },
      ],
      referenceAnswer:
        "Foto A adalah ritme pengulangan karena bentuk dan ukurannya tetap sama seragam. Foto B adalah ritme transisi karena ukurannya berubah secara bertahap dari pendek ke panjang.",
    },
    explanation:
      "Deretan jendela seragam (Foto A) menggambarkan ritme pengulangan, sedangkan bilah angklung yang memanjang bertahap (Foto B) menggambarkan ritme transisi.",
  },

  // Kisi 24 — Simpul dan makrame (Sedang)
  {
    kisiNumber: 24,
    questionType: "esai",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menyebutkan alat dan bahan makrame serta menjelaskan tiga langkah awal membuat makrame.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 4,
    stimulusText:
      "PROYEK MAKRAME — Raka ingin membuat gantungan pot bunga makrame sederhana untuk diletakkan di teras rumahnya.",
    questionText:
      "Sebutkan minimal 3 alat atau bahan yang perlu disiapkan Raka, lalu tuliskan 3 langkah awal pembuatannya secara berurutan sebelum mulai merangkai simpul hias!",
    modelAnswer:
      "Alat dan bahan yang disiapkan: tali rami/katun, gunting, penggaris/meteran, dan ring kayu/besi penyangga. Tiga langkah awal secara berurutan: 1. Mengukur dan memotong tali sesuai panjang yang dibutuhkan. 2. Melipat setiap helai tali menjadi dua bagian sama panjang. 3. Memasang atau mengaitkan tali pada ring penyangga menggunakan simpul kepala.",
    rubric: {
      orderMatters: true,
      minSegments: 4,
      concepts: [
        {
          label: "Alat & bahan (tali, gunting, ring/kayu penyangga, penggaris)",
          variants: ["tali", "gunting", "ring", "kayu", "penyangga", "penggaris", "meteran"],
          weight: 1,
        },
        {
          label: "Langkah 1: mengukur dan memotong tali",
          variants: ["mengukur", "ukur", "memotong", "potong"],
          weight: 1,
        },
        {
          label: "Langkah 2: melipat tali sama panjang",
          variants: ["melipat", "lipat", "bagi dua", "sama panjang"],
          weight: 1,
        },
        {
          label: "Langkah 3: memasang pada penyangga dengan simpul kepala",
          variants: ["simpul kepala", "memasang", "pasang", "mengaitkan", "kaitkan", "ring", "penyangga"],
          weight: 1,
        },
      ],
      referenceAnswer:
        "Alat dan bahan: tali rami atau katun, gunting, penggaris, dan ring penyangga. Langkah awal: 1. Mengukur dan memotong tali. 2. Melipat tali menjadi dua sama panjang. 3. Memasang tali pada ring menggunakan simpul kepala.",
    },
    explanation:
      "Sebelum menyimpul motif hias, pembuatan makrame selalu diawali menyiapkan alat-bahan (tali, gunting, penggaris, ring), mengukur & memotong tali, melipat sama panjang, lalu memasangnya dengan simpul kepala.",
  },
  {
    kisiNumber: 24,
    questionType: "esai",
    bab: "Simpul dan makrame",
    indicator: "Siswa dapat menyebutkan alat dan bahan makrame serta menjelaskan tiga langkah awal membuat makrame.",
    cognitiveLevel: "Sedang",
    difficulty: "sedang",
    maxPoints: 4,
    questionText:
      "Saat praktik Seni Rupa di kelas, guru membagikan tali katun, gunting, penggaris, dan tongkat kayu kecil untuk membuat hiasan dinding makrame. Jelaskan fungsi singkat bahan/alat tersebut dan urutkan 3 langkah awal memasang tali sampai siap disimpul!",
    modelAnswer:
      "Fungsinya: tali katun sebagai bahan utama yang disimpul, penggaris untuk mengukur panjang tali, gunting untuk memotong dan merapikan tali, serta tongkat kayu sebagai penyangga/gantungan. Tiga langkah awalnya secara berurutan: 1. Ukur lalu potong beberapa helai tali katun sama panjang. 2. Lipat masing-masing tali menjadi dua bagian sama panjang. 3. Kaitkan lipatan tali ke tongkat kayu menggunakan simpul kepala hingga kencang dan rapi.",
    rubric: {
      orderMatters: true,
      minSegments: 4,
      concepts: [
        {
          label: "Menjelaskan fungsi alat/bahan (mengukur, memotong, bahan utama, penyangga)",
          variants: ["bahan utama", "mengukur", "memotong", "penyangga", "gantungan", "merapikan"],
          weight: 1,
        },
        {
          label: "Langkah 1: ukur dan potong tali",
          variants: ["ukur", "mengukur", "potong", "memotong"],
          weight: 1,
        },
        {
          label: "Langkah 2: lipat tali menjadi dua sama panjang",
          variants: ["lipat", "melipat", "bagi dua", "sama panjang"],
          weight: 1,
        },
        {
          label: "Langkah 3: pasang/kaitkan pada tongkat kayu dengan simpul kepala",
          variants: ["simpul kepala", "kaitkan", "mengaitkan", "pasang", "memasang", "tongkat kayu"],
          weight: 1,
        },
      ],
      referenceAnswer:
        "Tali sebagai bahan utama, penggaris untuk mengukur, gunting untuk memotong, dan kayu sebagai penyangga. Langkah awal: 1. Ukur dan potong tali. 2. Lipat tali dua bagian sama panjang. 3. Pasang pada tongkat kayu dengan simpul kepala.",
    },
    explanation:
      "Memahami fungsi setiap alat/bahan serta urutan persiapan (ukur & potong → lipat dua → pasang dengan simpul kepala) memastikan hasil makrame rapi dan sejajar.",
  },

  // Kisi 25 — Ritme (pengulangan dan transisi) (Sulit)
  {
    kisiNumber: 25,
    questionType: "esai",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menggambar pola ritme pengulangan dan menyebutkan unsur yang diulang.",
    cognitiveLevel: "Sulit",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      "Rancanglah secara tertulis sebuah pola ritme PENGULANGAN untuk hiasan pembatas buku bertema alam (misalnya motif daun, bunga, atau garis berulang teratur), lalu sebutkan minimal 2 unsur seni rupa yang diulang beserta alasan mengapa polamu disebut ritme pengulangan!",
    modelAnswer:
      "Pola hiasan pembatas buku: daun hijau, bunga merah, daun hijau, bunga merah, daun hijau, bunga merah berjajar lurus dari atas ke bawah dengan ukuran sama. Unsur seni rupa yang diulang adalah unsur bentuk (daun dan bunga) serta unsur warna (hijau dan merah). Pola ini disebut ritme pengulangan karena bentuk, ukuran, warna, dan jaraknya diulang secara tetap dan teratur.",
    rubric: {
      minSegments: 3,
      concepts: [
        {
          label: "Menuliskan pola motif alam berulang (daun/bunga/bintang/garis/awan/matahari)",
          variants: ["daun", "bunga", "bintang", "awan", "matahari", "garis", "lengkung", "titik", "lingkaran", "segitiga"],
          weight: 1.5,
        },
        {
          label: "Menyebutkan minimal 2 unsur yang diulang (bentuk/bidang/warna/garis/titik)",
          variants: ["bentuk", "bidang", "warna", "garis", "titik"],
          weight: 1.5,
        },
        {
          label: "Alasan ritme pengulangan (ukuran/bentuk tetap sama dan teratur)",
          variants: ["sama", "seragam", "tetap", "teratur", "berulang", "konsisten"],
          weight: 1,
        },
      ],
      referenceAnswer:
        "Pola: daun hijau, bunga merah, daun hijau, bunga merah berulang teratur. Unsur yang diulang adalah bentuk dan warna. Disebut ritme pengulangan karena bentuk, ukuran, dan warnanya tetap sama secara teratur.",
    },
    explanation:
      "Rancangan pola ritme pengulangan harus jelas memperlihatkan unsur yang berulang (misalnya bentuk daun-bunga serta warnanya) dengan ukuran dan jarak yang konsisten.",
  },
  {
    kisiNumber: 25,
    questionType: "esai",
    bab: "Ritme (pengulangan dan transisi)",
    indicator: "Siswa dapat menggambar pola ritme pengulangan dan menyebutkan unsur yang diulang.",
    cognitiveLevel: "Sulit",
    difficulty: "sulit",
    maxPoints: 4,
    questionText:
      "Rancanglah secara tertulis sebuah pola ritme PENGULANGAN untuk motif tepi kain taplak meja secara selang-seling teratur menggunakan minimal 2 bentuk bangun datar dan 2 warna, lalu sebutkan minimal 2 unsur seni rupa yang berulang dalam polamu!",
    modelAnswer:
      "Pola motif tepi taplak meja: persegi biru, belah ketupat kuning, persegi biru, belah ketupat kuning, persegi biru, belah ketupat kuning (□ ◇ □ ◇ □ ◇) dengan ukuran dan jarak yang sama. Unsur seni rupa yang berulang dalam pola tersebut adalah unsur bidang/bentuk (persegi dan belah ketupat) serta unsur warna (biru dan kuning).",
    rubric: {
      minSegments: 2,
      concepts: [
        {
          label: "Menuliskan minimal 2 bangun datar berulang (persegi/lingkaran/segitiga/belah ketupat/kotak)",
          variants: ["persegi", "kotak", "lingkaran", "bulat", "segitiga", "belah ketupat", "trapesium", "□", "◇", "△", "○"],
          weight: 1.5,
        },
        {
          label: "Menyebutkan warna dalam pola",
          variants: ["merah", "biru", "kuning", "hijau", "ungu", "oranye", "jingga", "putih", "hitam", "cokelat"],
          weight: 1,
        },
        {
          label: "Menyebutkan unsur seni rupa yang berulang (bidang/bentuk, warna, garis)",
          variants: ["bidang", "bentuk", "warna", "garis", "titik"],
          weight: 1.5,
        },
      ],
      referenceAnswer:
        "Pola: persegi biru, belah ketupat kuning, persegi biru, belah ketupat kuning berulang sama. Unsur seni rupa yang diulang adalah bidang atau bentuk dan warna.",
    },
    explanation:
      "Motif tepi taplak meja dengan dua bangun datar dan dua warna yang berselang-seling seragam (seperti persegi biru dan belah ketupat kuning) menciptakan ritme pengulangan yang rapi dan menarik.",
  },
];
