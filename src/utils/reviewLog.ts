import type { ProgramType } from "../data/curriculumData.ts";
import { addDaysISO, getLocalDateISO, type ReviewQuality } from "./sm2.ts";

export interface ReviewLogEntry {
  id: string;
  cardKey: string; // `${program}:${character}`
  program: ProgramType;
  level: string;
  quality: ReviewQuality;
  elapsedMs: number;
  date: string; // YYYY-MM-DD local date
}

export interface RetentionStats {
  total: number;
  passed: number;
  lapses: number;
  retentionPct: number | null; // null when zero reviews exist (never fake %)
  avgElapsedSec: number | null;
}

const REVIEW_LOG_KEY = "nihaonihongo_review_log_v1";
const MAX_LOG_ENTRIES = 2000;

export function loadReviewLog(): ReviewLogEntry[] {
  try {
    if (typeof localStorage === "undefined") return [];
    const raw = localStorage.getItem(REVIEW_LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (e): e is ReviewLogEntry =>
          Boolean(e) &&
          typeof e.cardKey === "string" &&
          (e.program === "JLPT" || e.program === "HSK") &&
          typeof e.date === "string" &&
          (e.quality === "again" ||
            e.quality === "hard" ||
            e.quality === "good" ||
            e.quality === "easy")
      )
      .slice(-MAX_LOG_ENTRIES);
  } catch {
    return [];
  }
}

export function saveReviewLog(entries: ReviewLogEntry[]): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(REVIEW_LOG_KEY, JSON.stringify(entries.slice(-MAX_LOG_ENTRIES)));
  } catch {
    // ignore storage quota errors
  }
}

export function clearReviewLog(): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.removeItem(REVIEW_LOG_KEY);
  } catch {
    // ignore
  }
}

/**
 * True retention = (Hard + Good + Easy) / (Again + Hard + Good + Easy)
 * over the trailing `days` window. Returns `retentionPct: null` if unmeasured.
 */
export function computeTrueRetention(
  log: ReviewLogEntry[],
  program: ProgramType,
  days: number = 30,
  todayStr: string = getLocalDateISO()
): RetentionStats {
  const cutoff = addDaysISO(todayStr, -(days - 1));
  const scoped = log.filter(
    (e) => e.program === program && e.date >= cutoff && e.date <= todayStr
  );
  if (scoped.length === 0) {
    return { total: 0, passed: 0, lapses: 0, retentionPct: null, avgElapsedSec: null };
  }
  const lapses = scoped.filter((e) => e.quality === "again").length;
  const passed = scoped.length - lapses;
  const totalMs = scoped.reduce(
    (sum, e) => sum + (Number.isFinite(e.elapsedMs) && e.elapsedMs >= 0 ? Math.min(60000, e.elapsedMs) : 0),
    0
  );
  return {
    total: scoped.length,
    passed,
    lapses,
    retentionPct: Number(((passed / scoped.length) * 100).toFixed(1)),
    avgElapsedSec: Number((totalMs / scoped.length / 1000).toFixed(1)),
  };
}

/**
 * Returns cardKeys (`${program}:${character}`) that logged `>= threshold`
 * 'again' lapses in the trailing `days` window.
 */
export function detectLeechKeys(
  log: ReviewLogEntry[],
  program: ProgramType,
  threshold: number = 4,
  days: number = 14,
  todayStr: string = getLocalDateISO()
): Set<string> {
  const cutoff = addDaysISO(todayStr, -(days - 1));
  const counts = new Map<string, number>();
  for (const e of log) {
    if (e.program !== program || e.quality !== "again" || e.date < cutoff || e.date > todayStr) {
      continue;
    }
    counts.set(e.cardKey, (counts.get(e.cardKey) ?? 0) + 1);
  }
  const leeches = new Set<string>();
  counts.forEach((cnt, key) => {
    if (cnt >= threshold) leeches.add(key);
  });
  return leeches;
}
