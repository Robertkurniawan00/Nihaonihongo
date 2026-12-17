export type VerbGroup = "godan" | "ichidan" | "irregular";

export interface VerbEntry {
  dictionary: string;
  reading: string;
  meaning: string;
  group: VerbGroup;
  level: string;
}

export interface ConjugatedVerbResult {
  dictionary: string;
  reading: string;
  meaning: string;
  groupLabel: string;
  masu: string;
  te: string;
  nai: string;
  ta: string;
  potential: string;
  tai: string;
  volitional?: string;
  conditional?: string;
  passive?: string;
  causative?: string;
  ruleNote: string;
}

const COMMON_IRU_ERU_GODAN_TRAPS = new Set(["帰る", "入る", "走る", "知る", "切る", "要る", "滑る", "喋る"]);

export const CURATED_JLPT_VERBS: VerbEntry[] = [
  { dictionary: "食べる", reading: "たべる", meaning: "Makan", group: "ichidan", level: "N5" },
  { dictionary: "見る", reading: "みる", meaning: "Melihat", group: "ichidan", level: "N5" },
  { dictionary: "起きる", reading: "おきる", meaning: "Bangun tidur", group: "ichidan", level: "N5" },
  { dictionary: "寝る", reading: "ねる", meaning: "Tidur", group: "ichidan", level: "N5" },
  { dictionary: "教える", reading: "おしえる", meaning: "Mengajar / Memberi tahu", group: "ichidan", level: "N5" },
  { dictionary: "忘れる", reading: "わすれる", meaning: "Lupa", group: "ichidan", level: "N5" },

  { dictionary: "買う", reading: "かう", meaning: "Membeli", group: "godan", level: "N5" },
  { dictionary: "会う", reading: "あう", meaning: "Bertemu", group: "godan", level: "N5" },
  { dictionary: "待つ", reading: "まつ", meaning: "Menunggu", group: "godan", level: "N5" },
  { dictionary: "持つ", reading: "もつ", meaning: "Membawa / Memegang", group: "godan", level: "N5" },
  { dictionary: "帰る", reading: "かえる", meaning: "Pulang (Godan pengecualian!)", group: "godan", level: "N5" },
  { dictionary: "入る", reading: "はいる", meaning: "Masuk (Godan pengecualian!)", group: "godan", level: "N5" },
  { dictionary: "走る", reading: "はしる", meaning: "Berlari (Godan pengecualian!)", group: "godan", level: "N5" },
  { dictionary: "知る", reading: "しる", meaning: "Tahu / Mengenal (Godan pengecualian!)", group: "godan", level: "N5" },
  { dictionary: "飲む", reading: "のむ", meaning: "Minum", group: "godan", level: "N5" },
  { dictionary: "読む", reading: "よむ", meaning: "Membaca", group: "godan", level: "N5" },
  { dictionary: "遊ぶ", reading: "あそぶ", meaning: "Bermain", group: "godan", level: "N5" },
  { dictionary: "書く", reading: "かく", meaning: "Menulis", group: "godan", level: "N5" },
  { dictionary: "聞く", reading: "きく", meaning: "Mendengar / Bertanya", group: "godan", level: "N5" },
  { dictionary: "行く", reading: "いく", meaning: "Pergi (Te/Ta pengecualian!)", group: "godan", level: "N5" },
  { dictionary: "泳ぐ", reading: "およぐ", meaning: "Berenang", group: "godan", level: "N5" },
  { dictionary: "話す", reading: "はなす", meaning: "Berbicara", group: "godan", level: "N5" },

  { dictionary: "する", reading: "する", meaning: "Melakukan", group: "irregular", level: "N5" },
  { dictionary: "勉強する", reading: "べんきょうする", meaning: "Belajar", group: "irregular", level: "N5" },
  { dictionary: "来る", reading: "くる", meaning: "Datang", group: "irregular", level: "N5" },
];

const GODAN_MAPPINGS: Record<
  string,
  { i: string; a: string; e: string; te: string; ta: string }
> = {
  う: { i: "い", a: "わ", e: "え", te: "って", ta: "った" },
  つ: { i: "ち", a: "た", e: "て", te: "って", ta: "った" },
  る: { i: "り", a: "ら", e: "れ", te: "って", ta: "った" },
  む: { i: "み", a: "ま", e: "め", te: "んで", ta: "んだ" },
  ぶ: { i: "び", a: "ば", e: "べ", te: "んで", ta: "んだ" },
  ぬ: { i: "に", a: "な", e: "ね", te: "んで", ta: "んだ" },
  く: { i: "き", a: "か", e: "け", te: "いて", ta: "いた" },
  ぐ: { i: "ぎ", a: "が", e: "げ", te: "いで", ta: "いだ" },
  す: { i: "し", a: "さ", e: "せ", te: "して", ta: "した" },
};

export function conjugateJapaneseVerb(entry: VerbEntry): ConjugatedVerbResult {
  const { dictionary, reading, meaning, group } = entry;

  if (group === "irregular") {
    if (dictionary === "する" || dictionary.endsWith("する")) {
      const stem = dictionary.slice(0, -2);
      return {
        dictionary,
        reading,
        meaning,
        groupLabel: "Golongan 3 (Irregular 〜する)",
        masu: `${stem}します`,
        te: `${stem}して`,
        nai: `${stem}しない`,
        ta: `${stem}した`,
        potential: `${stem}できる`,
        tai: `${stem}したい`,
        volitional: `${stem}しよう`,
        conditional: `${stem}すれば`,
        passive: `${stem}される`,
        causative: `${stem}させる`,
        ruleNote: "Kata kerja Golongan 3 berakhiran する berubah menjadi します / して / しない / できる.",
      };
    }
    return {
      dictionary,
      reading,
      meaning,
      groupLabel: "Golongan 3 (Irregular 来る)",
      masu: "来ます (きます)",
      te: "来て (きて)",
      nai: "来ない (こない)",
      ta: "来た (きた)",
      potential: "来られる (こられる)",
      tai: "来たい (きたい)",
      volitional: "来よう (こよう)",
      conditional: "来れば (くれば)",
      passive: "来られる (こられる)",
      causative: "来させる (こさせる)",
      ruleNote: "来る adalah kata kerja tidak beraturan: bacaan kanji 来 berubah antara き (ki), こ (ko), dan く (ku).",
    };
  }

  if (group === "ichidan") {
    if (!dictionary.endsWith("る")) {
      throw new Error(`Ichidan verb must end with る: ${dictionary}`);
    }
    const stem = dictionary.slice(0, -1);
    const trapWarning = COMMON_IRU_ERU_GODAN_TRAPS.has(dictionary)
      ? ` Peringatan: 「${dictionary}」 aslinya sering dikelompokkan sebagai Godan (Golongan 1), bukan Ichidan!`
      : "";
    return {
      dictionary,
      reading,
      meaning,
      groupLabel: "Golongan 2 (Ichidan / 〜る)",
      masu: `${stem}ます`,
      te: `${stem}て`,
      nai: `${stem}ない`,
      ta: `${stem}た`,
      potential: `${stem}られる`,
      tai: `${stem}たい`,
      volitional: `${stem}よう`,
      conditional: `${stem}れば`,
      passive: `${stem}られる`,
      causative: `${stem}させる`,
      ruleNote:
        "Golongan 2 (Ichidan): cukup hapus akhiran る lalu tempelkan ます / て / ない / た / られる." +
        trapWarning,
    };
  }

  // Godan
  const lastChar = dictionary.slice(-1);
  const map = GODAN_MAPPINGS[lastChar];
  if (!map) {
    throw new Error(`Unsupported Godan ending "${lastChar}" in ${dictionary}`);
  }
  const stem = dictionary.slice(0, -1);
  const GODAN_O_COL: Record<string, string> = {
    う: "おう",
    つ: "とう",
    る: "ろう",
    む: "もう",
    ぶ: "ぼう",
    ぬ: "のう",
    く: "こう",
    ぐ: "ごう",
    す: "そう",
  };

  const isIku = dictionary === "行く" || dictionary === "いく";
  const teForm = isIku ? `${stem}って` : `${stem}${map.te}`;
  const taForm = isIku ? `${stem}った` : `${stem}${map.ta}`;

  return {
    dictionary,
    reading,
    meaning,
    groupLabel: "Golongan 1 (Godan)",
    masu: `${stem}${map.i}ます`,
    te: teForm,
    nai: `${stem}${map.a}ない`,
    ta: taForm,
    potential: `${stem}${map.e}る`,
    tai: `${stem}${map.i}たい`,
    volitional: `${stem}${GODAN_O_COL[lastChar] ?? "おう"}`,
    conditional: `${stem}${map.e}ば`,
    passive: `${stem}${map.a}れる`,
    causative: `${stem}${map.a}せる`,
    ruleNote: isIku
      ? "Pengecualian penting: 行く (iku) berakhiran く tetapi bentuk て/た menjadi 行って / 行った (bukan *行いて)."
      : COMMON_IRU_ERU_GODAN_TRAPS.has(dictionary)
      ? `Perhatian: 「${dictionary}」 berakhiran -iru/-eru tetapi masuk Golongan 1 (Godan), sehingga memakai akar ${map.i}/${map.te}.`
      : lastChar === "う"
      ? "Akhiran う pada bentuk negatif ない berubah menjadi わ (bukan *あ), contoh: 買う → 買わない."
      : `Golongan 1 akhiran 「${lastChar}」: akar berubah mengikuti deret vokal i/a/e serta aturan bunyi 「${map.te}」.`,
  };
}

// =====================================================================
// Mandarin Tone & Tone Sandhi Analyzer (Deterministic)
// =====================================================================

export interface ToneSyllableAnalysis {
  syllable: string;
  baseTone: 1 | 2 | 3 | 4 | 5;
  spokenTone: 1 | 2 | 3 | 4 | 5;
  sandhiApplied: string | null;
}

export interface MandarinToneAnalysisResult {
  phrase: string;
  syllables: ToneSyllableAnalysis[];
  summaryNotes: string[];
}

const TONE_MARK_MAP: Record<string, { base: string; tone: 1 | 2 | 3 | 4 }> = {
  ā: { base: "a", tone: 1 },
  á: { base: "a", tone: 2 },
  ǎ: { base: "a", tone: 3 },
  à: { base: "a", tone: 4 },
  ē: { base: "e", tone: 1 },
  é: { base: "e", tone: 2 },
  ě: { base: "e", tone: 3 },
  è: { base: "e", tone: 4 },
  ī: { base: "i", tone: 1 },
  í: { base: "i", tone: 2 },
  ǐ: { base: "i", tone: 3 },
  ì: { base: "i", tone: 4 },
  ō: { base: "o", tone: 1 },
  ó: { base: "o", tone: 2 },
  ǒ: { base: "o", tone: 3 },
  ò: { base: "o", tone: 4 },
  ū: { base: "u", tone: 1 },
  ú: { base: "u", tone: 2 },
  ǔ: { base: "u", tone: 3 },
  ù: { base: "u", tone: 4 },
  ǖ: { base: "ü", tone: 1 },
  ǘ: { base: "ü", tone: 2 },
  ǚ: { base: "ü", tone: 3 },
  ǜ: { base: "ü", tone: 4 },
};

export function detectPinyinSyllableTone(syllable: string): {
  plain: string;
  tone: 1 | 2 | 3 | 4 | 5;
} {
  let tone: 1 | 2 | 3 | 4 | 5 = 5;
  let plain = "";
  for (const ch of syllable.toLowerCase()) {
    const info = TONE_MARK_MAP[ch];
    if (info) {
      tone = info.tone;
      plain += info.base;
    } else {
      plain += ch;
    }
  }
  return { plain, tone };
}

const NUMBERED_TONE_VOWELS: Record<string, [string, string, string, string]> = {
  a: ["ā", "á", "ǎ", "à"],
  e: ["ē", "é", "ě", "è"],
  i: ["ī", "í", "ǐ", "ì"],
  o: ["ō", "ó", "ǒ", "ò"],
  u: ["ū", "ú", "ǔ", "ù"],
  ü: ["ǖ", "ǘ", "ǚ", "ǜ"],
};

/**
 * Converts numbered Pinyin syllables (e.g. "ni3 hao3", "lv4", "yi1 ge4")
 * to standard Unicode tone-marked Pinyin ("nǐ hǎo", "lǜ", "yī gè").
 */
export function convertNumberedPinyinToToneMarks(raw: string): string {
  return raw.replace(/([a-zA-ZüÜ:]+)([1-5])/g, (full, baseRaw: string, digitStr: string) => {
    const normalized = baseRaw.toLowerCase().replace(/u:/g, "ü").replace(/v/g, "ü");
    const tone = Number(digitStr);
    if (tone === 5) return normalized;
    if (tone < 1 || tone > 4) return full;

    let targetIdx = normalized.indexOf("a");
    if (targetIdx === -1) targetIdx = normalized.indexOf("e");
    if (targetIdx === -1) {
      const ouIdx = normalized.indexOf("ou");
      if (ouIdx !== -1) targetIdx = ouIdx;
    }
    if (targetIdx === -1) {
      for (let i = normalized.length - 1; i >= 0; i--) {
        if (NUMBERED_TONE_VOWELS[normalized[i]]) {
          targetIdx = i;
          break;
        }
      }
    }
    if (targetIdx === -1) return full;
    const ch = normalized[targetIdx];
    const marked = NUMBERED_TONE_VOWELS[ch]?.[tone - 1];
    if (!marked) return full;
    return normalized.slice(0, targetIdx) + marked + normalized.slice(targetIdx + 1);
  });
}

export interface CuratedSandhiPreset {
  hanzi: string;
  basePinyin: string;
  meaning: string;
}

export const CURATED_SANDHI_PRESETS: CuratedSandhiPreset[] = [
  { hanzi: "你好", basePinyin: "nǐ hǎo", meaning: "Halo (Sandhi 3+3 → 2+3)" },
  { hanzi: "很好", basePinyin: "hěn hǎo", meaning: "Sangat baik (Sandhi 3+3 → 2+3)" },
  { hanzi: "不是", basePinyin: "bù shì", meaning: "Bukan (Sandhi 不 sebelum Nada 4 → bú)" },
  { hanzi: "不要", basePinyin: "bù yào", meaning: "Jangan (Sandhi 不 → bú)" },
  { hanzi: "不知道", basePinyin: "bù zhī dào", meaning: "Tidak tahu (不 tetap Nada 4)" },
  { hanzi: "一个", basePinyin: "yī gè", meaning: "Satu buah (Sandhi 一 sebelum Nada 4 → yí)" },
  { hanzi: "一天", basePinyin: "yī tiān", meaning: "Satu hari (Sandhi 一 sebelum Nada 1 → yì)" },
  { hanzi: "一起", basePinyin: "yī qǐ", meaning: "Bersama-sama (Sandhi 一 sebelum Nada 3 → yì)" },
];

export function analyzeMandarinPinyinSandhi(basePinyin: string): MandarinToneAnalysisResult {
  const rawTokens = basePinyin
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const parsed = rawTokens.map((tok) => {
    const clean = tok.replace(/[.,!?，。！？]/g, "");
    const { plain, tone } = detectPinyinSyllableTone(clean);
    return { syllable: tok, plain, baseTone: tone };
  });

  const notes: string[] = [];
  const analyzed: ToneSyllableAnalysis[] = parsed.map((curr, idx) => {
    const prev = parsed[idx - 1];
    const next = parsed[idx + 1];
    const next2 = parsed[idx + 2];
    let spokenTone = curr.baseTone;
    let sandhiApplied: string | null = null;

    if (curr.plain === "bu" && curr.baseTone === 4 && next && next.baseTone === 4) {
      spokenTone = 2;
      sandhiApplied = "不 (bù) di depan Nada 4 berubah menjadi bú (Nada 2)";
      notes.push(sandhiApplied);
    } else if (curr.plain === "yi" && curr.baseTone === 1 && next) {
      if (next.baseTone === 4) {
        spokenTone = 2;
        sandhiApplied = "一 (yī) di depan Nada 4 berubah menjadi yí (Nada 2)";
        notes.push(sandhiApplied);
      } else if (next.baseTone === 1 || next.baseTone === 2 || next.baseTone === 3) {
        spokenTone = 4;
        sandhiApplied = `一 (yī) di depan Nada ${next.baseTone} berubah menjadi yì (Nada 4)`;
        notes.push(sandhiApplied);
      }
    } else if (curr.baseTone === 3 && next && next.baseTone === 3) {
      spokenTone = 2;
      sandhiApplied =
        next2 && next2.baseTone === 3
          ? `Rantai 3+3+3 (${curr.syllable} ${next.syllable} ${next2.syllable}): dua suku kata awal naik ke Nada 2`
          : `Nada 3 (${curr.syllable}) di depan Nada 3 (${next.syllable}) dibaca naik seperti Nada 2`;
      notes.push(sandhiApplied);
    } else if (
      prev &&
      curr.baseTone === prev.baseTone &&
      curr.plain === prev.plain &&
      curr.baseTone !== 5 &&
      curr.plain.length > 0
    ) {
      spokenTone = 5;
      sandhiApplied = `Reduplikasi (${prev.syllable} ${curr.syllable}): suku kata kedua sering melemah menjadi Nada Netral`;
      notes.push(sandhiApplied);
    }

    return {
      syllable: curr.syllable,
      baseTone: curr.baseTone,
      spokenTone,
      sandhiApplied,
    };
  });

  if (notes.length === 0) {
    notes.push("Tidak ada perubahan nada (Tone Sandhi); semua suku kata dibaca sesuai nada dasarnya.");
  }

  return {
    phrase: basePinyin,
    syllables: analyzed,
    summaryNotes: Array.from(new Set(notes)),
  };
}
