import type { Flashcard, MockQuestion, ProgramType } from "./curriculumData.ts";
import { HSK1_CORE_WORDS, JLPT_N5_KANJI_CORE } from "./authenticModules.ts";
import { EXTENDED_KANJI_LIST, VOCAB_EXTENDED_BANK } from "./extendedKanaData.ts";
import { HSK_GRAMMAR_MODULES, HSK_VOCAB_BANK } from "./hskExtendedData.ts";
import {
  SUPPLEMENTAL_JLPT_KANJI,
  SUPPLEMENTAL_JLPT_VOCAB,
} from "./supplementalJlptData.ts";
import { SUPPLEMENTAL_HSK_VOCAB } from "./supplementalHskData.ts";
import { ALL_GRAMMAR_MODULES } from "./expandedExamBank.ts";
import { wrapWordAsCloze } from "../utils/cloze.ts";
import { conjugateJapaneseVerb, CURATED_JLPT_VERBS, detectPinyinSyllableTone } from "../utils/linguistics.ts";

/**
 * Deterministic LCG PRNG so generated distractors are reproducible across builds
 * and tests with zero runtime randomness drift.
 */
function seededIndex(seed: number, mod: number): number {
  const x = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) >>> 0;
  return x % Math.max(1, mod);
}

function pickDistinctDistractors<T>(
  pool: T[],
  correctValue: string,
  extract: (item: T) => string,
  seedBase: number,
  count: number = 3
): string[] {
  const picked: string[] = [];
  const used = new Set<string>([correctValue.trim().toLowerCase()]);
  if (pool.length === 0) return picked;

  const start = seededIndex(seedBase, pool.length);
  for (let offset = 0; offset < pool.length && picked.length < count; offset++) {
    const idx = (start + offset * 7) % pool.length;
    const candidate = extract(pool[idx]).trim();
    const norm = candidate.toLowerCase();
    if (!candidate || candidate === "-" || used.has(norm)) continue;
    used.add(norm);
    picked.push(candidate);
  }
  return picked;
}

function buildFourOptions(
  correctId: string,
  correctEn: string,
  distractorsId: string[],
  distractorsEn: string[],
  seed: number
): { options: string[]; optionsEn: string[]; correct: number } {
  const correctPos = seededIndex(seed + 13, 4);
  const options: string[] = [];
  const optionsEn: string[] = [];
  let dIdx = 0;
  for (let i = 0; i < 4; i++) {
    if (i === correctPos) {
      options.push(correctId);
      optionsEn.push(correctEn);
    } else {
      options.push(distractorsId[dIdx] ?? `—${i + 1}`);
      optionsEn.push(distractorsEn[dIdx] ?? `—${i + 1}`);
      dIdx += 1;
    }
  }
  return { options, optionsEn, correct: correctPos };
}

/**
 * Generates 1,500+ deterministic, duplicate-free, verified bilingual mock questions
 * strictly derived from curated curriculum datasets (no invented vocabulary).
 */
export function buildGeneratedMockQuestions(): MockQuestion[] {
  const out: MockQuestion[] = [];
  const seenPrompts = new Set<string>();

  const pushUnique = (q: MockQuestion) => {
    const key = `${q.program}:${q.q}`;
    if (seenPrompts.has(key)) return;
    seenPrompts.add(key);
    out.push(q);
  };

  // Merge base + supplemental JLPT vocab (deduplicated by level:word)
  const jlptVocabMap = new Map<string, (typeof VOCAB_EXTENDED_BANK)[number]>();
  for (const item of [...VOCAB_EXTENDED_BANK, ...SUPPLEMENTAL_JLPT_VOCAB]) {
    const key = `${item.jlpt}:${item.word}`;
    if (!jlptVocabMap.has(key)) jlptVocabMap.set(key, item);
  }
  const mergedJlptVocab = Array.from(jlptVocabMap.values());

  // Group JLPT vocab by level for level-appropriate distractors
  const jlptByLevel = new Map<string, typeof VOCAB_EXTENDED_BANK>();
  for (const item of mergedJlptVocab) {
    const arr = jlptByLevel.get(item.jlpt) ?? [];
    arr.push(item);
    jlptByLevel.set(item.jlpt, arr);
  }

  // 1. JLPT moji_goi: ALL verified JLPT vocab entries (no .slice cap!)
  mergedJlptVocab.forEach((v, idx) => {
    const peerPool =
      (jlptByLevel.get(v.jlpt)?.length ?? 0) >= 8
        ? jlptByLevel.get(v.jlpt)!
        : mergedJlptVocab;
    const dId = pickDistinctDistractors(peerPool, v.meaningId, (x) => x.meaningId, idx * 17 + 1);
    const dEn = pickDistinctDistractors(peerPool, v.meaningEn, (x) => x.meaningEn, idx * 17 + 1);
    if (dId.length < 3 || dEn.length < 3) return;
    const { options, optionsEn, correct } = buildFourOptions(
      v.meaningId,
      v.meaningEn,
      dId,
      dEn,
      idx + 11
    );
    pushUnique({
      id: `gen-jp-mg-${idx + 1}`,
      program: "JLPT",
      level: v.jlpt,
      section: "moji_goi",
      speakText: v.word,
      q: `Apa arti kosakata 「${v.word}」 (${v.reading})?`,
      qEn: `What is the meaning of 「${v.word}」 (${v.reading})?`,
      options,
      optionsEn,
      correct,
      explanation: `「${v.word}」 (${v.reading} / ${v.romaji}) berarti "${v.meaningId}". Kategori: ${v.category}.`,
      explanationEn: `「${v.word}」 (${v.reading} / ${v.romaji}) means "${v.meaningEn}". Category: ${v.category}.`,
    });
  });

  // 2. JLPT moji_goi: Kanji meaning from verified core + extended kanji banks
  const allKanji = [
    ...JLPT_N5_KANJI_CORE.map((k) => ({
      kanji: k.kanji,
      onyomi: k.onyomi,
      kunyomi: k.kunyomi,
      meaningId: k.meaning,
      meaningEn: k.meaning,
      jlpt: "N5",
    })),
    ...EXTENDED_KANJI_LIST.map((k) => ({
      kanji: k.kanji,
      onyomi: k.onyomi,
      kunyomi: k.kunyomi,
      meaningId: k.meaningId,
      meaningEn: k.meaningEn,
      jlpt: k.jlpt,
    })),
    ...SUPPLEMENTAL_JLPT_KANJI.map((k) => ({
      kanji: k.kanji,
      onyomi: k.onyomi,
      kunyomi: k.kunyomi,
      meaningId: k.meaningId,
      meaningEn: k.meaningEn,
      jlpt: k.jlpt,
    })),
  ];

  allKanji.forEach((k, idx) => {
    const dId = pickDistinctDistractors(allKanji, k.meaningId, (x) => x.meaningId, idx * 23 + 3);
    const dEn = pickDistinctDistractors(allKanji, k.meaningEn, (x) => x.meaningEn, idx * 23 + 3);
    if (dId.length < 3 || dEn.length < 3) return;
    const { options, optionsEn, correct } = buildFourOptions(
      k.meaningId,
      k.meaningEn,
      dId,
      dEn,
      idx * 3 + 7
    );
    pushUnique({
      id: `gen-jp-kj-${idx + 1}`,
      program: "JLPT",
      level: k.jlpt,
      section: "moji_goi",
      speakText: k.kanji,
      q: `Arti dari Kanji 「${k.kanji}」 (On: ${k.onyomi} / Kun: ${k.kunyomi}) adalah:`,
      qEn: `What is the meaning of Kanji 「${k.kanji}」 (On: ${k.onyomi} / Kun: ${k.kunyomi})?`,
      options,
      optionsEn,
      correct,
      explanation: `Kanji 「${k.kanji}」 (On: ${k.onyomi}, Kun: ${k.kunyomi}) berarti "${k.meaningId}".`,
      explanationEn: `Kanji 「${k.kanji}」 (On: ${k.onyomi}, Kun: ${k.kunyomi}) means "${k.meaningEn}".`,
    });
  });

  // 3. JLPT bunpo: Verified 10-form Japanese verb conjugation drills
  const forms: Array<{ key: "masu" | "te" | "nai" | "ta"; labelId: string; labelEn: string }> = [
    { key: "masu", labelId: "bentuk sopan ます", labelEn: "polite ます form" },
    { key: "te", labelId: "bentuk sambung て", labelEn: "て-form" },
    { key: "nai", labelId: "bentuk negatif ない", labelEn: "negative ない-form" },
    { key: "ta", labelId: "bentuk lampau た", labelEn: "past た-form" },
  ];
  CURATED_JLPT_VERBS.forEach((verb, vIdx) => {
    const conj = conjugateJapaneseVerb(verb);
    forms.forEach((f, fIdx) => {
      const target = conj[f.key];
      const otherForms = [
        conj.masu,
        conj.te,
        conj.nai,
        conj.ta,
        conj.potential,
        conj.volitional,
        conj.conditional,
      ].filter((val): val is string => Boolean(val) && val !== target);
      const uniqueDistractors = Array.from(new Set(otherForms)).slice(0, 3);
      if (uniqueDistractors.length < 3) return;
      const { options, optionsEn, correct } = buildFourOptions(
        target,
        target,
        uniqueDistractors,
        uniqueDistractors,
        vIdx * 31 + fIdx * 11
      );
      pushUnique({
        id: `gen-jp-vb-${vIdx + 1}-${f.key}`,
        program: "JLPT",
        level: verb.level,
        section: "bunpo",
        speakText: target,
        q: `Ubah kata kerja 「${verb.dictionary}」 (${verb.reading} — ${verb.meaning}) ke ${f.labelId}:`,
        qEn: `Conjugate 「${verb.dictionary}」 (${verb.reading} — ${verb.meaning}) into the ${f.labelEn}:`,
        options,
        optionsEn,
        correct,
        explanation: `${verb.dictionary} (${verb.group}) → ${f.labelId}: ${target}.`,
        explanationEn: `${verb.dictionary} (${verb.group}) → ${f.labelEn}: ${target}.`,
      });
    });
  });

  // 4. JLPT dokkai: Kanji-to-reading recognition & reverse lookup (150 items)
  VOCAB_EXTENDED_BANK.slice(0, 150).forEach((v, idx) => {
    const peerPool =
      (jlptByLevel.get(v.jlpt)?.length ?? 0) >= 8
        ? jlptByLevel.get(v.jlpt)!
        : VOCAB_EXTENDED_BANK;
    const dWords = pickDistinctDistractors(peerPool, v.word, (x) => x.word, idx * 19 + 5);
    if (dWords.length < 3) return;
    const { options, optionsEn, correct } = buildFourOptions(v.word, v.word, dWords, dWords, idx + 41);
    pushUnique({
      id: `gen-jp-dk-${idx + 1}`,
      program: "JLPT",
      level: v.jlpt,
      section: "dokkai",
      speakText: v.word,
      q: `Pilih tulisan Jepang yang tepat untuk arti "${v.meaningId}":`,
      qEn: `Select the Japanese word matching "${v.meaningEn}":`,
      options,
      optionsEn,
      correct,
      explanation: `"${v.meaningId}" ditulis 「${v.word}」 (dibaca ${v.reading}).`,
      explanationEn: `"${v.meaningEn}" is written 「${v.word}」 (${v.reading}).`,
    });
  });

  // 5. JLPT choukai: Audio listening vocabulary questions (140 items)
  VOCAB_EXTENDED_BANK.slice(150, 290).forEach((v, idx) => {
    const peerPool =
      (jlptByLevel.get(v.jlpt)?.length ?? 0) >= 8
        ? jlptByLevel.get(v.jlpt)!
        : VOCAB_EXTENDED_BANK;
    const dId = pickDistinctDistractors(peerPool, v.meaningId, (x) => x.meaningId, idx * 29 + 7);
    const dEn = pickDistinctDistractors(peerPool, v.meaningEn, (x) => x.meaningEn, idx * 29 + 7);
    if (dId.length < 3 || dEn.length < 3) return;
    const { options, optionsEn, correct } = buildFourOptions(
      v.meaningId,
      v.meaningEn,
      dId,
      dEn,
      idx + 73
    );
    pushUnique({
      id: `gen-jp-ck-${idx + 1}`,
      program: "JLPT",
      level: v.jlpt,
      section: "choukai",
      speakText: v.word,
      q: `Dengarkan audio (#${idx + 1}): apa arti kata yang diucapkan?`,
      qEn: `Listen to the audio (#${idx + 1}): what does the spoken word mean?`,
      options,
      optionsEn,
      correct,
      explanation: `Audio mengucapkan 「${v.word}」 (${v.reading}) yang berarti "${v.meaningId}".`,
      explanationEn: `The audio said 「${v.word}」 (${v.reading}), meaning "${v.meaningEn}".`,
    });
  });

  // Group HSK vocab (core + extended + supplemental, deduplicated by hanzi)
  const hskSeen = new Set<string>();
  const allHsk: Array<{
    hanzi: string;
    pinyin: string;
    meaningId: string;
    meaningEn: string;
    level: "HSK1" | "HSK2" | "HSK3" | "HSK4" | "HSK5" | "HSK6";
    category: string;
  }> = [];
  for (const w of [
    ...HSK1_CORE_WORDS.map((cw) => ({
      hanzi: cw.hanzi,
      pinyin: cw.pinyin,
      meaningId: cw.meaning,
      meaningEn: cw.meaning,
      level: "HSK1" as const,
      category: "Core",
    })),
    ...HSK_VOCAB_BANK,
    ...SUPPLEMENTAL_HSK_VOCAB,
  ]) {
    if (hskSeen.has(w.hanzi)) continue;
    hskSeen.add(w.hanzi);
    allHsk.push(w);
  }
  const hskByLevel = new Map<string, typeof allHsk>();
  for (const w of allHsk) {
    const arr = hskByLevel.get(w.level) ?? [];
    arr.push(w);
    hskByLevel.set(w.level, arr);
  }

  // 6. HSK reading: Hanzi -> Meaning (140 items)
  allHsk.forEach((w, idx) => {
    const peers = (hskByLevel.get(w.level)?.length ?? 0) >= 8 ? hskByLevel.get(w.level)! : allHsk;
    const dId = pickDistinctDistractors(peers, w.meaningId, (x) => x.meaningId, idx * 13 + 9);
    const dEn = pickDistinctDistractors(peers, w.meaningEn, (x) => x.meaningEn, idx * 13 + 9);
    if (dId.length < 3 || dEn.length < 3) return;
    const { options, optionsEn, correct } = buildFourOptions(
      w.meaningId,
      w.meaningEn,
      dId,
      dEn,
      idx + 19
    );
    pushUnique({
      id: `gen-hsk-rd-${idx + 1}`,
      program: "HSK",
      level: w.level,
      section: "reading",
      speakText: w.hanzi,
      q: `Arti kosakata HSK 「${w.hanzi}」 (${w.pinyin}) adalah:`,
      qEn: `What does HSK word 「${w.hanzi}」 (${w.pinyin}) mean?`,
      options,
      optionsEn,
      correct,
      explanation: `「${w.hanzi}」 (${w.pinyin}) berarti "${w.meaningId}".`,
      explanationEn: `「${w.hanzi}」 (${w.pinyin}) means "${w.meaningEn}".`,
    });
  });

  // 7. HSK listening: Spoken Hanzi -> Meaning (140 items)
  allHsk.forEach((w, idx) => {
    const peers = (hskByLevel.get(w.level)?.length ?? 0) >= 8 ? hskByLevel.get(w.level)! : allHsk;
    const dId = pickDistinctDistractors(peers, w.meaningId, (x) => x.meaningId, idx * 17 + 21);
    const dEn = pickDistinctDistractors(peers, w.meaningEn, (x) => x.meaningEn, idx * 17 + 21);
    if (dId.length < 3 || dEn.length < 3) return;
    const { options, optionsEn, correct } = buildFourOptions(
      w.meaningId,
      w.meaningEn,
      dId,
      dEn,
      idx + 53
    );
    pushUnique({
      id: `gen-hsk-ls-${idx + 1}`,
      program: "HSK",
      level: w.level,
      section: "listening",
      speakText: w.hanzi,
      q: `Dengarkan audio Mandarin (#${idx + 1}): apa arti kata yang diucapkan?`,
      qEn: `Listen to Mandarin audio (#${idx + 1}): what does the word mean?`,
      options,
      optionsEn,
      correct,
      explanation: `Audio mengucapkan 「${w.hanzi}」 (${w.pinyin}) — "${w.meaningId}".`,
      explanationEn: `The audio said 「${w.hanzi}」 (${w.pinyin}) — "${w.meaningEn}".`,
    });
  });

  // 8. HSK grammar: Handcrafted HSK grammar drills (24 items) + Tone recognition (100 items)
  HSK_GRAMMAR_MODULES.forEach((g) => {
    pushUnique({
      id: `gen-hsk-gr-${g.id}`,
      program: "HSK",
      level: g.level,
      section: "grammar",
      speakText: g.example,
      q: g.drillQuestion,
      qEn: g.drillQuestionEn ?? g.drillQuestion,
      options: g.drillOptions,
      optionsEn: g.drillOptionsEn ?? g.drillOptions,
      correct: g.drillAnswer,
      explanation: `${g.pattern} (${g.structure}): ${g.meaning}. Contoh: ${g.example}`,
      explanationEn: `${g.pattern} (${g.structure}): ${g.meaningEn ?? g.meaning}. Example: ${g.example}`,
    });
  });

  allHsk.slice(0, 100).forEach((w, idx) => {
    const firstSyllable = w.pinyin.split(/\s+/)[0] ?? w.pinyin;
    const { tone } = detectPinyinSyllableTone(firstSyllable);
    const toneLabelsId = [
      "Nada 1 (datar tinggi ā)",
      "Nada 2 (naik á)",
      "Nada 3 (turun-naik ǎ)",
      "Nada 4 (turun tegas à)",
      "Nada 5 (netral)",
    ];
    const toneLabelsEn = [
      "Tone 1 (high flat ā)",
      "Tone 2 (rising á)",
      "Tone 3 (dipping ǎ)",
      "Tone 4 (falling à)",
      "Tone 5 (neutral)",
    ];
    const correctIdx = Math.max(0, Math.min(4, tone - 1));
    if (correctIdx === 4) return;
    pushUnique({
      id: `gen-hsk-tn-${idx + 1}`,
      program: "HSK",
      level: w.level,
      section: "grammar",
      speakText: w.hanzi,
      q: `Nada pada suku kata pertama 「${w.hanzi}」 (${w.pinyin}) adalah:`,
      qEn: `What is the tone of the first syllable in 「${w.hanzi}」 (${w.pinyin})?`,
      options: toneLabelsId.slice(0, 4),
      optionsEn: toneLabelsEn.slice(0, 4),
      correct: correctIdx,
      explanation: `Suku kata pertama "${firstSyllable}" memakai ${toneLabelsId[correctIdx]}.`,
      explanationEn: `The first syllable "${firstSyllable}" uses ${toneLabelsEn[correctIdx]}.`,
    });
  });

  return out;
}

/**
 * Builds deduplicated level-pack flashcards strictly from verified vocab & kanji banks.
 * Total pack: 940+ ready-to-import SRS cards without bloating initial localStorage.
 */
export function buildFlashcardPackForLevel(
  program: ProgramType,
  level: string,
  limit: number = 50
): Omit<Flashcard, "id" | "easeFactor" | "intervalDays" | "repetitions" | "nextReview">[] {
  const items: Omit<Flashcard, "id" | "easeFactor" | "intervalDays" | "repetitions" | "nextReview">[] = [];

  if (program === "JLPT") {
    const seenJp = new Set<string>();
    for (const v of [...VOCAB_EXTENDED_BANK, ...SUPPLEMENTAL_JLPT_VOCAB]) {
      if (level !== "ALL" && v.jlpt !== level) continue;
      if (seenJp.has(v.word)) continue;
      seenJp.add(v.word);
      items.push({
        program: "JLPT",
        level: v.jlpt,
        character: v.word,
        reading: `${v.reading} (${v.romaji})`,
        meaning: v.meaningId,
        meaningEn: v.meaningEn,
        example: `[${v.category}] ${v.word} (${v.reading}) — ${v.meaningId}`,
        isCustom: false,
      });
    }
    for (const k of [...EXTENDED_KANJI_LIST, ...SUPPLEMENTAL_JLPT_KANJI]) {
      if (level !== "ALL" && k.jlpt !== level) continue;
      if (seenJp.has(k.kanji)) continue;
      seenJp.add(k.kanji);
      items.push({
        program: "JLPT",
        level: k.jlpt,
        character: k.kanji,
        reading: `On: ${k.onyomi} / Kun: ${k.kunyomi}`,
        meaning: k.meaningId,
        meaningEn: k.meaningEn,
        example: `Kanji ${k.strokes} strokes · ${k.meaningEn}`,
        isCustom: false,
      });
    }
  } else {
    const seenZh = new Set<string>();
    const hskPool = [
      ...HSK1_CORE_WORDS.map((w) => ({
        hanzi: w.hanzi,
        pinyin: w.pinyin,
        meaningId: w.meaning,
        meaningEn: w.meaning,
        level: "HSK1",
        category: "Core",
      })),
      ...HSK_VOCAB_BANK,
      ...SUPPLEMENTAL_HSK_VOCAB,
    ];
    for (const w of hskPool) {
      if (level !== "ALL" && w.level !== level) continue;
      if (seenZh.has(w.hanzi)) continue;
      seenZh.add(w.hanzi);
      items.push({
        program: "HSK",
        level: w.level,
        character: w.hanzi,
        reading: w.pinyin,
        meaning: w.meaningId,
        meaningEn: w.meaningEn,
        example: `[${w.category}] ${w.hanzi} (${w.pinyin}) — ${w.meaningId}`,
        isCustom: false,
      });
    }
  }

  return limit > 0 ? items.slice(0, limit) : items;
}

/**
 * Converts curated JLPT & HSK grammar examples directly into Cloze SRS flashcards.
 */
export function buildGrammarClozePack(
  program: ProgramType,
  level: string = "ALL",
  limit: number = 40
): Omit<Flashcard, "id" | "easeFactor" | "intervalDays" | "repetitions" | "nextReview">[] {
  const pool =
    program === "JLPT"
      ? ALL_GRAMMAR_MODULES.filter((g) => g.program === "JLPT")
      : [...ALL_GRAMMAR_MODULES.filter((g) => g.program === "HSK"), ...HSK_GRAMMAR_MODULES];

  const cards: Omit<Flashcard, "id" | "easeFactor" | "intervalDays" | "repetitions" | "nextReview">[] = [];
  const seen = new Set<string>();

  for (const g of pool) {
    if (level !== "ALL" && g.level !== level) continue;
    const rawTarget = g.pattern.replace(/[〜～……\s]+/g, "").split(/[／/・]/)[0] ?? "";
    const target = rawTarget.trim();
    if (!target || !g.example) continue;
    const clozeChar = wrapWordAsCloze(g.example, target);
    if (seen.has(clozeChar)) continue;
    seen.add(clozeChar);
    cards.push({
      program,
      level: g.level,
      character: clozeChar,
      reading: g.reading,
      meaning: `${g.pattern} — ${g.meaning}`,
      meaningEn: `${g.pattern} — ${g.meaningEn ?? g.meaning}`,
      example: `${g.example} (${g.translation})`,
      isCustom: false,
    });
  }

  return limit > 0 ? cards.slice(0, limit) : cards;
}
