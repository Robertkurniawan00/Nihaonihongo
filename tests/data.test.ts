import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  HSK1_CORE_WORDS,
  KANA_CHART,
  JLPT_N5_KANJI_CORE,
  GRAMMAR_MODULES,
  READING_PASSAGES,
} from "../src/data/authenticModules.ts";
import {
  EXTENDED_KANA_LIST,
  EXTENDED_KANJI_LIST,
  VOCAB_EXTENDED_BANK,
} from "../src/data/extendedKanaData.ts";
import {
  HANZI_RADICAL_PUZZLES,
  HSK_EXTRA_MOCK_QUESTIONS,
  HSK_GRAMMAR_MODULES,
  HSK_VOCAB_BANK,
} from "../src/data/hskExtendedData.ts";
import {
  ALL_MOCK_QUESTIONS,
  ALL_GRAMMAR_MODULES,
  EXPANDED_GRAMMAR_MODULES,
  EXPANDED_MOCK_QUESTIONS,
} from "../src/data/expandedExamBank.ts";
import {
  buildFlashcardPackForLevel,
  buildGeneratedMockQuestions,
  buildGrammarClozePack,
} from "../src/data/generatedQuestionBank.ts";
import {
  RADICAL_BUILD_PUZZLES,
  ROLEPLAY_SCENARIOS,
} from "../src/data/roleplayAndRadicals.ts";
import { TEXTBOOK_SERIES, TEXTBOOK_UNITS } from "../src/data/textbookModules.ts";
import { MOCK_QUESTIONS, BATTLE_DRILL_POOL } from "../src/data/curriculumData.ts";
import { MINIMAL_PAIR_DRILLS } from "../src/data/listeningData.ts";
import { SENTENCE_SCRAMBLE_ITEMS } from "../src/data/sentenceScrambleData.ts";
import { GUIDED_TEACHER_LESSONS, TEACHER_KB_ENTRIES } from "../src/data/virtualTeacherLessons.ts";
import { TRANSLATIONS } from "../src/i18n/translations.ts";

test("Authentic datasets have valid structure and in-bounds answer indices", () => {
  assert.equal(KANA_CHART.length, 46);

  for (const q of MOCK_QUESTIONS) {
    assert.ok(q.correct >= 0 && q.correct < q.options.length, `Invalid mock answer index: ${q.id}`);
  }
  for (const g of GRAMMAR_MODULES) {
    assert.ok(g.drillAnswer >= 0 && g.drillAnswer < g.drillOptions.length, `Invalid grammar drill index: ${g.id}`);
  }
  for (const r of READING_PASSAGES) {
    assert.ok(r.questions.length > 0, `Empty reading questions: ${r.id}`);
    for (const rq of r.questions) {
      assert.ok(rq.correct >= 0 && rq.correct < rq.options.length, `Invalid reading answer index: ${r.id}`);
    }
  }

  const seriesIds = new Set(TEXTBOOK_SERIES.map((s) => s.id));
  for (const required of [
    "irodori",
    "marugoto",
    "minna",
    "genki",
    "quartet",
    "tobira",
    "try_jlpt",
    "somatome",
    "shinkanzen",
    "basic_kanji",
    "hsk_standard",
    "npcr",
    "boya",
  ] as const) {
    assert.ok(seriesIds.has(required), `Missing textbook series: ${required}`);
    assert.ok(TEXTBOOK_UNITS.some((u) => u.series === required), `Series has no units: ${required}`);
  }

  for (const unit of TEXTBOOK_UNITS) {
    assert.ok(seriesIds.has(unit.series), `Unknown series in unit: ${unit.id}`);
    assert.ok(
      unit.drill.correct >= 0 && unit.drill.correct < unit.drill.options.length,
      `Invalid textbook drill answer: ${unit.id}`
    );
  }

  for (const sb of SENTENCE_SCRAMBLE_ITEMS) {
    assert.equal(sb.correctTokens.length, sb.scrambledTokens.length, `Token length mismatch: ${sb.id}`);
    assert.deepEqual([...sb.correctTokens].sort(), [...sb.scrambledTokens].sort(), `Token mismatch: ${sb.id}`);
  }

  for (const b of BATTLE_DRILL_POOL) {
    assert.ok(b.options.includes(b.answer), `Recall drill answer missing: ${b.id}`);
    assert.ok(b.optionsEn.includes(b.answerEn), `Recall drill EN answer missing: ${b.id}`);
  }
});

test("Guided Virtual Teacher lessons have aligned per-option diagnostic feedback", () => {
  assert.ok(GUIDED_TEACHER_LESSONS.length >= 8);
  assert.ok(TEACHER_KB_ENTRIES.length >= 6);

  for (const lesson of GUIDED_TEACHER_LESSONS) {
    assert.ok(lesson.steps.length >= 1);
    for (const step of lesson.steps) {
      assert.ok(step.correctIndex >= 0 && step.correctIndex < step.options.length);
      assert.equal(step.optionFeedbacks.length, step.options.length, `Feedback count mismatch in ${lesson.id}`);
    }
  }
});

test("Multi-language en/id dictionaries have complete key parity", () => {
  const idKeys = Object.keys(TRANSLATIONS.id).sort();
  const enKeys = Object.keys(TRANSLATIONS.en).sort();
  assert.deepEqual(enKeys, idKeys, "Mismatch between id and en translation keys");

  for (const key of idKeys) {
    assert.equal(typeof TRANSLATIONS.id[key as keyof typeof TRANSLATIONS.id], "string");
    assert.equal(typeof TRANSLATIONS.en[key as keyof typeof TRANSLATIONS.en], "string");
    assert.ok(TRANSLATIONS.id[key as keyof typeof TRANSLATIONS.id].length > 0, `Empty ID translation: ${key}`);
    if (key !== "remainingHoursPrefix") {
      assert.ok(TRANSLATIONS.en[key as keyof typeof TRANSLATIONS.en].length > 0, `Empty EN translation: ${key}`);
    }
  }
});

test("Bilingual Mock Questions and Minimal Pair drills are valid across EN and ID", () => {
  assert.ok(MOCK_QUESTIONS.filter((q) => q.program === "JLPT").length >= 10);
  assert.ok(MOCK_QUESTIONS.filter((q) => q.program === "HSK").length >= 10);

  for (const q of MOCK_QUESTIONS) {
    assert.ok(q.qEn.length > 0 && q.explanationEn.length > 0, `Missing EN text in ${q.id}`);
    assert.equal(q.optionsEn.length, q.options.length, `Options length mismatch in ${q.id}`);
    assert.ok(q.correct >= 0 && q.correct < q.options.length);
  }

  assert.ok(MINIMAL_PAIR_DRILLS.some((m) => m.program === "JLPT"));
  assert.ok(MINIMAL_PAIR_DRILLS.some((m) => m.program === "HSK"));
  for (const mp of MINIMAL_PAIR_DRILLS) {
    assert.ok(mp.correctIndex >= 0 && mp.correctIndex < mp.options.length, `Invalid MP index ${mp.id}`);
    assert.ok(mp.promptId.length > 0 && mp.promptEn.length > 0);
    assert.ok(mp.noteId.length > 0 && mp.noteEn.length > 0);
  }
});

test("Extended JLPT and HSK banks have zero duplicates, zero stale brands, and full tier coverage", () => {
  const allKana = [...KANA_CHART.map((k) => k.kana), ...EXTENDED_KANA_LIST.map((k) => k.kana)];
  assert.equal(allKana.length, 104);
  assert.equal(new Set(allKana).size, 104);

  const coreKanjiChars = new Set(JLPT_N5_KANJI_CORE.map((k) => k.kanji));
  const extKanjiChars = EXTENDED_KANJI_LIST.map((k) => k.kanji);
  assert.equal(new Set(extKanjiChars).size, extKanjiChars.length);
  for (const ch of extKanjiChars) {
    assert.ok(!coreKanjiChars.has(ch), `Extended kanji overlaps core kanji: ${ch}`);
  }

  const vocabKeys = VOCAB_EXTENDED_BANK.map((v) => `${v.jlpt}:${v.word}`);
  assert.equal(new Set(vocabKeys).size, vocabKeys.length);
  assert.ok(VOCAB_EXTENDED_BANK.length >= 600);

  const mockIds = ALL_MOCK_QUESTIONS.map((q) => q.id);
  assert.equal(new Set(mockIds).size, mockIds.length);
  assert.ok(ALL_MOCK_QUESTIONS.length >= 210, `Expected >=210 mocks, got ${ALL_MOCK_QUESTIONS.length}`);
  const mockPrompts = ALL_MOCK_QUESTIONS.map((q) => `${q.program}:${q.q}`);
  assert.equal(new Set(mockPrompts).size, mockPrompts.length);

  const grammarIds = ALL_GRAMMAR_MODULES.map((g) => g.id);
  assert.equal(new Set(grammarIds).size, grammarIds.length);
  assert.ok(ALL_GRAMMAR_MODULES.length >= 90, `Expected >=90 grammar items, got ${ALL_GRAMMAR_MODULES.length}`);
  const grammarKeys = ALL_GRAMMAR_MODULES.map((g) => `${g.program}:${g.level}:${g.pattern}`);
  assert.equal(new Set(grammarKeys).size, grammarKeys.length);

  assert.ok(READING_PASSAGES.length >= 15, `Expected >=15 reading passages, got ${READING_PASSAGES.length}`);
  assert.ok(SENTENCE_SCRAMBLE_ITEMS.length >= 19, `Expected >=19 sentence scrambles, got ${SENTENCE_SCRAMBLE_ITEMS.length}`);

  assert.ok(RADICAL_BUILD_PUZZLES.length >= 20);
  assert.equal(new Set(RADICAL_BUILD_PUZZLES.map((p) => p.kanji)).size, RADICAL_BUILD_PUZZLES.length);
  assert.ok(ROLEPLAY_SCENARIOS.length >= 5);
  assert.ok(MINIMAL_PAIR_DRILLS.length >= 14);
  assert.ok(TEACHER_KB_ENTRIES.length >= 14);

  const coreHsk = new Set(HSK1_CORE_WORDS.map((w) => w.hanzi));
  const hskKeys = new Set<string>();
  assert.ok(HSK_VOCAB_BANK.length >= 100);
  for (const v of HSK_VOCAB_BANK) {
    assert.ok(!coreHsk.has(v.hanzi), `HSK extended vocab overlaps core: ${v.hanzi}`);
    const key = `${v.level}:${v.hanzi}`;
    assert.ok(!hskKeys.has(key), `Duplicate HSK vocab: ${key}`);
    hskKeys.add(key);
    assert.ok(v.meaningId.length > 0 && v.meaningEn.length > 0);
  }

  assert.equal(HANZI_RADICAL_PUZZLES.length, 12);
  assert.equal(HSK_GRAMMAR_MODULES.length, 24);
  assert.equal(HSK_EXTRA_MOCK_QUESTIONS.length, 10);

  for (const q of EXPANDED_MOCK_QUESTIONS) {
    assert.equal(/\bPembahasan\b/i.test(q.explanationEn), false, `Untranslated explanationEn: ${q.id}`);
    assert.equal(/\((Pilih|Apa )/i.test(q.qEn), false, `Untranslated qEn prompt: ${q.id}`);
  }
  for (const g of EXPANDED_GRAMMAR_MODULES) {
    assert.ok(g.meaningEn && g.meaningEn !== g.meaning, `Missing meaningEn: ${g.id}`);
    assert.ok(g.drillQuestionEn && g.drillOptionsEn?.length === g.drillOptions.length, `Missing EN drill: ${g.id}`);
  }

  for (const lvl of ["N5", "N4", "N3", "N2", "N1", "HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"]) {
    assert.ok(READING_PASSAGES.some((r) => r.level === lvl), `Missing reading passage for ${lvl}`);
    assert.ok(SENTENCE_SCRAMBLE_ITEMS.some((s) => s.level === lvl), `Missing sentence scramble for ${lvl}`);
  }

  for (const dataFile of ["extendedKanaData.ts", "expandedExamBank.ts", "roleplayAndRadicals.ts"]) {
    const content = fs.readFileSync(path.join(process.cwd(), "src", "data", dataFile), "utf-8");
    assert.equal(/\b(Schatetsu|IndJapan|Japan Tech Career|Migii)\b/i.test(content), false, `Stale ref in ${dataFile}`);
  }
});

test("Generated mock question bank exceeds 1,500 unique bilingual items and 900+ flashcards", () => {
  const generated = buildGeneratedMockQuestions();
  assert.ok(generated.length >= 1300, `Expected >=1300 generated questions, got ${generated.length}`);

  const combined = [...ALL_MOCK_QUESTIONS, ...HSK_EXTRA_MOCK_QUESTIONS, ...generated];
  assert.ok(combined.length >= 1500, `Expected >=1500 total mocks, got ${combined.length}`);
  assert.equal(new Set(combined.map((q) => q.id)).size, combined.length, "Duplicate mock ID found");

  for (const q of generated) {
    assert.ok(q.correct >= 0 && q.correct < q.options.length, `Invalid correct index in ${q.id}`);
    assert.equal(q.options.length, 4, `Expected 4 options in ${q.id}`);
    assert.equal(q.optionsEn.length, 4, `Expected 4 EN options in ${q.id}`);
  }

  for (const [prog, sec] of [
    ["JLPT", "moji_goi"],
    ["JLPT", "bunpo"],
    ["JLPT", "dokkai"],
    ["JLPT", "choukai"],
    ["HSK", "listening"],
    ["HSK", "grammar"],
    ["HSK", "reading"],
  ] as const) {
    const count = combined.filter(
      (q) =>
        q.program === prog &&
        (q.section === sec || (sec === "bunpo" && q.section === "bunpou"))
    ).length;
    assert.ok(count >= 100, `Expected >=100 items for ${prog}:${sec}, got ${count}`);
  }

  const jpPack = buildFlashcardPackForLevel("JLPT", "ALL", 0);
  const zhPack = buildFlashcardPackForLevel("HSK", "ALL", 0);
  assert.ok(jpPack.length + zhPack.length >= 1000, `Expected >=1000 pack flashcards, got ${jpPack.length + zhPack.length}`);

  const jpCloze = buildGrammarClozePack("JLPT", "ALL", 0);
  const zhCloze = buildGrammarClozePack("HSK", "ALL", 0);
  assert.ok(jpCloze.length >= 30 && zhCloze.length >= 20, "Expected grammar cloze packs for both JLPT and HSK");
});
