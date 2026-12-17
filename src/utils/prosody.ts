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
export const JAPANESE_PITCH_ACCENT_DB: Record<string, PitchAccentEntry> = {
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
