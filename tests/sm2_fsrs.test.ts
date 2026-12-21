import assert from "node:assert/strict";
import test from "node:test";
import { addDaysISO, calculateSm2 } from "../src/utils/sm2.ts";
import { calculateFsrs, computeRetrievability, estimateDailyReviews } from "../src/utils/fsrs.ts";
import {
  computeTrueRetention,
  detectLeechKeys,
  type ReviewLogEntry,
} from "../src/utils/reviewLog.ts";
import {
  hasCloze,
  maskCloze,
  parseClozeSegments,
  wrapWordAsCloze,
} from "../src/utils/cloze.ts";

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

test("FSRS-4.5 power-law forgetting curve and scheduling behave monotonically", () => {
  assert.equal(computeRetrievability(0, 10), 1);
  const rAtS = computeRetrievability(10, 10);
  assert.ok(rAtS > 0.89 && rAtS < 0.91, `Expected R(S,S) ≈ 0.90, got ${rAtS}`);
  assert.ok(computeRetrievability(30, 10) < rAtS);

  const base = { repetitions: 0, intervalDays: 0, easeFactor: 2.5 };
  const again = calculateFsrs("again", base, "2026-12-20");
  const hard = calculateFsrs("hard", base, "2026-12-20");
  const good = calculateFsrs("good", base, "2026-12-20");
  const easy = calculateFsrs("easy", base, "2026-12-20");

  assert.equal(again.repetitions, 0);
  assert.equal(again.lapses, 1);
  assert.equal(again.intervalDays, 1);
  assert.ok(hard.stability < good.stability && good.stability < easy.stability);
  assert.ok(good.intervalDays <= easy.intervalDays);

  const second = calculateFsrs("good", good, addDaysISO("2026-12-20", good.intervalDays));
  assert.ok(second.stability > good.stability);
  assert.equal(second.repetitions, 2);
});

test("Review log computes honest True Retention and detects leeches deterministically", () => {
  const empty = computeTrueRetention([], "JLPT", 30, "2026-12-20");
  assert.equal(empty.total, 0);
  assert.equal(empty.retentionPct, null);
  assert.equal(empty.avgElapsedSec, null);

  const entries: ReviewLogEntry[] = [
    { id: "1", cardKey: "JLPT:水", program: "JLPT", level: "N5", quality: "good", elapsedMs: 2000, date: "2026-12-19" },
    { id: "2", cardKey: "JLPT:火", program: "JLPT", level: "N5", quality: "easy", elapsedMs: 1000, date: "2026-12-20" },
    { id: "3", cardKey: "JLPT:難", program: "JLPT", level: "N3", quality: "again", elapsedMs: 4000, date: "2026-12-18" },
    { id: "4", cardKey: "JLPT:難", program: "JLPT", level: "N3", quality: "again", elapsedMs: 3500, date: "2026-12-19" },
    { id: "5", cardKey: "JLPT:難", program: "JLPT", level: "N3", quality: "again", elapsedMs: 3000, date: "2026-12-19" },
    { id: "6", cardKey: "JLPT:難", program: "JLPT", level: "N3", quality: "again", elapsedMs: 4500, date: "2026-12-20" },
    // Outside 30d window
    { id: "7", cardKey: "JLPT:古", program: "JLPT", level: "N5", quality: "again", elapsedMs: 9000, date: "2026-10-01" },
  ];

  const stats30 = computeTrueRetention(entries, "JLPT", 30, "2026-12-20");
  assert.equal(stats30.total, 6);
  assert.equal(stats30.passed, 2);
  assert.equal(stats30.lapses, 4);
  assert.equal(stats30.retentionPct, 33.3);
  assert.equal(stats30.avgElapsedSec, 3);

  const leeches = detectLeechKeys(entries, "JLPT", 4, 14, "2026-12-20");
  assert.equal(leeches.has("JLPT:難"), true);
  assert.equal(leeches.has("JLPT:水"), false);
});

test("FSRS desiredRetention parameter scales interval inversely and Cloze parser handles hints", () => {
  const mature = { repetitions: 3, intervalDays: 10, easeFactor: 2.5, stability: 20, difficulty: 5 };
  const relaxed = calculateFsrs("good", mature, "2026-12-20", 0.82);
  const strict = calculateFsrs("good", mature, "2026-12-20", 0.94);
  assert.ok(relaxed.intervalDays > strict.intervalDays, "Lower target retention should yield longer intervals");

  const cardText = "図書館{{c1::で::tempat aksi}}本を読みます。";
  assert.equal(hasCloze(cardText), true);
  assert.equal(hasCloze("食べる"), false);
  assert.equal(maskCloze(cardText), "図書館[tempat aksi]本を読みます。");
  assert.equal(maskCloze("请{{把}}窗户关上。"), "请[ ___ ]窗户关上。");

  const segs = parseClozeSegments(cardText);
  assert.equal(segs.filter((s) => s.isCloze).length, 1);
  assert.equal(segs.find((s) => s.isCloze)?.text, "で");
  assert.equal(wrapWordAsCloze("毎日日本語を勉強します。", "勉強"), "毎日日本語を{{勉強}}します。");

  const sampleCards = [
    { intervalDays: 10, stability: 10 },
    { intervalDays: 20, stability: 20 },
    { intervalDays: 1, stability: 1, suspended: true },
  ];
  const loadLow = estimateDailyReviews(sampleCards, 0.8);
  const loadHigh = estimateDailyReviews(sampleCards, 0.95);
  assert.ok(loadHigh > loadLow, "Higher target retention must yield higher daily review estimate");
});
