import type { ProgramType } from "./curriculumData";

export interface VocabularyItem {
  id: string;
  program: ProgramType;
  level: string;
  character: string;
  reading: string;
  meaning: string;
  meaningEn?: string;
  audioText: string;
  fileUrl?: string;
}

export interface MinimalPairOption {
  text: string;
  reading: string;
  labelId: string;
  labelEn: string;
}

export interface MinimalPairDrill {
  id: string;
  program: ProgramType;
  level: string;
  promptId: string;
  promptEn: string;
  targetText: string;
  options: MinimalPairOption[];
  correctIndex: number;
  noteId: string;
  noteEn: string;
}

export const LISTENING_AUDIO_TRACKS: VocabularyItem[] = [
  {
    id: "jp-1",
    program: "JLPT",
    level: "N5",
    character: "おはようございます",
    reading: "Ohayou gozaimasu",
    meaning: "Selamat pagi (Sopan)",
    meaningEn: "Good morning (Polite)",
    audioText: "おはようございます。今日も頑張りましょう。",
  },
  {
    id: "jp-2",
    program: "JLPT",
    level: "N4",
    character: "お疲れ様でした",
    reading: "Otsukaresama deshita",
    meaning: "Terima kasih atas kerja kerasnya",
    meaningEn: "Thank you for your hard work",
    audioText: "お疲れ様でした。明日もよろしくお願いします。",
  },
  {
    id: "jp-3",
    program: "JLPT",
    level: "N3",
    character: "諦めないでください",
    reading: "Akiramenaide kudasai",
    meaning: "Jangan menyerah",
    meaningEn: "Please don't give up",
    audioText: "諦めないでください。あなたならできるから。",
  },
  {
    id: "jp-4",
    program: "JLPT",
    level: "N2",
    character: "継続は力なり",
    reading: "Keizoku wa chikara nari",
    meaning: "Konsistensi adalah kekuatan",
    meaningEn: "Continuity is strength",
    audioText: "継続は力なり。毎日少しずつ前進しましょう。",
  },
  {
    id: "cn-1",
    program: "HSK",
    level: "HSK1",
    character: "早上好",
    reading: "Zǎoshang hǎo",
    meaning: "Selamat pagi",
    meaningEn: "Good morning",
    audioText: "早上好！今天我们学习汉语。",
  },
  {
    id: "cn-2",
    program: "HSK",
    level: "HSK3",
    character: "坚持就是胜利",
    reading: "Jiānchí jiù shì shènglì",
    meaning: "Konsistensi adalah kemenangan",
    meaningEn: "Perseverance is victory",
    audioText: "坚持就是胜利。每天训练十个小时。",
  },
  {
    id: "cn-3",
    program: "HSK",
    level: "HSK5",
    character: "谋事在人，成事在天",
    reading: "Móu shì zài rén, chéng shì zài tiān",
    meaning: "Manusia berikhtiar, Tuhan yang menentukan",
    meaningEn: "People plan, heaven decides",
    audioText: "谋事在人，成事在天。努力就有回报。",
  },
  {
    id: "cn-4",
    program: "HSK",
    level: "HSK6",
    character: "克服一切困难",
    reading: "Kèfú yīqiè kùnnan",
    meaning: "Mengatasi segala kesulitan",
    meaningEn: "Overcome all difficulties",
    audioText: "只要不放弃，我们就能克服一切困难。",
  },
];

export const MINIMAL_PAIR_DRILLS: MinimalPairDrill[] = [
  {
    id: "jlpt-mp-1",
    program: "JLPT",
    level: "N5",
    promptId: "Dengarkan audio: kata manakah yang diucapkan untuk 'Sumpit' (aksen turun H-L)?",
    promptEn: "Listen to the audio: which word is pronounced for 'Chopsticks' (falling H-L pitch)?",
    targetText: "箸",
    options: [
      { text: "箸 (はし)", reading: "はꜜし [H-L]", labelId: "Sumpit", labelEn: "Chopsticks" },
      { text: "橋 (はし)", reading: "はしꜜ [L-H]", labelId: "Jembatan", labelEn: "Bridge" },
      { text: "端 (はし)", reading: "はし [L-H datar]", labelId: "Ujung / Tepi", labelEn: "Edge / End" },
    ],
    correctIndex: 0,
    noteId: "箸 (はꜜし) turun setelah mora pertama (atamadaka), sedangkan 橋 (はしꜜ) naik di mora kedua (odaka).",
    noteEn: "箸 (haꜜshi) drops after the first mora, whereas 橋 (hashiꜜ) rises on the second mora.",
  },
  {
    id: "jlpt-mp-2",
    program: "JLPT",
    level: "N5",
    promptId: "Bedakan pasangan aksen: kata untuk 'Hujan' (はたらく aksen turun H-L)?",
    promptEn: "Distinguish the pitch pair: which word means 'Rain' (H-L drop)?",
    targetText: "雨",
    options: [
      { text: "飴 (あめ)", reading: "あめ [L-H]", labelId: "Permen", labelEn: "Candy" },
      { text: "雨 (あめ)", reading: "あꜜめ [H-L]", labelId: "Hujan", labelEn: "Rain" },
    ],
    correctIndex: 1,
    noteId: "雨 (あꜜめ) beraksen H-L (turun), sedangkan 飴 (あめ) datar naik L-H.",
    noteEn: "雨 (aꜜme) starts high and drops (H-L), while 飴 (ame) rises gently (L-H).",
  },
  {
    id: "jlpt-mp-3",
    program: "JLPT",
    level: "N4",
    promptId: "Pasangan verba homofon: pilih yang berarti 'Memotong' (H-L)?",
    promptEn: "Homophone verb pair: pick the one meaning 'To cut' (H-L)?",
    targetText: "切る",
    options: [
      { text: "切る (きる)", reading: "きꜜる [H-L]", labelId: "Memotong (Godan)", labelEn: "To cut (Godan)" },
      { text: "着る (きる)", reading: "きる [L-H]", labelId: "Memakai baju (Ichidan)", labelEn: "To wear clothes (Ichidan)" },
    ],
    correctIndex: 0,
    noteId: "切る (memotong) beraksen jatuh H-L dan termasuk Godan (切ります / 切って), sedangkan 着る datar L-H (着ます / 着て).",
    noteEn: "切る (to cut) drops H-L and conjugates as Godan (切ります), whereas 着る (to wear) is flat L-H Ichidan (着ます).",
  },
  {
    id: "jlpt-mp-4",
    program: "JLPT",
    level: "N3",
    promptId: "Pasangan kata benda: pilih yang berarti 'Tiram' (aksen turun H-L)?",
    promptEn: "Noun pitch pair: pick the one meaning 'Oyster' (H-L)?",
    targetText: "牡蠣",
    options: [
      { text: "柿 (かき)", reading: "かき [L-H]", labelId: "Buah kesemek", labelEn: "Persimmon" },
      { text: "牡蠣 (かき)", reading: "かꜜき [H-L]", labelId: "Tiram", labelEn: "Oyster" },
      { text: "夏季 (かき)", reading: "かꜜき [H-L]", labelId: "Musim panas", labelEn: "Summer season" },
    ],
    correctIndex: 1,
    noteId: "柿 (kesemek) bernada naik datar L-H, sedangkan 牡蠣 (tiram) beraksen turun di mora pertama H-L.",
    noteEn: "柿 (persimmon) has a flat/rising L-H pattern, whereas 牡蠣 (oyster) drops sharply after か (H-L).",
  },
  {
    id: "hsk-mp-1",
    program: "HSK",
    level: "HSK1",
    promptId: "Pasangan Nada 3 vs Nada 4: kata manakah yang berarti 'Membeli'?",
    promptEn: "Tone 3 vs Tone 4 minimal pair: which character means 'To buy'?",
    targetText: "买",
    options: [
      { text: "买 (mǎi)", reading: "Nada 3 (turun-naik 214)", labelId: "Membeli", labelEn: "To buy" },
      { text: "卖 (mài)", reading: "Nada 4 (turun tegas 51)", labelId: "Menjual", labelEn: "To sell" },
    ],
    correctIndex: 0,
    noteId: "买 (mǎi = beli) memakai nada 3 (rendah melengkung), sedangkan 卖 (mài = jual) memakai nada 4 (jatuh cepat).",
    noteEn: "买 (mǎi = buy) uses Tone 3 (low dipping contour), while 卖 (mài = sell) drops sharply with Tone 4.",
  },
  {
    id: "hsk-mp-2",
    program: "HSK",
    level: "HSK1",
    promptId: "Dengarkan bunyi 'mǎ' (Nada 3): arti manakah yang tepat?",
    promptEn: "Listen to 'mǎ' (Tone 3): which character & meaning matches?",
    targetText: "马",
    options: [
      { text: "妈 (mā)", reading: "Nada 1 (datar tinggi)", labelId: "Ibu", labelEn: "Mother" },
      { text: "麻 (má)", reading: "Nada 2 (naik)", labelId: "Rami / Kebas", labelEn: "Hemp / Numb" },
      { text: "马 (mǎ)", reading: "Nada 3 (turun-naik)", labelId: "Kuda", labelEn: "Horse" },
      { text: "骂 (mà)", reading: "Nada 4 (turun tajam)", labelId: "Memarahi", labelEn: "To scold" },
    ],
    correctIndex: 2,
    noteId: "Pasangan klasik 4 nada Mandarin: mā (1) ibu, má (2) rami, mǎ (3) kuda, mà (4) memarahi.",
    noteEn: "Classic 4-tone Mandarin set: mā (1) mother, má (2) hemp, mǎ (3) horse, mà (4) scold.",
  },
  {
    id: "hsk-mp-3",
    program: "HSK",
    level: "HSK2",
    promptId: "Bedakan Nada 4 vs Nada 3: kata manakah yang berarti 'Bertanya'?",
    promptEn: "Distinguish Tone 4 vs Tone 3: which means 'To ask'?",
    targetText: "问",
    options: [
      { text: "问 (wèn)", reading: "Nada 4 (turun tajam)", labelId: "Bertanya", labelEn: "To ask" },
      { text: "吻 (wěn)", reading: "Nada 3 (rendah)", labelId: "Mencium", labelEn: "To kiss" },
      { text: "闻 (wén)", reading: "Nada 2 (naik)", labelId: "Mencium bau / Mendengar", labelEn: "To smell / hear" },
    ],
    correctIndex: 0,
    noteId: "问 (wèn = bertanya, mis. 请问) memakai nada 4 yang tegas; 吻 (wěn) nada 3, 闻 (wén) nada 2.",
    noteEn: "问 (wèn = ask, as in 请问) falls sharply in Tone 4; 吻 (wěn) is Tone 3 and 闻 (wén) is Tone 2.",
  },
  {
    id: "hsk-mp-4",
    program: "HSK",
    level: "HSK3",
    promptId: "Bedakan Nada 2 vs Nada 4 untuk suku kata 'shí / shì': pilih arti 'Sepuluh'!",
    promptEn: "Distinguish Tone 2 vs Tone 4 on 'shí / shì': pick 'Ten'!",
    targetText: "十",
    options: [
      { text: "十 (shí)", reading: "Nada 2 (naik)", labelId: "Sepuluh", labelEn: "Ten" },
      { text: "是 (shì)", reading: "Nada 4 (turun)", labelId: "Adalah / Ya", labelEn: "To be / Yes" },
      { text: "事 (shì)", reading: "Nada 4 (turun)", labelId: "Urusan / Hal", labelEn: "Matter / Affair" },
    ],
    correctIndex: 0,
    noteId: "十 (shí = sepuluh) naik dengan nada 2, berbeda dari 是/事 (shì) yang jatuh dengan nada 4.",
    noteEn: "十 (shí = ten) rises on Tone 2, unlike 是/事 (shì) which drop in Tone 4.",
  },
];
