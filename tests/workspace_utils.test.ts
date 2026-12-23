import test from "node:test";
import assert from "node:assert/strict";
import { formatBytesCompact, measureStorageQuota } from "../src/utils/storageQuota.ts";
import { buildMarkdownStudyGuide } from "../src/utils/markdownExport.ts";
import { resolveProfileKey } from "../src/utils/profile.ts";
import { getStrokeOrder, STROKE_ORDER_MAP } from "../src/data/strokeOrderData.ts";
import { EXPANDED_MOCK_QUESTIONS_JLPT } from "../src/data/expandedExamBankJlpt.ts";
import { EXPANDED_MOCK_QUESTIONS_HSK } from "../src/data/expandedExamBankHsk.ts";

test("measureStorageQuota calculates UTF-16 bytes and groups categories", () => {
  const entries = new Map<string, string>([
    ["nihaonihongo_cards_v2", "x".repeat(500)],
    ["nihaonihongo_review_log_v1", "y".repeat(200)],
  ]);
  const keys = Array.from(entries.keys());
  const mockStorage = {
    get length() {
      return keys.length;
    },
    key(idx: number) {
      return keys[idx] ?? null;
    },
    getItem(key: string) {
      return entries.get(key) ?? null;
    },
  };
  const report = measureStorageQuota(mockStorage, 10000);
  assert.equal(report.keyCount, 2);
  assert.ok(report.usedBytes > 1400);
  assert.equal(report.breakdown[0]?.label, "Flashcards");
  assert.equal(formatBytesCompact(512), "512 B");
  assert.equal(formatBytesCompact(2048), "2.0 KB");
});

test("buildMarkdownStudyGuide outputs leech cards, notes, and mistakes", () => {
  const md = buildMarkdownStudyGuide({
    program: "JLPT",
    dateStr: "2026-12-23",
    lang: "en",
    cards: [
      {
        id: 1,
        program: "JLPT",
        level: "N5",
        character: "約束",
        reading: "やくそく",
        meaning: "Janji",
        meaningEn: "Promise",
        example: "約束する",
        easeFactor: 2.0,
        intervalDays: 1,
        repetitions: 1,
        lapses: 4,
        nextReview: "2026-12-23",
      },
    ],
    cardNotes: { "JLPT:約束": "Remember tied rope (糸)." },
    mistakes: [
      {
        id: "m1",
        program: "JLPT",
        source: "Mock Test",
        prompt: "Test prompt",
        userAnswer: "ざくそく",
        correctAnswer: "やくそく",
        explanation: "Reading is yakusoku.",
        recordedAt: "2026-12-23",
      },
    ],
    leechKeys: new Set(["JLPT:約束"]),
  });
  assert.match(md, /# NihaoNihongo — JLPT Study Guide/);
  assert.match(md, /\| 約束 \| やくそく \| Promise \| N5 \| 4 \|/);
  assert.match(md, /Remember tied rope/);
  assert.match(md, /Test prompt/);
});

test("resolveProfileKey leaves default unprefixed and isolates secondary profiles", () => {
  assert.equal(resolveProfileKey("nihaonihongo_cards_v2", "default"), "nihaonihongo_cards_v2");
  assert.equal(
    resolveProfileKey("nihaonihongo_cards_v2", "jlpt_track"),
    "p_jlpt_track__nihaonihongo_cards_v2"
  );
});

test("strokeOrderData provides valid canonical vectors and split exam banks stay isolated", () => {
  assert.ok(Object.keys(STROKE_ORDER_MAP).length >= 24);
  const water = getStrokeOrder("水");
  assert.ok(water && water.length === 4);
  assert.equal(getStrokeOrder("𠀀"), null);
  assert.ok(EXPANDED_MOCK_QUESTIONS_JLPT.length > 100);
  assert.ok(EXPANDED_MOCK_QUESTIONS_HSK.length > 50);
  assert.ok(EXPANDED_MOCK_QUESTIONS_JLPT.every((q) => q.program === "JLPT"));
  assert.ok(EXPANDED_MOCK_QUESTIONS_HSK.every((q) => q.program === "HSK"));
});
