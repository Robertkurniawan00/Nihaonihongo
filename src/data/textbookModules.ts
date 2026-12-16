import type { ProgramType } from "./curriculumData";

export type TextbookSeriesId =
  | "irodori"
  | "marugoto"
  | "minna"
  | "genki"
  | "quartet"
  | "tobira"
  | "try_jlpt"
  | "somatome"
  | "shinkanzen"
  | "basic_kanji"
  | "hsk_standard"
  | "npcr"
  | "boya";

export interface TextbookLessonUnit {
  id: string;
  series: TextbookSeriesId;
  program: ProgramType;
  volume: string;
  levelTag: string;
  topic: string;
  canDoOrFocus: string;
  keyPatterns: string[];
  example: string;
  reading: string;
  meaning: string;
  vocabImport?: {
    character: string;
    reading: string;
    meaning: string;
  };
  drill: {
    question: string;
    options: string[];
    correct: number;
    explanation: string;
  };
}

export interface TextbookSeriesMeta {
  id: TextbookSeriesId;
  program: ProgramType;
  name: string;
  publisher: string;
  levels: string;
  description: string;
}

export const TEXTBOOK_SERIES: TextbookSeriesMeta[] = [
  {
    id: "irodori",
    program: "JLPT",
    name: "Irodori (いろどり 生活の日本語)",
    publisher: "The Japan Foundation (Gratis)",
    levels: "CEFR A1 – A2 (54 Pelajaran • N5–N4)",
    description:
      "Buku teks resmi gratis Japan Foundation untuk kehidupan & kerja di Jepang: Starter (A1), Elementary 1 & 2 (A2) berbasis Can-Do praktis.",
  },
  {
    id: "marugoto",
    program: "JLPT",
    name: "Marugoto (まるごと)",
    publisher: "The Japan Foundation",
    levels: "CEFR A1 – B1 (Setara N5–N3)",
    description:
      "Kurikulum resmi JF Standard berbasis aktivitas komunikasi (Katsudoo / かつどう) & pemahaman struktur (Rikai / りかい) dengan target Can-Do nyata.",
  },
  {
    id: "minna",
    program: "JLPT",
    name: "Minna no Nihongo (みんなの日本語)",
    publisher: "3A Corporation",
    levels: "Shokyū I & II Bab 1–50 (N5–N4)",
    description:
      "Buku teks klasik paling populer untuk fondasi tata bahasa terstruktur Bab 1–25 (N5) hingga Bab 26–50 (N4) termasuk Keigo.",
  },
  {
    id: "genki",
    program: "JLPT",
    name: "Genki I & II",
    publisher: "The Japan Times",
    levels: "Lesson 1–23 (N5–N4)",
    description:
      "Pendekatan situasional modern (bahasa formal & kasual short-form) yang menjembatani percakapan kampus dan kehidupan di Jepang.",
  },
  {
    id: "quartet",
    program: "JLPT",
    name: "Quartet Vol. 1 & 2 (カルテット)",
    publisher: "The Japan Times",
    levels: "Bab 1–12 (JLPT N3 – N2)",
    description:
      "Penerus resmi seri Genki untuk tingkat menengah (4 skill: Membaca, Menulis, Mendengar, Berbicara) dengan wacana autentik N3–N2.",
  },
  {
    id: "tobira",
    program: "JLPT",
    name: "Tobira (とびら • Gateway to Advanced)",
    publisher: "Kurosio Publishers",
    levels: "Bab 1–15 (JLPT N3 – N2/N1)",
    description:
      "Buku jembatan klasik menuju bahasa Jepang tingkat lanjut melalui esai budaya, teknologi, sejarah, gaya tutur formal, dan Keigo.",
  },
  {
    id: "try_jlpt",
    program: "JLPT",
    name: "TRY! JLPT (N5–N1)",
    publisher: "ABK / ALCO Audio",
    levels: "JLPT N5 – N1",
    description:
      "Belajar tata bahasa langsung lewat dialog, artikel pendek, dan latihan format JLPT lengkap dengan dukungan audio kontekstual.",
  },
  {
    id: "somatome",
    program: "JLPT",
    name: "Nihongo Sō-Matome (総まとめ)",
    publisher: "ASK Publishing",
    levels: "JLPT N3 – N1 (Sprint 6–8 Minggu)",
    description:
      "Kurikulum sprint harian 6–8 minggu (Hari 1–6 materi + Hari 7 evaluasi mingguan) — ideal untuk program belajar intensif.",
  },
  {
    id: "shinkanzen",
    program: "JLPT",
    name: "Shin Kanzen Master (新完全マスター)",
    publisher: "3A Corporation",
    levels: "JLPT N3 – N1",
    description:
      "Seri persiapan ujian JLPT tingkat lanjut yang dikelompokkan per nuansa semantik, wacana tulis formal, dan perbedaan pola mirip.",
  },
  {
    id: "basic_kanji",
    program: "JLPT",
    name: "Basic Kanji Book Vol. 1 & 2 (基本漢字500)",
    publisher: "Bonjinsha (凡人社)",
    levels: "JLPT N5 – N4 (500 Kanji)",
    description:
      "Buku kanji klasik berbasis piktograf, komponen radikal, dan kombinasi kata Jukugo dari alam hingga kehidupan kerja Jepang.",
  },
  {
    id: "hsk_standard",
    program: "HSK",
    name: "HSK Standard Course (HSK标准教程)",
    publisher: "BLCU Press & CTI (Hanban)",
    levels: "HSK 1 – 6 (146 Pelajaran Total)",
    description:
      "Buku teks resmi selaras silabus CTI/chinesetest.cn mulai dari Pinyin dasar (Level 1–2) hingga komentar sosial dan Chengyu (Level 5–6).",
  },
  {
    id: "npcr",
    program: "HSK",
    name: "New Practical Chinese Reader (新实用汉语课本)",
    publisher: "BLCU Press",
    levels: "Jilid 1–6 (HSK 1 – HSK 5/6)",
    description:
      "Buku teks berbasis alur cerita kehidupan mahasiswa asing di Beijing yang membangun percakapan natural & tata bahasa bertahap.",
  },
  {
    id: "boya",
    program: "HSK",
    name: "Boya Chinese (博雅汉语)",
    publisher: "Peking University Press",
    levels: "Elementary – Advanced (HSK 3 – 6+)",
    description:
      "Kurikulum akademik berkecepatan tinggi dari Peking University yang menekankan nuansa struktur, sinonim, dan wacana tulis autentik.",
  },
];

export const TEXTBOOK_UNITS: TextbookLessonUnit[] = [
  // ================= MARUGOTO =================
  {
    id: "mrg-a1-1",
    series: "marugoto",
    program: "JLPT",
    volume: "Starter (A1) • Katsudoo & Rikai",
    levelTag: "A1 / N5",
    topic: "Topik 1–3: Salam, Perkenalan & Makanan",
    canDoOrFocus:
      "Can-Do: Dapat menyapa, memperkenalkan nama/asal, dan memesan makanan sederhana di restoran.",
    keyPatterns: ["わたしは [Nama] です", "[Makanan] を ください", "すきな たべものは [X] です"],
    example: "すみません、これと おちゃを ください。",
    reading: "Sumimasen, kore to ocha o kudasai.",
    meaning: "Permisi, tolong pesan ini dan teh hijau.",
    vocabImport: {
      character: "お茶",
      reading: "おちゃ (ocha)",
      meaning: "Teh hijau",
    },
    drill: {
      question: "Ungkapan Marugoto A1 Katsudoo saat memesan sambil menunjuk menu:",
      options: [
        "これを ください",
        "これは どこですか",
        "これを たべました",
        "これが わかります",
      ],
      correct: 0,
      explanation: "'[Benda] を ください' dipakai untuk meminta/memesan sesuatu dengan sopan.",
    },
  },
  {
    id: "mrg-a2-1",
    series: "marugoto",
    program: "JLPT",
    volume: "Elementary 1 & 2 (A2)",
    levelTag: "A2 / N4",
    topic: "Topik Kota, Wisata & Pengalaman",
    canDoOrFocus:
      "Can-Do: Dapat menjelaskan rute di kota, membandingkan tempat, serta menceritakan pengalaman perjalanan.",
    keyPatterns: ["[A] は [B] より [Adj] です", "[V-た] ことが あります", "[Tempat] へ いく とき…"],
    example: "京都へ 行った ことが あります。とても きれいでした。",
    reading: "Kyouto e itta koto ga arimasu. Totemo kirei deshita.",
    meaning: "Saya pernah pergi ke Kyoto. Tempatnya sangat indah.",
    vocabImport: {
      character: "経験",
      reading: "けいけん (keiken)",
      meaning: "Pengalaman",
    },
    drill: {
      question: "Pola Rikai A2 untuk menyatakan 'pernah melakukan sesuatu':",
      options: [
        "V-て みます",
        "V-た ことが あります",
        "V-て おきます",
        "V-る つもりです",
      ],
      correct: 1,
      explanation: "Bentuk lampau (V-た) + ことがあります menyatakan pengalaman di masa lalu.",
    },
  },
  {
    id: "mrg-b1-1",
    series: "marugoto",
    program: "JLPT",
    volume: "Intermediate 1 & 2 (B1)",
    levelTag: "B1 / N3",
    topic: "Opini, Budaya & Berita Sehari-hari",
    canDoOrFocus:
      "Can-Do: Dapat menyampaikan pendapat beserta alasan dalam diskusi dan memahami poin utama artikel.",
    keyPatterns: ["〜と おもいます / 〜と いわれています", "〜ように しています", "〜のに くらべて"],
    example: "健康の ために、毎日 歩く ように しています。",
    reading: "Kenkou no tame ni, mainichi aruku you ni shite imasu.",
    meaning: "Demi kesehatan, saya berusaha membiasakan diri berjalan kaki setiap hari.",
    vocabImport: {
      character: "健康",
      reading: "けんこう (kenkou)",
      meaning: "Kesehatan",
    },
    drill: {
      question: "Pola Marugoto B1 untuk menyatakan usaha/kebiasaan rutin yang dijaga:",
      options: [
        "V-る ように しています",
        "V-る ことに なりました",
        "V-た ばかりです",
        "V-て しまいました",
      ],
      correct: 0,
      explanation: "Kamus/Nai + ようにしています menyatakan upaya rutin untuk membiasakan sesuatu.",
    },
  },

  // ================= MINNA NO NIHONGO =================
  {
    id: "mnn-1-10",
    series: "minna",
    program: "JLPT",
    volume: "Shokyū I • Bab 1–10",
    levelTag: "N5 Awal",
    topic: "Kopula, Ko-So-A-Do, Waktu & Keberadaan",
    canDoOrFocus:
      "Fondasi struktur kalimat dasar: penunjuk benda/tempat, jam kerja, alat transportasi, dan います/あります.",
    keyPatterns: ["[Waktu] に [V-ます]", "[Kendaraan] で [Tempat] へ いきます", "[Tempat] に [Benda] が あります"],
    example: "毎朝 七時に 起きて、電車で 会社へ 行きます。",
    reading: "Maiasa shichiji ni okite, densha de kaisha e ikimasu.",
    meaning: "Setiap pagi bangun jam 7, lalu pergi ke kantor naik kereta.",
    vocabImport: {
      character: "会社",
      reading: "かいしゃ (kaisha)",
      meaning: "Perusahaan / Kantor",
    },
    drill: {
      question: "Bab 5 Minna no Nihongo: Partikel alat transportasi pada '電車＿＿行きます':",
      options: ["を", "で", "に", "が"],
      correct: 1,
      explanation: "Partikel で menandai sarana atau alat transportasi yang dipakai untuk berpindah.",
    },
  },
  {
    id: "mnn-11-25",
    series: "minna",
    program: "JLPT",
    volume: "Shokyū I • Bab 11–25",
    levelTag: "N5 Lanjut",
    topic: "Bentuk て, Bentuk ない, Bentuk Kamus & Bentuk た",
    canDoOrFocus:
      "Menguasai 4 konjugasi kunci Shokyū I: izin (〜てもいい), larangan (〜てはいけない), kewajiban (〜なければなりません), dan kalimat biasa.",
    keyPatterns: ["〜て ください / 〜ても いいですか", "〜なければ なりません", "〜と おもいます"],
    example: "ここに 名前を 書いても いいですか。",
    reading: "Koko ni namae o kaite mo ii desu ka.",
    meaning: "Bolehkah saya menulis nama di sini?",
    vocabImport: {
      character: "名前",
      reading: "なまえ (namae)",
      meaning: "Nama",
    },
    drill: {
      question: "Bab 17 Minna no Nihongo: 'Harus minum obat' = 薬を＿＿＿。",
      options: [
        "飲まなければ なりません",
        "飲んでも いいです",
        "飲んでは いけません",
        "飲んだ ことが あります",
      ],
      correct: 0,
      explanation: "Bentuk ない (hapus い) + ければなりません menyatakan keharusan.",
    },
  },
  {
    id: "mnn-26-38",
    series: "minna",
    program: "JLPT",
    volume: "Shokyū II • Bab 26–38",
    levelTag: "N4 Awal",
    topic: "Bentuk Potensial, Pengandaian (ば), Pasif (受身) & Nominalisasi",
    canDoOrFocus:
      "Mengekspresikan kemampuan (〜んです / potensial), kebiasaan baru (ように), dan kalimat pasif.",
    keyPatterns: ["〜んです (penjelasan)", "V-ば (pengandaian)", "わたしは [Orang] に [V-pasif]"],
    example: "忘れない ように、メモを 書いて おきます。",
    reading: "Wasurenai you ni, memo o kaite okimasu.",
    meaning: "Supaya tidak lupa, saya menulis catatan terlebih dahulu.",
    vocabImport: {
      character: "忘れる",
      reading: "わすれる (wasureru)",
      meaning: "Lupa",
    },
    drill: {
      question: "Bab 37 Minna no Nihongo: Kalimat pasif 'Kaki saya digigit anjing' -> わたしは犬に足を＿＿＿。",
      options: ["かみました", "かまれました", "かませました", "かめました"],
      correct: 1,
      explanation: "かむ (menggigit) -> bentuk pasif golongan 1 adalah かまれる -> かまれました.",
    },
  },
  {
    id: "mnn-39-50",
    series: "minna",
    program: "JLPT",
    volume: "Shokyū II • Bab 39–50",
    levelTag: "N4 Lanjut",
    topic: "Kausatif (使役), Hearsay (そう), Keigo (Sonkeigo & Kenjougo)",
    canDoOrFocus:
      "Menyampaikan dugaan berbasis tanda (〜よう/〜そう), menyuruh/mengizinkan (使役), dan bahasa hormat/merendah.",
    keyPatterns: ["[V-stem] そうです (kelihatannya)", "お [V-stem] に なります (hormat)", "お [V-stem] します (merendah)"],
    example: "社長は もう お帰りに なりましたか。",
    reading: "Shachou wa mou okaeri ni narimashita ka.",
    meaning: "Apakah Direktur sudah pulang?",
    vocabImport: {
      character: "社長",
      reading: "しゃちょう (shachou)",
      meaning: "Direktur perusahaan",
    },
    drill: {
      question: "Bab 50 Minna no Nihongo (Kenjougo / merendah): 'Saya berkunjung ke rumah guru' -> 先生のお宅へ＿＿＿。",
      options: ["いらっしゃいました", "うかがいました", "お帰りになりました", "なさいました"],
      correct: 1,
      explanation: "うかがいます adalah bentuk merendah (Kenjougo) untuk 'pergi/berkunjung/bertanya'.",
    },
  },

  // ================= GENKI I & II =================
  {
    id: "gnk-1-12",
    series: "genki",
    program: "JLPT",
    volume: "Genki I • Lesson 1–12",
    levelTag: "N5",
    topic: "Polite & Short Forms, Keinginan & Saran",
    canDoOrFocus:
      "Transisi alami dari bentuk sopan (ます) ke bentuk pendek (short-form) untuk kutipan dan percakapan akrab.",
    keyPatterns: ["〜て います (sedang/keadaan)", "〜た ほうが いいです (sebaiknya)", "〜かも しれません"],
    example: "あしたは 雨が 降る かも しれません。",
    reading: "Ashita wa ame ga furu kamo shiremasen.",
    meaning: "Besok mungkin akan turun hujan.",
    vocabImport: {
      character: "週末",
      reading: "しゅうまつ (shuumatsu)",
      meaning: "Akhir pekan",
    },
    drill: {
      question: "Genki Lesson 12: Memberi saran 'Sebaiknya minum obat' -> 薬を＿＿＿。",
      options: [
        "飲んだ ほうが いいです",
        "飲む ほうが いいです",
        "飲まない ほうが いいです",
        "飲んで みます",
      ],
      correct: 0,
      explanation: "Saran positif menggunakan bentuk lampau (V-た) + ほうがいいです.",
    },
  },
  {
    id: "gnk-13-23",
    series: "genki",
    program: "JLPT",
    volume: "Genki II • Lesson 13–23",
    levelTag: "N4",
    topic: "Ageru/Kureru/Morau, Te-shimau & Keputusan (Koto ni suru)",
    canDoOrFocus:
      "Membedakan arah memberi/menerima bantuan (〜てあげる/〜てくれる/〜てもらう) dan penyesalan tak sengaja (〜てしまう).",
    keyPatterns: ["〜て しまいました (telah selesai / tak sengaja)", "〜ことに する (memutuskan)", "〜はず です"],
    example: "日本へ 留学する ことに しました。",
    reading: "Nihon e ryuugaku suru koto ni shimashita.",
    meaning: "Saya memutuskan untuk kuliah di Jepang.",
    vocabImport: {
      character: "留学",
      reading: "りゅうがく (ryuugaku)",
      meaning: "Studi di luar negeri",
    },
    drill: {
      question: "Genki Lesson 16: 'Teman meminjamkan buku kepada saya' -> 友だちが本を貸して＿＿＿。",
      options: ["あげました", "くれました", "もらいました", "しまいました"],
      correct: 1,
      explanation: "Orang lain memberi/melakukan sesuatu untuk pembicara menggunakan くれます.",
    },
  },

  // ================= SHIN KANZEN MASTER =================
  {
    id: "skm-n3-n2",
    series: "shinkanzen",
    program: "JLPT",
    volume: "Shin Kanzen Master • N3 & N2",
    levelTag: "N3–N2",
    topic: "Evaluasi, Kecenderungan & Keterpaksaan",
    canDoOrFocus:
      "Membedakan pola formal berdekatan: 〜ざるを得ない (terpaksa), 〜つつある (sedang berproses), dan 〜にもかかわらず (meskipun).",
    keyPatterns: ["〜ざるを 得ない", "〜に 反して (bertentangan dengan)", "〜を 問わず (tanpa memandang)"],
    example: "予想に 反して、試験は とても 簡単だった。",
    reading: "Yosou ni hanshite, shiken wa totemo kantan datta.",
    meaning: "Bertentangan dengan dugaan, ujiannya ternyata sangat mudah.",
    vocabImport: {
      character: "予想",
      reading: "よそう (yosou)",
      meaning: "Prediksi / Dugaan",
    },
    drill: {
      question: "Shin Kanzen Master N2: 'Tanpa memandang usia, siapa saja boleh ikut' -> 年齢＿＿＿、誰でも参加できる。",
      options: ["を問わず", "をめぐって", "をきっかけに", "にかかわらずに"],
      correct: 0,
      explanation: "[Kata Benda] + を問わず berarti 'tanpa memandang / terlepas dari [X]'.",
    },
  },
  {
    id: "skm-n1",
    series: "shinkanzen",
    program: "JLPT",
    volume: "Shin Kanzen Master • N1",
    levelTag: "N1",
    topic: "Ragam Tulis Akademik, Editorial & Tekad",
    canDoOrFocus:
      "Menguasai pola sastra dan berita tingkat tertinggi seperti 〜をものともせず dan 〜てやまない.",
    keyPatterns: ["〜を ものともせず (tak gentar menghadapi)", "〜て やまない (tak henti-hentinya)", "〜極まりない"],
    example: "彼は 困難を ものともせず、研究を 続けた。",
    reading: "Kare wa konnan o mono to mo sezu, kenkyuu o tsuzuketa.",
    meaning: "Ia tak gentar menghadapi kesulitan dan terus melanjutkan penelitian.",
    vocabImport: {
      character: "困難",
      reading: "こんなん (konnan)",
      meaning: "Kesulitan / Rintangan",
    },
    drill: {
      question: "Shin Kanzen Master N1: 'Saya mendoakan kesuksesan Anda dari lubuk hati terdalam' -> ご成功を心から祈っ＿＿＿。",
      options: ["てやみません", "てなりませんでした", "ずにはいられません", "ざるを得ません"],
      correct: 0,
      explanation: "〜てやまない digunakan untuk harapan/doa/perasaan tulus yang mendalam.",
    },
  },

  // ================= HSK STANDARD COURSE =================
  {
    id: "hsc-1-2",
    series: "hsk_standard",
    program: "HSK",
    volume: "HSK Standard Course 1 & 2 (30 Pelajaran)",
    levelTag: "HSK 1–2",
    topic: "Perkenalan, Rutinitas Harian, Kesehatan & Rencana",
    canDoOrFocus:
      "Menguasai pelafalan Pinyin, 4 nada, kalimat tanya 吗/什么/多少, rutinitas waktu, dan pengalaman 过.",
    keyPatterns: ["你叫什么名字？", "我每天六点起床", "我去过北京"],
    example: "我每天早上六点起床，然后去学习汉语。",
    reading: "Wǒ měitiān zǎoshang liù diǎn qǐchuáng, ránhòu qù xuéxí Hànyǔ.",
    meaning: "Setiap pagi saya bangun pukul 6, lalu belajar bahasa Mandarin.",
    vocabImport: {
      character: "起床",
      reading: "qǐchuáng",
      meaning: "Bangun tidur",
    },
    drill: {
      question: "HSK Standard Course 2: Menyatakan 'Saya pernah ke Tiongkok satu kali' -> 我去＿＿＿中国一次。",
      options: ["过", "着", "了", "在"],
      correct: 0,
      explanation: "Partikel aspek 过 (guò) setelah kata kerja menunjukkan pengalaman lampau.",
    },
  },
  {
    id: "hsc-3-4",
    series: "hsk_standard",
    program: "HSK",
    volume: "HSK Standard Course 3 & 4 (40 Pelajaran)",
    levelTag: "HSK 3–4",
    topic: "Arah, Kalimat 把/被, Dunia Kerja & Ketekunan",
    canDoOrFocus:
      "Beralih ke pembacaan Hanzi murni tanpa Pinyin, kalimat 把/被, serta argumen logis 只要…就 dan 不仅…还.",
    keyPatterns: ["只要……就…… (asalkan... pasti...)", "不仅……还……", "从不同的角度思考"],
    example: "只要坚持不懈，就一定能实现目标。",
    reading: "Zhǐyào jiānchí bùxiè, jiù yīdìng néng shíxiàn mùbiāo.",
    meaning: "Asalkan tekun tanpa menyerah, pasti bisa mewujudkan target.",
    vocabImport: {
      character: "目标",
      reading: "mùbiāo",
      meaning: "Target / Tujuan",
    },
    drill: {
      question: "HSK Standard Course 4: Pasangan kata hubung 'Asalkan..., pasti...' adalah:",
      options: ["只要……就……", "虽然……但是……", "因为……所以……", "不但……而且……"],
      correct: 0,
      explanation: "只要 (zhǐyào = asalkan) berpasangan dengan 就 (jiù = maka/pasti).",
    },
  },
  {
    id: "hsc-5-6",
    series: "hsk_standard",
    program: "HSK",
    volume: "HSK Standard Course 5 & 6 (76 Pelajaran)",
    levelTag: "HSK 5–6",
    topic: "Teknologi, Budaya, Ekonomi & Chengyu Formal",
    canDoOrFocus:
      "Membaca artikel/berita asli, memahami kata tulis formal (并非, 难免, 审时度势), dan meringkas wacana panjang.",
    keyPatterns: ["面对……，我们不应该……，而要……", "不仅需要……，更需要……", "审时度势 (shěnshí dùshì)"],
    example: "面对失败，我们不应该气馁，而要从中吸取经验教训。",
    reading: "Miànduì shībài, wǒmen bù yīnggāi qìněi, ér yào cóngzhōng xīqǔ jīngyàn jiàoxùn.",
    meaning: "Menghadapi kegagalan, kita tidak boleh patah semangat, melainkan mengambil pelajaran darinya.",
    vocabImport: {
      character: "经验",
      reading: "jīngyàn",
      meaning: "Pengalaman",
    },
    drill: {
      question: "HSK Standard Course 6: Chengyu yang berarti 'menilai situasi dan waktu dengan cermat sebelum bertindak' adalah:",
      options: ["审时度势", "半途而废", "一举两得", "画蛇添足"],
      correct: 0,
      explanation: "审时度势 (shěnshí dùshì) berarti menilai kondisi dan momentum secara tepat.",
    },
  },

  // ================= TRY! JLPT =================
  {
    id: "try-n5-n4",
    series: "try_jlpt",
    program: "JLPT",
    volume: "TRY! N5 & N4 (ABK)",
    levelTag: "N5–N4",
    topic: "Dialog Kontekstual: Keinginan, Rencana & Perubahan",
    canDoOrFocus:
      "Memahami tata bahasa lewat percakapan alami sebelum membedah aturan pola kalimat.",
    keyPatterns: ["〜つもりです (berencana)", "〜方 (cara melakukan)", "〜て みます (mencoba)"],
    example: "夏休みに 北海道へ 行く つもりです。",
    reading: "Natsuyasumi ni Hokkaidou e iku tsumori desu.",
    meaning: "Pada liburan musim panas saya berencana pergi ke Hokkaido.",
    vocabImport: {
      character: "夏休み",
      reading: "なつやすみ (natsuyasumi)",
      meaning: "Liburan musim panas",
    },
    drill: {
      question: "TRY! N4: Menyatakan 'cara membaca kanji ini' -> この漢字の＿＿＿を教えてください。",
      options: ["読み方", "読む方", "読んで方", "読める方"],
      correct: 0,
      explanation: "Kata kerja stem ます (読み) + 方 (かた) berarti 'cara melakukan [kata kerja]'.",
    },
  },
  {
    id: "try-n3",
    series: "try_jlpt",
    program: "JLPT",
    volume: "TRY! N3 (ABK)",
    levelTag: "N3",
    topic: "Menyampaikan Dugaan & Alasan Alami",
    canDoOrFocus:
      "Membedakan dugaan berdasarkan penglihatan/indera (〜ようです) dan kabar berita (〜らしいです).",
    keyPatterns: ["〜ようです (sepertinya)", "〜らしいです (kabarnya)", "〜のに (padahal)"],
    example: "雨が 降っている ようですね。傘を 持って いきましょう。",
    reading: "Ame ga futte iru you desu ne. Kasa o motte ikimashou.",
    meaning: "Sepertinya sedang turun hujan ya. Ayo bawa payung.",
    vocabImport: {
      character: "傘",
      reading: "かさ (kasa)",
      meaning: "Payung",
    },
    drill: {
      question: "TRY! N3: 'Padahal sudah belajar keras, nilainya belum naik' -> 一生懸命 勉強した＿＿＿、成績が 上がらない。",
      options: ["のに", "から", "ので", "ため"],
      correct: 0,
      explanation: "〜のに menyatakan hasil yang berlawanan dari harapan ('padahal / meskipun').",
    },
  },

  // ================= NIHONGO SO-MATOME =================
  {
    id: "sm-n3-w1",
    series: "somatome",
    program: "JLPT",
    volume: "Sō-Matome N3 • Minggu 1–3",
    levelTag: "N3 Sprint",
    topic: "Kosakata Harian & Nuansa Transisi Cepat",
    canDoOrFocus:
      "Format 6 hari belajar + hari ke-7 review (実戦問題): penyesalan (〜ばよかった) & upaya.",
    keyPatterns: ["〜ば よかった (seandainya saja...)", "〜て ばかりいる (melulu...)", "〜おかげで"],
    example: "もっと 早く 起きれば よかったと 思います。",
    reading: "Motto hayaku okireba yokatta to omoimasu.",
    meaning: "Saya rasa seandainya tadi bangun lebih pagi akan lebih baik.",
    vocabImport: {
      character: "洗濯",
      reading: "せんたく (sentaku)",
      meaning: "Mencuci pakaian",
    },
    drill: {
      question: "Sō-Matome N3: Menyatakan penyesalan 'Seharusnya kemarin tidak begadang' -> きのう 遅くまで 起き＿＿＿。",
      options: [
        "なければ よかった",
        "れば よかった",
        "ては いけない",
        "ても かまわない",
      ],
      correct: 0,
      explanation: "Penyesalan tidak melakukan/melakukan: V-なければよかった ('seandainya tidak...').",
    },
  },
  {
    id: "sm-n2-n1",
    series: "somatome",
    program: "JLPT",
    volume: "Sō-Matome N2 & N1 • Pengelompokan Pola Mirip",
    levelTag: "N2–N1 Sprint",
    topic: "Membedakan Jebakan Pola Berakar Sama (限る / 限り)",
    canDoOrFocus:
      "Strategi Sō-Matome N1/N2: membandingkan pola mirip seperti 〜に 限らず (tidak terbatas pada) vs 〜を 限りに (mulai/berakhir saat).",
    keyPatterns: ["〜に 限らず (tidak hanya)", "〜を 限りに (berakhir pada)", "〜に 関して (mengenai)"],
    example: "この 図書館は 学生に 限らず、誰でも 利用できます。",
    reading: "Kono toshokan wa gakusei ni kagirazu, daredemo riyou dekimasu.",
    meaning: "Perpustakaan ini tidak terbatas pada mahasiswa saja, siapa pun boleh menggunakannya.",
    vocabImport: {
      character: "利用",
      reading: "りよう (riyou)",
      meaning: "Pemanfaatan / Penggunaan",
    },
    drill: {
      question: "Sō-Matome N1: 'Tidak hanya di Jepang, anime juga populer di seluruh dunia' -> アニメは 日本＿＿＿、世界中で 人気がある。",
      options: ["に限らず", "を限りに", "に限り", "とは限らず"],
      correct: 0,
      explanation: "〜に限らず berarti 'tidak hanya terbatas pada [X], melainkan juga [luas]'.",
    },
  },

  // ================= IRODORI (JAPAN FOUNDATION) =================
  {
    id: "ird-a1-1",
    series: "irodori",
    program: "JLPT",
    volume: "Irodori Starter (A1) • Pelajaran 1–18",
    levelTag: "A1 / N5",
    topic: "Bertahan Hidup Harian: Meminta Ulang, Belanja & Transportasi",
    canDoOrFocus:
      "Can-Do: Dapat meminta lawan bicara berbicara pelan, menanyakan arah bus/kereta, dan meminjam barang di kantor/kelas.",
    keyPatterns: ["もういちど おねがいします", "この バスは [Tujuan] に いきますか", "[Benda] を かして ください"],
    example: "すみません、この バスは 空港に 行きますか。",
    reading: "Sumimasen, kono basu wa kuukou ni ikimasu ka.",
    meaning: "Permisi, apakah bus ini pergi ke bandara?",
    vocabImport: {
      character: "空港",
      reading: "くうこう (kuukou)",
      meaning: "Bandara",
    },
    drill: {
      question: "Irodori Starter Pelajaran 10: Meminta meminjam pulpen dengan sopan -> ペンを＿＿＿。",
      options: [
        "貸して ください",
        "借りて ください",
        "返して ください",
        "買って ください",
      ],
      correct: 0,
      explanation: "貸して (kashite = meminjamkan) + ください dipakai ketika kita meminta seseorang meminjamkan barang ke kita.",
    },
  },
  {
    id: "ird-a2-1",
    series: "irodori",
    program: "JLPT",
    volume: "Irodori Elementary 1 & 2 (A2) • Pelajaran 1–36",
    levelTag: "A2 / N4",
    topic: "Klinik Kesehatan, Laporan Keterlambatan & Layanan Publik",
    canDoOrFocus:
      "Can-Do: Dapat menjelaskan gejala sakit di klinik, melaporkan keterlambatan ke tempat kerja, serta mengurus bank/pos.",
    keyPatterns: ["[Bagian tubuh] が いたいです", "道に まよって、おくれます", "クレジットカードで はらえますか"],
    example: "道に 迷って しまったので、少し 遅れます。",
    reading: "Michi ni mayotte shimatta node, sukoshi okuremasu.",
    meaning: "Karena saya tersesat di jalan, saya akan sedikit terlambat.",
    vocabImport: {
      character: "遅れる",
      reading: "おくれる (okureru)",
      meaning: "Terlambat",
    },
    drill: {
      question: "Irodori Elementary 1 Pelajaran 12: Di restoran saat ingin membayar terpisah -> べつべつに＿＿＿。",
      options: [
        "おねがいします",
        "いただきます",
        "ごちそうさまでした",
        "おかえりなさい",
      ],
      correct: 0,
      explanation: "別々にお願いします (betsubetsu ni onegaishimasu) adalah ungkapan autentik meminta tagihan terpisah.",
    },
  },

  // ================= QUARTET =================
  {
    id: "qrt-v1-1",
    series: "quartet",
    program: "JLPT",
    volume: "Quartet Vol. 1 • Bab 1–6",
    levelTag: "N3",
    topic: "Wacana Menengah: と言えば, しか〜ない & Perubahan Berkelanjutan (てくる/ていく)",
    canDoOrFocus:
      "Transisi dari Genki II menuju bacaan & presentasi N3 dengan konektor topik dan nuansa proses waktu.",
    keyPatterns: ["[A] と言えば [B]", "〜とおり(に)", "〜てくる / 〜ていく", "〜しか〜ない"],
    example: "最近、日本語の ニュースが 少しずつ 分かって きました。",
    reading: "Saikin, Nihongo no nyuusu ga sukoshizutsu wakatte kimashita.",
    meaning: "Akhir-akhir ini, berita berbahasa Jepang mulai sedikit demi sedikit bisa saya pahami.",
    vocabImport: {
      character: "きっかけ",
      reading: "きっかけ (kikkake)",
      meaning: "Pemicu / Awal mula",
    },
    drill: {
      question: "Quartet Vol. 1 Bab 2: Menyatakan 'hanya punya 500 yen' (nuansa sedikit) -> 500円＿＿＿持っていません。",
      options: ["しか", "だけ", "ばかり", "ほど"],
      correct: 0,
      explanation: "しか selalu berpasangan dengan bentuk negatif (持っていません) untuk makna 'hanya / cuma'.",
    },
  },
  {
    id: "qrt-v2-1",
    series: "quartet",
    program: "JLPT",
    volume: "Quartet Vol. 2 • Bab 7–12",
    levelTag: "N2",
    topic: "Penulisan Esai & Kontras Formal (一方で / にとどまる / 得る)",
    canDoOrFocus:
      "Menulis opini terstruktur dengan membandingkan dua sisi isu (一方で) dan kemungkinan formal (〜得る / 〜得ない).",
    keyPatterns: ["〜一方で (di sisi lain)", "〜に とどまる (terbatas pada)", "V-stem + 得る (uru / eru) / 得ない"],
    example: "AIは 便利な 一方で、新しい 課題も 生み出している。",
    reading: "AI wa benri na ippou de, atarashii kadai mo umidashite iru.",
    meaning: "AI di satu sisi praktis, namun di sisi lain juga memunculkan tantangan baru.",
    vocabImport: {
      character: "課題",
      reading: "かだい (kadai)",
      meaning: "Tantangan / Topik bahasan",
    },
    drill: {
      question: "Quartet Vol. 2: Bentuk formal 'Hal seperti itu mustahil terjadi' -> そんな ことは あり＿＿＿。",
      options: ["得ない (えない)", "得る (うる)", "ながら", "ばかりだ"],
      correct: 0,
      explanation: "V-stem + 得ない (えない) adalah ragam tulis formal N2 untuk 'tidak mungkin / mustahil'.",
    },
  },

  // ================= TOBIRA =================
  {
    id: "tbr-1-7",
    series: "tobira",
    program: "JLPT",
    volume: "Tobira • Bab 1–7",
    levelTag: "N3–N2",
    topic: "Geografi, Gaya Tutur (だ/である vs です/ます) & Teknologi Jepang",
    canDoOrFocus:
      "Memahami perbedaan gaya tutur lisan vs artikel esai (だ/である体) serta klausa relatif panjang dalam bacaan Tobira.",
    keyPatterns: ["〜と 言われている", "〜に 対して (terhadap)", "〜を 中心に (berpusat pada)"],
    example: "日本の 人口は 東京を 中心に 都市部へ 集中している。",
    reading: "Nihon no jinkou wa Toukyou o chuushin ni toshibu e shuuchuu shite iru.",
    meaning: "Populasi Jepang terkonsentrasi ke wilayah perkotaan dengan berpusat pada Tokyo.",
    vocabImport: {
      character: "集中",
      reading: "しゅうちゅう (shuuchuu)",
      meaning: "Konsentrasi / Pemusatan",
    },
    drill: {
      question: "Tobira Bab 2: Gaya tutur baku yang dipakai pada artikel berita dan esai akademis adalah:",
      options: ["だ・である体", "です・ます体", "〜ちゃう／〜てる", "お〜になる (Keigo)"],
      correct: 0,
      explanation: "Tobira Bab 2 melatih peralihan antara ragam sopan (です・ます) dan ragam tulis esai (だ・である).",
    },
  },
  {
    id: "tbr-8-15",
    series: "tobira",
    program: "JLPT",
    volume: "Tobira • Bab 8–15",
    levelTag: "N2–N1",
    topic: "Seni Tradisional (Keigo), Pendidikan, Sejarah & Politik",
    canDoOrFocus:
      "Membaca teks autentik budaya & sosial serta menguasai kata hubung kesimpulan formal (〜と 考えられる).",
    keyPatterns: ["〜と 考えられている", "〜に 基づいて (berdasarkan)", "〜に よって 異なる"],
    example: "地域の 歴史に 基づいて、伝統的な 祭りが 続けられている。",
    reading: "Chiiki no rekishi ni motozuite, dentouteki na matsuri ga tsuzukerarete iru.",
    meaning: "Berdasarkan sejarah daerahnya, festival tradisional terus dilestarikan.",
    vocabImport: {
      character: "伝統",
      reading: "でんとう (dentou)",
      meaning: "Tradisi",
    },
    drill: {
      question: "Tobira Bab 11: 'Berdasarkan data tersebut, kami membuat rencana' -> その データ＿＿＿、計画を 立てた。",
      options: ["に基づいて", "に限って", "に反して", "をきっかけに"],
      correct: 0,
      explanation: "〜に基づいて berarti 'berdasarkan / berlandaskan [data/fakta/aturan]'.",
    },
  },

  // ================= NPCR & BOYA CHINESE =================
  {
    id: "npcr-1-4",
    series: "npcr",
    program: "HSK",
    volume: "New Practical Chinese Reader • Jilid 1–4",
    levelTag: "HSK 1–4",
    topic: "Narasi Kehidupan Beijing & Perubahan Keadaan (起来)",
    canDoOrFocus:
      "Menguasai pelengkap arah 起来 untuk menandai dimulainya suatu keadaan atau perubahan cuaca/suasana hati.",
    keyPatterns: ["Adj / Verb + 起来 + 了", "从……到……", "越来越 + Adj"],
    example: "春天来了，天气暖和起来了。",
    reading: "Chūntiān lái le, tiānqì nuǎnhuo qǐlái le.",
    meaning: "Musim semi sudah datang, cuacanya mulai menghangat.",
    vocabImport: {
      character: "暖和",
      reading: "nuǎnhuo",
      meaning: "Hangat (cuaca)",
    },
    drill: {
      question: "NPCR: Menyatakan 'Setelah mendengar berita itu, semua orang mulai tertawa' -> 大家笑＿＿＿了。",
      options: ["起来", "下去", "过来", "出来"],
      correct: 0,
      explanation: "Verb + 起来 menyatakan suatu aksi/keadaan mulai berlangsung (mulai tertawa).",
    },
  },
  {
    id: "boya-int",
    series: "boya",
    program: "HSK",
    volume: "Boya Chinese • Quasi-Intermediate & Intermediate",
    levelTag: "HSK 4–6",
    topic: "Struktur Analitis, Sinonim Ketat & Gaya Tulis Autentik",
    canDoOrFocus:
      "Membedakan adverbia formal berdekatan (往往 vs 常常, 并非 vs 不是) dan kalimat majemuk bertingkat.",
    keyPatterns: ["并非……而是……", "……，然而…… (namun)", "从而 (sehingga)"],
    example: "网络购物既方便又便宜，然而也存在质量难以保证的问题。",
    reading: "Wǎngluò gòuwù jì fāngbiàn yòu piányi, rán'ér yě cúnzài zhìliàng nányǐ bǎozhèng de wèntí.",
    meaning: "Belanja online selain praktis juga murah, namun tetap ada masalah sulitnya menjamin kualitas.",
    vocabImport: {
      character: "然而",
      reading: "rán'ér",
      meaning: "Namun / Akan tetapi (formal)",
    },
    drill: {
      question: "Boya Intermediate: Kata sambung tulis formal yang berarti 'namun / akan tetapi' untuk menunjukkan kontras argumen:",
      options: ["然而 (rán'ér)", "于是 (yúshì)", "因此 (yīncǐ)", "另外 (lìngwài)"],
      correct: 0,
      explanation: "然而 (rán'ér) dipakai dalam ragam tulis untuk menyambung dua fakta yang saling bertentangan.",
    },
  },
  {
    id: "bkb-1",
    series: "basic_kanji",
    program: "JLPT",
    volume: "Basic Kanji Book Vol. 1",
    levelTag: "N5",
    topic: "Piktograf Alam, Angka & Bagian Tubuh (象形文字)",
    canDoOrFocus:
      "Memahami asal-usul bentuk gambar kanji alam dan membedakan bacaan Onyomi vs Kunyomi.",
    keyPatterns: ["火山 (かざん)", "人口 (じんこう)", "休む (やすむ)", "水曜日 (すいようび)"],
    example: "火曜日と水曜日に日本人の友達と温泉のある火山へ行きました。",
    reading: "かようび と すいようび に にほんじん の ともだち と おんせん の ある かざん へ いきました。",
    meaning: "Pada hari Selasa dan Rabu saya pergi ke gunung berapi bersumber air panas bersama teman Jepang.",
    vocabImport: {
      character: "火山",
      reading: "かざん",
      meaning: "Gunung berapi (火 + 山 Onyomi)",
    },
    drill: {
      question: "Bacaan dan arti gabungan kanji 「火 + 山」 pada Basic Kanji Book Vol. 1?",
      options: ["かざん (Gunung berapi)", "ひやま (Api hutan)", "かわやま (Sungai gunung)", "みずやま (Air terjun)"],
      correct: 0,
      explanation: "Kombinasi dua kanji memakai bacaan Onyomi: 火 (カ) + 山 (ザン) = かざん.",
    },
  },
  {
    id: "bkb-2",
    series: "basic_kanji",
    program: "JLPT",
    volume: "Basic Kanji Book Vol. 2",
    levelTag: "N4",
    topic: "Kanji Transportasi, Masyarakat & Pekerjaan (基本漢字)",
    canDoOrFocus:
      "Menguasai gabungan kanji Jukugo level N4 yang paling sering muncul di papan petunjuk dan lingkungan kerja.",
    keyPatterns: ["運転手 (うんてんしゅ)", "経験 (けいけん)", "図書館 (としょかん)"],
    example: "毎日図書館で勉強した経験のおかげで、漢字がよく読めるようになりました。",
    reading: "まいにち としょかん で べんきょうした けいけん の おかげで、かんじ が よく よめる ようになりました。",
    meaning: "Berkat pengalaman belajar di perpustakaan setiap hari, saya jadi lancar membaca kanji.",
    vocabImport: {
      character: "経験",
      reading: "けいけん",
      meaning: "Pengalaman (dalam belajar/bekerja)",
    },
    drill: {
      question: "Siapakah yang dimaksud dengan 「運転手 (うんてんしゅ)」 (Basic Kanji Book Vol. 2)?",
      options: ["Sopir / pengemudi", "Pramugari", "Petugas tiket", "Penumpang"],
      correct: 0,
      explanation: "運転 (mengemudi) + 手 (orang yang ahli melakukan) = pengemudi / sopir.",
    },
  },
];
