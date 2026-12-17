import type { Flashcard, ProgramType } from "../data/curriculumData.ts";

export const REQUIRED_N5_CORE_MODULES = [
  "jlpt-g-n5-1",
  "jlpt-g-n5-2",
  "jlpt-read-n5",
  "sb-jlpt-1",
  "sb-jlpt-2",
] as const;

export const N5_TEXTBOOK_UNIT_IDS = [
  "mrg-a1-1",
  "mnn-1-10",
  "mnn-11-25",
  "gnk-1-12",
  "try-n5-n4",
  "ird-a1-1",
  "bkb-1",
] as const;

export const N5_TUTOR_LESSON_IDS = [
  "vt-jlpt-wa-ga",
  "vt-jlpt-ni-de",
  "vt-jlpt-te-form",
] as const;

export const N5_MIN_TEXTBOOK_UNITS = 2;
export const N5_MIN_TUTOR_LESSONS = 1;
export const N5_MIN_SRS_MATURE_CARDS = 2;
export const N5_MOCK_PASS_PCT = 80;
export const JLPT_UPPER_MOCK_PASS_PCT = 75;

export const REQUIRED_HSK1_CORE_MODULES = [
  "hsk-g-1-1",
  "hsk-read-1",
  "sb-hsk-1",
  "vt-hsk-shi-hen",
] as const;
export const HSK1_MIN_SRS_MATURE_CARDS = 2;
export const HSK_MOCK_PASS_PCT = 75;

export type JlptTier = "N5" | "N4" | "N3" | "N2" | "N1";
export const JLPT_TIER_ORDER: JlptTier[] = ["N5", "N4", "N3", "N2", "N1"];

export type HskTier = "HSK1" | "HSK2" | "HSK3" | "HSK4" | "HSK5" | "HSK6";
export const HSK_TIER_ORDER: HskTier[] = ["HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"];

export const HSK1_TEXTBOOK_UNIT_IDS = ["hsc-1-2", "npcr-1-4"] as const;

export function getMaxMonths(program: ProgramType): number {
  return program === "JLPT" ? 5 : 6;
}

/**
 * Evaluates whether the learner has mastered HSK 1 basics cleanly before opening HSK 2+.
 */
export function evaluateHsk1GraduationStatus(params: {
  completedModuleIds: string[];
  cards: Flashcard[];
  passedExams: Record<string, number>;
}): JlptN5GraduationStatus {
  const doneSet = new Set(params.completedModuleIds);
  const coreDone = REQUIRED_HSK1_CORE_MODULES.filter((id) => doneSet.has(id)).length;
  const corePassed = coreDone >= REQUIRED_HSK1_CORE_MODULES.length;

  const srsMature = params.cards.filter(
    (c) => c.program === "HSK" && c.level === "HSK1" && c.intervalDays >= 6
  ).length;
  const srsPassed = srsMature >= HSK1_MIN_SRS_MATURE_CARDS;

  const bestHsk1Exam = params.passedExams["HSK:HSK1"] ?? 0;
  const examPassed = bestHsk1Exam >= HSK_MOCK_PASS_PCT;

  const checks: N5CheckItem[] = [
    {
      id: "core",
      passed: corePassed,
      current: coreDone,
      target: REQUIRED_HSK1_CORE_MODULES.length,
      labelId: "Lulus 4 materi inti HSK 1 (Tata Bahasa, Bacaan, Kalimat, Tutor)",
      labelEn: "Pass 4 core HSK 1 lessons (Grammar, Reading, Sentences, Tutor)",
      targetTab: doneSet.has("vt-hsk-shi-hen") ? "modules" : "teacher",
    },
    {
      id: "srs",
      passed: srsPassed,
      current: Math.min(HSK1_MIN_SRS_MATURE_CARDS, srsMature),
      target: HSK1_MIN_SRS_MATURE_CARDS,
      labelId: "Review sukses min. 2 Kartu Kata HSK 1 hingga interval ≥ 6 hari",
      labelEn: "Successfully review min. 2 HSK 1 Flashcards to ≥ 6-day interval",
      targetTab: "srs",
    },
    {
      id: "exam",
      passed: examPassed,
      current: examPassed ? HSK_MOCK_PASS_PCT : bestHsk1Exam,
      target: HSK_MOCK_PASS_PCT,
      labelId: `Lulus Ujian Simulasi filter HSK1 dengan skor ≥ ${HSK_MOCK_PASS_PCT}%`,
      labelEn: `Pass HSK1-filtered Practice Exam with score ≥ ${HSK_MOCK_PASS_PCT}%`,
      targetTab: "mocktest",
    },
  ];

  const doneCount = checks.filter((c) => c.passed).length;
  return {
    graduated: doneCount === checks.length,
    doneCount,
    totalCount: checks.length,
    progressPct: Math.round((doneCount / checks.length) * 100),
    checks,
  };
}

export function evaluateHsk1Graduation(params: {
  completedModuleIds: string[];
  cards: Flashcard[];
  passedExams: Record<string, number>;
}): boolean {
  return evaluateHsk1GraduationStatus(params).graduated;
}

export function getUnlockedHskTiers(
  hsk1Graduated: boolean,
  passedExams: Record<string, number>
): HskTier[] {
  const unlocked: HskTier[] = ["HSK1"];
  if (!hsk1Graduated) return unlocked;
  unlocked.push("HSK2");
  if ((passedExams["HSK:HSK2"] ?? 0) >= HSK_MOCK_PASS_PCT) {
    unlocked.push("HSK3");
    if ((passedExams["HSK:HSK3"] ?? 0) >= HSK_MOCK_PASS_PCT) {
      unlocked.push("HSK4");
      if ((passedExams["HSK:HSK4"] ?? 0) >= HSK_MOCK_PASS_PCT) {
        unlocked.push("HSK5");
        if ((passedExams["HSK:HSK5"] ?? 0) >= HSK_MOCK_PASS_PCT) {
          unlocked.push("HSK6");
        }
      }
    }
  }
  return unlocked;
}

export function extractHskTiers(levelTag: string): HskTier[] {
  const norm = levelTag.toUpperCase();
  const found = new Set<HskTier>();
  for (const m of norm.matchAll(/\bHSK\s*([1-6])(?:\s*[–-]\s*([1-6]))?\b/g)) {
    const start = Number(m[1]);
    const end = m[2] ? Number(m[2]) : start;
    for (let n = Math.min(start, end); n <= Math.max(start, end); n += 1) {
      found.add(`HSK${n}` as HskTier);
    }
  }
  return Array.from(found);
}

export function isHskLevelLocked(
  levelTag: string,
  unlockedHskTiers: HskTier[]
): boolean {
  if (!levelTag.trim()) return false;
  const tiers = extractHskTiers(levelTag);
  if (tiers.length === 0) return false;
  return !tiers.some((t) => unlockedHskTiers.includes(t));
}

export function isHskMonthLocked(
  month: number,
  program: ProgramType,
  unlockedHskTiers: HskTier[]
): boolean {
  if (program !== "HSK" || month <= 1) return false;
  if (month === 2) return !unlockedHskTiers.includes("HSK2");
  if (month === 3) return !unlockedHskTiers.includes("HSK3");
  if (month === 4) return !unlockedHskTiers.includes("HSK4");
  if (month === 5) return !unlockedHskTiers.includes("HSK5");
  return !unlockedHskTiers.includes("HSK6");
}

/**
 * Uniform helper across both JLPT (N5-N1) and HSK (HSK1-HSK6).
 */
export function isProgramLevelLocked(
  program: ProgramType,
  levelTag: string,
  unlockedJlptTiers: JlptTier[],
  unlockedHskTiers?: HskTier[]
): boolean {
  if (program === "JLPT") {
    return isJlptLevelLocked(levelTag, unlockedJlptTiers);
  }
  if (!unlockedHskTiers) return false;
  return isHskLevelLocked(levelTag, unlockedHskTiers);
}

/**
 * Returns unlocked JLPT tiers in strict progressive order:
 * N5 (always open) -> N4 (requires N5 graduation) -> N3 (requires N4 exam >= 75%)
 * -> N2 (requires N3 exam >= 75%) -> N1 (requires N2 exam >= 75%).
 */
export function getUnlockedJlptTiers(
  n5Graduated: boolean,
  passedExams: Record<string, number>
): JlptTier[] {
  const unlocked: JlptTier[] = ["N5"];
  if (!n5Graduated) return unlocked;
  unlocked.push("N4");
  if ((passedExams["JLPT:N4"] ?? 0) >= JLPT_UPPER_MOCK_PASS_PCT) {
    unlocked.push("N3");
    if ((passedExams["JLPT:N3"] ?? 0) >= JLPT_UPPER_MOCK_PASS_PCT) {
      unlocked.push("N2");
      if ((passedExams["JLPT:N2"] ?? 0) >= JLPT_UPPER_MOCK_PASS_PCT) {
        unlocked.push("N1");
      }
    }
  }
  return unlocked;
}

export function getHighestUnlockedJlptTier(unlocked: JlptTier[]): JlptTier {
  return unlocked[unlocked.length - 1] ?? "N5";
}

function extractTagTiers(levelTag: string): JlptTier[] {
  const found = new Set<JlptTier>();
  for (const m of levelTag.toUpperCase().matchAll(/\b(N[1-5])\b/g)) {
    found.add(m[1] as JlptTier);
  }
  if (/\bA1\b/i.test(levelTag)) found.add("N5");
  if (/\bA2\b/i.test(levelTag)) found.add("N4");
  if (/\bB1\b/i.test(levelTag)) found.add("N3");
  if (/\bB2\b/i.test(levelTag)) found.add("N2");
  if (/\bC1\b/i.test(levelTag)) found.add("N1");
  return Array.from(found);
}

export interface N5CheckItem {
  id: "core" | "textbook_tutor" | "srs" | "exam";
  passed: boolean;
  current: number;
  target: number;
  labelId: string;
  labelEn: string;
  targetTab: "modules" | "teacher" | "srs" | "mocktest";
}

export interface JlptN5GraduationStatus {
  graduated: boolean;
  doneCount: number;
  totalCount: number;
  progressPct: number;
  checks: N5CheckItem[];
}

/**
 * Returns true if a JLPT level/tag requires a higher tier than the user has unlocked.
 * Accepts either a full unlocked-tier list or legacy boolean (n5Graduated).
 */
export function isJlptLevelLocked(
  levelTag: string,
  unlockOrN5Graduated: boolean | JlptTier[]
): boolean {
  if (!levelTag.trim()) return false;
  const tiers = extractTagTiers(levelTag);
  if (tiers.length === 0) return false;

  if (typeof unlockOrN5Graduated === "boolean") {
    if (unlockOrN5Graduated) return false;
    if (tiers.includes("N5")) return false;
    return tiers.some((t) => t !== "N5");
  }

  return !tiers.some((t) => unlockOrN5Graduated.includes(t));
}

export function isJlptMonthLocked(
  month: number,
  program: ProgramType,
  unlockOrN5Graduated: boolean | JlptTier[]
): boolean {
  if (program !== "JLPT" || month <= 1) return false;
  if (typeof unlockOrN5Graduated === "boolean") {
    return !unlockOrN5Graduated;
  }
  if (month === 2) return !unlockOrN5Graduated.includes("N4");
  if (month === 3) return !unlockOrN5Graduated.includes("N3");
  return !unlockOrN5Graduated.includes("N2");
}

/**
 * Evaluates whether the learner has genuinely mastered JLPT N5 across 4 pillars:
 * 1. All 5 core N5 modules (Grammar, Reading, Sentence Builder)
 * 2. >= 2 N5 Textbook units AND >= 1 N5 Tutor lesson
 * 3. >= 2 JLPT N5 flashcards with SM-2 interval >= 6 days (proving active successful reviews)
 * 4. >= 80% score on the N5-specific Mock Exam
 */
export function evaluateJlptN5Graduation(params: {
  completedModuleIds: string[];
  cards: Flashcard[];
  passedExams: Record<string, number>;
}): JlptN5GraduationStatus {
  const doneSet = new Set(params.completedModuleIds);

  const coreDone = REQUIRED_N5_CORE_MODULES.filter((id) => doneSet.has(id)).length;
  const corePassed = coreDone >= REQUIRED_N5_CORE_MODULES.length;

  const textbookDone = N5_TEXTBOOK_UNIT_IDS.filter((id) => doneSet.has(id)).length;
  const tutorDone = N5_TUTOR_LESSON_IDS.filter((id) => doneSet.has(id)).length;
  const bookTutorDone =
    Math.min(N5_MIN_TEXTBOOK_UNITS, textbookDone) + Math.min(N5_MIN_TUTOR_LESSONS, tutorDone);
  const bookTutorTarget = N5_MIN_TEXTBOOK_UNITS + N5_MIN_TUTOR_LESSONS;
  const bookTutorPassed =
    textbookDone >= N5_MIN_TEXTBOOK_UNITS && tutorDone >= N5_MIN_TUTOR_LESSONS;

  const srsMature = params.cards.filter(
    (c) => c.program === "JLPT" && c.level === "N5" && c.intervalDays >= 6
  ).length;
  const srsPassed = srsMature >= N5_MIN_SRS_MATURE_CARDS;

  const bestN5Exam = params.passedExams["JLPT:N5"] ?? 0;
  const examPassed = bestN5Exam >= N5_MOCK_PASS_PCT;

  const checks: N5CheckItem[] = [
    {
      id: "core",
      passed: corePassed,
      current: coreDone,
      target: REQUIRED_N5_CORE_MODULES.length,
      labelId: "Lulus 5 materi wajib N5 (Tata Bahasa, Bacaan & Susun Kalimat)",
      labelEn: "Pass 5 core N5 lessons (Grammar, Reading & Sentences)",
      targetTab: "modules",
    },
    {
      id: "textbook_tutor",
      passed: bookTutorPassed,
      current: bookTutorDone,
      target: bookTutorTarget,
      labelId: "Selesaikan min. 2 bab Buku Teks N5 + 1 pelajaran Tutor N5",
      labelEn: "Finish min. 2 N5 Textbook units + 1 N5 Tutor lesson",
      targetTab: tutorDone < N5_MIN_TUTOR_LESSONS ? "teacher" : "modules",
    },
    {
      id: "srs",
      passed: srsPassed,
      current: Math.min(N5_MIN_SRS_MATURE_CARDS, srsMature),
      target: N5_MIN_SRS_MATURE_CARDS,
      labelId: "Review sukses min. 2 Kartu Kata N5 hingga interval ≥ 6 hari",
      labelEn: "Successfully review min. 2 N5 Flashcards to ≥ 6-day interval",
      targetTab: "srs",
    },
    {
      id: "exam",
      passed: examPassed,
      current: examPassed ? N5_MOCK_PASS_PCT : bestN5Exam,
      target: N5_MOCK_PASS_PCT,
      labelId: `Lulus Ujian Simulasi filter N5 dengan skor ≥ ${N5_MOCK_PASS_PCT}%`,
      labelEn: `Pass the N5-only Practice Exam with score ≥ ${N5_MOCK_PASS_PCT}%`,
      targetTab: "mocktest",
    },
  ];

  const doneCount = checks.filter((c) => c.passed).length;
  const totalCount = checks.length;
  const progressPct = Math.round((doneCount / totalCount) * 100);

  return {
    graduated: doneCount === totalCount,
    doneCount,
    totalCount,
    progressPct,
    checks,
  };
}
