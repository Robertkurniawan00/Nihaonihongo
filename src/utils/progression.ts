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
 * Returns true if a JLPT level/tag represents N4–N1 material that remains locked
 * until JLPT N5 graduation requirements are satisfied.
 */
export function isJlptLevelLocked(levelTag: string, n5Graduated: boolean): boolean {
  if (n5Graduated) return false;
  if (!levelTag.trim()) return false;
  if (/\bN5\b/i.test(levelTag)) return false;
  return /\bN[1-4]\b/i.test(levelTag) || /\b(A2|B1|B2|C1)\b/i.test(levelTag);
}

export function isJlptMonthLocked(month: number, program: ProgramType, n5Graduated: boolean): boolean {
  return program === "JLPT" && !n5Graduated && month > 1;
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
