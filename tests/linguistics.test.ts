import assert from "node:assert/strict";
import test from "node:test";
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
  computeShadowingSimilarity,
  isDictationMatch,
  sanitizeSpeechText,
  splitSpeechChunks,
} from "../src/utils/pronunciation.ts";
import {
  getJapaneseDeconjugationCandidates,
  tokenizeTextByLexicon,
} from "../src/utils/tokenizer.ts";
import {
  computeGlyphOverlapScore,
  evaluateStrokeFlowHeuristics,
} from "../src/utils/writingEval.ts";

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
  assert.equal(kaeru.volitional, "帰ろう");
  assert.equal(kaeru.conditional, "帰れば");
  assert.equal(kaeru.passive, "帰られる");
  assert.equal(kaeru.causative, "帰らせる");

  const kau = conjugateJapaneseVerb(byDict.get("買う")!);
  assert.equal(kau.nai, "買わない");

  const nomu = conjugateJapaneseVerb(byDict.get("飲む")!);
  assert.equal(nomu.te, "飲んで");

  const suru = conjugateJapaneseVerb(byDict.get("する")!);
  assert.equal(suru.te, "して");
  assert.equal(suru.potential, "できる");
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

test("Mandarin tone sandhi, numbered Pinyin, expanded N5 verbs, and prosody behave accurately", () => {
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

  const chain3 = analyzeMandarinPinyinSandhi("wǒ hěn hǎo");
  assert.equal(chain3.syllables[0].spokenTone, 2);
  assert.equal(chain3.syllables[1].spokenTone, 2);

  const redup = analyzeMandarinPinyinSandhi("kàn kàn");
  assert.equal(redup.syllables[1].spokenTone, 5);

  assert.equal(convertNumberedPinyinToToneMarks("ni3 hao3"), "nǐ hǎo");
  assert.equal(convertNumberedPinyinToToneMarks("lv4 yi1 ge4 bu4 yao4"), "lǜ yī gè bù yào");
  assert.equal(convertNumberedPinyinToToneMarks("peng2 you5"), "péng you");

  for (const dictForm of ["入る", "走る", "知る", "持つ"]) {
    const entry = CURATED_JLPT_VERBS.find((v) => v.dictionary === dictForm);
    assert.ok(entry, `Missing curated verb: ${dictForm}`);
    const res = conjugateJapaneseVerb(entry);
    assert.ok(res.te.endsWith("って"), `Expected Godan って form for ${dictForm}, got ${res.te}`);
  }

  const pitch = getPitchAccentEntry("静か");
  assert.ok(pitch && pitch.pitchType.includes("Atamadaka"));
  const syllables = parsePinyinSyllablesWithTones("nǐ hǎo ma");
  assert.deepEqual(
    syllables.map((s) => s.tone),
    [3, 3, 5]
  );
});

test("Pronunciation helpers sanitize speech, split chunks, score shadowing, and match dictation", () => {
  assert.equal(
    sanitizeSpeechText("【JLPT N5】 🔊 毎日日本語＿＿勉強します。\n頑張ろう！"),
    "毎日日本語, 勉強します。 頑張ろう！"
  );
  assert.equal(sanitizeSpeechText("＿＿＿"), "");
  assert.equal(computeShadowingSimilarity("おはようございます。", "おはようございます"), 100);
  assert.ok(computeShadowingSimilarity("おはようございます", "おはよう") >= 40);
  assert.equal(computeShadowingSimilarity("食べる", ""), 0);

  const longText =
    "昨日は友達と駅前の新しい図書館へ行きました。たくさんの日本語の本を借りて、午後まで一緒に勉強しました。それから近くの喫茶店でコーヒーを飲みながら、来月の旅行の計画について楽しく話しました。夜になって雨が降り始めたので、電車に乗って急いで家へ帰りました。";
  const chunks = splitSpeechChunks(longText, 120);
  assert.ok(chunks.length >= 2);
  for (const c of chunks) {
    assert.ok(c.length <= 120, `Chunk exceeded maxLen: ${c.length}`);
  }

  assert.equal(isDictationMatch("des", "Watashi wa nihonjin desu", "私は日本人です"), false);
  assert.equal(isDictationMatch("you", "Ohayou gozaimasu", "おはようございます"), false);
  assert.equal(isDictationMatch("Ohayou gozaimasu", "Ohayou gozaimasu", "おはようございます"), true);
  assert.equal(isDictationMatch("wo xihuan chi pingguo", "wǒ xǐhuān chī píngguǒ", "我喜欢吃苹果"), true);
  assert.equal(isDictationMatch("kunyomi", "onyomi / kunyomi", "訓読み"), true);
});

test("Tokenizer applies greedy longest-match and Japanese suffix de-conjugation", () => {
  const candidates = getJapaneseDeconjugationCandidates("食べました");
  assert.ok(candidates.includes("食べる"), `Expected 食べる in ${candidates.join(",")}`);

  const lexicon = new Map([
    ["食べる", { word: "食べる", reading: "たべる", meaning: "makan", level: "N5" }],
    ["毎日", { word: "毎日", reading: "まいにち", meaning: "setiap hari", level: "N5" }],
  ]);
  const orderedKeys = Array.from(lexicon.keys()).sort((a, b) => b.length - a.length);
  const tokens = tokenizeTextByLexicon("毎日食べました", orderedKeys, lexicon, true);
  assert.equal(tokens[0].entry?.word, "毎日");
  assert.ok(tokens.some((t) => t.entry?.word === "食べる"));
});

test("Writing evaluation scores glyph overlap F1 and directional stroke flow heuristics", () => {
  const identical = computeGlyphOverlapScore(
    new Uint8Array([1, 1, 0, 0]),
    new Uint8Array([1, 1, 0, 0])
  );
  assert.equal(identical.score, 100);
  assert.equal(identical.coveragePct, 100);
  assert.equal(identical.precisionPct, 100);

  const disjoint = computeGlyphOverlapScore(
    new Uint8Array([1, 0, 0, 0]),
    new Uint8Array([0, 0, 0, 1])
  );
  assert.equal(disjoint.score, 0);

  const partial = computeGlyphOverlapScore(
    new Uint8Array([1, 1, 0, 0]),
    new Uint8Array([1, 0, 1, 0])
  );
  assert.equal(partial.coveragePct, 50);
  assert.equal(partial.precisionPct, 50);
  assert.equal(partial.score, 50);

  const flowOk = evaluateStrokeFlowHeuristics([
    { points: [{ x: 10, y: 10 }, { x: 80, y: 12 }] },
    { points: [{ x: 45, y: 10 }, { x: 45, y: 90 }] },
  ]);
  assert.equal(flowOk.flowOk, true);

  const flowReverse = evaluateStrokeFlowHeuristics([
    { points: [{ x: 80, y: 10 }, { x: 10, y: 12 }] },
  ]);
  assert.equal(flowReverse.flowOk, false);
  assert.ok(flowReverse.flowChecks.length >= 1);
});
