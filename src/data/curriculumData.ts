export type ProgramType = "JLPT" | "HSK";

export interface DailyTarget {
  phase: string;
  phaseEn?: string;
  quota: string;
  quotaEn?: string;
  focus: string;
  focusEn?: string;
}

export interface DailyBlock {
  id: string;
  time: string;
  title: string;
  titleEn: string;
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
  meaningEn?: string;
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
  qEn: string;
  options: string[];
  optionsEn: string[];
  correct: number;
  explanation: string;
  explanationEn: string;
}

export interface BattleQuestion {
  id: string;
  program: ProgramType;
  level: string;
  character: string;
  reading: string;
  answer: string;
  answerEn: string;
  options: string[];
  optionsEn: string[];
}

export const DAILY_BLOCKS: DailyBlock[] = [
  {
    id: "srs",
    time: "06.00 - 08.00",
    title: "Review Anki (SRS) + Kartu Baru",
    titleEn: "Anki SRS Review + New Cards",
    category: "SRS",
    durationHours: 2.0,
    xp: 250,
  },
  {
    id: "grammar",
    time: "09.00 - 11.30",
    title: "Tata Bahasa (Bunpou / Grammar)",
    titleEn: "Grammar Study (Bunpou / Yufa)",
    category: "Grammar",
    durationHours: 2.5,
    xp: 300,
  },
  {
    id: "reading",
    time: "13.00 - 15.30",
    title: "Membaca (Dokkai / Reading)",
    titleEn: "Reading Comprehension (Dokkai / Yuedu)",
    category: "Reading",
    durationHours: 2.5,
    xp: 300,
  },
  {
    id: "listening",
    time: "16.00 - 18.00",
    title: "Mendengar (Choukai / Shadowing)",
    titleEn: "Listening & Shadowing (Choukai / Tingli)",
    category: "Listening",
    durationHours: 2.0,
    xp: 250,
  },
  {
    id: "mock",
    time: "20.00 - 21.00",
    title: "Mock Test Mini & Evaluasi",
    titleEn: "Mini Mock Test & Mistake Review",
    category: "Mock",
    durationHours: 1.0,
    xp: 150,
  },
];

export const FALLBACK_TARGETS: Record<string, DailyTarget> = {
  "JLPT-1": {
    phase: "Bulan 1 (JLPT N5)",
    phaseEn: "Month 1 (JLPT N5)",
    quota: "4 Kanji | 30 Kosakata | 3 Bunpou / hari",
    quotaEn: "4 Kanji | 30 Vocab | 3 Grammar / day",
    focus: "Hari 1-3: Hiragana & Katakana. Hari 4-30: Genki I / Minna no Nihongo I + Anki.",
    focusEn: "Days 1-3: Hiragana & Katakana. Days 4-30: Genki I / Minna no Nihongo I + SRS.",
  },
  "JLPT-2": {
    phase: "Bulan 2 (JLPT N4)",
    phaseEn: "Month 2 (JLPT N4)",
    quota: "7 Kanji | 35 Kosakata | 4 Bunpou / hari",
    quotaEn: "7 Kanji | 35 Vocab | 4 Grammar / day",
    focus: "Genki II / Minna no Nihongo II + Podcast Nihongo con Teppei 1 jam/hari.",
    focusEn: "Genki II / Minna no Nihongo II + Nihongo con Teppei podcast 1h/day.",
  },
  "JLPT-3": {
    phase: "Bulan 3 (JLPT N3)",
    phaseEn: "Month 3 (JLPT N3)",
    quota: "12 Kanji | 70 Kosakata | 5 Bunpou / hari",
    quotaEn: "12 Kanji | 70 Vocab | 5 Grammar / day",
    focus: "Shin Kanzen Master N3 + baca NHK News Web Easy & anime tanpa sub Indo.",
    focusEn: "Shin Kanzen Master N3 + NHK News Web Easy & raw Japanese listening.",
  },
  "JLPT-4": {
    phase: "Bulan 4 (JLPT N2)",
    phaseEn: "Month 4 (JLPT N2)",
    quota: "15 Kanji | 100 Kosakata | 6 Bunpou / hari",
    quotaEn: "15 Kanji | 100 Vocab | 6 Grammar / day",
    focus: "Shin Kanzen Master N2 + baca artikel berita asli & Choukai kecepatan normal.",
    focusEn: "Shin Kanzen Master N2 + native news articles & full-speed Choukai.",
  },
  "JLPT-5": {
    phase: "Bulan 5 (JLPT N1)",
    phaseEn: "Month 5 (JLPT N1)",
    quota: "35 Kanji | 130+ Kosakata | 8 Bunpou / hari",
    quotaEn: "35 Kanji | 130+ Vocab | 8 Grammar / day",
    focus: "Shin Kanzen Master N1 + baca esai/koran & Try Out (Mogi Shiken) tiap 3 hari.",
    focusEn: "Shin Kanzen Master N1 + essays/newspapers & full Mogi Shiken every 3 days.",
  },
  "HSK-1": {
    phase: "Bulan 1 (HSK 1 & 2)",
    phaseEn: "Month 1 (HSK 1 & 2)",
    quota: "10 Kosakata + Pinyin & 4 Nada / hari",
    quotaEn: "10 Vocab + Pinyin & 4 Tones / day",
    focus: "Minggu 1: Kuasai Pinyin & 4 Nada. Minggu 2-4: HSK Standard Course 1 & 2.",
    focusEn: "Week 1: Master Pinyin & 4 Tones. Weeks 2-4: HSK Standard Course 1 & 2.",
  },
  "HSK-2": {
    phase: "Bulan 2 (HSK 3)",
    phaseEn: "Month 2 (HSK 3)",
    quota: "15 Kosakata baru (Total 600) / hari",
    quotaEn: "15 new vocab (600 cumulative) / day",
    focus: "HSK Standard Course 3. Stop baca Pinyin, paksa baca langsung Hanzi.",
    focusEn: "HSK Standard Course 3. Turn off Pinyin aids and read Hanzi directly.",
  },
  "HSK-3": {
    phase: "Bulan 3 (HSK 4)",
    phaseEn: "Month 3 (HSK 4)",
    quota: "20 Kosakata baru (Total 1.200) / hari",
    quotaEn: "20 new vocab (1,200 cumulative) / day",
    focus: "HSK Standard Course 4. Latihan tulis kalimat & tonton drama sub Hanzi.",
    focusEn: "HSK Standard Course 4. Sentence composition drills & Hanzi-sub immersion.",
  },
  "HSK-4": {
    phase: "Bulan 4 (HSK 5)",
    phaseEn: "Month 4 (HSK 5)",
    quota: "45 Kosakata baru (Total 2.500) / hari",
    quotaEn: "45 new vocab (2,500 cumulative) / day",
    focus: "HSK Standard Course 5. Hafal Chengyu (idiom), baca artikel & tulis esai.",
    focusEn: "HSK Standard Course 5. Memorize Chengyu idioms, read articles & write essays.",
  },
  "HSK-5": {
    phase: "Bulan 5 (HSK 6 - Part 1)",
    phaseEn: "Month 5 (HSK 6 - Part 1)",
    quota: "85 Kosakata formal/sastra / hari",
    quotaEn: "85 formal/literary vocab / day",
    focus: "Materi HSK 6. Fokus Reading cepat & cari kesalahan gramatikal.",
    focusEn: "HSK 6 curriculum. Speed reading & 语病 (sentence error) detection.",
  },
  "HSK-6": {
    phase: "Bulan 6 (HSK 6 - Part 2)",
    phaseEn: "Month 6 (HSK 6 - Part 2)",
    quota: "Review Total 5.000 Kosakata / hari",
    quotaEn: "5,000-word cumulative review / day",
    focus: "Latihan merangkum teks 1.000 karakter dalam 10 menit + drilling soal asli.",
    focusEn: "1,000-character passage summary sprints (10 min) + past exam drills.",
  },
};

export function getLocalizedTarget(
  target: DailyTarget,
  lang: "id" | "en",
  program: ProgramType,
  month: number
): DailyTarget {
  const fallback = FALLBACK_TARGETS[`${program}-${month}`];
  if (lang === "en") {
    return {
      phase: fallback?.phaseEn || target.phaseEn || target.phase,
      quota: fallback?.quotaEn || target.quotaEn || target.quota,
      focus: fallback?.focusEn || target.focusEn || target.focus,
    };
  }
  return {
    phase: target.phase,
    quota: target.quota,
    focus: target.focus,
  };
}

export function createInitialFlashcards(todayStr: string): Flashcard[] {
  return [
    {
      id: 1,
      program: "JLPT",
      level: "N5",
      character: "食べる",
      reading: "たべる (taberu)",
      meaning: "Makan",
      meaningEn: "To eat",
      example: "朝ごはんを食べる (Sarapan pagi / Eat breakfast)",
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
      meaningEn: "Letter",
      example: "友達に手紙を書く (Menulis surat / Write a letter to a friend)",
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
      meaningEn: "To study",
      example: "毎日日本語を勉強する (Belajar / Study Japanese daily)",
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
      meaningEn: "Promise",
      example: "約束を守る (Menepati janji / Keep a promise)",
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
      meaningEn: "Continuity / Persistence",
      example: "継続は力なり (Konsistensi adalah kekuatan / Continuity is power)",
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
      meaningEn: "Overcome / Conquer",
      example: "弱点を克服する (Mengatasi kelemahan / Overcome weaknesses)",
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
      meaningEn: "To study",
      example: "我每天学习汉语 (Saya belajar / I study Chinese daily)",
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
      meaningEn: "To eat a meal",
      example: "我们去吃饭吧 (Ayo makan / Let's go eat)",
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
      meaningEn: "Earnest / Diligent",
      example: "他工作很认真 (Dia bekerja tekun / He works diligently)",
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
      meaningEn: "Persevere / Persist",
      example: "坚持就是胜利 (Konsistensi adalah kemenangan / Perseverance is victory)",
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
      meaningEn: "Efficiency",
      example: "提高学习效率 (Tingkatkan efisiensi belajar / Improve study efficiency)",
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
      meaningEn: "Overcome (hardships)",
      example: "克服一切困难 (Atasi segala kesulitan / Overcome all difficulties)",
      easeFactor: 2.5,
      intervalDays: 1,
      repetitions: 0,
      nextReview: todayStr,
    },
  ];
}

export const MOCK_QUESTIONS: MockQuestion[] = [
  // JLPT Questions (N5-N1, 10 items)
  {
    id: "jlpt-q1",
    program: "JLPT",
    level: "N5",
    q: "Pilih arti kata: 勉強 (べんきょう / benkyou)",
    qEn: "Choose the meaning of: 勉強 (べんきょう / benkyou)",
    options: ["Makan", "Belajar", "Surat", "Tidur"],
    optionsEn: ["To eat", "To study", "Letter", "To sleep"],
    correct: 1,
    explanation: "勉強 (べんきょう) berarti 'belajar'. 食べる adalah makan, dan 手紙 adalah surat.",
    explanationEn: "勉強 (べんきょう) means 'to study'. 食べる is eat, and 手紙 is letter.",
  },
  {
    id: "jlpt-q2",
    program: "JLPT",
    level: "N5",
    q: "Partikel yang tepat untuk melengkapi: 毎日日本語＿＿勉強します。",
    qEn: "Pick the right particle: 毎日日本語＿＿勉強します。",
    options: ["を (wo)", "に (ni)", "へ (he)", "で (de)"],
    optionsEn: ["を (wo)", "に (ni)", "へ (he)", "で (de)"],
    correct: 0,
    explanation: "Partikel を (o/wo) menandai objek langsung dari kata kerja transitif 勉強します (belajar).",
    explanationEn: "The particle を (o/wo) marks the direct object of the transitive verb 勉強します.",
  },
  {
    id: "jlpt-q3",
    program: "JLPT",
    level: "N4",
    q: "Apa arti kalimat: 友達に手紙を書きます。",
    qEn: "What does this sentence mean: 友達に手紙を書きます。",
    options: [
      "Membaca surat dari teman",
      "Menulis surat untuk teman",
      "Mengirim paket ke kantor pos",
      "Bertemu teman di sekolah",
    ],
    optionsEn: [
      "Reading a letter from a friend",
      "Writing a letter to a friend",
      "Sending a parcel to the post office",
      "Meeting a friend at school",
    ],
    correct: 1,
    explanation: "友達に (kepada teman) + 手紙を (surat) + 書きます (menulis) = Menulis surat untuk teman.",
    explanationEn: "友達に (to a friend) + 手紙を (letter) + 書きます (write) = Writing a letter to a friend.",
  },
  {
    id: "jlpt-q4",
    program: "JLPT",
    level: "N4",
    q: "Pilih bentuk penghormatan/pemberian yang tepat: 先生＿＿本をいただきました。",
    qEn: "Choose the natural particle for polite receiving: 先生＿＿本をいただきました。",
    options: ["から / に", "を", "へ", "で"],
    optionsEn: ["から / に", "を", "へ", "で"],
    correct: 0,
    explanation: "Dengan いただく (menerima secara rendah hati), sumber pemberi ditandai partikel から atau に.",
    explanationEn: "With the humble verb いただく (to receive), the giver is marked with から or に.",
  },
  {
    id: "jlpt-q5",
    program: "JLPT",
    level: "N3",
    q: "Pilih arti kata: 約束 (やくそく / yakusoku)",
    qEn: "Choose the meaning of: 約束 (やくそく / yakusoku)",
    options: ["Aturan", "Janji", "Alasan", "Kesempatan"],
    optionsEn: ["Rule", "Promise", "Reason", "Opportunity"],
    correct: 1,
    explanation: "約束 (やくそく) berarti 'janji'. Contoh: 約束を守る (menepati janji).",
    explanationEn: "約束 (やくそく) means 'promise'. Example: 約束を守る (keep a promise).",
  },
  {
    id: "jlpt-q6",
    program: "JLPT",
    level: "N3",
    q: "Lengkapi pola N3: 雨が降りそう＿＿＿、傘を持って出かけましょう。",
    qEn: "Complete the N3 pattern: 雨が降りそう＿＿＿、傘を持って出かけましょう。",
    options: ["だから", "ながら", "ばかり", "ために"],
    optionsEn: ["だから", "ながら", "ばかり", "ために"],
    correct: 0,
    explanation: "降りそうだ + から -> 降りそうだから menyatakan alasan 'karena kelihatannya akan turun hujan'.",
    explanationEn: "降りそうだ + から -> 降りそうだから expresses the reason 'because it looks like it will rain'.",
  },
  {
    id: "jlpt-q7",
    program: "JLPT",
    level: "N2",
    q: "Apa arti peribahasa populer: 継続は力なり (けいぞくはちからなり)?",
    qEn: "What does the proverb 継続は力なり mean?",
    options: [
      "Waktu adalah uang",
      "Konsistensi adalah kekuatan",
      "Kegagalan adalah awal kesuksesan",
      "Membaca membuka jendela dunia",
    ],
    optionsEn: [
      "Time is money",
      "Continuity is strength",
      "Failure is the mother of success",
      "Reading opens the world",
    ],
    correct: 1,
    explanation: "継続 (keizoku = kontinuitas/konsistensi) + 力 (chikara = kekuatan).",
    explanationEn: "継続 (continuity) + 力 (strength/power).",
  },
  {
    id: "jlpt-q8",
    program: "JLPT",
    level: "N2",
    q: "Pilih pola JLPT N2 yang tepat: 何度注意した＿＿＿、彼は同じミスを繰り返す。",
    qEn: "Pick the N2 grammar pattern: 何度注意した＿＿＿、彼は同じミスを繰り返す。",
    options: ["にもかかわらず", "おかげで", "ついでに", "うちに"],
    optionsEn: ["にもかかわらず", "おかげで", "ついでに", "うちに"],
    correct: 0,
    explanation: "〜にもかかわらず berarti 'meskipun / walaupun sudah [diingatkan berkali-kali]'.",
    explanationEn: "〜にもかかわらず means 'despite / even though [having been warned many times]'.",
  },
  {
    id: "jlpt-q9",
    program: "JLPT",
    level: "N1",
    q: "Pilih pola JLPT N1 yang tepat: 悪天候のため、計画の変更＿＿＿。",
    qEn: "Choose the N1 expression: 悪天候のため、計画の変更＿＿＿。",
    options: [
      "を余儀なくされた",
      "っこない",
      "てはいられない",
      "ておくべきだ",
    ],
    optionsEn: [
      "を余儀なくされた",
      "っこない",
      "てはいられない",
      "ておくべきだ",
    ],
    correct: 0,
    explanation: "〜を余儀なくされる (ragam formal N1) berarti 'terpaksa harus [melakukan perubahan] karena situasi tak terelakkan'.",
    explanationEn: "〜を余儀なくされる (formal N1) means 'was forced/compelled to change plans due to circumstances'.",
  },
  {
    id: "jlpt-q10",
    program: "JLPT",
    level: "N1",
    q: "Bacalah singkat (N1): 「効率化を追求するあまり、本来の目的を見失っては本末転倒である。」 Apa inti kalimatnya?",
    qEn: "Short reading (N1): 「効率化を追求するあまり、本来の目的を見失っては本末転倒である。」 What is the core message?",
    options: [
      "Efisiensi selalu lebih penting daripada tujuan awal",
      "Terlalu mengejar efisiensi hingga melupakan tujuan utama adalah hal yang terbalik (salah prioritas)",
      "Tujuan awal harus diganti setiap kali ada masalah efisiensi",
      "Efisiensi tidak pernah dibutuhkan dalam pekerjaan modern",
    ],
    optionsEn: [
      "Efficiency always overrides original goals",
      "Chasing efficiency to the point of losing the core goal puts the cart before the horse",
      "Original goals should change whenever efficiency drops",
      "Efficiency is unnecessary in modern workflows",
    ],
    correct: 1,
    explanation: "〜するあまり ('karena terlalu berlebihan') + 本末転倒 ('terbalik antara pokok dan cabang/salah prioritas').",
    explanationEn: "〜するあまり ('to an excessive degree') + 本末転倒 ('putting the cart before the horse').",
  },

  // HSK Questions (HSK 1-6, 10 items)
  {
    id: "hsk-q1",
    program: "HSK",
    level: "HSK1",
    q: "Pilih arti kata: 学习 (xuéxí)",
    qEn: "Choose the meaning of: 学习 (xuéxí)",
    options: ["Makan", "Belajar", "Tidur", "Minum"],
    optionsEn: ["To eat", "To study", "To sleep", "To drink"],
    correct: 1,
    explanation: "学习 (xuéxí) berarti 'belajar'. 吃饭 (chīfàn) berarti makan.",
    explanationEn: "学习 (xuéxí) means 'to study'. 吃饭 (chīfàn) means to eat.",
  },
  {
    id: "hsk-q2",
    program: "HSK",
    level: "HSK1",
    q: "Pilih Pinyin yang benar untuk karakter 「吃饭」 (Makan):",
    qEn: "Choose the correct Pinyin for 「吃饭」 (To eat):",
    options: ["xuéxí", "shǒuzhǐ", "chīfàn", "jiānchí"],
    optionsEn: ["xuéxí", "shǒuzhǐ", "chīfàn", "jiānchí"],
    correct: 2,
    explanation: "吃 (chī) + 饭 (fàn) dibaca chīfàn dan berarti makan.",
    explanationEn: "吃 (chī) + 饭 (fàn) reads chīfàn and means to eat.",
  },
  {
    id: "hsk-q3",
    program: "HSK",
    level: "HSK2",
    q: "Lengkapi kalimat HSK 2: 昨天他＿＿＿了两个小时的汉字。",
    qEn: "Complete the HSK 2 sentence: 昨天他＿＿＿了两个小时的汉字。",
    options: ["写 (xiě)", "喝 (hē)", "穿 (chuān)", "坐 (zuò)"],
    optionsEn: ["写 (xiě)", "喝 (hē)", "穿 (chuān)", "坐 (zuò)"],
    correct: 0,
    explanation: "写汉字 (xiě Hànzì) berarti 'menulis karakter Mandarin'.",
    explanationEn: "写汉字 (xiě Hànzì) means 'to write Chinese characters'.",
  },
  {
    id: "hsk-q4",
    program: "HSK",
    level: "HSK3",
    q: "Apa arti dari kata 认真 (rènzhēn)?",
    qEn: "What does 认真 (rènzhēn) mean?",
    options: ["Malas", "Serius / Tekun", "Cepat", "Bingung"],
    optionsEn: ["Lazy", "Earnest / Diligent", "Fast", "Confused"],
    correct: 1,
    explanation: "认真 (rènzhēn) berarti serius atau tekun, misalnya 他工作很认真.",
    explanationEn: "认真 (rènzhēn) means earnest or conscientious, e.g., 他工作很认真.",
  },
  {
    id: "hsk-q5",
    program: "HSK",
    level: "HSK3",
    q: "Pilih pelengkap struktur HSK 3 yang benar: 请把桌子上的书＿＿＿给我。",
    qEn: "Choose the right HSK 3 directional verb: 请把桌子上的书＿＿＿给我。",
    options: ["拿来 (nálái)", "去听 (qù tīng)", "睡觉 (shuìjiào)", "生病 (shēngbìng)"],
    optionsEn: ["拿来 (nálái)", "去听 (qù tīng)", "睡觉 (shuìjiào)", "生病 (shēngbìng)"],
    correct: 0,
    explanation: "Pola 把 + objek + 拿来 memberi arah 'bawakan [buku itu] kemari kepada saya'.",
    explanationEn: "The 把 + object + 拿来 pattern expresses 'bring [the book] over to me'.",
  },
  {
    id: "hsk-q6",
    program: "HSK",
    level: "HSK4",
    q: "Soal HSK 4: 他来这儿工作才三个月，就已经＿＿＿这里的气候了。",
    qEn: "HSK 4 fill-in-the-blank: 他来这儿工作才三个月，就已经＿＿＿这里的气候了。",
    options: ["适应 (shìyìng)", "规定 (guīdìng)", "忘记 (wàngjì)", "结束 (jiéshù)"],
    optionsEn: ["适应 (shìyìng)", "规定 (guīdìng)", "忘记 (wàngjì)", "结束 (jiéshù)"],
    correct: 0,
    explanation: "适应 (shìyìng) berarti 'beradaptasi / menyesuaikan diri' dengan iklim atau lingkungan baru.",
    explanationEn: "适应 (shìyìng) means 'to adapt / get used to' a climate or environment.",
  },
  {
    id: "hsk-q7",
    program: "HSK",
    level: "HSK4",
    q: "Pilih pasangan penghubung HSK 4 yang tepat: ＿＿＿遇到多大的困难，我们＿＿＿不能放弃。",
    qEn: "Pick the HSK 4 connector pair: ＿＿＿遇到多大的困难，我们＿＿＿不能放弃。",
    options: ["无论……都……", "因为……所以……", "虽然……但是……", "不但……而且……"],
    optionsEn: ["无论……都……", "因为……所以……", "虽然……但是……", "不但……而且……"],
    correct: 0,
    explanation: "无论……都…… berarti 'tidak peduli seberapa [besar kesulitannya], kita tetap [tidak boleh menyerah]'.",
    explanationEn: "无论……都…… means 'no matter how [big the difficulty], we must still [never give up]'.",
  },
  {
    id: "hsk-q8",
    program: "HSK",
    level: "HSK5",
    q: "Soal HSK 5: 网购既方便又便宜。＿＿＿，它也存在质量难以保证的问题。",
    qEn: "HSK 5 connector: 网购既方便又便宜。＿＿＿，它也存在质量难以保证的问题。",
    options: ["另外 (lìngwài)", "然而 (rán'ér)", "因此 (yīncǐ)", "于是 (yúshì)"],
    optionsEn: ["另外 (lìngwài)", "然而 (rán'ér)", "因此 (yīncǐ)", "于是 (yúshì)"],
    correct: 1,
    explanation: "然而 (rán'ér = namun) menunjukkan hubungan kontras antara kemudahan dan masalah kualitas.",
    explanationEn: "然而 (rán'ér = however) marks contrast between convenience and quality issues.",
  },
  {
    id: "hsk-q9",
    program: "HSK",
    level: "HSK5",
    q: "Soal HSK 5: 面对突发问题，大家需要保持＿＿＿，冷静分析原因。",
    qEn: "HSK 5 vocabulary: 面对突发问题，大家需要保持＿＿＿，冷静分析原因。",
    options: ["理性 (lǐxìng)", "后悔 (hòuhuǐ)", "嫉妒 (jídù)", "骄傲 (jiāo'ào)"],
    optionsEn: ["理性 (lǐxìng)", "后悔 (hòuhuǐ)", "嫉妒 (jídù)", "骄傲 (jiāo'ào)"],
    correct: 0,
    explanation: "保持理性 berarti 'tetap rasional/objektif' selaras dengan konteks '冷静分析原因' (menganalisis sebab dengan tenang).",
    explanationEn: "保持理性 ('stay rational') pairs directly with 冷静分析原因 ('calmly analyze the cause').",
  },
  {
    id: "hsk-q10",
    program: "HSK",
    level: "HSK6",
    q: "Soal HSK 6 (Deteksi Kesalahan 语病): Kalimat manakah yang SALAH struktur sebab-akibatnya?",
    qEn: "HSK 6 sentence-error check (语病): Which sentence has a flawed cause-effect structure?",
    options: [
      "经过大家的努力，我们终于按时完成了任务。",
      "为了避免错误发生，我们反复强调了安全问题。",
      "她的表演深深地感动了在场的每一个观众。",
      "由于连续干旱少雨，导致农作物严重减产。",
    ],
    optionsEn: [
      "经过大家的努力，我们终于按时完成了任务。",
      "为了避免错误发生，我们反复强调了安全问题。",
      "她的表演深深地感动了在场的每一个观众。",
      "由于连续干旱少雨，导致农作物严重减产。",
    ],
    correct: 3,
    explanation: "Campuran struktur '由于……，导致……' membuat kalimat kehilangan subjek utama (pakai salah satu: 由于……，农作物减产 atau 连续干旱导致……).",
    explanationEn: "Mixing '由于……，导致……' leaves the sentence subjectless (use either 由于……，农作物减产 or 连续干旱导致……).",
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
    answerEn: "To eat",
    options: ["Makan", "Minum", "Tidur"],
    optionsEn: ["To eat", "To drink", "To sleep"],
  },
  {
    id: "bd-2",
    program: "JLPT",
    level: "N5",
    character: "手紙",
    reading: "てがみ (tegami)",
    answer: "Surat",
    answerEn: "Letter",
    options: ["Tisu", "Surat", "Kertas"],
    optionsEn: ["Tissue", "Letter", "Paper"],
  },
  {
    id: "bd-3",
    program: "JLPT",
    level: "N4",
    character: "勉強",
    reading: "べんきょう (benkyou)",
    answer: "Belajar",
    answerEn: "Study",
    options: ["Bekerja", "Berlari", "Belajar"],
    optionsEn: ["Work", "Run", "Study"],
  },
  {
    id: "bd-4",
    program: "JLPT",
    level: "N3",
    character: "約束",
    reading: "やくそく (yakusoku)",
    answer: "Janji",
    answerEn: "Promise",
    options: ["Janji", "Waktu", "Rencana"],
    optionsEn: ["Promise", "Time", "Plan"],
  },
  {
    id: "bd-5",
    program: "JLPT",
    level: "N2",
    character: "継続",
    reading: "けいぞく (keizoku)",
    answer: "Konsistensi",
    answerEn: "Continuity",
    options: ["Konsistensi", "Berhenti", "Istirahat"],
    optionsEn: ["Continuity", "Stop", "Rest"],
  },
  {
    id: "bd-6",
    program: "HSK",
    level: "HSK1",
    character: "手纸",
    reading: "shǒuzhǐ",
    answer: "Tisu toilet",
    answerEn: "Toilet tissue",
    options: ["Surat", "Tisu toilet", "Buku"],
    optionsEn: ["Letter", "Toilet tissue", "Book"],
  },
  {
    id: "bd-7",
    program: "HSK",
    level: "HSK1",
    character: "学习",
    reading: "xuéxí",
    answer: "Belajar",
    answerEn: "To study",
    options: ["Belajar", "Tidur", "Minum"],
    optionsEn: ["To study", "To sleep", "To drink"],
  },
  {
    id: "bd-8",
    program: "HSK",
    level: "HSK1",
    character: "吃饭",
    reading: "chīfàn",
    answer: "Makan",
    answerEn: "To eat",
    options: ["Makan", "Masak", "Minum"],
    optionsEn: ["To eat", "To cook", "To drink"],
  },
  {
    id: "bd-9",
    program: "HSK",
    level: "HSK3",
    character: "认真",
    reading: "rènzhēn",
    answer: "Tekun / Serius",
    answerEn: "Diligent / Serious",
    options: ["Santai", "Tekun / Serius", "Terlambat"],
    optionsEn: ["Casual", "Diligent / Serious", "Late"],
  },
  {
    id: "bd-10",
    program: "HSK",
    level: "HSK4",
    character: "坚持",
    reading: "jiānchí",
    answer: "Konsisten",
    answerEn: "Persevere",
    options: ["Menyerah", "Konsisten", "Istirahat"],
    optionsEn: ["Give up", "Persevere", "Rest"],
  },
];
