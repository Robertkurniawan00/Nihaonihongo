export type ReviewQuality = "again" | "hard" | "good" | "easy";

export interface Sm2Input {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
}

export interface Sm2Output {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReview: string;
}

const QUALITY_SCORE: Record<ReviewQuality, number> = {
  again: 1,
  hard: 3,
  good: 4,
  easy: 5,
};

export function addDaysISO(baseDateStr: string, days: number): string {
  const [y, m, d] = baseDateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

export function getLocalDateISO(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * SM-2 Spaced Repetition algorithm (aligned with cpp_srs_engine/srs_engine.cpp).
 */
export function calculateSm2(
  quality: ReviewQuality,
  card: Sm2Input,
  todayStr: string = getLocalDateISO()
): Sm2Output {
  const q = QUALITY_SCORE[quality];
  const reps = Math.max(0, card.repetitions);
  const prevInterval = Math.max(0, card.intervalDays);
  const ef = Math.max(1.3, card.easeFactor);

  let nextReps: number;
  let nextInterval: number;

  if (q < 3) {
    nextReps = 0;
    nextInterval = 1;
  } else {
    if (reps === 0) {
      nextInterval = 1;
    } else if (reps === 1) {
      nextInterval = 6;
    } else {
      nextInterval = Math.max(1, Math.round(prevInterval * ef));
    }
    nextReps = reps + 1;
  }

  const rawEf = ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  const nextEf = Math.max(1.3, Number(rawEf.toFixed(2)));

  return {
    repetitions: nextReps,
    intervalDays: nextInterval,
    easeFactor: nextEf,
    nextReview: addDaysISO(todayStr, nextInterval),
  };
}
