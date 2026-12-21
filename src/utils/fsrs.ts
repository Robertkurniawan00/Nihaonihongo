import { addDaysISO, getLocalDateISO, type ReviewQuality } from "./sm2.ts";

/**
 * Deterministic FSRS-4.5-compatible spaced repetition scheduler.
 *
 * Uses the published power-law forgetting curve:
 *   R(t, S) = (1 + F * t / S)^C    with F = 19/81, C = -0.5
 * And its inverse for interval scheduling at desired retention r:
 *   I(r, S) = S * (r^(1/C) - 1) / F
 *
 * Reference parameters follow the standard FSRS-4.5 default weights so every
 * calculation is transparent, reproducible, and testable without ML runtime deps.
 */
const FSRS_FACTOR = 19 / 81;
const FSRS_DECAY = -0.5;
const DEFAULT_RETENTION = 0.9;

const W = [
  0.40255, 1.18385, 3.173, 15.69105, // 0-3: initial stability for Again, Hard, Good, Easy
  7.1949, 0.5345, 1.4604, 0.0046,    // 4-7: initial difficulty & difficulty reversion
  1.54575, 0.1192, 1.01925,          // 8-10: recall stability growth
  1.9395, 0.11, 0.29605, 2.2698,     // 11-14: lapse (forget) stability
  0.2315, 2.9898,                    // 15-16: hard penalty & easy bonus
] as const;

export interface FsrsInput {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  stability?: number;
  difficulty?: number;
  lapses?: number;
}

export interface FsrsOutput {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  stability: number;
  difficulty: number;
  lapses: number;
  nextReview: string;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function ratingNumber(quality: ReviewQuality): 1 | 2 | 3 | 4 {
  if (quality === "again") return 1;
  if (quality === "hard") return 2;
  if (quality === "good") return 3;
  return 4;
}

function initialStability(g: 1 | 2 | 3 | 4): number {
  return Math.max(0.1, W[g - 1]);
}

function initialDifficulty(g: 1 | 2 | 3 | 4): number {
  return clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
}

function nextDifficulty(d: number, g: 1 | 2 | 3 | 4): number {
  const delta = -W[6] * (g - 3);
  const dNext = d + delta;
  const meanRevert = W[7] * initialDifficulty(4) + (1 - W[7]) * dNext;
  return clamp(meanRevert, 1, 10);
}

export function computeRetrievability(elapsedDays: number, stability: number): number {
  if (stability <= 0) return 0;
  const t = Math.max(0, elapsedDays);
  return Math.pow(1 + (FSRS_FACTOR * t) / stability, FSRS_DECAY);
}

function intervalFromStability(
  stability: number,
  desiredRetention: number = DEFAULT_RETENTION
): number {
  const raw = (stability / FSRS_FACTOR) * (Math.pow(desiredRetention, 1 / FSRS_DECAY) - 1);
  return Math.max(1, Math.min(3650, Math.round(raw)));
}

function nextRecallStability(
  d: number,
  s: number,
  r: number,
  g: 2 | 3 | 4
): number {
  const hardPenalty = g === 2 ? W[15] : 1;
  const easyBonus = g === 4 ? W[16] : 1;
  const growth =
    Math.exp(W[8]) *
    (11 - d) *
    Math.pow(s, -W[9]) *
    (Math.exp((1 - r) * W[10]) - 1) *
    hardPenalty *
    easyBonus;
  return clamp(s * (1 + growth), 0.1, 3650);
}

function nextForgetStability(d: number, s: number, r: number): number {
  const raw =
    W[11] *
    Math.pow(d, -W[12]) *
    (Math.pow(s + 1, W[13]) - 1) *
    Math.exp((1 - r) * W[14]);
  return clamp(Math.min(raw, s), 0.1, 3650);
}

/**
 * Computes next FSRS-4.5 review state. Also maintains a mapped `easeFactor`
 * (1.3..3.0) so existing SM-2 displays and SQLite columns remain consistent.
 */
export function calculateFsrs(
  quality: ReviewQuality,
  card: FsrsInput,
  todayStr: string = getLocalDateISO(),
  desiredRetention: number = DEFAULT_RETENTION
): FsrsOutput {
  const g = ratingNumber(quality);
  const isNew = card.repetitions === 0 && !card.stability;

  let stability: number;
  let difficulty: number;
  let repetitions: number;
  let lapses = card.lapses ?? 0;

  if (isNew) {
    stability = initialStability(g);
    difficulty = initialDifficulty(g);
    if (g === 1) {
      repetitions = 0;
      lapses += 1;
    } else {
      repetitions = 1;
    }
  } else {
    const prevS = Math.max(0.1, card.stability ?? Math.max(1, card.intervalDays));
    const prevD = clamp(
      card.difficulty ?? (11 - card.easeFactor * 2.5),
      1,
      10
    );
    const r = computeRetrievability(Math.max(1, card.intervalDays), prevS);
    difficulty = nextDifficulty(prevD, g);

    if (g === 1) {
      stability = nextForgetStability(prevD, prevS, r);
      repetitions = 0;
      lapses += 1;
    } else {
      stability = nextRecallStability(prevD, prevS, r, g);
      repetitions = card.repetitions + 1;
    }
  }

  const intervalDays =
    g === 1 ? 1 : intervalFromStability(stability, clamp(desiredRetention, 0.75, 0.97));
  const easeFactor = Number(clamp(3.0 - (difficulty - 1) * 0.18, 1.3, 3.0).toFixed(2));

  return {
    repetitions,
    intervalDays,
    easeFactor,
    stability: Number(stability.toFixed(2)),
    difficulty: Number(difficulty.toFixed(2)),
    lapses,
    nextReview: addDaysISO(todayStr, intervalDays),
  };
}

/**
 * Estimates expected average daily review load for a deck at the given target retention.
 * Uses each card's FSRS stability (falling back to intervalDays) and the inverse power-law interval.
 */
export function estimateDailyReviews(
  cards: Array<{ intervalDays: number; stability?: number; suspended?: boolean }>,
  desiredRetention: number = DEFAULT_RETENTION
): number {
  const r = clamp(desiredRetention, 0.75, 0.97);
  let totalPerDay = 0;
  for (const c of cards) {
    if (c.suspended) continue;
    const s = Math.max(0.5, c.stability ?? Math.max(1, c.intervalDays));
    const expectedInterval = Math.max(1, intervalFromStability(s, r));
    totalPerDay += 1 / expectedInterval;
  }
  return Math.max(0, Math.round(totalPerDay * 10) / 10);
}
