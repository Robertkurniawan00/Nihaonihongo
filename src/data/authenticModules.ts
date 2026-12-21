import type { ProgramType } from "./curriculumData";

export interface KanaItem {
  kana: string;
  katakana: string;
  romaji: string;
  row: string;
}

export interface KanjiCoreItem {
  kanji: string;
  onyomi: string;
  kunyomi: string;
  meaning: string;
  example: string;
  category: "Angka" | "Waktu & Alam" | "Orang & Tempat" | "Kata Kerja & Sifat";
}

export interface ToneExample {
  syllable: string;
  tones: {
    tone: 1 | 2 | 3 | 4;
    pinyin: string;
    hanzi: string;
    meaning: string;
  }[];
}

export interface HskCoreWord {
  hanzi: string;
  pinyin: string;
  meaning: string;
  example: string;
  examplePinyin: string;
  exampleMeaning: string;
  category: "Kata Ganti & Orang" | "Kata Kerja" | "Benda & Makanan" | "Waktu & Tanya";
}

export interface GrammarModuleItem {
  id: string;
  program: ProgramType;
  level: string;
  pattern: string;
  structure: string;
  meaning: string;
  meaningEn?: string;
  example: string;
  reading: string;
  translation: string;
  drillQuestion: string;
  drillQuestionEn?: string;
  drillOptions: string[];
  drillOptionsEn?: string[];
  drillAnswer: number;
}

export interface ReadingPassageItem {
  id: string;
  program: ProgramType;
  level: string;
  title: string;
  passage: string;
  readingAid: string;
  translation: string;
  questions: {
    q: string;
    options: string[];
    correct: number;
    explanation: string;
  }[];
}

export interface OfficialResourceLink {
  name: string;
  program: ProgramType | "ALL";
  category: string;
  url: string;
  description: string;
}

export const KANA_CHART: KanaItem[] = [
  { kana: "あ", katakana: "ア", romaji: "a", row: "A" },
  { kana: "い", katakana: "イ", romaji: "i", row: "A" },
  { kana: "う", katakana: "ウ", romaji: "u", row: "A" },
  { kana: "え", katakana: "エ", romaji: "e", row: "A" },
  { kana: "お", katakana: "オ", romaji: "o", row: "A" },

  { kana: "か", katakana: "カ", romaji: "ka", row: "K" },
  { kana: "き", katakana: "キ", romaji: "ki", row: "K" },
  { kana: "く", katakana: "ク", romaji: "ku", row: "K" },
  { kana: "け", katakana: "ケ", romaji: "ke", row: "K" },
  { kana: "こ", katakana: "コ", romaji: "ko", row: "K" },

  { kana: "さ", katakana: "サ", romaji: "sa", row: "S" },
  { kana: "し", katakana: "シ", romaji: "shi", row: "S" },
  { kana: "す", katakana: "ス", romaji: "su", row: "S" },
  { kana: "せ", katakana: "セ", romaji: "se", row: "S" },
  { kana: "そ", katakana: "ソ", romaji: "so", row: "S" },

  { kana: "た", katakana: "タ", romaji: "ta", row: "T" },
  { kana: "ち", katakana: "チ", romaji: "chi", row: "T" },
  { kana: "つ", katakana: "ツ", romaji: "tsu", row: "T" },
  { kana: "て", katakana: "テ", romaji: "te", row: "T" },
  { kana: "と", katakana: "ト", romaji: "to", row: "T" },

  { kana: "な", katakana: "ナ", romaji: "na", row: "N" },
  { kana: "に", katakana: "ニ", romaji: "ni", row: "N" },
  { kana: "ぬ", katakana: "ヌ", romaji: "nu", row: "N" },
  { kana: "ね", katakana: "ネ", romaji: "ne", row: "N" },
  { kana: "の", katakana: "ノ", romaji: "no", row: "N" },

  { kana: "は", katakana: "ハ", romaji: "ha", row: "H" },
  { kana: "ひ", katakana: "ヒ", romaji: "hi", row: "H" },
  { kana: "ふ", katakana: "フ", romaji: "fu", row: "H" },
  { kana: "へ", katakana: "ヘ", romaji: "he", row: "H" },
  { kana: "ほ", katakana: "ホ", romaji: "ho", row: "H" },

  { kana: "ま", katakana: "マ", romaji: "ma", row: "M" },
  { kana: "み", katakana: "ミ", romaji: "mi", row: "M" },
  { kana: "む", katakana: "ム", romaji: "mu", row: "M" },
  { kana: "め", katakana: "メ", romaji: "me", row: "M" },
  { kana: "も", katakana: "モ", romaji: "mo", row: "M" },

  { kana: "や", katakana: "ヤ", romaji: "ya", row: "Y" },
  { kana: "ゆ", katakana: "ユ", romaji: "yu", row: "Y" },
  { kana: "よ", katakana: "ヨ", romaji: "yo", row: "Y" },

  { kana: "ら", katakana: "ラ", romaji: "ra", row: "R" },
  { kana: "り", katakana: "リ", romaji: "ri", row: "R" },
  { kana: "る", katakana: "ル", romaji: "ru", row: "R" },
  { kana: "れ", katakana: "レ", romaji: "re", row: "R" },
  { kana: "ろ", katakana: "ロ", romaji: "ro", row: "R" },

  { kana: "わ", katakana: "ワ", romaji: "wa", row: "W" },
  { kana: "を", katakana: "ヲ", romaji: "wo", row: "W" },
  { kana: "ん", katakana: "ン", romaji: "n", row: "W" },
];

export const JLPT_N5_KANJI_CORE: KanjiCoreItem[] = [
  { kanji: "一", onyomi: "イチ", kunyomi: "ひと(つ)", meaning: "Satu", example: "一日 (tsuitachi / ichinichi)", category: "Angka" },
  { kanji: "二", onyomi: "ニ", kunyomi: "ふた(つ)", meaning: "Dua", example: "二月 (nigatsu - Februari)", category: "Angka" },
  { kanji: "三", onyomi: "サン", kunyomi: "みっ(つ)", meaning: "Tiga", example: "三時 (sanji - Jam 3)", category: "Angka" },
  { kanji: "四", onyomi: "シ", kunyomi: "よん / よっ(つ)", meaning: "Empat", example: "四月 (shigatsu - April)", category: "Angka" },
  { kanji: "五", onyomi: "ゴ", kunyomi: "いつ(つ)", meaning: "Lima", example: "五分 (gofun - 5 menit)", category: "Angka" },
  { kanji: "百", onyomi: "ヒャク", kunyomi: "-", meaning: "Ratus", example: "三百円 (sanbyaku-en)", category: "Angka" },
  { kanji: "千", onyomi: "セン", kunyomi: "ち", meaning: "Ribu", example: "千円 (sen-en)", category: "Angka" },
  { kanji: "万", onyomi: "マン", kunyomi: "-", meaning: "Sepuluh ribu", example: "一万円 (ichiman-en)", category: "Angka" },

  { kanji: "日", onyomi: "ニチ / ジツ", kunyomi: "ひ / -か", meaning: "Hari / Matahari", example: "毎日 (mainichi - setiap hari)", category: "Waktu & Alam" },
  { kanji: "月", onyomi: "ゲツ / ガツ", kunyomi: "つき", meaning: "Bulan", example: "来月 (raigetsu - bulan depan)", category: "Waktu & Alam" },
  { kanji: "年", onyomi: "ネン", kunyomi: "とし", meaning: "Tahun", example: "今年 (kotoshi - tahun ini)", category: "Waktu & Alam" },
  { kanji: "時", onyomi: "ジ", kunyomi: "とき", meaning: "Jam / Waktu", example: "時間 (jikan - waktu)", category: "Waktu & Alam" },
  { kanji: "山", onyomi: "サン", kunyomi: "やま", meaning: "Gunung", example: "富士山 (Fujisan - Gn. Fuji)", category: "Waktu & Alam" },
  { kanji: "川", onyomi: "セン", kunyomi: "かわ", meaning: "Sungai", example: "川の水 (kawa no mizu)", category: "Waktu & Alam" },
  { kanji: "雨", onyomi: "ウ", kunyomi: "あめ", meaning: "Hujan", example: "雨が降る (ame ga furu)", category: "Waktu & Alam" },
  { kanji: "空", onyomi: "クウ", kunyomi: "そら / あ(く)", meaning: "Langit / Kosong", example: "空港 (kuukou - bandara)", category: "Waktu & Alam" },

  { kanji: "人", onyomi: "ジン / ニン", kunyomi: "ひと", meaning: "Orang", example: "日本人 (Nihonjin - orang Jepang)", category: "Orang & Tempat" },
  { kanji: "子", onyomi: "シ", kunyomi: "こ", meaning: "Anak", example: "子ども (kodomo - anak-anak)", category: "Orang & Tempat" },
  { kanji: "学", onyomi: "ガク", kunyomi: "まな(ぶ)", meaning: "Belajar", example: "学生 (gakusei - pelajar)", category: "Orang & Tempat" },
  { kanji: "校", onyomi: "コウ", kunyomi: "-", meaning: "Sekolah", example: "学校 (gakkou - sekolah)", category: "Orang & Tempat" },
  { kanji: "国", onyomi: "コク", kunyomi: "くに", meaning: "Negara", example: "外国 (gaikoku - luar negeri)", category: "Orang & Tempat" },
  { kanji: "駅", onyomi: "エキ", kunyomi: "-", meaning: "Stasiun", example: "東京駅 (Toukyou-eki)", category: "Orang & Tempat" },
  { kanji: "車", onyomi: "シャ", kunyomi: "くるま", meaning: "Mobil / Kendaraan", example: "電車 (densha - kereta)", category: "Orang & Tempat" },
  { kanji: "本", onyomi: "ホン", kunyomi: "もと", meaning: "Buku / Asal", example: "日本語 (Nihongo - bhs Jepang)", category: "Orang & Tempat" },

  { kanji: "行", onyomi: "コウ / ギョウ", kunyomi: "い(く)", meaning: "Pergi", example: "学校へ行く (pergi ke sekolah)", category: "Kata Kerja & Sifat" },
  { kanji: "来", onyomi: "ライ", kunyomi: "く(る)", meaning: "Datang", example: "来週 (raishuu - minggu depan)", category: "Kata Kerja & Sifat" },
  { kanji: "見", onyomi: "ケン", kunyomi: "み(る)", meaning: "Melihat", example: "映画を見る (menonton film)", category: "Kata Kerja & Sifat" },
  { kanji: "聞", onyomi: "ブン / モン", kunyomi: "き(く)", meaning: "Mendengar / Bertanya", example: "音楽を聞く (mendengar musik)", category: "Kata Kerja & Sifat" },
  { kanji: "読", onyomi: "ドク", kunyomi: "よ(む)", meaning: "Membaca", example: "本を読む (membaca buku)", category: "Kata Kerja & Sifat" },
  { kanji: "書", onyomi: "ショ", kunyomi: "か(く)", meaning: "Menulis", example: "手紙を書く (menulis surat)", category: "Kata Kerja & Sifat" },
  { kanji: "大", onyomi: "ダイ / タイ", kunyomi: "おお(きい)", meaning: "Besar", example: "大学 (daigaku - universitas)", category: "Kata Kerja & Sifat" },
  { kanji: "新", onyomi: "シン", kunyomi: "あたら(しい)", meaning: "Baru", example: "新聞 (shinbun - koran)", category: "Kata Kerja & Sifat" },
];

export const MANDARIN_TONE_GROUPS: ToneExample[] = [
  {
    syllable: "ma",
    tones: [
      { tone: 1, pinyin: "mā", hanzi: "妈", meaning: "Ibu (Nada 1: datar tinggi)" },
      { tone: 2, pinyin: "má", hanzi: "麻", meaning: "Rami / mati rasa (Nada 2: naik)" },
      { tone: 3, pinyin: "mǎ", hanzi: "马", meaning: "Kuda (Nada 3: turun-naik)" },
      { tone: 4, pinyin: "mà", hanzi: "骂", meaning: "Memarahi (Nada 4: turun tegas)" },
    ],
  },
  {
    syllable: "shi",
    tones: [
      { tone: 1, pinyin: "shī", hanzi: "诗", meaning: "Puisi (Nada 1)" },
      { tone: 2, pinyin: "shí", hanzi: "十", meaning: "Sepuluh (Nada 2)" },
      { tone: 3, pinyin: "shǐ", hanzi: "史", meaning: "Sejarah (Nada 3)" },
      { tone: 4, pinyin: "shì", hanzi: "是", meaning: "Adalah (Nada 4)" },
    ],
  },
  {
    syllable: "wen",
    tones: [
      { tone: 1, pinyin: "wēn", hanzi: "温", meaning: "Hangat (Nada 1)" },
      { tone: 2, pinyin: "wén", hanzi: "文", meaning: "Bahasa / tulisan (Nada 2)" },
      { tone: 3, pinyin: "wěn", hanzi: "吻", meaning: "Mencium (Nada 3)" },
      { tone: 4, pinyin: "wèn", hanzi: "问", meaning: "Bertanya (Nada 4)" },
    ],
  },
];

export const HSK1_CORE_WORDS: HskCoreWord[] = [
  { hanzi: "我", pinyin: "wǒ", meaning: "Saya", example: "我是学生。", examplePinyin: "Wǒ shì xuésheng.", exampleMeaning: "Saya adalah pelajar.", category: "Kata Ganti & Orang" },
  { hanzi: "你", pinyin: "nǐ", meaning: "Kamu", example: "你好吗？", examplePinyin: "Nǐ hǎo ma?", exampleMeaning: "Apa kabar?", category: "Kata Ganti & Orang" },
  { hanzi: "他 / 她", pinyin: "tā", meaning: "Dia (laki-laki / perempuan)", example: "他是我朋友。", examplePinyin: "Tā shì wǒ péngyou.", exampleMeaning: "Dia teman saya.", category: "Kata Ganti & Orang" },
  { hanzi: "朋友", pinyin: "péngyou", meaning: "Teman", example: "我们是好朋友。", examplePinyin: "Wǒmen shì hǎo péngyou.", exampleMeaning: "Kita teman baik.", category: "Kata Ganti & Orang" },
  { hanzi: "中国", pinyin: "Zhōngguó", meaning: "Tiongkok", example: "我去过中国。", examplePinyin: "Wǒ qù guò Zhōngguó.", exampleMeaning: "Saya pernah pergi ke Tiongkok.", category: "Kata Ganti & Orang" },

  { hanzi: "是", pinyin: "shì", meaning: "Adalah", example: "这是一个苹果。", examplePinyin: "Zhè shì yí gè píngguǒ.", exampleMeaning: "Ini adalah sebuah apel.", category: "Kata Kerja" },
  { hanzi: "有", pinyin: "yǒu", meaning: "Memiliki / Ada", example: "我有一只猫。", examplePinyin: "Wǒ yǒu yì zhī māo.", exampleMeaning: "Saya punya seekor kucing.", category: "Kata Kerja" },
  { hanzi: "吃", pinyin: "chī", meaning: "Makan", example: "我想吃米饭。", examplePinyin: "Wǒ xiǎng chī mǐfàn.", exampleMeaning: "Saya ingin makan nasi.", category: "Kata Kerja" },
  { hanzi: "喝", pinyin: "hē", meaning: "Minum", example: "你喝什么？", examplePinyin: "Nǐ hē shénme?", exampleMeaning: "Kamu minum apa?", category: "Kata Kerja" },
  { hanzi: "看", pinyin: "kàn", meaning: "Melihat / Membaca", example: "我喜欢看书。", examplePinyin: "Wǒ xǐhuan kàn shū.", exampleMeaning: "Saya suka membaca buku.", category: "Kata Kerja" },
  { hanzi: "听", pinyin: "tīng", meaning: "Mendengar", example: "听音乐很放松。", examplePinyin: "Tīng yīnyuè hěn fāngsōng.", exampleMeaning: "Mendengarkan musik sangat santai.", category: "Kata Kerja" },

  { hanzi: "水", pinyin: "shuǐ", meaning: "Air", example: "请给我一杯水。", examplePinyin: "Qǐng gěi wǒ yì bēi shuǐ.", exampleMeaning: "Tolong beri saya segelas air.", category: "Benda & Makanan" },
  { hanzi: "茶", pinyin: "chá", meaning: "Teh", example: "中国人喜欢喝茶。", examplePinyin: "Zhōngguó rén xǐhuan hē chá.", exampleMeaning: "Orang Tiongkok suka minum teh.", category: "Benda & Makanan" },
  { hanzi: "苹果", pinyin: "píngguǒ", meaning: "Apel", example: "苹果多少钱？", examplePinyin: "Píngguǒ duōshao qián?", exampleMeaning: "Berapa harga apel?", category: "Benda & Makanan" },
  { hanzi: "书", pinyin: "shū", meaning: "Buku", example: "这是一本好书。", examplePinyin: "Zhè shì yì běn hǎo shū.", exampleMeaning: "Ini sebuah buku yang bagus.", category: "Benda & Makanan" },
  { hanzi: "电脑", pinyin: "diànnǎo", meaning: "Komputer", example: "这台电脑很贵。", examplePinyin: "Zhè tái diànnǎo hěn guì.", exampleMeaning: "Komputer ini sangat mahal.", category: "Benda & Makanan" },

  { hanzi: "今天", pinyin: "jīntiān", meaning: "Hari ini", example: "今天星期几？", examplePinyin: "Jīntiān xīngqī jǐ?", exampleMeaning: "Hari ini hari apa?", category: "Waktu & Tanya" },
  { hanzi: "现在", pinyin: "xiànzài", meaning: "Sekarang", example: "现在几点？", examplePinyin: "Xiànzài jǐ diǎn?", exampleMeaning: "Jam berapa sekarang?", category: "Waktu & Tanya" },
  { hanzi: "什么", pinyin: "shénme", meaning: "Apa", example: "你在做什么？", examplePinyin: "Nǐ zài zuò shénme?", exampleMeaning: "Kamu sedang melakukan apa?", category: "Waktu & Tanya" },
  { hanzi: "多少", pinyin: "duōshao", meaning: "Berapa banyak / harga", example: "这个多少钱？", examplePinyin: "Zhège duōshao qián?", exampleMeaning: "Berapa harga ini?", category: "Waktu & Tanya" },
];

export const GRAMMAR_MODULES: GrammarModuleItem[] = [
  // JLPT N5 -> N1
  {
    id: "jlpt-g-n5-1",
    program: "JLPT",
    level: "N5",
    pattern: "〜たい (tai)",
    structure: "Kata Kerja (bentuk Masu, hapus ます) + たいです",
    meaning: "Ingin melakukan sesuatu",
    example: "日本へ行って、本物の寿司が食べたいです。",
    reading: "Nihon e itte, honmono no sushi ga tabetai desu.",
    translation: "Saya ingin pergi ke Jepang dan makan sushi asli.",
    drillQuestion: "Ubah 飲みます (minum) menjadi 'ingin minum': コーヒーを＿＿＿です。",
    drillOptions: ["飲みたい", "飲むたい", "飲んでたい", "飲またい"],
    drillAnswer: 0,
  },
  {
    id: "jlpt-g-n5-2",
    program: "JLPT",
    level: "N5",
    pattern: "〜ながら (nagara)",
    structure: "Kata Kerja 1 (stem ます) + ながら + Kata Kerja 2",
    meaning: "Melakukan dua hal secara bersamaan (sambil)",
    example: "音楽を聴きながら勉強します。",
    reading: "Ongaku o kikinagara benkyou shimasu.",
    translation: "Saya belajar sambil mendengarkan musik.",
    drillQuestion: "Lengkapi: ラジオを＿＿＿朝ごはんを食べます。",
    drillOptions: ["聞くながら", "聞きながら", "聞いてながら", "聞かないながら"],
    drillAnswer: 1,
  },
  {
    id: "jlpt-g-n4-1",
    program: "JLPT",
    level: "N4",
    pattern: "〜ようになる (you ni naru)",
    structure: "Kata Kerja (kamus / potensial) + ようになる",
    meaning: "Perubahan keadaan (menjadi bisa / mulai terbiasa)",
    example: "毎日練習して、漢字が読めるようになりました。",
    reading: "Mainichi renshuu shite, kanji ga yomeru you ni narimashita.",
    translation: "Karena berlatih setiap hari, saya akhirnya menjadi bisa membaca kanji.",
    drillQuestion: "Lengkapi: 日本語が少しずつ話せる＿＿＿。",
    drillOptions: ["ようになりました", "ことにしました", "ておきました", "ばかりです"],
    drillAnswer: 0,
  },
  {
    id: "jlpt-g-n4-2",
    program: "JLPT",
    level: "N4",
    pattern: "〜ておく (te oku)",
    structure: "Kata Kerja (bentuk て) + おく",
    meaning: "Melakukan sesuatu lebih dulu sebagai persiapan",
    example: "明日の会議の資料をコピーしておきます。",
    reading: "Ashita no kaigi no shiryou o kopii shite okimasu.",
    translation: "Saya akan memfotokopi materi rapat besok terlebih dahulu.",
    drillQuestion: "Lengkapi persiapan sebelum ujian: 単語を復習＿＿＿。",
    drillOptions: ["してしまいます", "しておきます", "してみます", "してきます"],
    drillAnswer: 1,
  },
  {
    id: "jlpt-g-n3-1",
    program: "JLPT",
    level: "N3",
    pattern: "〜おかげで / 〜せいで",
    structure: "Bentuk Biasa / Kata Benda + の + おかげで (positif) / せいで (negatif)",
    meaning: "Berkat... (hasil baik) / Gara-gara... (hasil buruk)",
    example: "渋滞したせいで、約束の時間に遅れてしまった。",
    reading: "Juutai shita sei de, yakusoku no jikan ni okurete shimatta.",
    translation: "Gara-gara macet, saya terlambat dari waktu janji.",
    drillQuestion: "Pilih penghubung untuk hasil positif: 先生の＿＿＿、N3に合格できました。",
    drillOptions: ["せいで", "おかげで", "たびに", "わりに"],
    drillAnswer: 1,
  },
  {
    id: "jlpt-g-n2-1",
    program: "JLPT",
    level: "N2",
    pattern: "〜わけではない (wake de wa nai)",
    structure: "Bentuk Biasa (Na-adj な / Noun の) + わけではない",
    meaning: "Bukan berarti bahwa... (negasi parsial)",
    example: "日本語が話せるからといって、日本文化に詳しいわけではない。",
    reading: "Nihongo ga hanaseru kara to itte, Nihon bunka ni kuwashii wake de wa nai.",
    translation: "Bukan berarti karena bisa berbahasa Jepang lalu paham budaya Jepang.",
    drillQuestion: "Lengkapi: 高いものが必ずしもいい＿＿＿。",
    drillOptions: ["わけではない", "っこない", "にすぎない", "ばかりだ"],
    drillAnswer: 0,
  },
  {
    id: "jlpt-g-n1-1",
    program: "JLPT",
    level: "N1",
    pattern: "〜を余儀なくされる (wo yoginaku sareru)",
    structure: "Kata Benda + を余儀なくされる",
    meaning: "Terpaksa harus... (karena keadaan tak terelakkan)",
    example: "悪天候のため、登山隊は計画の変更を余儀なくされた。",
    reading: "Akutenkou no tame, tozantai wa keikaku no henkou o yoginaku sareta.",
    translation: "Karena cuaca buruk, tim pendaki terpaksa mengubah rencana.",
    drillQuestion: "Pilih pola resmi untuk 'terpaksa ditutup': 台風でイベントは中止＿＿＿。",
    drillOptions: ["を余儀なくされた", "ずにはいられなかった", "べくして起きた", "に足る"],
    drillAnswer: 0,
  },

  // HSK 1 -> 6
  {
    id: "hsk-g-1-1",
    program: "HSK",
    level: "HSK1",
    pattern: "Subject + 在 + Lokasi",
    structure: "Subjek + 在 (zài) + Tempat",
    meaning: "Menunjukkan keberadaan di suatu tempat",
    example: "书在桌子上。",
    reading: "Shū zài zhuōzi shàng.",
    translation: "Buku itu ada di atas meja.",
    drillQuestion: "Terjemahkan 'Saya ada di sekolah': 我＿＿＿学校。",
    drillOptions: ["在", "是", "有", "的"],
    drillAnswer: 0,
  },
  {
    id: "hsk-g-2-1",
    program: "HSK",
    level: "HSK2",
    pattern: "A + 比 + B + Kata Sifat",
    structure: "A + 比 (bǐ) + B + Adjektiva",
    meaning: "Perbandingan ('A lebih ... daripada B')",
    example: "今天比昨天热。",
    reading: "Jīntiān bǐ zuótiān rè.",
    translation: "Hari ini lebih panas daripada kemarin.",
    drillQuestion: "Lengkapi kalimat perbandingan: 哥哥＿＿＿弟弟高。",
    drillOptions: ["比", "和", "跟", "在"],
    drillAnswer: 0,
  },
  {
    id: "hsk-g-3-1",
    program: "HSK",
    level: "HSK3",
    pattern: "Kalimat 把 (把字句)",
    structure: "Subjek + 把 (bǎ) + Objek + Kata Kerja + Pelengkap Hasil",
    meaning: "Menekankan perlakuan/perubahan yang dilakukan terhadap objek",
    example: "请把门打开。",
    reading: "Qǐng bǎ mén dǎ kāi.",
    translation: "Tolong buka pintunya.",
    drillQuestion: "Lengkapi 'Tolong habiskan kopinya': 请＿＿＿咖啡喝完。",
    drillOptions: ["把", "被", "给", "对"],
    drillAnswer: 0,
  },
  {
    id: "hsk-g-4-1",
    program: "HSK",
    level: "HSK4",
    pattern: "不但……而且……",
    structure: "不但 (búdàn) + Klausa 1, 而且 (érqiě) + Klausa 2",
    meaning: "Tidak hanya..., tetapi juga...",
    example: "他不但会说汉语，而且说得很流利。",
    reading: "Tā búdàn huì shuō Hànyǔ, érqiě shuō de hěn liúlì.",
    translation: "Dia tidak hanya bisa berbahasa Mandarin, tetapi juga fasih.",
    drillQuestion: "Lengkapi pasangan kata hubung: 这家饭店＿＿＿菜好吃，而且很便宜。",
    drillOptions: ["不但", "虽然", "如果", "因为"],
    drillAnswer: 0,
  },
  {
    id: "hsk-g-5-1",
    program: "HSK",
    level: "HSK5",
    pattern: "与其……不如……",
    structure: "与其 (yǔqí) + Pilihan A, 不如 (bùrú) + Pilihan B",
    meaning: "Daripada A, lebih baik B",
    example: "与其在这里空想，不如马上行动起来。",
    reading: "Yǔqí zài zhèlǐ kōngxiǎng, bùrú mǎshàng xíngdòng qǐ lái.",
    translation: "Daripada melamun di sini, lebih baik segera bertindak.",
    drillQuestion: "Lengkapi: 与其抱怨，＿＿＿想办法解决问题。",
    drillOptions: ["不如", "而且", "甚至", "并非"],
    drillAnswer: 0,
  },
  {
    id: "hsk-g-6-1",
    program: "HSK",
    level: "HSK6",
    pattern: "Chengyu: 循序渐进 & 半途而废",
    structure: "Idiom 4 karakter sebagai predikat / keterangan",
    meaning: "循序渐进 (maju bertahap) vs 半途而废 (menyerah di tengah jalan)",
    example: "学习外语需要循序渐进，绝不能半途而废。",
    reading: "Xuéxí wàiyǔ xūyào xúnxù jiànjìn, jué bù néng bàntú ér fèi.",
    translation: "Belajar bahasa asing butuh kemajuan bertahap dan tidak boleh menyerah di tengah jalan.",
    drillQuestion: "Chengyu yang berarti 'sekali dayung dua pulau terlampaui' (one move, two gains) adalah:",
    drillOptions: ["一举两得", "半途而废", "千方百计", "深入浅出"],
    drillAnswer: 0,
  },
];

export const READING_PASSAGES: ReadingPassageItem[] = [
  {
    id: "jlpt-read-n5",
    program: "JLPT",
    level: "N5",
    title: "Jadwal Yuki Hari Ini (ゆきさんの予定)",
    passage:
      "きょう、ゆきさんは学校のあと、三時に図書館へ行く予定でした。でも、朝、先生から「三時から教室でいっしょにテストの勉強をしましょう」とメールが来ました。図書館は七時まで開いています。ゆきさんは先に先生と勉強して、五時に図書館へ本を返しに行きます。",
    readingAid:
      "Kyou, Yuki-san wa gakkou no ato, sanji ni toshokan e iku yotei deshita. Demo, asa, sensei kara 'Sanji kara kyoushitsu de issho ni tesuto no benkyou o shimashou' to meeru ga kimashita. Toshokan wa shichiji made aite imasu. Yuki-san wa saki ni sensei to benkyou shite, goji ni toshokan e hon o kaeshi ni ikimasu.",
    translation:
      "Hari ini, setelah pulang sekolah, Yuki berencana pergi ke perpustakaan pukul 3. Namun pagi hari ia menerima email dari guru: 'Mari belajar bersama untuk ujian di kelas mulai pukul 3.' Perpustakaan buka sampai pukul 7. Yuki belajar dengan guru terlebih dahulu, lalu pergi mengembalikan buku ke perpustakaan pukul 5.",
    questions: [
      {
        q: "ゆきさんは、なぜ五時に図書館へ行きますか？",
        options: [
          "三時から図書館で先生と勉強するから",
          "図書館が五時に開くから",
          "返す本を学校に忘れたから",
          "先生と勉強したあとで、本を返しに行くから",
        ],
        correct: 3,
        explanation:
          "Ia belajar bersama guru di kelas mulai pukul 3 terlebih dahulu, lalu pergi ke perpustakaan pukul 5 untuk mengembalikan buku.",
      },
    ],
  },
  {
    id: "jlpt-read-n4",
    program: "JLPT",
    level: "N4",
    title: "Pesan Hanami dari Kobayashi (お花見のメール)",
    passage:
      "田中さんへ\n日曜日のお花見、楽しみですね。去年はこうえんの入り口で会いましたが、今年はさくらの木の下で会いましょう。入り口から右に行くと、大きなさくらの木があります。会う時間は去年と同じ十一時です。お昼ごはんは、ほかの友だちが来てから、十二時ごろにみんなで食べましょう。\nコバヤシ",
    readingAid:
      "Tanaka-san e. Nichiyoubi no ohanami, tanoshimi desu ne. Kyonen wa kouen no iriguchi de aimashita ga, kotoshi wa sakura no ki no shita de aimashou. Iriguchi kara migi ni iku to, ookina sakura no ki ga arimasu. Au jikan wa kyonen to onaji juuichiji desu. Ohirugohan wa, hoka no tomodachi ga kite kara, juuniji goro ni minna de tabemashou. Kobayashi.",
    translation:
      "Untuk Tanaka. Acara melihat bunga sakura hari Minggu nanti menyenangkan ya. Tahun lalu kita bertemu di pintu masuk taman, tapi tahun ini mari bertemu di bawah pohon sakura. Dari pintu masuk belok kanan, ada pohon sakura besar. Jam bertemu sama seperti tahun lalu yaitu pukul 11. Makan siang bersama sekitar pukul 12 setelah teman-teman lain datang. — Kobayashi",
    questions: [
      {
        q: "今年は、どこで何時に会いますか？",
        options: [
          "十一時にこうえんの入り口で会います。",
          "十二時ごろにこうえんの入り口で会います。",
          "十二時ごろにさくらの木の下で会います。",
          "十一時にさくらの木の下で会います。",
        ],
        correct: 3,
        explanation:
          "Tahun ini bertemu di bawah pohon sakura (さくらの木の下) pada pukul 11 (十一時); pukul 12 adalah waktu makan siang.",
      },
    ],
  },
  {
    id: "hsk-read-1",
    program: "HSK",
    level: "HSK1",
    title: "Hari Sabtu Xiaomei (小美的星期六)",
    passage:
      "我叫小美。我是学生。今天是星期六，我不去学校。早上我在家看书。妈妈做饭，我们吃米饭。",
    readingAid:
      "Wǒ jiào Xiǎo Měi. Wǒ shì xuésheng. Jīntiān shì xīngqīliù, wǒ bú qù xuéxiào. Zǎoshang wǒ zài jiā kàn shū. Māma zuò fàn, wǒmen chī mǐfàn.",
    translation:
      "Nama saya Xiaomei. Saya pelajar. Hari ini hari Sabtu, saya tidak pergi ke sekolah. Pagi hari saya membaca buku di rumah. Ibu memasak, kami makan nasi.",
    questions: [
      {
        q: "今天星期几？ (Hari apa hari ini?)",
        options: ["星期五 (Jumat)", "星期六 (Sabtu)", "星期日 (Minggu)"],
        correct: 1,
        explanation: "Teks secara jelas menyebutkan: 今天是星期六 (Hari ini hari Sabtu).",
      },
      {
        q: "小美早上在家做什么？ (Apa yang dilakukan Xiaomei di rumah pagi hari?)",
        options: ["看书 (Membaca buku)", "做饭 (Memasak)", "去学校 (Pergi ke sekolah)"],
        correct: 0,
        explanation: "Teks menyebut 早上我在家看书 (Pagi hari saya membaca buku di rumah).",
      },
    ],
  },
  {
    id: "hsk-read-3",
    program: "HSK",
    level: "HSK3",
    title: "Perjalanan Dinas ke Beijing (去北京开会)",
    passage:
      "张先生明天要坐飞机去北京开会。他今天晚上必须收拾行李，还要早点睡觉。因为飞机起飞得很早，他早上五点钟就得起床。虽然他觉得有点累，但是这次会议非常重要，所以他觉得很高兴。",
    readingAid:
      "Zhāng xiānsheng míngtiān yào zuò fēijī qù Běijīng kāihuì. Tā jīntiān wǎnshang bìxū shōushi xínglǐ, hái yào zǎodiǎn shuìjiào. Yīnwei fēijī qǐfēi de hěn zǎo, tā zǎoshang wǔ diǎn zhōng jiù děi qǐchuáng. Suīrán tā juéde yǒudiǎn lèi, dànshì zhè cì huìyì fēicháng zhòngyào, suǒyǐ tā juéde hěn gāoxìng.",
    translation:
      "Tuan Zhang besok akan naik pesawat ke Beijing untuk menghadiri rapat. Malam ini ia harus mengemasi koper dan tidur lebih awal. Karena pesawat berangkat sangat pagi, ia harus bangun pukul 5 pagi. Walaupun merasa agak lelah, rapat kali ini sangat penting sehingga ia merasa sangat senang.",
    questions: [
      {
        q: "张先生明天几点起床？ (Jam berapa Tuan Zhang bangun besok?)",
        options: ["早上五点 (05.00 pagi)", "早上六点 (06.00 pagi)", "晚上五点 (17.00 sore)"],
        correct: 0,
        explanation: "Teks menyebut 他早上五点钟就得起床 (Ia harus bangun pukul 5 pagi).",
      },
      {
        q: "虽然有点累，为什么张先生还很高兴？",
        options: [
          "因为他喜欢坐飞机",
          "因为他明天不用上班",
          "因为这次会议非常重要",
        ],
        correct: 2,
        explanation: "Kalimat terakhir menyatakan 因为这次会议非常重要，所以他觉得很高兴.",
      },
    ],
  },
  {
    id: "jlpt-read-n3",
    program: "JLPT",
    level: "N3",
    title: "Kebiasaan Membaca & Perpustakaan (読書と図書館)",
    passage:
      "最近、スマートフォンでニュースや本を読む人が増えている。確かに、電車の中でも手軽に読めるし、何冊も持ち歩く必要がないという利点がある。しかし、紙の本には、ページをめくりながら内容を整理しやすいという良さもある。そのため、目的に応じて両方を使い分ける人が増えているようだ。",
    readingAid:
      "Saikin, sumaatofon de nyuusu ya hon o yomu hito ga fuete iru. Tashika ni, densha no naka demo tegaru ni yomeru shi, nansatsu mo mochiaruku hitsuyou ga nai to iu riten ga aru. Shikashi, kami no hon ni wa, peeji o mekurinagara naiyou o seiri shiyasui to iu yosa mo aru. Sono tame, mokuteki ni oujite ryouhou o tsukaiwakeru hito ga fuete iru you da.",
    translation:
      "Akhir-akhir ini, orang yang membaca berita dan buku lewat smartphone semakin bertambah. Memang ada kelebihannya seperti mudah dibaca di kereta dan tidak perlu membawa banyak buku. Namun, buku kertas juga memiliki keunggulan yaitu mudah merapikan pemahaman isi sambil membalik halaman. Oleh karena itu, tampaknya makin banyak orang membedakan pemakaian keduanya sesuai tujuan.",
    questions: [
      {
        q: "筆者が述べている「紙の本の良さ」は何ですか？",
        options: [
          "何冊も持ち歩く必要がないこと",
          "電車の中でもスマートフォンより軽いこと",
          "ページをめくりながら内容を整理しやすいこと",
          "ニュースをすぐ読めること",
        ],
        correct: 2,
        explanation:
          "Kalimat ketiga menyebutkan: 紙の本には、ページをめくりながら内容を整理しやすいという良さもある.",
      },
    ],
  },
  {
    id: "hsk-read-5",
    program: "HSK",
    level: "HSK5",
    title: "Belanja Online & Kualitas (网络购物的思考)",
    passage:
      "很多人都喜欢在网上买东西，因为觉得既方便又便宜。然而，网络购物也存在一些问题，比如实物与图片不符、质量难以保证等。因此，网购时还是要多看评价，理性消费。",
    readingAid:
      "Hěn duō rén dōu xǐhuan zài wǎngshàng mǎi dōngxi, yīnwèi juéde jì fāngbiàn yòu piányi. Rán'ér, wǎngluò gòuwù yě cúnzài yīxiē wèntí, bǐrú shíwù yǔ túpiàn bù fú, zhìliàng nányǐ bǎozhèng děng. Yīncǐ, wǎnggòu shí háishi yào duō kàn píngjià, lǐxìng xiāofèi.",
    translation:
      "Banyak orang suka berbelanja secara online karena merasa praktis sekaligus murah. Namun, belanja online juga memiliki sejumlah masalah, seperti barang asli tidak sesuai gambar dan kualitas sulit dijamin. Oleh karena itu, saat berbelanja online tetap harus banyak membaca ulasan dan berbelanja secara rasional.",
    questions: [
      {
        q: "为什么网购时还要多看评价？",
        options: [
          "因为网上买东西太贵了",
          "因为实物与图片可能不符，质量难以保证",
          "因为网上买东西不方便",
        ],
        correct: 1,
        explanation:
          "Paragraf menjelaskan masalah belanja online: 实物与图片不符、质量难以保证等.",
      },
    ],
  },
  {
    id: "jlpt-read-n2",
    program: "JLPT",
    level: "N2",
    title: "Kerja Jarak Jauh & Komunikasi Tim (テレワークと連携)",
    passage:
      "在宅勤務が普及したことで、通勤時間の削減や育児との両立など多くの利点が生まれた。一方で、雑談の機会が減り、若手社員が些細な疑問を相談しにくくなる課題も指摘されている。そのため、業務の進捗共有だけでなく、意識的に短いオンライン面談を設ける企業が増えている。",
    readingAid:
      "Zaitaku kinmu ga fukyuu shita koto de, tsuukin jikan no sakugen ya ikuji to no ryouritsu nado ooku no riten ga umareta. Ippou de, zatsudan no kikai ga heri, wakate shain ga sasai na gimon o soudan shinikuku naru kadai mo shiteki sarete iru. Sono tame, gyoumu no shinchoku kyouyuu dake de naku, ishikiteki ni mijikai onrain mendan o moukeru kigyou ga fuete iru.",
    translation:
      "Meluasnya kerja dari rumah menghadirkan banyak keuntungan seperti berkurangnya waktu komuter dan keseimbangan dengan pengasuhan anak. Di sisi lain, berkurangnya obrolan santai membuat karyawan muda segan menanyakan keraguan kecil. Karena itu, makin banyak perusahaan sengaja menjadwalkan sesi bincang daring singkat selain laporan progres kerja.",
    questions: [
      {
        q: "なぜ短いオンライン面談を設ける企業が増えていますか？",
        options: [
          "通勤時間をさらに増やすため",
          "若手社員がちょっとした疑問を相談しやすい環境を補うため",
          "対面会議を完全に禁止するため",
          "雑談を一切なくして作業効率だけを上げるため",
        ],
        correct: 1,
        explanation:
          "Kalimat kedua dan ketiga menjelaskan bahwa kurangnya kesempatan mengobrol santai membuat staf muda sulit berkonsultasi tentang hal kecil, sehingga perusahaan menambah sesi daring singkat.",
      },
    ],
  },
  {
    id: "jlpt-read-n1",
    program: "JLPT",
    level: "N1",
    title: "Paradoks Kemudahan Teknologi (利便性の逆説)",
    passage:
      "技術の進歩は我々の生活から「待つ時間」や「試行錯誤の手間」を劇的に減らしてきた。しかし、あらゆる答えが瞬時に得られる環境では、あえて遠回りをして自分で考え抜く知的な忍耐力が育ちにくいという逆説も潜んでいる。効率化の恩恵を受けつつも、思考の余白を意図的に残す姿勢が問われている。",
    readingAid:
      "Gijutsu no shinpo wa wareware no seikatsu kara 'matsu jikan' ya 'shikousakugo no tema' o gekiteki ni herashite kita. Shikashi, arayuru kotae ga shunji ni erareru kankyou de wa, aete toomawari o shite jibun de kangaenuku chiteki na nintairyoku ga sodachinikui to iu gyakusetsu mo hisonde iru. Kouritsuka no onkei o uketsutsu mo, shikou no yohaku o itoteki ni nokosu shisei ga towarete iru.",
    translation:
      "Kemajuan teknologi mengurangi drastis waktu tunggu dan kerepotan uji coba dalam hidup kita. Namun di balik lingkungan serba instan, tersembunyi paradoks bahwa daya tahan berpikir mendalam melalui jalan memutar justru sulit tumbuh. Sembari menikmati efisiensi, kita dituntut sengaja menyisakan ruang jeda untuk berpikir.",
    questions: [
      {
        q: "筆者が指摘している「技術進歩の逆説」とは何ですか？",
        options: [
          "答えがすぐ得られる便利さが、かえって粘り強く考え抜く力を弱めうること",
          "技術の進歩によって計算速度が遅くなったこと",
          "効率化された社会では手作業が法的に禁止されること",
          "試行錯誤をすればするほど必ず失敗すること",
        ],
        correct: 0,
        explanation:
          "Kalimat kedua secara eksplisit menyatakan bahwa lingkungan di mana segala jawaban langsung tersedia membuat daya tahan berpikir mandiri sulit berkembang.",
      },
    ],
  },
  {
    id: "hsk-read-2",
    program: "HSK",
    level: "HSK2",
    title: "Berolahraga di Taman Pagi (早上去公园锻炼)",
    passage:
      "我爷爷今年七十岁了，身体非常好。每天早上六点，他都去家旁边的公园散步，有时候还和朋友一起打太极拳。回家以后，他喝一杯热茶，然后看早报。爷爷说：“每天运动让心情越来越好。”",
    readingAid:
      "Wǒ yéye jīnnián qīshí suì le, shēntǐ fēicháng hǎo. Měitiān zǎoshang liù diǎn, tā dōu qù jiā pángbiān de gōngyuán sànbù, yǒu shíhou hái hé péngyou yìqǐ dǎ tàijíquán. Huí jiā yǐhòu, tā hē yì bēi rè chá, ránhòu kàn zǎobào. Yéye shuō: 'Měitiān yùndòng ràng xīnqíng yuè lái yuè hǎo.'",
    translation:
      "Kakek saya tahun ini berusia 70 tahun dan tubuhnya sangat sehat. Setiap pagi pukul 6, beliau selalu berjalan kaki ke taman di sebelah rumah, dan terkadang berlatih Tai Chi bersama teman-teman. Sepulang ke rumah, beliau minum secangkir teh hangat lalu membaca koran pagi. Kakek berkata: 'Berolahraga setiap hari membuat suasana hati semakin baik.'",
    questions: [
      {
        q: "爷爷每天早上六点去哪里？ (Ke mana kakek pergi setiap jam 6 pagi?)",
        options: ["去医院", "去公园散步", "去公司上班"],
        correct: 1,
        explanation: "Teks menyebut 每天早上六点，他都去家旁边的公园散步.",
      },
    ],
  },
  {
    id: "hsk-read-4",
    program: "HSK",
    level: "HSK4",
    title: "Mengatur Jadwal & Prioritas Kerja (学会安排时间)",
    passage:
      "工作一忙起来，很多人就容易觉得紧张，甚至不知道先做哪件事才好。其实，只要每天早上花十分钟列一张清单，把最重要、最紧急的任务排在前面，效率就会明显提高。无论任务有多少，一步一步认真完成，就不会轻易出错。",
    readingAid:
      "Gōngzuò yì máng qǐlái, hěn duō rén jiù róngyì juéde jǐnzhāng, shènzhì bù zhīdào xiān zuò nǎ jiàn shì cái hǎo. Qíshí, zhǐyào měitiān zǎoshang huā shí fēnzhōng liè yì zhāng qīngdān, bǎ zuì zhòngyào, zuì jǐnjí de rènwu pái zài qiánmiàn, xiàolǜ jiù huì míngxiǎn tígāo. Wúlùn rènwu yǒu duōshao, yí bù yí bù rènzhēn wánchéng, jiù bú huì qīngyì chū cuò.",
    translation:
      "Begitu pekerjaan sibuk, banyak orang mudah gugup hingga bingung mana yang harus dikerjakan dulu. Padahal asalkan meluangkan 10 menit setiap pagi untuk membuat daftar dan menempatkan tugas terpenting dan paling mendesak di depan, efisiensi akan meningkat jelas. Berapa pun jumlah tugasnya, bila diselesaikan bertahap dengan cermat, kita tak mudah berbuat salah.",
    questions: [
      {
        q: "文章建议每天早上花十分钟做什么？",
        options: [
          "把所有工作推迟到下午",
          "列任务清单并排出重要顺序",
          "只处理最轻松的小任务",
        ],
        correct: 1,
        explanation: "Teks menyatakan: 每天早上花十分钟列一张清单，把最重要、最紧急的任务排在前面.",
      },
    ],
  },
  {
    id: "hsk-read-6",
    program: "HSK",
    level: "HSK6",
    title: "Inovasi & Ketahanan Belajar Sejati (深度学习的价值)",
    passage:
      "在信息触手可及的时代，人们获取碎片知识的成本几乎为零，然而真正难得的是将零散事实串联成体系的洞察力。之所以不少学者仍强调精读经典原著，并非固守成规，而是因为严密的逻辑推演唯有通过完整文本的浸润方能养成。归根到底，阅读的深度往往决定了一名学习者思维的上限。",
    readingAid:
      "Zài xìnxī chùshǒu-kějì de shídài, rénmen huòqǔ suìpiàn zhīshi de chéngběn jīhū wéi líng, rán'ér zhēnzhèng nándé de shì jiāng língsǎn shìshí chuànlián chéng tǐxì de dòngchálì. Zhīsuǒyǐ bùshǎo xuézhě réng qiángdiào jīngdú jīngdiǎn yuánzhù, bìngfēi gùshǒu chéngguī, érshì yīnwèi yánmì de luójí tuīyǎn wéiyǒu tōngguò wánzhěng wénběn de jìnrùn fāng néng yǎngchéng. Guīgēn-dàodǐ, yuèdú de shēndù wǎngwǎng juédìng le yì míng xuéxízhě sīwéi de shàngxiàn.",
    translation:
      "Di era informasi yang mudah dijangkau, biaya memperoleh pengetahuan terfragmentasi nyaris nol; namun yang langka adalah ketajaman wawasan untuk merangkai fakta-fakta terpisah menjadi sistem utuh. Alasan para sarjana tetap menekankan pembacaan mendalam atas karya utuh bukanlah kekakuan tradisi, melainkan karena penalaran logis yang ketat hanya tumbuh lewat peresapan teks utuh. Pada akhirnya, kedalaman membaca kerap menentukan batas tertinggi cara berpikir seorang pembelajar.",
    questions: [
      {
        q: "学者仍强调精读完整原著的根本原因是什么？",
        options: [
          "为了完全拒绝现代电子信息",
          "因为严密的逻辑思维需要通过完整文本的阅读积累来养成",
          "因为经典原著比短视频更容易快速浏览",
        ],
        correct: 1,
        explanation: "Kalimat kedua: 严密的逻辑推演唯有通过完整文本的浸润方能养成.",
      },
    ],
  },
  {
    id: "read-jp-n4-2",
    program: "JLPT",
    level: "N4",
    title: "Pesan Jadwal Kerja (仕事の予定)",
    passage:
      "明日の会議は十時から始まります。資料を準備しておく必要がありますので、九時半までに会議室へ来てください。もし電車が遅れたら、すぐに電話で連絡してください。",
    readingAid:
      "Ashita no kaigi wa juuji kara hajimarimasu. Shiryou o junbi shite oku hitsuyou ga arimasu node, kujihan made ni kaigishitsu e kite kudasai. Moshi densha ga okuretara, sugu ni denwa de renraku shite kudasai.",
    translation:
      "Rapat besok dimulai pukul 10. Karena kita perlu menyiapkan dokumen terlebih dahulu, silakan datang ke ruang rapat paling lambat pukul setengah sepuluh. Jika kereta terlambat, segera hubungi lewat telepon.",
    questions: [
      {
        q: "会議室へは何時までに来る必要がありますか？",
        options: ["9時まで", "9時半まで", "10時まで"],
        correct: 1,
        explanation: "Teks menyebut 九時半までに会議室へ来てください (sebelum pukul 9:30).",
      },
    ],
  },
  {
    id: "read-jp-n2-2",
    program: "JLPT",
    level: "N2",
    title: "Efisiensi Rapat Daring (オンライン会議の工夫)",
    passage:
      "リモートワークが定着する一方で、オンライン会議が増加し集中できる時間が削られているという指摘もある。そのため、事前に議題を共有し、議論が不要な報告事項は文書で済ませる工夫が広がっている。",
    readingAid:
      "Rimootowaaku ga teichaku suru ippou de, onrain kaigi ga zouka shi shuuchuu dekiru jikan ga kezurarete iru to iu shiteki mo aru. Sono tame, jizen ni gidai o kyouyuu shi, giron ga fuyou na houkoku jikou wa bunsho de sumaseru kufuu ga hirogatte iru.",
    translation:
      "Sementara kerja jarak jauh telah mapan, muncul pula kritik bahwa meningkatnya rapat daring menggerus waktu fokus. Oleh karena itu, berkembang kebiasaan membagikan agenda sebelumnya dan menyelesaikan laporan yang tak perlu diskusi lewat dokumen tertulis.",
    questions: [
      {
        q: "議論が不要な報告はどう処理する工夫が広がっていますか？",
        options: ["毎日朝会で読み上げる", "文書で共有して済ませる", "報告を完全に廃止する"],
        correct: 1,
        explanation: "Kalimat kedua: 議論が不要な報告事項は文書で済ませる工夫が広がっている.",
      },
    ],
  },
  {
    id: "read-hsk3-2",
    program: "HSK",
    level: "HSK3",
    title: "Belajar Teratur Setiap Malam (晚上的学习习惯)",
    passage:
      "小王每天晚饭后都会复习半个小时的生词。虽然工作很忙，但是他一直坚持这个习惯。半年以后，他的阅读速度比以前快得多。",
    readingAid:
      "Xiǎo Wáng měitiān wǎnfàn hòu dōu huì fùxí bàn gè xiǎoshí de shēngcí. Suīrán gōngzuò hěn máng, dànshì tā yìzhí jiānchí zhège xíguàn. Bàn nián yǐhòu, tā de yuèdú sùdù bǐ yǐqián kuài de duō.",
    translation:
      "Xiao Wang setiap hari setelah makan malam selalu mengulas kosakata baru selama setengah jam. Meski pekerjaannya sangat sibuk, ia terus mempertahankan kebiasaan itu. Setengah tahun kemudian, kecepatan membacanya jauh lebih cepat dibanding sebelumnya.",
    questions: [
      {
        q: "半年以后，小王有什么变化？",
        options: ["不再学习汉语", "阅读速度明显提高了", "换了一家公司"],
        correct: 1,
        explanation: "Kalimat terakhir: 他的阅读速度比以前快得多 (kecepatan membacanya jauh lebih cepat).",
      },
    ],
  },
  {
    id: "read-hsk5-2",
    program: "HSK",
    level: "HSK5",
    title: "Keseimbangan Istirahat & Fokus (休息与效率)",
    passage:
      "许多人误以为学习时间越长，效果就越好。实际上，大脑在连续高度集中后容易疲劳，反而导致记忆效率下降。合理安排短暂休息并保证充足睡眠，才是提升长期学习成效的关键。",
    readingAid:
      "Xǔduō rén wù yǐwéi xuéxí shíjiān yuè cháng, xiàoguǒ jiù yuè hǎo. Shíjì shàng, dànǎo zài liánxù gāodù jízhōng hòu róngyì píláo, fǎn'ér dǎozhì jìyì xiàolǜ xiàjiàng. Hélǐ ānpái duǎnzàn xiūxi bìng bǎozhèng chōngzú shuìmián, cái shì tíshēng chángqī xuéxí chéngxiào de guānjiàn.",
    translation:
      "Banyak orang keliru mengira semakin lama waktu belajar, semakin baik hasilnya. Nyatanya, otak mudah lelah setelah fokus tinggi terus-menerus, sehingga efisiensi memori justru menurun. Mengatur jeda istirahat singkat secara wajar dan menjamin tidur cukup adalah kunci efektivitas belajar jangka panjang.",
    questions: [
      {
        q: "根据短文，提升长期学习成效的关键是什么？",
        options: ["每天连续熬夜学习", "合理安排休息并保证充足睡眠", "完全取消复习计划"],
        correct: 1,
        explanation: "Kalimat terakhir menegaskan pentingnya istirahat singkat dan tidur cukup.",
      },
    ],
  },
];

export const OFFICIAL_RESOURCES: OfficialResourceLink[] = [
  {
    name: "JLPT Official Website & Sample Questions (jlpt.jp)",
    program: "JLPT",
    category: "Portal Resmi & Contoh Soal N5–N1",
    url: "https://www.jlpt.jp/e/",
    description:
      "Portal resmi Japan Foundation & JEES: jadwal ujian, deskripsi Can-Do N5–N1, struktur waktu, dan Official Practice Workbooks lengkap dengan audio.",
  },
  {
    name: "Irodori: Japanese for Life in Japan (Japan Foundation)",
    program: "JLPT",
    category: "Buku Teks Resmi Gratis A1–A2",
    url: "https://www.irodori.jpf.go.jp/",
    description:
      "Unduh gratis buku teks PDF Starter (A1), Elementary 1 & 2 (A2), daftar kosakata multi-bahasa (termasuk Indonesia), dan audio MP3 resmi.",
  },
  {
    name: "Marugoto & Minato (Japan Foundation)",
    program: "JLPT",
    category: "Buku Teks & Audio Resmi A1–B1",
    url: "https://www.jpf.go.jp/e/",
    description:
      "Seri kurikulum resmi Japan Foundation berbasis JF Standard (Katsudoo & Rikai) lengkap dengan audio & daftar kosakata.",
  },
  {
    name: "NHK News Web Easy",
    program: "JLPT",
    category: "Berita Autentik Ber-Furigana",
    url: "https://www3.nhk.or.jp/news/easy/",
    description:
      "Berita harian NHK berbahasa Jepang sederhana dengan Furigana dan audio narator—ideal untuk latihan Dokkai N4–N2.",
  },
  {
    name: "Jisho.org",
    program: "JLPT",
    category: "Kamus & Urutan Goresan Kanji",
    url: "https://jisho.org/",
    description:
      "Kamus Jepang gratis dengan tag level JLPT, pitch accent, stroke order Kanji, radikal, dan contoh kalimat.",
  },
  {
    name: "ChineseTest.cn (CTI / Hanban)",
    program: "HSK",
    category: "Portal Resmi HSK 1–6 & 3.0",
    url: "https://www.chinesetest.cn/",
    description:
      "Situs resmi pendaftaran, cek nilai, panduan standar HSK 2.0 & HSK 3.0 (Level 1–9), serta simulasi ujian resmi.",
  },
  {
    name: "MDBG Chinese Dictionary",
    program: "HSK",
    category: "Kamus Mandarin & Tag HSK",
    url: "https://www.mdbg.net/chinese/dictionary",
    description:
      "Kamus Mandarin-Inggris komprehensif dengan dukungan Simplified/Traditional, animasi stroke order, Pinyin, dan level HSK.",
  },
];

export const JLPT_BENCHMARKS = [
  { level: "N5", kanji: "~100", vocab: "~800", grammar: "~80–100", passScore: "80 / 180", focus: "Hiragana, Katakana, kalimat dasar sehari-hari" },
  { level: "N4", kanji: "~300", vocab: "~1.500", grammar: "~100–150", passScore: "90 / 180", focus: "Percakapan topik akrab & tempo lambat" },
  { level: "N3", kanji: "~650", vocab: "~3.700", grammar: "~150–200", passScore: "95 / 180", focus: "Bahasa sehari-hari mendekati kecepatan alami" },
  { level: "N2", kanji: "~1.000", vocab: "~6.000", grammar: "~200+", passScore: "90 / 180", focus: "Artikel berita, diskusi kerja & situasi beragam" },
  { level: "N1", kanji: "~2.000+", vocab: "~10.000+", grammar: "~150+ lanjut", passScore: "100 / 180", focus: "Esai kompleks, abstrak, akademik & sastra" },
];

export const HSK_BENCHMARKS = [
  { level: "HSK 1", hsk20: "150", hsk30: "300", cefr: "A1", focus: "Pinyin, 4 nada, SVO dasar, angka & waktu" },
  { level: "HSK 2", hsk20: "300", hsk30: "500", cefr: "A1–A2", focus: "Perbandingan 比, pengalaman 过, aktivitas harian" },
  { level: "HSK 3", hsk20: "600", hsk30: "1.000", cefr: "A2", focus: "Kalimat 把 & 被, baca Hanzi tanpa ketergantungan Pinyin" },
  { level: "HSK 4", hsk20: "1.200", hsk30: "2.000", cefr: "B1", focus: "Konektor kompleks (不但…而且, 虽然…但是), diskusi topik luas" },
  { level: "HSK 5", hsk20: "2.500", hsk30: "3.600", cefr: "B1–B2", focus: "Baca koran/artikel, Chengyu dasar & menulis esai" },
  { level: "HSK 6", hsk20: "5.000", hsk30: "5.400", cefr: "B2", focus: "Bahasa tulis formal, rangkuman teks panjang & nuansa sastra" },
];
