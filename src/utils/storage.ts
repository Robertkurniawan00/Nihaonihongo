import { DAILY_BLOCKS, createInitialFlashcards, type Flashcard, type ProgramType } from "../data/curriculumData.ts";
import { addDaysISO, getLocalDateISO } from "./sm2.ts";
import type { AppLang } from "../i18n/translations.ts";

export function getRecommendedLevelForMonth(program: ProgramType, month: number): string {
  if (program === "JLPT") {
    if (month <= 1) return "N5";
    if (month === 2) return "N4";
    if (month === 3) return "N3";
    if (month === 4) return "N2";
    return "N1";
  }
  if (month <= 1) return "HSK1";
  if (month === 2) return "HSK3";
  if (month === 3) return "HSK4";
  if (month === 4) return "HSK5";
  return "HSK6";
}

export interface DailyHistoryEntry {
  hours: number;
  program: ProgramType;
  blocksDone: number;
}

export interface WeeklyBarPoint {
  date: string;
  label: string;
  hours: number;
  target: number;
}

const KEYS = {
  dailyState: "nihaonihongo_daily_state_v2",
  legacyChecked: "nihaonihongo_checked",
  history: "nihaonihongo_history_v2",
  xp: "nihaonihongo_xp_v2",
  cards: "nihaonihongo_cards_v2",
  completedModules: "nihaonihongo_completed_modules_v1",
  notes: "nihaonihongo_study_notes_v1",
  pointsState: "nihaonihongo_points_state_v1",
  mistakes: "nihaonihongo_mistakes_v1",
  prefs: "nihaonihongo_prefs_v1",
  battleStats: "nihaonihongo_battle_stats_v1",
  passedExams: "nihaonihongo_passed_exams_v1",
  lastBackupAt: "nihaonihongo_last_backup_v1",
};

const DAY_NAMES_ID = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const DAY_NAMES_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export interface UserPreferences {
  program: ProgramType;
  month: number;
  speechRate: number;
  timerSoundEnabled: boolean;
  lang: AppLang;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  program: "JLPT",
  month: 1,
  speechRate: 1.0,
  timerSoundEnabled: true,
  lang: "id",
};

export function loadPreferences(): UserPreferences {
  try {
    const raw = localStorage.getItem(KEYS.prefs);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UserPreferences>;
      const program: ProgramType = parsed.program === "HSK" ? "HSK" : "JLPT";
      const maxMonth = program === "JLPT" ? 5 : 6;
      const month =
        typeof parsed.month === "number" && parsed.month >= 1 && parsed.month <= maxMonth
          ? Math.floor(parsed.month)
          : 1;
      const speechRate =
        parsed.speechRate === 0.75 || parsed.speechRate === 1.0 || parsed.speechRate === 1.25
          ? parsed.speechRate
          : 1.0;
      const timerSoundEnabled =
        typeof parsed.timerSoundEnabled === "boolean" ? parsed.timerSoundEnabled : true;
      const lang: AppLang = parsed.lang === "en" ? "en" : "id";
      return { program, month, speechRate, timerSoundEnabled, lang };
    }
  } catch {
    // ignore storage errors
  }
  return { ...DEFAULT_PREFERENCES };
}

export function savePreferences(prefs: UserPreferences): void {
  localStorage.setItem(KEYS.prefs, JSON.stringify(prefs));
}

export interface BattleStats {
  bestScore: number;
  bestWave: number;
}

export function loadBattleStats(): BattleStats {
  try {
    const raw = localStorage.getItem(KEYS.battleStats);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<BattleStats>;
      return {
        bestScore: typeof parsed.bestScore === "number" && parsed.bestScore >= 0 ? parsed.bestScore : 0,
        bestWave: typeof parsed.bestWave === "number" && parsed.bestWave >= 1 ? parsed.bestWave : 1,
      };
    }
  } catch {
    // ignore
  }
  return { bestScore: 0, bestWave: 1 };
}

export function saveBattleStats(stats: BattleStats): void {
  localStorage.setItem(KEYS.battleStats, JSON.stringify(stats));
}

export interface DailyState {
  date: string;
  checked: boolean[];
  sessionsDone: number;
}

export function loadDailyState(todayStr: string = getLocalDateISO()): DailyState {
  const empty: DailyState = {
    date: todayStr,
    checked: Array(DAILY_BLOCKS.length).fill(false),
    sessionsDone: 0,
  };

  try {
    const raw = localStorage.getItem(KEYS.dailyState);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DailyState>;
      if (parsed.date === todayStr && Array.isArray(parsed.checked)) {
        const normalized = DAILY_BLOCKS.map((_, idx) => Boolean(parsed.checked?.[idx]));
        return {
          date: todayStr,
          checked: normalized,
          sessionsDone: typeof parsed.sessionsDone === "number" ? Math.max(0, parsed.sessionsDone) : 0,
        };
      }
      return empty;
    }

    // One-time migration from legacy key
    const legacy = localStorage.getItem(KEYS.legacyChecked);
    if (legacy) {
      const arr = JSON.parse(legacy);
      if (Array.isArray(arr)) {
        return {
          date: todayStr,
          checked: DAILY_BLOCKS.map((_, idx) => Boolean(arr[idx])),
          sessionsDone: 0,
        };
      }
    }
  } catch {
    return empty;
  }

  return empty;
}

export function saveDailyState(state: DailyState): void {
  localStorage.setItem(KEYS.dailyState, JSON.stringify(state));
}

export function loadHistory(): Record<string, DailyHistoryEntry> {
  try {
    const raw = localStorage.getItem(KEYS.history);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        return parsed as Record<string, DailyHistoryEntry>;
      }
    }
  } catch {
    // ignore corrupt JSON
  }
  return {};
}

export function saveHistory(history: Record<string, DailyHistoryEntry>): void {
  localStorage.setItem(KEYS.history, JSON.stringify(history));
}

export function loadXp(): number {
  try {
    const raw = localStorage.getItem(KEYS.xp);
    if (raw !== null) {
      const val = Number(raw);
      if (Number.isFinite(val) && val >= 0) return Math.floor(val);
    }
  } catch {
    // ignore
  }
  return 0;
}

export function saveXp(xp: number): void {
  localStorage.setItem(KEYS.xp, String(Math.max(0, Math.floor(xp))));
}

export function loadFlashcards(todayStr: string = getLocalDateISO()): Flashcard[] {
  try {
    const raw = localStorage.getItem(KEYS.cards);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as Flashcard[];
      }
    }
  } catch {
    // ignore
  }
  return createInitialFlashcards(todayStr);
}

export function saveFlashcards(cards: Flashcard[]): void {
  localStorage.setItem(KEYS.cards, JSON.stringify(cards));
}

export function computeStreak(
  history: Record<string, DailyHistoryEntry>,
  todayHours: number,
  todayStr: string = getLocalDateISO()
): number {
  let streak = 0;
  let cursor = todayStr;

  const hasTodayActivity = todayHours > 0 || (history[todayStr]?.hours ?? 0) > 0;
  if (!hasTodayActivity) {
    cursor = addDaysISO(todayStr, -1);
  }

  while (true) {
    const hours = cursor === todayStr ? Math.max(todayHours, history[cursor]?.hours ?? 0) : history[cursor]?.hours ?? 0;
    if (hours > 0) {
      streak += 1;
      cursor = addDaysISO(cursor, -1);
    } else {
      break;
    }
  }

  return streak;
}

export function buildLast7DaysChart(
  history: Record<string, DailyHistoryEntry>,
  todayHours: number,
  todayStr: string = getLocalDateISO(),
  lang: AppLang = "id"
): WeeklyBarPoint[] {
  const dayNames = lang === "en" ? DAY_NAMES_EN : DAY_NAMES_ID;
  const result: WeeklyBarPoint[] = [];
  for (let offset = -6; offset <= 0; offset++) {
    const dateStr = addDaysISO(todayStr, offset);
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const dayLabel = dayNames[dt.getUTCDay()];
    const hours = dateStr === todayStr ? todayHours : history[dateStr]?.hours ?? 0;

    result.push({
      date: dateStr,
      label: offset === 0 ? `${dayLabel}*` : dayLabel,
      hours: Number(hours.toFixed(1)),
      target: 10,
    });
  }
  return result;
}

export function getXpRankProgress(xp: number): {
  rank: string;
  nextRank: string | null;
  nextThreshold: number;
  progressPct: number;
} {
  const tiers = [
    { min: 0, name: "Starter" },
    { min: 300, name: "Kanji & Hanzi Apprentice" },
    { min: 1000, name: "Immersion Striker" },
    { min: 2500, name: "NihaoNihongo Elite" },
    { min: 5000, name: "NihaoNihongo Grandmaster" },
  ];
  let idx = 0;
  for (let i = 0; i < tiers.length; i++) {
    if (xp >= tiers[i].min) idx = i;
  }
  const current = tiers[idx];
  const next = tiers[idx + 1] ?? null;
  if (!next) {
    return { rank: current.name, nextRank: null, nextThreshold: current.min, progressPct: 100 };
  }
  const span = next.min - current.min;
  const pct = Math.min(100, Math.max(0, Math.round(((xp - current.min) / span) * 100)));
  return {
    rank: current.name,
    nextRank: next.name,
    nextThreshold: next.min,
    progressPct: pct,
  };
}

export function buildLast14DaysHeatmap(
  history: Record<string, DailyHistoryEntry>,
  todayHours: number,
  todayStr: string = getLocalDateISO()
): { date: string; hours: number }[] {
  const days: { date: string; hours: number }[] = [];
  for (let offset = -13; offset <= 0; offset++) {
    const dateStr = addDaysISO(todayStr, offset);
    const hours = dateStr === todayStr ? todayHours : history[dateStr]?.hours ?? 0;
    days.push({ date: dateStr, hours: Number(hours.toFixed(1)) });
  }
  return days;
}

export function loadStudyNotes(): string {
  try {
    return localStorage.getItem(KEYS.notes) || "";
  } catch {
    return "";
  }
}

export function saveStudyNotes(notes: string): void {
  localStorage.setItem(KEYS.notes, notes);
}

export function loadCompletedModules(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.completedModules);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === "string");
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveCompletedModules(ids: string[]): void {
  localStorage.setItem(KEYS.completedModules, JSON.stringify(Array.from(new Set(ids))));
}

export interface PointLogEntry {
  id: string;
  label: string;
  delta: number;
  timestamp: string;
}

export interface PointsState {
  points: number;
  unlockedItems: string[];
  equippedItems: string[];
  claimedQuestsDate: string;
  claimedQuests: string[];
  pointLog: PointLogEntry[];
}

export function createDefaultPointsState(todayStr: string = getLocalDateISO()): PointsState {
  return {
    points: 50,
    unlockedItems: [],
    equippedItems: [],
    claimedQuestsDate: todayStr,
    claimedQuests: [],
    pointLog: [
      {
        id: "welcome",
        label: "Bonus Sambutan Pelajar Baru",
        delta: 50,
        timestamp: todayStr,
      },
    ],
  };
}

export function loadPointsState(todayStr: string = getLocalDateISO()): PointsState {
  const fallback = createDefaultPointsState(todayStr);
  try {
    const raw = localStorage.getItem(KEYS.pointsState);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PointsState>;
    if (!parsed || typeof parsed !== "object") return fallback;

    const sameDay = parsed.claimedQuestsDate === todayStr;
    return {
      points: typeof parsed.points === "number" && parsed.points >= 0 ? Math.floor(parsed.points) : 0,
      unlockedItems: Array.isArray(parsed.unlockedItems)
        ? parsed.unlockedItems.filter((x): x is string => typeof x === "string")
        : [],
      equippedItems: Array.isArray(parsed.equippedItems)
        ? parsed.equippedItems.filter((x): x is string => typeof x === "string")
        : [],
      claimedQuestsDate: todayStr,
      claimedQuests: sameDay && Array.isArray(parsed.claimedQuests)
        ? parsed.claimedQuests.filter((x): x is string => typeof x === "string")
        : [],
      pointLog: Array.isArray(parsed.pointLog) ? parsed.pointLog.slice(0, 30) : [],
    };
  } catch {
    return fallback;
  }
}

export function savePointsState(state: PointsState): void {
  localStorage.setItem(KEYS.pointsState, JSON.stringify(state));
}

export interface MistakeEntry {
  id: string;
  program: ProgramType;
  source: string;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  recordedAt: string;
}

export function loadMistakes(): MistakeEntry[] {
  try {
    const raw = localStorage.getItem(KEYS.mistakes);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 25) as MistakeEntry[];
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveMistakes(entries: MistakeEntry[]): void {
  localStorage.setItem(KEYS.mistakes, JSON.stringify(entries.slice(0, 25)));
}

export function loadPassedExams(): Record<string, number> {
  try {
    const raw = localStorage.getItem(KEYS.passedExams);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        const clean: Record<string, number> = {};
        Object.entries(parsed).forEach(([k, v]) => {
          if (typeof v === "number" && v >= 0 && v <= 100) {
            clean[k] = Math.round(v);
          }
        });
        return clean;
      }
    }
  } catch {
    // ignore
  }
  return {};
}

export function savePassedExams(passed: Record<string, number>): void {
  localStorage.setItem(KEYS.passedExams, JSON.stringify(passed));
}

export interface FullBackupPayload {
  version: 2;
  exportedAt: string;
  xp: number;
  dailyState: DailyState;
  history: Record<string, DailyHistoryEntry>;
  cards: Flashcard[];
  completedModules: string[];
  studyNotes?: string;
  pointsState?: PointsState;
  mistakes?: MistakeEntry[];
  passedExams?: Record<string, number>;
}

export function loadLastBackupAt(): string | null {
  try {
    if (typeof localStorage === "undefined") return null;
    const raw = localStorage.getItem(KEYS.lastBackupAt);
    return raw && raw.trim().length > 0 ? raw : null;
  } catch {
    return null;
  }
}

export function saveLastBackupAt(isoTimestamp: string): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(KEYS.lastBackupAt, isoTimestamp);
  } catch {
    // ignore storage quota failures
  }
}

export function exportAllBackupJson(todayStr: string = getLocalDateISO()): string {
  const exportedAt = new Date().toISOString();
  const payload: FullBackupPayload = {
    version: 2,
    exportedAt,
    xp: loadXp(),
    dailyState: loadDailyState(todayStr),
    history: loadHistory(),
    cards: loadFlashcards(todayStr),
    completedModules: loadCompletedModules(),
    studyNotes: loadStudyNotes(),
    pointsState: loadPointsState(todayStr),
    mistakes: loadMistakes(),
    passedExams: loadPassedExams(),
  };
  saveLastBackupAt(exportedAt);
  return JSON.stringify(payload, null, 2);
}

export function importAllBackupJson(raw: string): FullBackupPayload {
  const parsed = JSON.parse(raw) as Partial<FullBackupPayload>;
  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.cards)) {
    throw new Error("Format backup tidak valid");
  }
  const xp = typeof parsed.xp === "number" && parsed.xp >= 0 ? Math.floor(parsed.xp) : 0;
  const history = parsed.history && typeof parsed.history === "object" ? parsed.history : {};
  const completedModules = Array.isArray(parsed.completedModules)
    ? parsed.completedModules.filter((x): x is string => typeof x === "string")
    : [];
  const dailyState: DailyState =
    parsed.dailyState &&
    typeof parsed.dailyState.date === "string" &&
    Array.isArray(parsed.dailyState.checked)
      ? parsed.dailyState
      : loadDailyState();
  const studyNotes = typeof parsed.studyNotes === "string" ? parsed.studyNotes : "";
  const pointsState =
    parsed.pointsState && typeof parsed.pointsState.points === "number"
      ? parsed.pointsState
      : loadPointsState();
  const mistakes = Array.isArray(parsed.mistakes) ? parsed.mistakes.slice(0, 25) : [];
  const passedExams =
    parsed.passedExams && typeof parsed.passedExams === "object" && !Array.isArray(parsed.passedExams)
      ? parsed.passedExams
      : {};

  saveXp(xp);
  saveHistory(history);
  saveFlashcards(parsed.cards);
  saveCompletedModules(completedModules);
  saveDailyState(dailyState);
  saveStudyNotes(studyNotes);
  savePointsState(pointsState);
  saveMistakes(mistakes);
  savePassedExams(passedExams);

  return {
    version: 2,
    exportedAt: parsed.exportedAt || new Date().toISOString(),
    xp,
    dailyState,
    history,
    cards: parsed.cards,
    completedModules,
    studyNotes,
    pointsState,
    mistakes,
    passedExams,
  };
}

export function resetAllLocalProgress(todayStr: string = getLocalDateISO()): void {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  localStorage.removeItem(KEYS.legacyChecked);
  saveFlashcards(createInitialFlashcards(todayStr));
}
