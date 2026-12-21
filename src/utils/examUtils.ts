import type { ProgramType } from "../data/curriculumData.ts";

export interface SectionScoreStat {
  sec: string;
  hit: number;
  total: number;
  pct: number;
}

/**
 * Normalizes raw exam section keys across handcrafted and generated banks
 * so filters and diagnostics remain consistent across MockTest, Tutor, and Analytics.
 */
export function normalizeSectionKey(program: ProgramType, rawSection?: string): string {
  const s = (rawSection || "bunpo").toLowerCase();
  if (program === "JLPT") {
    if (s === "bunpou") return "bunpo";
    return s;
  }
  if (s === "bunpo" || s === "bunpou" || s === "grammar") return "grammar";
  if (s === "listening" || s === "choukai") return "listening";
  return "reading";
}

function excludedKey(program: ProgramType): string {
  return `nihao_mock_excluded_${program}`;
}

export function loadExcludedIds(program: ProgramType): string[] {
  try {
    if (typeof localStorage === "undefined") return [];
    const raw = localStorage.getItem(excludedKey(program));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function saveExcludedIds(program: ProgramType, ids: string[]): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(excludedKey(program), JSON.stringify(ids.slice(-2000)));
  } catch {
    // ignore storage quota failures
  }
}

export function clearExcludedIds(program: ProgramType): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.removeItem(excludedKey(program));
  } catch {
    // ignore
  }
}
