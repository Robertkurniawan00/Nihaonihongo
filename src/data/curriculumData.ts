export type ProgramType = "JLPT" | "HSK";

export interface DailyTarget {
  phase: string;
  quota: string;
  focus: string;
}

export interface DailyBlock {
  id: string;
  time: string;
  title: string;
  category: "SRS" | "Grammar" | "Reading" | "Listening" | "Mock";
  durationHours: number;
  xp: number;
}

export interface Flashcard {
  id: number;
  program: ProgramType;
  level: string;
  character: string;
  reading: string;
  meaning: string;
  example: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReview: string;
  isCustom?: boolean;
}

export interface MockQuestion {
  id: string;
  program: ProgramType;
  level: string;
  q: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface BattleQuestion {
  id: string;
  program: ProgramType;
  level: string;
  character: string;
  reading: string;
  answer: string;
  options: string[];
}

export const DAILY_BLOCKS: DailyBlock[] = [
  {
    id: "srs",
    time: "06.00 - 08.00",
    title: "Review Anki (SRS) + Kartu Baru",
    category: "SRS",
    durationHours: 2.0,
    xp: 250,
  },
  {
    id: "grammar",
    time: "09.00 - 11.30",
    title: "Tata Bahasa (Bunpou / Grammar)",
    category: "Grammar",
    durationHours: 2.5,
    xp: 300,
  },
  {
    id: "reading",
    time: "13.00 - 15.30",
    title: "Membaca (Dokkai / Reading)",
    category: "Reading",
    durationHours: 2.5,
    xp: 300,
  },
  {
    id: "listening",
    time: "16.00 - 18.00",
    title: "Mendengar (Choukai / Shadowing)",
    category: "Listening",
    durationHours: 2.0,
    xp: 250,
  },
  {
    id: "mock",
    time: "20.00 - 21.00",
    title: "Mock Test Mini & Evaluasi",
    category: "Mock",
    durationHours: 1.0,
    xp: 150,
  },
];

export const FALLBACK_TARGETS: Record<string, DailyTarget> = {
  "JLPT-1": {
    phase: "Bulan 1 (JLPT N5)",
    quota: "4 Kanji | 30 Kosakata | 3 Bunpou / hari",
    focus: "Hari 1-3: Hiragana & Katakana. Hari 4-30: Genki I / Minna no Nihongo I + Anki.",
  },
  "JLPT-2": {
    phase: "Bulan 2 (JLPT N4)",
    quota: "7 Kanji | 35 Kosakata | 4 Bunpou / hari",
    focus: "Genki II / Minna no Nihongo II + Podcast Nihongo con Teppei 1 jam/hari.",
  },
  "JLPT-3": {
    phase: "Bulan 3 (JLPT N3)",
    quota: "12 Kanji | 70 Kosakata | 5 Bunpou / hari",
    focus: "Shin Kanzen Master N3 + baca NHK News Web Easy & anime tanpa sub Indo.",
  },
  "JLPT-4": {
    phase: "Bulan 4 (JLPT N2)",
    quota: "15 Kanji | 100 Kosakata | 6 Bunpou / hari",
    focus: "Shin Kanzen Master N2 + baca artikel berita asli & Choukai kecepatan normal.",
  },
  "JLPT-5": {
    phase: "Bulan 5 (JLPT N1)",
    quota: "35 Kanji | 130+ Kosakata | 8 Bunpou / hari",
    focus: "Shin Kanzen Master N1 + baca esai/koran & Try Out (Mogi Shiken) tiap 3 hari.",
  },
  "HSK-1": {
    phase: "Bulan 1 (HSK 1 & 2)",
    quota: "10 Kosakata + Pinyin & 4 Nada / hari",
    focus: "Minggu 1: Kuasai Pinyin & 4 Nada. Minggu 2-4: HSK Standard Course 1 & 2.",
  },
  "HSK-2": {
    phase: "Bulan 2 (HSK 3)",
    quota: "15 Kosakata baru (Total 600) / hari",
    focus: "HSK Standard Course 3. Stop baca Pinyin, paksa baca langsung Hanzi.",
  },
  "HSK-3": {
    phase: "Bulan 3 (HSK 4)",
    quota: "20 Kosakata baru (Total 1.200) / hari",
    focus: "HSK Standard Course 4. Latihan tulis kalimat & tonton drama sub Hanzi.",
  },
  "HSK-4": {
    phase: "Bulan 4 (HSK 5)",
    quota: "45 Kosakata baru (Total 2.500) / hari",
    focus: "HSK Standard Course 5. Hafal Chengyu (idiom), baca artikel & tulis esai.",
  },
  "HSK-5": {
    phase: "Bulan 5 (HSK 6 - Part 1)",
    quota: "85 Kosakata formal/sastra / hari",
    focus: "Materi HSK 6. Fokus Reading cepat & cari kesalahan gramatikal.",
  },
  "HSK-6": {
    phase: "Bulan 6 (HSK 6 - Part 2)",
    quota: "Review Total 5.000 Kosakata / hari",
    focus: "Latihan merangkum teks 1.000 karakter dalam 10 menit + drilling soal asli.",
  },
};

export function createInitialFlashcards(todayStr: string): Flashcard[] {
  return [
    {
      id: 1,
      program: "JLPT",
      level: "N5",
      character: "食べる",
      reading: "たべる (taberu)",
      meaning: "Makan",
      example: "朝ごはんを食べる (Sarapan pagi)",
      easeFactor: 2.5,
      intervalDays: 1,
      repetitions: 1,
      nextReview: todayStr,
    },
    {
      id: 2,
      program: "JLPT",
      level: "N5",
      character: "手紙",
      reading: "てがみ (tegami)",
      meaning: "Surat",
      example: "友達に手紙を書く (Menulis surat untuk teman)",
      easeFactor: 2.5,
      intervalDays: 3,
      repetitions: 1,
      nextReview: todayStr,
    },
    {
      id: 3,
      program: "JLPT",
      level: "N4",
      character: "勉強",
      reading: "べんきょう (benkyou)",
      meaning: "Belajar",
      example: "毎日日本語を勉強する (Belajar bahasa Jepang setiap hari)",
      easeFactor: 2.6,
      intervalDays: 4,
      repetitions: 2,
      nextReview: todayStr,
    },
    {
      id: 4,
      program: "JLPT",
      level: "N3",
      character: "約束",
      reading: "やくそく (yakusoku)",
      meaning: "Janji",
      example: "約束を守る (Menepati janji)",
      easeFactor: 2.4,
      intervalDays: 2,
      repetitions: 1,
      nextReview: todayStr,
    },
    {
      id: 5,
      program: "JLPT",
      level: "N2",
      character: "継続",
      reading: "けいぞく (keizoku)",
      meaning: "Kelanjutan / Kontinuitas",
      example: "継続は力なり (Konsistensi adalah kekuatan)",
      easeFactor: 2.5,
      intervalDays: 1,
      repetitions: 0,
      nextReview: todayStr,
    },
    {
      id: 6,
      program: "JLPT",
      level: "N1",
      character: "克服",
      reading: "こくふく (kokufuku)",
      meaning: "Mengatasi / Menaklukkan",
      example: "弱点を克服する (Mengatasi kelemahan)",
      easeFactor: 2.5,
      intervalDays: 1,
      repetitions: 0,
      nextReview: todayStr,
    },
    {
      id: 7,
      program: "HSK",
      level: "HSK1",
      character: "学习",
      reading: "xuéxí",
      meaning: "Belajar",
      example: "我每天学习汉语 (Saya belajar bahasa Mandarin setiap hari)",
      easeFactor: 2.5,
      intervalDays: 1,
      repetitions: 1,
      nextReview: todayStr,
    },
    {
      id: 8,
      program: "HSK",
      level: "HSK1",
      character: "吃饭",
      reading: "chīfàn",
      meaning: "Makan",
      example: "我们去吃饭吧 (Ayo kita pergi makan)",
      easeFactor: 2.6,
      intervalDays: 3,
      repetitions: 2,
      nextReview: todayStr,
    },
    {
      id: 9,
      program: "HSK",
      level: "HSK3",
      character: "认真",
      reading: "rènzhēn",
      meaning: "Serius / Tekun",
      example: "他工作很认真 (Dia bekerja sangat tekun)",
      easeFactor: 2.5,
      intervalDays: 2,
      repetitions: 1,
      nextReview: todayStr,
    },
    {
      id: 10,
      program: "HSK",
      level: "HSK4",
      character: "坚持",
      reading: "jiānchí",
      meaning: "Bertahan / Konsisten",
      example: "坚持就是胜利 (Konsistensi adalah kemenangan)",
      easeFactor: 2.7,
      intervalDays: 6,
      repetitions: 2,
      nextReview: todayStr,
    },
    {
      id: 11,
      program: "HSK",
      level: "HSK5",
      character: "效率",
      reading: "xiàolǜ",
      meaning: "Efisiensi",
      example: "提高学习效率 (Meningkatkan efisiensi belajar)",
      easeFactor: 2.5,
      intervalDays: 1,
      repetitions: 0,
      nextReview: todayStr,
    },
    {
      id: 12,
      program: "HSK",
      level: "HSK6",
      character: "克服",
      reading: "kèfú",
      meaning: "Mengatasi (kesulitan)",
      example: "克服一切困难 (Mengatasi segala kesulitan)",
      easeFactor: 2.5,
      intervalDays: 1,
      repetitions: 0,
      nextReview: todayStr,
    },
  ];
}

export const MOCK_QUESTIONS: MockQuestion[] = [
  // JLPT Questions
  {
    id: "jlpt-q1",
    program: "JLPT",
    level: "N5",
    q: "Pilih arti kata: 勉強 (べんきょう / benkyou)",
    options: ["Makan", "Belajar", "Surat", "Tidur"],
    correct: 1,
    explanation: "勉強 (べんきょう) berarti 'belajar'. 食べる adalah makan, dan 手紙 adalah surat.",
  },
  {
    id: "jlpt-q2",
    program: "JLPT",
    level: "N5",
    q: "Partikel yang tepat untuk melengkapi: 毎日日本語＿＿勉強します。",
    options: ["を (wo)", "に (ni)", "へ (he)", "で (de)"],
    correct: 0,
    explanation: "Partikel を (o/wo) menandai objek langsung dari kata kerja transitif 勉強します (belajar).",
  },
  {
    id: "jlpt-q3",
    program: "JLPT",
    level: "N4",
    q: "Apa arti kalimat: 友達に手紙を書きます。",
    options: [
      "Membaca surat dari teman",
      "Menulis surat untuk teman",
      "Mengirim paket ke kantor pos",
      "Bertemu teman di sekolah",
    ],
    correct: 1,
    explanation: "友達に (kepada teman) + 手紙を (surat) + 書きます (menulis) = Menulis surat untuk teman.",
  },
  {
    id: "jlpt-q4",
    program: "JLPT",
    level: "N3",
    q: "Pilih arti kata: 約束 (やくそく / yakusoku)",
    options: ["Aturan", "Janji", "Alasan", "Kesempatan"],
    correct: 1,
    explanation: "約束 (やくそく) berarti 'janji'. Contoh: 約束を守る (menepati janji).",
  },
  {
    id: "jlpt-q5",
    program: "JLPT",
    level: "N2",
    q: "Apa arti peribahasa populer: 継続は力なり (けいぞくはちからなり)?",
    options: [
      "Waktu adalah uang",
      "Konsistensi adalah kekuatan",
      "Kegagalan adalah awal kesuksesan",
      "Membaca membuka jendela dunia",
    ],
    correct: 1,
    explanation: "継続 (keizoku = kontinuitas/konsistensi) + 力 (chikara = kekuatan).",
  },
  {
    id: "jlpt-q6",
    program: "JLPT",
    level: "N1",
    q: "Pilih pola JLPT N1 yang tepat: 悪天候のため、計画の変更＿＿＿。",
    options: [
      "を余儀なくされた",
      "っこない",
      "てはいられない",
      "ておくべきだ",
    ],
    correct: 0,
    explanation: "〜を余儀なくされる (ragam formal N1) berarti 'terpaksa harus [melakukan perubahan] karena situasi tak terelakkan'.",
  },

  // HSK Questions
  {
    id: "hsk-q1",
    program: "HSK",
    level: "HSK1",
    q: "Pilih arti kata: 学习 (xuéxí)",
    options: ["Makan", "Belajar", "Tidur", "Minum"],
    correct: 1,
    explanation: "学习 (xuéxí) berarti 'belajar'. 吃饭 (chīfàn) berarti makan.",
  },
  {
    id: "hsk-q2",
    program: "HSK",
    level: "HSK1",
    q: "Pilih Pinyin yang benar untuk karakter 「吃饭」 (Makan):",
    options: ["xuéxí", "shǒuzhǐ", "chīfàn", "jiānchí"],
    correct: 2,
    explanation: "吃 (chī) + 饭 (fàn) dibaca chīfàn dan berarti makan.",
  },
  {
    id: "hsk-q3",
    program: "HSK",
    level: "HSK3",
    q: "Apa arti dari kata 认真 (rènzhēn)?",
    options: ["Malas", "Serius / Tekun", "Cepat", "Bingung"],
    correct: 1,
    explanation: "认真 (rènzhēn) berarti serius atau tekun, misalnya 他工作很认真.",
  },
  {
    id: "hsk-q4",
    program: "HSK",
    level: "HSK4",
    q: "Soal HSK 4: 他来这儿工作才三个月，就已经＿＿＿这里的气候了。",
    options: ["适应 (shìyìng)", "规定 (guīdìng)", "忘记 (wàngjì)", "结束 (jiéshù)"],
    correct: 0,
    explanation: "适应 (shìyìng) berarti 'beradaptasi / menyesuaikan diri' dengan iklim atau lingkungan baru.",
  },
  {
    id: "hsk-q5",
    program: "HSK",
    level: "HSK5",
    q: "Soal HSK 5: 网购既方便又便宜。＿＿＿，它也存在质量难以保证的问题。",
    options: ["另外 (lìngwài)", "然而 (rán'ér)", "因此 (yīncǐ)", "于是 (yúshì)"],
    correct: 1,
    explanation: "然而 (rán'ér = namun) menunjukkan hubungan kontras antara kemudahan dan masalah kualitas.",
  },
  {
    id: "hsk-q6",
    program: "HSK",
    level: "HSK6",
    q: "Soal HSK 6 (Deteksi Kesalahan 语病): Kalimat manakah yang SALAH struktur sebab-akibatnya?",
    options: [
      "经过大家的努力，我们终于按时完成了任务。",
      "为了避免错误发生，我们反复强调了安全问题。",
      "她的表演深深地感动了在场的每一个观众。",
      "由于连续干旱少雨，导致农作物严重减产。",
    ],
    correct: 3,
    explanation: "Campuran struktur '由于……，导致……' membuat kalimat kehilangan subjek utama (pakai salah satu: 由于……，农作物减产 atau 连续干旱导致……).",
  },
];

export const BATTLE_DRILL_POOL: BattleQuestion[] = [
  {
    id: "bd-1",
    program: "JLPT",
    level: "N5",
    character: "食べる",
    reading: "たべる (taberu)",
    answer: "Makan",
    options: ["Makan", "Minum", "Tidur"],
  },
  {
    id: "bd-2",
    program: "JLPT",
    level: "N5",
    character: "手紙",
    reading: "てがみ (tegami)",
    answer: "Surat",
    options: ["Tisu", "Surat", "Kertas"],
  },
  {
    id: "bd-3",
    program: "JLPT",
    level: "N4",
    character: "勉強",
    reading: "べんきょう (benkyou)",
    answer: "Belajar",
    options: ["Bekerja", "Berlari", "Belajar"],
  },
  {
    id: "bd-4",
    program: "JLPT",
    level: "N3",
    character: "約束",
    reading: "やくそく (yakusoku)",
    answer: "Janji",
    options: ["Janji", "Waktu", "Rencana"],
  },
  {
    id: "bd-5",
    program: "JLPT",
    level: "N2",
    character: "継続",
    reading: "けいぞく (keizoku)",
    answer: "Konsistensi",
    options: ["Konsistensi", "Berhenti", "Istirahat"],
  },
  {
    id: "bd-6",
    program: "HSK",
    level: "HSK1",
    character: "手纸",
    reading: "shǒuzhǐ",
    answer: "Tisu toilet",
    options: ["Surat", "Tisu toilet", "Buku"],
  },
  {
    id: "bd-7",
    program: "HSK",
    level: "HSK1",
    character: "学习",
    reading: "xuéxí",
    answer: "Belajar",
    options: ["Belajar", "Tidur", "Minum"],
  },
  {
    id: "bd-8",
    program: "HSK",
    level: "HSK1",
    character: "吃饭",
    reading: "chīfàn",
    answer: "Makan",
    options: ["Makan", "Masak", "Minum"],
  },
  {
    id: "bd-9",
    program: "HSK",
    level: "HSK3",
    character: "认真",
    reading: "rènzhēn",
    answer: "Tekun / Serius",
    options: ["Santai", "Tekun / Serius", "Terlambat"],
  },
  {
    id: "bd-10",
    program: "HSK",
    level: "HSK4",
    character: "坚持",
    reading: "jiānchí",
    answer: "Konsisten",
    options: ["Menyerah", "Konsisten", "Istirahat"],
  },
];
