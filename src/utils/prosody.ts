import { detectPinyinSyllableTone } from "./linguistics.ts";

export interface PitchAccentEntry {
  mora: string[];
  pitchPattern: (0 | 1)[];
  pitchType: string;
  pos?: string;
}

export interface PinyinToneSyllable {
  text: string;
  tone: 1 | 2 | 3 | 4 | 5;
}

/**
 * Curated pitch accent step patterns (0 = Low pitch, 1 = High pitch)
 * covering core N5–N1 and textbook vocabulary.
 */
const JAPANESE_PITCH_ACCENT_DB: Record<string, PitchAccentEntry> = {
  約束: { mora: ["や", "く", "そ", "く"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  静か: { mora: ["し", "ず", "か"], pitchPattern: [1, 0, 0], pitchType: "Atamadaka (1)", pos: "Na-Adj" },
  時間: { mora: ["じ", "か", "ん"], pitchPattern: [0, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  準備: { mora: ["じゅ", "ん", "び"], pitchPattern: [1, 0, 0], pitchType: "Atamadaka (1)", pos: "Noun / Suru" },
  経験: { mora: ["け", "い", "け", "ん"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  習慣: { mora: ["しゅ", "う", "か", "ん"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  確認: { mora: ["か", "く", "に", "ん"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  影響: { mora: ["え", "い", "きょ", "う"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  集中: { mora: ["しゅ", "う", "ちゅ", "う"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  解決: { mora: ["か", "い", "け", "つ"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  効率: { mora: ["こ", "う", "り", "つ"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  構造: { mora: ["こ", "う", "ぞ", "う"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  議論: { mora: ["ぎ", "ろ", "ん"], pitchPattern: [1, 0, 0], pitchType: "Atamadaka (1)", pos: "Noun / Suru" },
  網羅: { mora: ["も", "う", "ら"], pitchPattern: [1, 0, 0], pitchType: "Atamadaka (1)", pos: "Noun / Suru" },
  洗練: { mora: ["せ", "ん", "れ", "ん"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  本質: { mora: ["ほ", "ん", "し", "つ"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  食べる: { mora: ["た", "べ", "る"], pitchPattern: [0, 1, 0], pitchType: "Nakadaka (2)", pos: "Ichidan Verb" },
  飲む: { mora: ["の", "む"], pitchPattern: [1, 0], pitchType: "Atamadaka (1)", pos: "Godan Verb" },
  行く: { mora: ["い", "く"], pitchPattern: [0, 1], pitchType: "Heiban (0)", pos: "Godan Verb" },
  来る: { mora: ["く", "る"], pitchPattern: [1, 0], pitchType: "Atamadaka (1)", pos: "Irregular Verb" },
  見る: { mora: ["み", "る"], pitchPattern: [1, 0], pitchType: "Atamadaka (1)", pos: "Ichidan Verb" },
  読む: { mora: ["よ", "む"], pitchPattern: [1, 0], pitchType: "Atamadaka (1)", pos: "Godan Verb" },
  書く: { mora: ["か", "く"], pitchPattern: [1, 0], pitchType: "Atamadaka (1)", pos: "Godan Verb" },
  聞く: { mora: ["き", "く"], pitchPattern: [0, 1], pitchType: "Heiban (0)", pos: "Godan Verb" },
  話す: { mora: ["は", "な", "す"], pitchPattern: [0, 1, 0], pitchType: "Nakadaka (2)", pos: "Godan Verb" },
  学校: { mora: ["が", "っ", "こ", "う"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  先生: { mora: ["せ", "ん", "せ", "い"], pitchPattern: [0, 1, 1, 0], pitchType: "Nakadaka (3)", pos: "Noun" },
  日本: { mora: ["に", "ほ", "ん"], pitchPattern: [0, 1, 0], pitchType: "Nakadaka (2)", pos: "Noun" },
  お茶: { mora: ["お", "ちゃ"], pitchPattern: [0, 1], pitchType: "Heiban (0)", pos: "Noun" },
  火山: { mora: ["か", "ざ", "ん"], pitchPattern: [1, 0, 0], pitchType: "Atamadaka (1)", pos: "Noun" },
  図書館: { mora: ["と", "しょ", "か", "ん"], pitchPattern: [0, 1, 0, 0], pitchType: "Nakadaka (2)", pos: "Noun" },
  水曜日: { mora: ["す", "い", "よ", "う", "び"], pitchPattern: [0, 1, 1, 0, 0], pitchType: "Nakadaka (3)", pos: "Noun" },
  ありがとう: { mora: ["あ", "り", "が", "と", "う"], pitchPattern: [0, 1, 0, 0, 0], pitchType: "Nakadaka (2)", pos: "Phrase" },
  雨: { mora: ["あ", "め"], pitchPattern: [1, 0], pitchType: "Atamadaka (1)", pos: "Noun" },
  飴: { mora: ["あ", "め"], pitchPattern: [0, 1], pitchType: "Heiban (0)", pos: "Noun" },
  橋: { mora: ["は", "し"], pitchPattern: [0, 1], pitchType: "Odaka (2)", pos: "Noun" },
  箸: { mora: ["は", "し"], pitchPattern: [1, 0], pitchType: "Atamadaka (1)", pos: "Noun" },
  花: { mora: ["は", "な"], pitchPattern: [0, 1], pitchType: "Odaka (2)", pos: "Noun" },
  鼻: { mora: ["は", "な"], pitchPattern: [0, 1], pitchType: "Heiban (0)", pos: "Noun" },
  毎日: { mora: ["ま", "い", "に", "ち"], pitchPattern: [1, 0, 0, 0], pitchType: "Atamadaka (1)", pos: "Noun / Adv" },
  明日: { mora: ["あ", "し", "た"], pitchPattern: [0, 1, 1], pitchType: "Odaka (3)", pos: "Noun" },
  昨日: { mora: ["き", "の", "う"], pitchPattern: [0, 1, 0], pitchType: "Nakadaka (2)", pos: "Noun" },
  今日: { mora: ["きょ", "う"], pitchPattern: [1, 0], pitchType: "Atamadaka (1)", pos: "Noun" },
  電車: { mora: ["で", "ん", "しゃ"], pitchPattern: [0, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  会社: { mora: ["か", "い", "しゃ"], pitchPattern: [0, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  会議: { mora: ["か", "い", "ぎ"], pitchPattern: [1, 0, 0], pitchType: "Atamadaka (1)", pos: "Noun / Suru" },
  仕事: { mora: ["し", "ご", "と"], pitchPattern: [0, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  勉強: { mora: ["べ", "ん", "きょ", "う"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  大学: { mora: ["だ", "い", "が", "く"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  学生: { mora: ["が", "く", "せ", "い"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  友達: { mora: ["と", "も", "だ", "ち"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  家族: { mora: ["か", "ぞ", "く"], pitchPattern: [1, 0, 0], pitchType: "Atamadaka (1)", pos: "Noun" },
  天気: { mora: ["て", "ん", "き"], pitchPattern: [1, 0, 0], pitchType: "Atamadaka (1)", pos: "Noun" },
  季節: { mora: ["き", "せ", "つ"], pitchPattern: [0, 1, 0], pitchType: "Nakadaka (2)", pos: "Noun" },
  音楽: { mora: ["お", "ん", "が", "く"], pitchPattern: [1, 0, 0, 0], pitchType: "Atamadaka (1)", pos: "Noun" },
  映画: { mora: ["え", "い", "が"], pitchPattern: [0, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  旅行: { mora: ["りょ", "こ", "う"], pitchPattern: [0, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  予約: { mora: ["よ", "や", "く"], pitchPattern: [0, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  問題: { mora: ["も", "ん", "だ", "い"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  必要: { mora: ["ひ", "つ", "よ", "う"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Na-Adj / Noun" },
  大切: { mora: ["た", "い", "せ", "つ"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Na-Adj" },
  簡単: { mora: ["か", "ん", "た", "ん"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Na-Adj" },
  複雑: { mora: ["ふ", "く", "ざ", "つ"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Na-Adj" },
  説明: { mora: ["せ", "つ", "め", "い"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  練習: { mora: ["れ", "ん", "しゅ", "う"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  復習: { mora: ["ふ", "く", "しゅ", "う"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
  目標: { mora: ["も", "く", "ひょ", "う"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun" },
  計画: { mora: ["け", "い", "か", "く"], pitchPattern: [0, 1, 1, 1], pitchType: "Heiban (0)", pos: "Noun / Suru" },
};

/**
 * Looks up a verified pitch accent entry by dictionary character or stripped surface.
 */
export function getPitchAccentEntry(character: string): PitchAccentEntry | null {
  const clean = character.replace(/[（(][^）)]*[）)]/g, "").trim();
  return JAPANESE_PITCH_ACCENT_DB[clean] ?? JAPANESE_PITCH_ACCENT_DB[character] ?? null;
}

/**
 * Splits a Pinyin string into syllables and detects each syllable's Mandarin tone (1..5)
 * for color-coded display (--tone-1 .. --tone-5).
 */
export function parsePinyinSyllablesWithTones(pinyin: string): PinyinToneSyllable[] {
  const firstCandidate = pinyin.split(/[/(（]/)[0]?.trim() || pinyin.trim();
  const rawTokens = firstCandidate.split(/\s+/).filter(Boolean);
  return rawTokens.map((tok) => {
    const { tone } = detectPinyinSyllableTone(tok.replace(/[.,!?，。！？]/g, ""));
    return { text: tok, tone };
  });
}
