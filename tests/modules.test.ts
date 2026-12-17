import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import { addDaysISO, calculateSm2 } from "../src/utils/sm2.ts";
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
  RADICAL_BUILD_PUZZLES,
  ROLEPLAY_SCENARIOS,
} from "../src/data/roleplayAndRadicals.ts";
import { TEXTBOOK_SERIES, TEXTBOOK_UNITS } from "../src/data/textbookModules.ts";
import { MOCK_QUESTIONS, BATTLE_DRILL_POOL } from "../src/data/curriculumData.ts";
import { MINIMAL_PAIR_DRILLS } from "../src/data/listeningData.ts";
import { SENTENCE_SCRAMBLE_ITEMS } from "../src/data/sentenceScrambleData.ts";
import { FORTUNE_GACHA_POOL, MASCOT_SHOP_ITEMS } from "../src/data/rewardsData.ts";
import { GUIDED_TEACHER_LESSONS, TEACHER_KB_ENTRIES } from "../src/data/virtualTeacherLessons.ts";
import { TRANSLATIONS } from "../src/i18n/translations.ts";
import {
  computeShadowingSimilarity,
  isDictationMatch,
  sanitizeSpeechText,
  splitSpeechChunks,
} from "../src/utils/pronunciation.ts";
import { computeGlyphOverlapScore } from "../src/utils/writingEval.ts";
import {
  evaluateHsk1GraduationStatus,
  evaluateJlptN5Graduation,
  getUnlockedHskTiers,
  getUnlockedJlptTiers,
  isHskLevelLocked,
  isHskMonthLocked,
  isJlptLevelLocked,
  isJlptMonthLocked,
  HSK1_TEXTBOOK_UNIT_IDS,
  isProgramLevelLocked,
  N5_TEXTBOOK_UNIT_IDS,
  REQUIRED_HSK1_CORE_MODULES,
  REQUIRED_N5_CORE_MODULES,
} from "../src/utils/progression.ts";
import {
  analyzeMandarinPinyinSandhi,
  conjugateJapaneseVerb,
  convertNumberedPinyinToToneMarks,
  CURATED_JLPT_VERBS,
} from "../src/utils/linguistics.ts";
import {
  getPitchAccentEntry,
  parsePinyinSyllablesWithTones,
} from "../src/utils/prosody.ts";
import {
  build16WeekHeatmap,
  buildLast7DaysChart,
  buildLast14DaysHeatmap,
  buildSrs7DayForecast,
  computeProficiencyMatrix,
  computeStreak,
  exportAllBackupJson,
  getRecommendedLevelForMonth,
  getXpRankProgress,
  importAllBackupJson,
  loadBattleStats,
  loadBattleStatsForProgram,
  loadLastBackupAt,
  loadPassedExams,
  loadPreferences,
  resetAllLocalProgress,
  saveBattleStats,
  saveBattleStatsForProgram,
  savePassedExams,
  savePreferences,
} from "../src/utils/storage.ts";
import { createInitialFlashcards } from "../src/data/curriculumData.ts";

test("SM-2 first and second successful review intervals match SM-2 spec", () => {
  const first = calculateSm2("good", { repetitions: 0, intervalDays: 0, easeFactor: 2.5 }, "2026-12-14");
  assert.equal(first.repetitions, 1);
  assert.equal(first.intervalDays, 1);
  assert.equal(first.nextReview, "2026-12-15");

  const second = calculateSm2("good", first, "2026-12-15");
  assert.equal(second.repetitions, 2);
  assert.equal(second.intervalDays, 6);
  assert.equal(second.nextReview, "2026-12-21");
});

test("SM-2 resets repetitions and clamps ease factor on 'again'", () => {
  const lapsed = calculateSm2("again", { repetitions: 5, intervalDays: 30, easeFactor: 1.3 }, "2026-12-14");
  assert.equal(lapsed.repetitions, 0);
  assert.equal(lapsed.intervalDays, 1);
  assert.ok(lapsed.easeFactor >= 1.3);
});

test("addDaysISO handles month/year rollovers accurately", () => {
  assert.equal(addDaysISO("2026-12-30", 3), "2027-01-02");
});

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
    assert.ok(
      TEXTBOOK_UNITS.some((u) => u.series === required),
      `Series has no units: ${required}`
    );
  }

  for (const unit of TEXTBOOK_UNITS) {
    assert.ok(seriesIds.has(unit.series), `Unknown series in unit: ${unit.id}`);
    assert.ok(
      unit.drill.correct >= 0 && unit.drill.correct < unit.drill.options.length,
      `Invalid textbook drill answer: ${unit.id}`
    );
  }

  for (const sb of SENTENCE_SCRAMBLE_ITEMS) {
    assert.equal(
      sb.correctTokens.length,
      sb.scrambledTokens.length,
      `Token length mismatch in scramble: ${sb.id}`
    );
    assert.deepEqual(
      [...sb.correctTokens].sort(),
      [...sb.scrambledTokens].sort(),
      `Scrambled tokens do not match correct tokens: ${sb.id}`
    );
  }

  for (const b of BATTLE_DRILL_POOL) {
    assert.ok(b.options.includes(b.answer), `Battle answer missing in options: ${b.id}`);
  }
});

test("Rewards shop and fortune gacha items have valid costs and fields", () => {
  const seenIds = new Set<string>();
  for (const item of MASCOT_SHOP_ITEMS) {
    assert.ok(!seenIds.has(item.id), `Duplicate shop item id: ${item.id}`);
    seenIds.add(item.id);
    assert.ok(item.cost > 0, `Shop cost must be positive: ${item.id}`);
    assert.ok(item.name.length > 0 && item.emoji.length > 0);
  }
  assert.ok(FORTUNE_GACHA_POOL.length >= 3);
  for (const f of FORTUNE_GACHA_POOL) {
    assert.ok(f.japaneseOrChinese.length > 0 && f.meaning.length > 0);
  }
});

test("Japanese verb conjugator handles Godan, Ichidan, Irregular, and exceptions accurately", () => {
  const byDict = new Map(CURATED_JLPT_VERBS.map((v) => [v.dictionary, v]));

  const taberu = conjugateJapaneseVerb(byDict.get("食べる")!);
  assert.equal(taberu.te, "食べて");
  assert.equal(taberu.nai, "食べない");
  assert.equal(taberu.potential, "食べられる");

  const iku = conjugateJapaneseVerb(byDict.get("行く")!);
  assert.equal(iku.masu, "行きます");
  assert.equal(iku.te, "行って");
  assert.equal(iku.ta, "行った");

  const kaeru = conjugateJapaneseVerb(byDict.get("帰る")!);
  assert.equal(kaeru.te, "帰って");
  assert.equal(kaeru.nai, "帰らない");

  const kau = conjugateJapaneseVerb(byDict.get("買う")!);
  assert.equal(kau.nai, "買わない");

  const nomu = conjugateJapaneseVerb(byDict.get("飲む")!);
  assert.equal(nomu.te, "飲んで");

  const suru = conjugateJapaneseVerb(byDict.get("する")!);
  assert.equal(suru.te, "して");
  assert.equal(suru.potential, "できる");
});

test("Mandarin tone sandhi analyzer detects 3+3, bu, and yi rules deterministically", () => {
  const nihao = analyzeMandarinPinyinSandhi("nǐ hǎo");
  assert.equal(nihao.syllables[0].baseTone, 3);
  assert.equal(nihao.syllables[0].spokenTone, 2);
  assert.equal(nihao.syllables[1].spokenTone, 3);

  const bushi = analyzeMandarinPinyinSandhi("bù shì");
  assert.equal(bushi.syllables[0].spokenTone, 2);

  const yige = analyzeMandarinPinyinSandhi("yī gè");
  assert.equal(yige.syllables[0].spokenTone, 2);

  const yitian = analyzeMandarinPinyinSandhi("yī tiān");
  assert.equal(yitian.syllables[0].spokenTone, 4);
});

test("Guided Virtual Teacher lessons have aligned per-option diagnostic feedback", () => {
  assert.ok(GUIDED_TEACHER_LESSONS.length >= 8);
  assert.ok(TEACHER_KB_ENTRIES.length >= 6);

  for (const lesson of GUIDED_TEACHER_LESSONS) {
    assert.ok(lesson.steps.length >= 1);
    for (const step of lesson.steps) {
      assert.ok(step.correctIndex >= 0 && step.correctIndex < step.options.length);
      assert.equal(
        step.optionFeedbacks.length,
        step.options.length,
        `Option feedback count mismatch in ${lesson.id}`
      );
    }
  }
});

test("Japanese verb conjugator rejects invalid group endings deterministically", () => {
  assert.throws(
    () =>
      conjugateJapaneseVerb({
        dictionary: "飲む",
        reading: "のむ",
        meaning: "minum",
        group: "ichidan",
        level: "N5",
      }),
    /Ichidan/
  );
  assert.throws(
    () =>
      conjugateJapaneseVerb({
        dictionary: "abc",
        reading: "abc",
        meaning: "invalid",
        group: "godan",
        level: "N5",
      }),
    /Unsupported Godan ending/
  );
});

test("Numbered Pinyin converter and expanded N5 Godan verbs + BKB N5 gate behave accurately", () => {
  assert.equal(convertNumberedPinyinToToneMarks("ni3 hao3"), "nǐ hǎo");
  assert.equal(convertNumberedPinyinToToneMarks("lv4 yi1 ge4 bu4 yao4"), "lǜ yī gè bù yào");
  assert.equal(convertNumberedPinyinToToneMarks("peng2 you5"), "péng you");

  for (const dictForm of ["入る", "走る", "知る", "持つ"]) {
    const entry = CURATED_JLPT_VERBS.find((v) => v.dictionary === dictForm);
    assert.ok(entry, `Missing curated verb: ${dictForm}`);
    const res = conjugateJapaneseVerb(entry);
    assert.ok(res.te.endsWith("って"), `Expected Godan って form for ${dictForm}, got ${res.te}`);
  }

  assert.ok(N5_TEXTBOOK_UNIT_IDS.includes("bkb-1"));
  assert.ok(HSK1_TEXTBOOK_UNIT_IDS.includes("hsc-1-2"));

  // Extended 10-form conjugation + godan trap detection
  const kaeru = conjugateJapaneseVerb(CURATED_JLPT_VERBS.find((v) => v.dictionary === "帰る")!);
  assert.equal(kaeru.volitional, "帰ろう");
  assert.equal(kaeru.conditional, "帰れば");
  assert.equal(kaeru.passive, "帰られる");
  assert.equal(kaeru.causative, "帰らせる");

  // 3+3+3 chain & reduplication neutral tone sandhi
  const chain3 = analyzeMandarinPinyinSandhi("wǒ hěn hǎo");
  assert.equal(chain3.syllables[0].spokenTone, 2);
  assert.equal(chain3.syllables[1].spokenTone, 2);
  const redup = analyzeMandarinPinyinSandhi("kàn kàn");
  assert.equal(redup.syllables[1].spokenTone, 5);

  // Prosody contour & Pinyin tone parser
  const pitch = getPitchAccentEntry("静か");
  assert.ok(pitch && pitch.pitchType.includes("Atamadaka"));
  const syllables = parsePinyinSyllablesWithTones("nǐ hǎo ma");
  assert.deepEqual(
    syllables.map((s) => s.tone),
    [3, 3, 5]
  );
});

test("Storage analytics helpers compute streaks, XP tiers, charts, and month recommendations", () => {
  assert.equal(getRecommendedLevelForMonth("JLPT", 1), "N5");
  assert.equal(getRecommendedLevelForMonth("JLPT", 3), "N3");
  assert.equal(getRecommendedLevelForMonth("JLPT", 5), "N1");
  assert.equal(getRecommendedLevelForMonth("HSK", 1), "HSK1");
  assert.equal(getRecommendedLevelForMonth("HSK", 4), "HSK5");
  assert.equal(getRecommendedLevelForMonth("HSK", 6), "HSK6");

  const history = {
    "2026-12-13": { hours: 6, program: "JLPT" as const, blocksDone: 3 },
    "2026-12-14": { hours: 10, program: "JLPT" as const, blocksDone: 5 },
  };
  // Today (2026-12-15) = 0h still preserves yesterday's consecutive streak
  assert.equal(computeStreak(history, 0, "2026-12-15"), 2);
  // Adding today's hours increases streak to 3
  assert.equal(computeStreak(history, 2.5, "2026-12-15"), 3);

  const chart7 = buildLast7DaysChart(history, 4.5, "2026-12-15");
  assert.equal(chart7.length, 7);
  assert.equal(chart7[6].hours, 4.5);
  assert.ok(chart7[6].label.endsWith("*"));

  const heat14 = buildLast14DaysHeatmap(history, 4.5, "2026-12-15");
  assert.equal(heat14.length, 14);
  assert.equal(heat14[13].hours, 4.5);

  const starter = getXpRankProgress(150);
  assert.equal(starter.rank, "Starter");
  assert.equal(starter.nextRank, "Kanji & Hanzi Apprentice");
  assert.equal(starter.progressPct, 50);

  const grandmaster = getXpRankProgress(6500);
  assert.equal(grandmaster.rank, "NihaoNihongo Grandmaster");
  assert.equal(grandmaster.nextRank, null);
  assert.equal(grandmaster.progressPct, 100);
});

test("Backup export/import round-trips localStorage state and rejects invalid JSON", () => {
  const store = new Map<string, string>();
  const originalStorage = globalThis.localStorage;
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
      clear: () => {
        store.clear();
      },
    },
  });

  try {
    resetAllLocalProgress("2026-12-15");
    assert.equal(loadLastBackupAt(), null);
    const exported = exportAllBackupJson("2026-12-15");
    assert.ok(loadLastBackupAt() !== null, "exportAllBackupJson should record lastBackupAt");
    const parsed = JSON.parse(exported);
    assert.equal(parsed.version, 2);
    assert.ok(Array.isArray(parsed.cards) && parsed.cards.length > 0);

    parsed.xp = 1234;
    parsed.studyNotes = "Fokus Keigo N2";
    const restored = importAllBackupJson(JSON.stringify(parsed));
    assert.equal(restored.xp, 1234);
    assert.equal(restored.studyNotes, "Fokus Keigo N2");

    assert.throws(() => importAllBackupJson("{\"invalid\":true}"), /Format backup tidak valid/);
  } finally {
    if (originalStorage === undefined) {
      delete (globalThis as { localStorage?: Storage }).localStorage;
    } else {
      Object.defineProperty(globalThis, "localStorage", {
        configurable: true,
        value: originalStorage,
      });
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
    assert.ok(
      TRANSLATIONS.id[key as keyof typeof TRANSLATIONS.id].length > 0,
      `Empty ID translation for ${key}`
    );
    if (key !== "remainingHoursPrefix") {
      assert.ok(
        TRANSLATIONS.en[key as keyof typeof TRANSLATIONS.en].length > 0,
        `Empty EN translation for ${key}`
      );
    }
  }

  // Verify English day labels in 7-day chart (2026-12-15 is Tuesday)
  const enChart = buildLast7DaysChart({}, 3, "2026-12-15", "en");
  assert.equal(enChart[6].label, "Tue*");
});

test("UserPreferences and BattleStats persist and validate cleanly", () => {
  const store = new Map<string, string>();
  const originalStorage = globalThis.localStorage;
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
      clear: () => {
        store.clear();
      },
    },
  });

  try {
    savePreferences({
      program: "HSK",
      month: 5,
      speechRate: 1.25,
      timerSoundEnabled: false,
      lang: "en",
    });
    const loadedPrefs = loadPreferences();
    assert.deepEqual(loadedPrefs, {
      program: "HSK",
      month: 5,
      speechRate: 1.25,
      timerSoundEnabled: false,
      lang: "en",
      theme: "dark",
      srsDueOnly: false,
      srsNewCap: 0,
      dailyIntensityHours: 10,
      preferredVoiceJa: "",
      preferredVoiceZh: "",
    });

    // Supports switching cleanly to Doraemon Sky studio theme
    savePreferences({
      program: "JLPT",
      month: 1,
      speechRate: 1.0,
      timerSoundEnabled: true,
      lang: "id",
      theme: "doraemon",
    });
    assert.equal(loadPreferences().theme, "doraemon");

    // Guard invalid month range for JLPT (max 5)
    store.set(
      "nihaonihongo_prefs_v1",
      JSON.stringify({ program: "JLPT", month: 99, speechRate: 9, lang: "xx" })
    );
    const sanitized = loadPreferences();
    assert.equal(sanitized.program, "JLPT");
    assert.equal(sanitized.month, 1);
    assert.equal(sanitized.speechRate, 1.0);
    assert.equal(sanitized.lang, "id");

    saveBattleStats({ bestScore: 1400, bestWave: 4 });
    assert.deepEqual(loadBattleStats(), { bestScore: 1400, bestWave: 4 });

    // Verify per-program battle stats helper round-trip inside localStorage mock
    saveBattleStatsForProgram("HSK", { bestScore: 420, bestWave: 3 });
    saveBattleStatsForProgram("JLPT", { bestScore: 900, bestWave: 5 });
    assert.equal(loadBattleStatsForProgram("HSK").bestScore, 420);
    assert.equal(loadBattleStatsForProgram("JLPT").bestScore, 900);
  } finally {
    if (originalStorage === undefined) {
      delete (globalThis as { localStorage?: Storage }).localStorage;
    } else {
      Object.defineProperty(globalThis, "localStorage", {
        configurable: true,
        value: originalStorage,
      });
    }
  }
});

test("Web/Tauri icon assets and NihaoNihongo brand metadata are consistent", () => {
  const root = path.resolve(import.meta.dirname, "..");
  for (const relPath of [
    "public/app-icon.svg",
    "public/favicon-32x32.png",
    "public/apple-touch-icon.png",
    "src-tauri/icons/32x32.png",
    "src-tauri/icons/128x128.png",
    "src-tauri/icons/128x128@2x.png",
    "src-tauri/icons/icon.ico",
    "src-tauri/icons/icon.png",
  ]) {
    const full = path.join(root, relPath);
    assert.ok(fs.existsSync(full), `Missing icon file: ${relPath}`);
    assert.ok(fs.statSync(full).size > 100, `Icon file unexpectedly empty: ${relPath}`);
  }

  for (const bat of ["ONE_CLICK_OPEN.bat", "OPEN_PROJECT.bat", "BUILD_WINDOWS_APP.bat"]) {
    assert.ok(!fs.existsSync(path.join(root, bat)), `Unexpected .bat script in root: ${bat}`);
  }

  for (const rel of [
    "package.json",
    "index.html",
    "README.md",
    "LICENSE",
    "src-tauri/Cargo.toml",
    "src-tauri/tauri.conf.json",
    "audio_service/go.mod",
  ]) {
    const text = fs.readFileSync(path.join(root, rel), "utf8");
    assert.ok(
      /nihaonihongo/i.test(text),
      `Expected NihaoNihongo brand in ${rel}`
    );
    assert.ok(
      !/speedrun|polyglot/i.test(text),
      `Stale old brand reference found in ${rel}`
    );
  }
});

test("Bilingual Mock Questions and Minimal Pair drills are valid across EN and ID", () => {
  const jlptCount = MOCK_QUESTIONS.filter((q) => q.program === "JLPT").length;
  const hskCount = MOCK_QUESTIONS.filter((q) => q.program === "HSK").length;
  assert.ok(jlptCount >= 10, `Expected >= 10 JLPT mock questions, got ${jlptCount}`);
  assert.ok(hskCount >= 10, `Expected >= 10 HSK mock questions, got ${hskCount}`);

  for (const q of MOCK_QUESTIONS) {
    assert.ok(q.qEn.length > 0 && q.explanationEn.length > 0, `Missing EN text in ${q.id}`);
    assert.equal(q.optionsEn.length, q.options.length, `Options length mismatch in ${q.id}`);
    assert.ok(q.correct >= 0 && q.correct < q.options.length);
  }

  for (const b of BATTLE_DRILL_POOL) {
    assert.ok(b.optionsEn.includes(b.answerEn), `EN answer missing in BattleDrill ${b.id}`);
  }

  assert.ok(MINIMAL_PAIR_DRILLS.some((m) => m.program === "JLPT"));
  assert.ok(MINIMAL_PAIR_DRILLS.some((m) => m.program === "HSK"));
  for (const mp of MINIMAL_PAIR_DRILLS) {
    assert.ok(mp.correctIndex >= 0 && mp.correctIndex < mp.options.length, `Invalid MP index ${mp.id}`);
    assert.ok(mp.promptId.length > 0 && mp.promptEn.length > 0);
    assert.ok(mp.noteId.length > 0 && mp.noteEn.length > 0);
  }
});

test("Pronunciation helpers sanitize speech text and score shadowing similarity", () => {
  assert.equal(
    sanitizeSpeechText("【JLPT N5】 🔊 毎日日本語＿＿勉強します。\n頑張ろう！"),
    "毎日日本語, 勉強します。 頑張ろう！"
  );
  assert.equal(sanitizeSpeechText("＿＿＿"), "");
  assert.equal(computeShadowingSimilarity("おはようございます。", "おはようございます"), 100);
  assert.ok(computeShadowingSimilarity("おはようございます", "おはよう") >= 40);
  assert.equal(computeShadowingSimilarity("食べる", ""), 0);
});

test("PWA manifest, service worker, and Tauri SQLite sync commands exist", () => {
  const root = path.resolve(import.meta.dirname, "..");
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "public/manifest.json"), "utf8"));
  assert.equal(manifest.short_name, "NihaoNihongo");
  assert.ok(fs.existsSync(path.join(root, "public/sw.js")));

  const rustSrc = fs.readFileSync(path.join(root, "src-tauri/src/main.rs"), "utf8");
  for (const symbol of ["update_flashcard_sm2", "delete_flashcard", "LIMIT 14", "nihaonihongo.db"]) {
    assert.ok(rustSrc.includes(symbol), `Missing expected Tauri SQLite symbol: ${symbol}`);
  }
});

test("Writing evaluation glyph overlap scorer computes exact coverage and precision", () => {
  // Identical 2x2 shapes -> 100% F1
  const identical = computeGlyphOverlapScore(
    new Uint8Array([1, 1, 0, 0]),
    new Uint8Array([1, 1, 0, 0])
  );
  assert.equal(identical.score, 100);
  assert.equal(identical.coveragePct, 100);
  assert.equal(identical.precisionPct, 100);

  // Disjoint shapes -> 0%
  const disjoint = computeGlyphOverlapScore(
    new Uint8Array([1, 0, 0, 0]),
    new Uint8Array([0, 0, 0, 1])
  );
  assert.equal(disjoint.score, 0);

  // Partial overlap: user draws half of reference plus 1 stray pixel
  // intersection = 1, ref = 2 -> coverage 50%; user = 2 -> precision 50%; F1 = 50%
  const partial = computeGlyphOverlapScore(
    new Uint8Array([1, 1, 0, 0]),
    new Uint8Array([1, 0, 1, 0])
  );
  assert.equal(partial.coveragePct, 50);
  assert.equal(partial.precisionPct, 50);
  assert.equal(partial.score, 50);
});

test("Tauri 2 capabilities default file exists with main window permission", () => {
  const root = path.resolve(import.meta.dirname, "..");
  const capPath = path.join(root, "src-tauri/capabilities/default.json");
  assert.ok(fs.existsSync(capPath), "Expected src-tauri/capabilities/default.json");
  const cap = JSON.parse(fs.readFileSync(capPath, "utf8"));
  assert.ok(Array.isArray(cap.windows) && cap.windows.includes("main"));
  assert.ok(Array.isArray(cap.permissions) && cap.permissions.includes("core:default"));
});

test("Dictation matcher prevents substring false positives while allowing valid variants", () => {
  assert.equal(isDictationMatch("des", "Watashi wa nihonjin desu", "私は日本人です"), false);
  assert.equal(isDictationMatch("you", "Ohayou gozaimasu", "おはようございます"), false);
  assert.equal(isDictationMatch("Ohayou gozaimasu", "Ohayou gozaimasu", "おはようございます"), true);
  assert.equal(isDictationMatch("wo xihuan chi pingguo", "wǒ xǐhuān chī píngguǒ", "我喜欢吃苹果"), true);
  assert.equal(isDictationMatch("kunyomi", "onyomi / kunyomi", "訓読み"), true);
});

test("JLPT N5 graduation gate strictly locks N4+ until all 4 N5 pillars are met", () => {
  const starterCards = createInitialFlashcards("2026-12-16");

  // Starter state cannot graduate or unlock N4–N1
  const initialStatus = evaluateJlptN5Graduation({
    completedModuleIds: [],
    cards: starterCards,
    passedExams: {},
  });
  assert.equal(initialStatus.graduated, false);
  assert.equal(initialStatus.doneCount, 0);
  assert.equal(isJlptLevelLocked("N5", false), false);
  assert.equal(isJlptLevelLocked("A1 / N5", false), false);
  assert.equal(isJlptLevelLocked("N5–N4", false), false);
  assert.equal(isJlptLevelLocked("N4", false), true);
  assert.equal(isJlptLevelLocked("A2 / N4", false), true);
  assert.equal(isJlptLevelLocked("N3", false), true);
  assert.equal(isJlptLevelLocked("N1", false), true);
  assert.equal(isJlptMonthLocked(1, "JLPT", false), false);
  assert.equal(isJlptMonthLocked(2, "JLPT", false), true);
  assert.equal(isJlptMonthLocked(2, "HSK", false), false);

  // Only 70% on N5 mock exam is NOT enough (requires >= 80%)
  const almostCards = starterCards.map((c) =>
    c.program === "JLPT" && c.level === "N5" ? { ...c, intervalDays: 6 } : c
  );
  const score70 = evaluateJlptN5Graduation({
    completedModuleIds: [
      ...REQUIRED_N5_CORE_MODULES,
      "mrg-a1-1",
      "mnn-1-10",
      "vt-jlpt-wa-ga",
    ],
    cards: almostCards,
    passedExams: { "JLPT:N5": 70 },
  });
  assert.equal(score70.graduated, false);
  assert.equal(score70.doneCount, 3);

  // Meeting all 4 pillars (>= 80% exam) unlocks N4+
  const graduated = evaluateJlptN5Graduation({
    completedModuleIds: [
      ...REQUIRED_N5_CORE_MODULES,
      "mrg-a1-1",
      "mnn-1-10",
      "vt-jlpt-wa-ga",
    ],
    cards: almostCards,
    passedExams: { "JLPT:N5": 83 },
  });
  assert.equal(graduated.graduated, true);
  assert.equal(graduated.progressPct, 100);
  assert.equal(isJlptLevelLocked("N4", true), false);
  assert.equal(isJlptMonthLocked(2, "JLPT", true), false);

  // Passed exams persistence helper works cleanly
  const store = new Map<string, string>();
  const originalStorage = globalThis.localStorage;
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
      clear: () => {
        store.clear();
      },
    },
  });
  try {
    savePassedExams({ "JLPT:N5": 83 });
    assert.deepEqual(loadPassedExams(), { "JLPT:N5": 83 });
  } finally {
    if (originalStorage === undefined) {
      delete (globalThis as { localStorage?: Storage }).localStorage;
    } else {
      Object.defineProperty(globalThis, "localStorage", {
        configurable: true,
        value: originalStorage,
      });
    }
  }
});

test("Extended kana, kanji, vocab, grammar, mocks, roleplays, and radicals have zero duplicates or invalid fields", () => {
  const allKana = [...KANA_CHART.map((k) => k.kana), ...EXTENDED_KANA_LIST.map((k) => k.kana)];
  assert.equal(allKana.length, 104);
  assert.equal(new Set(allKana).size, 104, "Duplicate kana character detected");

  const coreKanjiChars = new Set(JLPT_N5_KANJI_CORE.map((k) => k.kanji));
  const extKanjiChars = EXTENDED_KANJI_LIST.map((k) => k.kanji);
  assert.equal(new Set(extKanjiChars).size, extKanjiChars.length, "Duplicate kanji inside EXTENDED_KANJI_LIST");
  for (const ch of extKanjiChars) {
    assert.ok(!coreKanjiChars.has(ch), `Extended kanji overlaps core kanji: ${ch}`);
  }

  const vocabKeys = VOCAB_EXTENDED_BANK.map((v) => `${v.jlpt}:${v.word}`);
  assert.equal(new Set(vocabKeys).size, vocabKeys.length, "Duplicate vocabulary entry");
  assert.ok(VOCAB_EXTENDED_BANK.length >= 600);

  const mockIds = ALL_MOCK_QUESTIONS.map((q) => q.id);
  assert.equal(new Set(mockIds).size, mockIds.length, "Duplicate mock question ID");
  const mockPrompts = ALL_MOCK_QUESTIONS.map((q) => `${q.program}:${q.q}`);
  assert.equal(new Set(mockPrompts).size, mockPrompts.length, "Duplicate mock question prompt");
  for (const q of ALL_MOCK_QUESTIONS) {
    assert.ok(q.correct >= 0 && q.correct < q.options.length, `Out-of-bounds mock answer: ${q.id}`);
    assert.ok(q.qEn.length > 0 && q.optionsEn.length === q.options.length, `Missing EN localization: ${q.id}`);
  }

  const grammarIds = ALL_GRAMMAR_MODULES.map((g) => g.id);
  assert.equal(new Set(grammarIds).size, grammarIds.length, "Duplicate grammar ID");
  const grammarKeys = ALL_GRAMMAR_MODULES.map((g) => `${g.program}:${g.level}:${g.pattern}`);
  assert.equal(new Set(grammarKeys).size, grammarKeys.length, "Duplicate grammar pattern");
  for (const g of ALL_GRAMMAR_MODULES) {
    assert.ok(g.drillAnswer >= 0 && g.drillAnswer < g.drillOptions.length, `Invalid grammar answer: ${g.id}`);
  }

  assert.equal(RADICAL_BUILD_PUZZLES.length, 16);
  const puzzleKanji = new Set(RADICAL_BUILD_PUZZLES.map((p) => p.kanji));
  assert.equal(puzzleKanji.size, 16, "Duplicate radical puzzle kanji");
  for (const p of RADICAL_BUILD_PUZZLES) {
    assert.equal(p.radicals.length, 2);
    assert.ok(p.distractors.length >= 3);
  }

  assert.ok(ROLEPLAY_SCENARIOS.length >= 5);
  assert.equal(new Set(ROLEPLAY_SCENARIOS.map((r) => r.id)).size, ROLEPLAY_SCENARIOS.length);

  for (const dataFile of ["extendedKanaData.ts", "expandedExamBank.ts", "roleplayAndRadicals.ts"]) {
    const content = fs.readFileSync(path.join(process.cwd(), "src", "data", dataFile), "utf-8");
    assert.equal(/\b(Schatetsu|IndJapan|Japan Tech Career)\b/i.test(content), false, `Stale brand in ${dataFile}`);
  }
});

test("splitSpeechChunks chunks long text safely and getUnlockedJlptTiers unlocks N5->N4->N3->N2->N1", () => {
  const longText =
    "昨日は友達と駅前の新しい図書館へ行きました。たくさんの日本語の本を借りて、午後まで一緒に勉強しました。それから近くの喫茶店でコーヒーを飲みながら、来月の旅行の計画について楽しく話しました。夜になって雨が降り始めたので、電車に乗って急いで家へ帰りました。";
  const chunks = splitSpeechChunks(longText, 120);
  assert.ok(chunks.length >= 2);
  for (const c of chunks) {
    assert.ok(c.length <= 120, `Chunk exceeded maxLen: ${c.length}`);
  }

  assert.deepEqual(getUnlockedJlptTiers(false, {}), ["N5"]);
  assert.deepEqual(getUnlockedJlptTiers(true, { "JLPT:N5": 85 }), ["N5", "N4"]);
  assert.deepEqual(getUnlockedJlptTiers(true, { "JLPT:N5": 85, "JLPT:N4": 74 }), ["N5", "N4"]);
  assert.deepEqual(getUnlockedJlptTiers(true, { "JLPT:N5": 85, "JLPT:N4": 80 }), ["N5", "N4", "N3"]);
  assert.deepEqual(
    getUnlockedJlptTiers(true, { "JLPT:N5": 85, "JLPT:N4": 80, "JLPT:N3": 78, "JLPT:N2": 82 }),
    ["N5", "N4", "N3", "N2", "N1"]
  );

  assert.equal(isJlptLevelLocked("N3", ["N5", "N4"]), true);
  assert.equal(isJlptLevelLocked("N4", ["N5", "N4"]), false);
  assert.equal(isJlptMonthLocked(3, "JLPT", ["N5", "N4"]), true);
  assert.equal(isJlptMonthLocked(3, "JLPT", ["N5", "N4", "N3"]), false);
});

test("HSK extended vocab bank, Hanzi radical puzzles, HSK 1->6 progression, and EN exam translations are complete", () => {
  const coreHsk = new Set(HSK1_CORE_WORDS.map((w) => w.hanzi));
  const hskKeys = new Set<string>();
  assert.ok(HSK_VOCAB_BANK.length >= 100);
  for (const v of HSK_VOCAB_BANK) {
    assert.ok(!coreHsk.has(v.hanzi), `HSK extended vocab overlaps core: ${v.hanzi}`);
    const key = `${v.level}:${v.hanzi}`;
    assert.ok(!hskKeys.has(key), `Duplicate HSK vocab entry: ${key}`);
    hskKeys.add(key);
    assert.ok(v.meaningId.length > 0 && v.meaningEn.length > 0, `Missing meaning: ${key}`);
  }

  assert.equal(HANZI_RADICAL_PUZZLES.length, 12);
  assert.equal(new Set(HANZI_RADICAL_PUZZLES.map((p) => p.hanzi)).size, 12);
  for (const p of HANZI_RADICAL_PUZZLES) {
    assert.equal(p.radicals.length, 2);
    assert.ok(p.distractors.length >= 3);
  }

  assert.deepEqual(getUnlockedHskTiers(false, {}), ["HSK1"]);
  assert.deepEqual(getUnlockedHskTiers(false, { "HSK:HSK1": 75 }), ["HSK1"]);
  assert.deepEqual(getUnlockedHskTiers(true, { "HSK:HSK1": 75 }), ["HSK1", "HSK2"]);
  assert.deepEqual(
    getUnlockedHskTiers(true, { "HSK:HSK1": 80, "HSK:HSK2": 82, "HSK:HSK3": 78 }),
    ["HSK1", "HSK2", "HSK3", "HSK4"]
  );
  assert.deepEqual(
    getUnlockedHskTiers(true, {
      "HSK:HSK1": 80,
      "HSK:HSK2": 82,
      "HSK:HSK3": 78,
      "HSK:HSK4": 79,
      "HSK:HSK5": 88,
    }),
    ["HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"]
  );
  assert.equal(isHskLevelLocked("HSK3", ["HSK1", "HSK2"]), true);
  assert.equal(isHskLevelLocked("HSK1–3", ["HSK1", "HSK2"]), false);
  assert.equal(isHskMonthLocked(2, "HSK", ["HSK1"]), true);
  assert.equal(isHskMonthLocked(2, "HSK", ["HSK1", "HSK2"]), false);
  assert.equal(isProgramLevelLocked("HSK", "HSK4", ["N5"], ["HSK1", "HSK2"]), true);

  for (const q of EXPANDED_MOCK_QUESTIONS) {
    assert.equal(/\bPembahasan\b/i.test(q.explanationEn), false, `Untranslated explanationEn: ${q.id}`);
    assert.equal(/\((Pilih|Apa )/i.test(q.qEn), false, `Untranslated qEn prompt: ${q.id}`);
  }
  for (const g of EXPANDED_GRAMMAR_MODULES) {
    assert.ok(g.meaningEn && g.meaningEn !== g.meaning, `Missing meaningEn: ${g.id}`);
    assert.ok(g.drillQuestionEn && g.drillOptionsEn?.length === g.drillOptions.length, `Missing EN drill: ${g.id}`);
  }

  // HSK expanded grammar (24) & HSK6 extra mocks (10)
  assert.equal(HSK_GRAMMAR_MODULES.length, 24);
  const allGramIds = new Set([...ALL_GRAMMAR_MODULES, ...HSK_GRAMMAR_MODULES].map((g) => g.id));
  assert.equal(allGramIds.size, ALL_GRAMMAR_MODULES.length + HSK_GRAMMAR_MODULES.length);
  for (const hg of HSK_GRAMMAR_MODULES) {
    assert.equal(hg.program, "HSK");
    assert.ok(hg.meaningEn && hg.drillQuestionEn && hg.drillOptionsEn?.length === hg.drillOptions.length);
    assert.ok(hg.drillAnswer >= 0 && hg.drillAnswer < hg.drillOptions.length);
  }

  assert.equal(HSK_EXTRA_MOCK_QUESTIONS.length, 10);
  const combinedMockIds = new Set([...ALL_MOCK_QUESTIONS, ...HSK_EXTRA_MOCK_QUESTIONS].map((q) => q.id));
  assert.equal(combinedMockIds.size, ALL_MOCK_QUESTIONS.length + HSK_EXTRA_MOCK_QUESTIONS.length);
  for (const hq of HSK_EXTRA_MOCK_QUESTIONS) {
    assert.equal(hq.program, "HSK");
    assert.equal(hq.level, "HSK6");
    assert.ok(hq.correct >= 0 && hq.correct < hq.options.length);
  }

  // Full tier coverage across Readings & Sentence Scrambles
  for (const lvl of ["N5", "N4", "N3", "N2", "N1", "HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"]) {
    assert.ok(READING_PASSAGES.some((r) => r.level === lvl), `Missing reading passage for ${lvl}`);
    assert.ok(SENTENCE_SCRAMBLE_ITEMS.some((s) => s.level === lvl), `Missing sentence scramble for ${lvl}`);
  }

  // Structured HSK1 graduation checklist status
  const starterCards = createInitialFlashcards("2026-12-16");
  const hskPending = evaluateHsk1GraduationStatus({
    completedModuleIds: [],
    cards: starterCards,
    passedExams: {},
  });
  assert.equal(hskPending.graduated, false);
  assert.equal(hskPending.totalCount, 3);

  const matureHskCards = starterCards.map((c) =>
    c.program === "HSK" && c.level === "HSK1" ? { ...c, intervalDays: 6 } : c
  );
  const hskReady = evaluateHsk1GraduationStatus({
    completedModuleIds: [...REQUIRED_HSK1_CORE_MODULES],
    cards: matureHskCards,
    passedExams: { "HSK:HSK1": 80 },
  });
  assert.equal(hskReady.graduated, true);
  assert.equal(hskReady.progressPct, 100);
});

test("Vite SSR render smoke test renders App cleanly without runtime throw", async () => {
  const srv = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "silent",
  });
  try {
    const { default: App } = await srv.ssrLoadModule("/src/App.tsx");
    const { I18nProvider } = await srv.ssrLoadModule("/src/i18n/I18nContext.tsx");
    const { default: MockTestTab } = await srv.ssrLoadModule("/src/components/MockTestTab.tsx");
    const { default: PracticeModulesTab } = await srv.ssrLoadModule("/src/components/PracticeModulesTab.tsx");
    const { default: AnalyticsTab } = await srv.ssrLoadModule("/src/components/AnalyticsTab.tsx");
    const { default: SrsFlashcardTab } = await srv.ssrLoadModule("/src/components/SrsFlashcardTab.tsx");
    const { default: ProsodyDisplay } = await srv.ssrLoadModule("/src/components/ProsodyDisplay.tsx");
    const { default: CommandPaletteModal } = await srv.ssrLoadModule("/src/components/CommandPaletteModal.tsx");
    const { default: ShortcutsModal } = await srv.ssrLoadModule("/src/components/ShortcutsModal.tsx");

    const appHtml = renderToString(React.createElement(App)).replace(/<!--.*?-->/g, "");
    assert.ok(appHtml.includes("NIHAONIHONGO"), "App title did not render");
    assert.ok(appHtml.includes("JLPT") && appHtml.includes("HSK"), "Program toggle did not render");
    assert.ok(appHtml.includes("Doraemon Sky"), "3-theme Sky selector did not render");

    const mockHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(MockTestTab, {
          program: "HSK",
          n5Graduated: true,
          unlockedJlptTiers: ["N5"],
          unlockedHskTiers: ["HSK1"],
          accentBg: "bg-amber-500",
          accentBorder: "border-amber-500/40",
          onAwardXp: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(mockHtml.includes("HSK1"), "MockTestTab HSK filter failed to render");

    const modulesHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "id", onChangeLang: () => {} },
        React.createElement(PracticeModulesTab, {
          program: "JLPT",
          n5Graduated: false,
          unlockedJlptTiers: ["N5"],
          unlockedHskTiers: ["HSK1"],
          cards: createInitialFlashcards("2026-12-16"),
          completedModuleIds: [],
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          accentText: "text-emerald-400",
          onCompleteModule: () => {},
          onImportToSrs: () => {},
          onSpeak: () => {},
          onAwardXp: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(modulesHtml.includes("Percakapan"), "PracticeModulesTab subtabs failed to render");

    const analyticsHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(AnalyticsTab, {
          program: "JLPT",
          todayStr: "2026-12-16",
          weeklyChart: [],
          weeklyTotalHours: 0,
          heatmap14: [],
          passedExams: { "JLPT:N5": 85 },
          lastBackupAt: "2026-12-16T10:00:00.000Z",
          isTauri: false,
          goServiceStatus: "offline",
          backupMessage: null,
          accentBg: "bg-emerald-500",
          accentText: "text-emerald-400",
          onExportBackup: () => {},
          onImportBackupFile: () => {},
          onResetAll: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(analyticsHtml.includes("85%"), "AnalyticsTab exam record failed to render");

    const srsHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(SrsFlashcardTab, {
          program: "JLPT",
          cards: createInitialFlashcards("2026-12-16"),
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          accentText: "text-emerald-400",
          canUndo: true,
          onUndoRate: () => {},
          onRateCard: () => {},
          onAddCard: () => {},
          onImportCards: () => 0,
          onUpdateCard: () => {},
          onDeleteCard: () => {},
          onResetDeck: () => {},
          onSpeak: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(srsHtml.includes("New: All"), "SrsFlashcardTab new-card limit selector failed to render");

    const prosodyHtml = renderToString(
      React.createElement(ProsodyDisplay, {
        program: "JLPT",
        character: "約束",
        reading: "やくそく",
      })
    );
    assert.ok(prosodyHtml.includes("Heiban (0)"), "ProsodyDisplay pitch contour failed");

    const cmdHtml = renderToString(
      React.createElement(CommandPaletteModal, {
        open: true,
        lang: "en",
        program: "JLPT",
        cards: createInitialFlashcards("2026-12-16"),
        onClose: () => {},
        onSelectTab: () => {},
        onToggleTheme: () => {},
        onSpeak: () => {},
      })
    );
    assert.ok(cmdHtml.includes("Command Palette"), "CommandPaletteModal failed to render");

    const shortcutsHtml = renderToString(
      React.createElement(ShortcutsModal, {
        open: true,
        lang: "en",
        onClose: () => {},
      })
    );
    assert.ok(shortcutsHtml.includes("Keyboard Shortcuts"), "ShortcutsModal failed to render");

    assert.ok(srsHtml.includes("0.75x") && srsHtml.includes("Undo"), "SRS slow speed / Undo controls missing");

    const { default: ReadingModule } = await srv.ssrLoadModule("/src/components/modules/ReadingModule.tsx");
    const readingHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(ReadingModule, {
          program: "JLPT",
          cards: createInitialFlashcards("2026-12-16"),
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          accentText: "text-emerald-400",
          completedIds: new Set(),
          onCompleteModule: () => {},
          onSpeak: () => {},
        })
      )
    );
    assert.ok(readingHtml.includes("Lexical Inspector"), "ReadingModule Lexical Inspector missing");

    const { default: WritingPracticeModule } = await srv.ssrLoadModule("/src/components/modules/WritingPracticeModule.tsx");
    const writingHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(WritingPracticeModule, {
          program: "JLPT",
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          accentText: "text-emerald-400",
          onSpeak: () => {},
          onAwardXp: () => {},
        })
      )
    );
    assert.ok(
      writingHtml.includes("Ink Brush") && writingHtml.includes("Compare Outline"),
      "WritingPracticeModule HiDPI brush & compare controls missing"
    );

    const { default: MascotBuddy } = await srv.ssrLoadModule("/src/components/MascotBuddy.tsx");
    const mascotHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(MascotBuddy, {
          program: "JLPT",
          mood: "idle",
          equippedItems: ["hat-crown", "face-glasses", "aura-sparkle"],
          points: 1905,
          accentText: "c-jp",
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(
      mascotHtml.includes("Pochi · 柴犬") && mascotHtml.includes("1905 Pts") && mascotHtml.includes("Standby"),
      "MascotBuddy refined anime portrait card failed to render"
    );

    const { default: FocusTimerTab } = await srv.ssrLoadModule("/src/components/FocusTimerTab.tsx");
    const timerHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(FocusTimerTab, {
          mins: "25",
          secs: "00",
          sessionsDone: 2,
          timerPreset: 25 * 60,
          timerRunning: false,
          timerSoundEnabled: true,
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          onToggleSound: () => {},
          onSelectPreset: () => {},
          onToggleTimer: () => {},
          onResetTimer: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(timerHtml.includes("15m Sprint") && timerHtml.includes("25:00"), "FocusTimerTab dial failed to render");
  } finally {
    await srv.close();
  }
});

test("Executive forecast, 16-week heatmap, and proficiency matrix compute accurate aggregates", () => {
  const today = "2026-12-17";
  const cards = createInitialFlashcards(today).map((c, idx) =>
    idx === 0
      ? { ...c, nextReview: today, intervalDays: 10, repetitions: 3 }
      : idx === 1
      ? { ...c, nextReview: addDaysISO(today, 2), intervalDays: 2, repetitions: 1 }
      : c
  );

  const forecast = buildSrs7DayForecast(cards, "JLPT", today, "en");
  assert.equal(forecast.length, 7);
  assert.equal(forecast[0].dayLabel, "Today");
  assert.ok(forecast[0].count >= 1);
  assert.ok(forecast[2].count >= 1);

  const heatmap = build16WeekHeatmap(
    { [today]: { hours: 6.5, program: "JLPT", blocksDone: 3 } },
    6.5,
    today
  );
  assert.equal(heatmap.length, 112);
  assert.equal(heatmap[111].isoDate, today);
  assert.equal(heatmap[111].intensity, 3);

  const matrix = computeProficiencyMatrix(cards, "JLPT");
  assert.equal(matrix[0].level, "N5");
  assert.ok(matrix[0].total > 0);
  assert.ok(matrix[0].mature >= 1);
});
