import { HSK1_CORE_WORDS, JLPT_N5_KANJI_CORE, KANA_CHART } from "./authenticModules.ts";
import { EXTENDED_KANJI_LIST, VOCAB_EXTENDED_BANK } from "./extendedKanaData.ts";
import { HSK_VOCAB_BANK } from "./hskExtendedData.ts";
import { SUPPLEMENTAL_HSK_VOCAB } from "./supplementalHskData.ts";
import { SUPPLEMENTAL_JLPT_KANJI, SUPPLEMENTAL_JLPT_VOCAB } from "./supplementalJlptData.ts";
import { ALL_GRAMMAR_MODULES } from "./expandedExamBank.ts";
import {
  normalizeReadingForSearch,
  type DictEntry,
} from "../utils/offlineDictionary.ts";

let cachedBuiltin: DictEntry[] | null = null;

/**
 * Unifies all curated JLPT & HSK curriculum datasets (including supplemental N4-N1 / HSK1-6 banks)
 * into a deduplicated, searchable offline dictionary index.
 */
export function buildBuiltinDictionaryIndex(): DictEntry[] {
  if (cachedBuiltin) return cachedBuiltin;

  const map = new Map<string, DictEntry>();
  const add = (entry: DictEntry) => {
    const key = `${entry.lang}:${entry.term}:${entry.pos === "grammar" ? "g" : "w"}`;
    if (!map.has(key)) {
      map.set(key, entry);
    }
  };

  // JLPT Vocab (extended + supplemental N4-N1)
  for (const v of [...VOCAB_EXTENDED_BANK, ...SUPPLEMENTAL_JLPT_VOCAB]) {
    add({
      id: `builtin:jp:v:${v.word}:${v.reading}`,
      lang: "JP",
      term: v.word,
      reading: v.reading,
      readingNorm: normalizeReadingForSearch(v.reading),
      romaji: v.romaji,
      meaningId: v.meaningId,
      meaningEn: v.meaningEn,
      level: v.jlpt,
      pos: v.category,
      source: "builtin",
    });
  }

  // JLPT Kanji (core N5 + extended N5-N3 + supplemental N2/N1)
  for (const k of JLPT_N5_KANJI_CORE) {
    const reading = [k.onyomi, k.kunyomi].filter((r) => r && r !== "-").join(" / ");
    add({
      id: `builtin:jp:k:${k.kanji}`,
      lang: "JP",
      term: k.kanji,
      reading: reading || "-",
      readingNorm: normalizeReadingForSearch(reading),
      meaningId: k.meaning,
      meaningEn: k.meaning,
      level: "N5",
      pos: "kanji",
      source: "builtin",
    });
  }
  for (const k of EXTENDED_KANJI_LIST) {
    const reading = [k.onyomi, k.kunyomi].filter((r) => r && r !== "-").join(" / ");
    add({
      id: `builtin:jp:k:${k.kanji}`,
      lang: "JP",
      term: k.kanji,
      reading: reading || "-",
      readingNorm: normalizeReadingForSearch(reading),
      meaningId: k.meaningId,
      meaningEn: k.meaningEn,
      level: k.jlpt,
      pos: "kanji",
      strokes: k.strokes,
      source: "builtin",
    });
  }
  for (const k of SUPPLEMENTAL_JLPT_KANJI) {
    const reading = [k.onyomi, k.kunyomi].filter((r) => r && r !== "-").join(" / ");
    add({
      id: `builtin:jp:k:${k.kanji}`,
      lang: "JP",
      term: k.kanji,
      reading: reading || "-",
      readingNorm: normalizeReadingForSearch(reading),
      meaningId: k.meaningId,
      meaningEn: k.meaningEn,
      level: k.jlpt,
      pos: "kanji",
      strokes: k.strokes,
      source: "builtin",
    });
  }

  // JLPT Kana
  for (const k of KANA_CHART) {
    add({
      id: `builtin:jp:kana:${k.kana}`,
      lang: "JP",
      term: k.kana,
      altTerm: k.katakana,
      reading: k.romaji,
      readingNorm: normalizeReadingForSearch(k.romaji),
      romaji: k.romaji,
      meaningId: `Kana "${k.romaji}"`,
      meaningEn: `Kana "${k.romaji}"`,
      level: "N5",
      pos: "kana",
      source: "builtin",
    });
  }

  // HSK Vocab (core HSK1 + extended + supplemental HSK1-6)
  for (const w of HSK1_CORE_WORDS) {
    add({
      id: `builtin:zh:v:${w.hanzi}`,
      lang: "ZH",
      term: w.hanzi,
      reading: w.pinyin,
      readingNorm: normalizeReadingForSearch(w.pinyin),
      meaningId: w.meaning,
      meaningEn: w.meaning,
      level: "HSK1",
      pos: w.category,
      source: "builtin",
    });
  }
  for (const v of [...HSK_VOCAB_BANK, ...SUPPLEMENTAL_HSK_VOCAB]) {
    add({
      id: `builtin:zh:v:${v.hanzi}`,
      lang: "ZH",
      term: v.hanzi,
      reading: v.pinyin,
      readingNorm: normalizeReadingForSearch(v.pinyin),
      meaningId: v.meaningId,
      meaningEn: v.meaningEn,
      level: v.level,
      pos: v.category,
      source: "builtin",
    });
  }

  // Grammar patterns (JLPT & HSK)
  for (const g of ALL_GRAMMAR_MODULES) {
    const lang = g.program === "HSK" ? "ZH" : "JP";
    add({
      id: `builtin:${lang.toLowerCase()}:g:${g.id}`,
      lang,
      term: g.pattern,
      reading: g.level,
      readingNorm: normalizeReadingForSearch(g.pattern),
      meaningId: g.meaning,
      meaningEn: g.meaning,
      level: g.level,
      pos: "grammar",
      source: "builtin",
    });
  }

  cachedBuiltin = Array.from(map.values());
  return cachedBuiltin;
}
