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
  cardNotes: "nihaonihongo_card_notes_v1",
  pointsState: "nihaonihongo_points_state_v1",
  mistakes: "nihaonihongo_mistakes_v1",
  prefs: "nihaonihongo_prefs_v1",
  battleStats: "nihaonihongo_battle_stats_v1",
  battleWrongWeights: "nihaonihongo_battle_weights_v1",
  passedExams: "nihaonihongo_passed_exams_v1",
  mockHistory: "nihaonihongo_mock_history_v1",
  practicedChars: "nihaonihongo_practiced_chars_v1",
  fortuneCollection: "nihaonihongo_fortune_collection_v1",
  lastBackupAt: "nihaonihongo_last_backup_v1",
};

const DAY_NAMES_ID = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const DAY_NAMES_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export type AppTheme = "doraemon" | "dark" | "light";

export interface UserPreferences {
  program: ProgramType;
  month: number;
  speechRate: number;
  timerSoundEnabled: boolean;
  lang: AppLang;
  theme?: AppTheme;
  srsDueOnly?: boolean;
  srsNewCap?: number;
  dailyIntensityHours?: 2 | 5 | 10;
  preferredVoiceJa?: string;
  preferredVoiceZh?: string;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  program: "JLPT",
  month: 1,
  speechRate: 1.0,
  timerSoundEnabled: true,
  lang: "id",
  theme: "dark",
  srsDueOnly: false,
  srsNewCap: 0,
  dailyIntensityHours: 10,
  preferredVoiceJa: "",
  preferredVoiceZh: "",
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
      const theme: AppTheme =
        parsed.theme === "light"
          ? "light"
          : parsed.theme === "doraemon"
          ? "doraemon"
          : "dark";
      const srsDueOnly = typeof parsed.srsDueOnly === "boolean" ? parsed.srsDueOnly : false;
      const srsNewCap =
        typeof parsed.srsNewCap === "number" && parsed.srsNewCap >= 0 ? Math.floor(parsed.srsNewCap) : 0;
      const dailyIntensityHours: 2 | 5 | 10 =
        parsed.dailyIntensityHours === 2 || parsed.dailyIntensityHours === 5
          ? parsed.dailyIntensityHours
          : 10;
      const preferredVoiceJa = typeof parsed.preferredVoiceJa === "string" ? parsed.preferredVoiceJa : "";
      const preferredVoiceZh = typeof parsed.preferredVoiceZh === "string" ? parsed.preferredVoiceZh : "";
      return {
        program,
        month,
        speechRate,
        timerSoundEnabled,
        lang,
        theme,
        srsDueOnly,
        srsNewCap,
        dailyIntensityHours,
        preferredVoiceJa,
        preferredVoiceZh,
      };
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
  return loadBattleStatsForProgram("GLOBAL");
}

export function saveBattleStats(stats: BattleStats): void {
  saveBattleStatsForProgram("GLOBAL", stats);
}

export function loadBattleStatsForProgram(key: ProgramType | "GLOBAL"): BattleStats {
  try {
    const raw = localStorage.getItem(
      key === "GLOBAL" ? KEYS.battleStats : `${KEYS.battleStats}_${key}`
    );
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

export function saveBattleStatsForProgram(
  key: ProgramType | "GLOBAL",
  stats: BattleStats
): void {
  localStorage.setItem(
    key === "GLOBAL" ? KEYS.battleStats : `${KEYS.battleStats}_${key}`,
    JSON.stringify(stats)
  );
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

export interface MockAttemptEntry {
  id: string;
  date: string;
  program: ProgramType;
  level: string;
  pct: number;
  timed: boolean;
}

export function loadMockHistory(): MockAttemptEntry[] {
  try {
    if (typeof localStorage === "undefined") return [];
    const raw = localStorage.getItem(KEYS.mockHistory);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed.slice(0, 12) as MockAttemptEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveMockHistory(entries: MockAttemptEntry[]): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(KEYS.mockHistory, JSON.stringify(entries.slice(0, 12)));
  } catch {
    // ignore
  }
}

export function loadCardNotes(): Record<string, string> {
  try {
    if (typeof localStorage === "undefined") return {};
    const raw = localStorage.getItem(KEYS.cardNotes);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, string>)
      : {};
  } catch {
    return {};
  }
}

export function saveCardNotes(notes: Record<string, string>): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(KEYS.cardNotes, JSON.stringify(notes));
  } catch {
    // ignore
  }
}

export function loadPracticedChars(): Record<string, boolean> {
  try {
    if (typeof localStorage === "undefined") return {};
    const raw = localStorage.getItem(KEYS.practicedChars);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, boolean>)
      : {};
  } catch {
    return {};
  }
}

export function savePracticedChars(chars: Record<string, boolean>): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(KEYS.practicedChars, JSON.stringify(chars));
  } catch {
    // ignore
  }
}

export function loadBattleWrongWeights(): Record<string, number> {
  try {
    if (typeof localStorage === "undefined") return {};
    const raw = localStorage.getItem(KEYS.battleWrongWeights);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, number>)
      : {};
  } catch {
    return {};
  }
}

export function saveBattleWrongWeights(weights: Record<string, number>): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(KEYS.battleWrongWeights, JSON.stringify(weights));
  } catch {
    // ignore
  }
}

export function loadFortuneCollection(): string[] {
  try {
    if (typeof localStorage === "undefined") return [];
    const raw = localStorage.getItem(KEYS.fortuneCollection);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function saveFortuneCollection(items: string[]): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(KEYS.fortuneCollection, JSON.stringify(Array.from(new Set(items))));
  } catch {
    // ignore
  }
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
  cardNotes?: Record<string, string>;
  pointsState?: PointsState;
  mistakes?: MistakeEntry[];
  passedExams?: Record<string, number>;
  battleStats?: BattleStats;
  prefs?: UserPreferences;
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

function saveLastBackupAt(isoTimestamp: string): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(KEYS.lastBackupAt, isoTimestamp);
  } catch {
    // ignore storage quota failures
  }
}

function sanitizeImportedCards(rawCards: unknown[]): Flashcard[] {
  const clean: Flashcard[] = [];
  rawCards.forEach((entry, idx) => {
    if (!entry || typeof entry !== "object") return;
    const c = entry as Partial<Flashcard>;
    if (typeof c.character !== "string" || !c.character.trim()) return;
    const prog: ProgramType = c.program === "HSK" ? "HSK" : "JLPT";
    clean.push({
      id: typeof c.id === "number" && Number.isFinite(c.id) ? Math.floor(c.id) : idx + 1,
      program: prog,
      level: typeof c.level === "string" && c.level.trim() ? c.level.trim() : prog === "JLPT" ? "N5" : "HSK1",
      character: c.character.trim(),
      reading: typeof c.reading === "string" ? c.reading : "-",
      meaning: typeof c.meaning === "string" ? c.meaning : "-",
      meaningEn: typeof c.meaningEn === "string" ? c.meaningEn : undefined,
      example: typeof c.example === "string" ? c.example : "-",
      easeFactor: typeof c.easeFactor === "number" && c.easeFactor >= 1.3 ? c.easeFactor : 2.5,
      intervalDays: typeof c.intervalDays === "number" && c.intervalDays >= 0 ? Math.floor(c.intervalDays) : 1,
      repetitions: typeof c.repetitions === "number" && c.repetitions >= 0 ? Math.floor(c.repetitions) : 0,
      nextReview: typeof c.nextReview === "string" && c.nextReview.length >= 10 ? c.nextReview : getLocalDateISO(),
      isCustom: Boolean(c.isCustom),
    });
  });
  return clean;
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
    cardNotes: loadCardNotes(),
    pointsState: loadPointsState(todayStr),
    mistakes: loadMistakes(),
    passedExams: loadPassedExams(),
    battleStats: loadBattleStats(),
    prefs: loadPreferences(),
  };
  saveLastBackupAt(exportedAt);
  return JSON.stringify(payload, null, 2);
}

export function importAllBackupJson(raw: string): FullBackupPayload {
  const parsed = JSON.parse(raw) as Partial<FullBackupPayload>;
  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.cards)) {
    throw new Error("Format backup tidak valid");
  }
  const cleanCards = sanitizeImportedCards(parsed.cards);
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
  const cardNotes =
    parsed.cardNotes && typeof parsed.cardNotes === "object" && !Array.isArray(parsed.cardNotes)
      ? (parsed.cardNotes as Record<string, string>)
      : loadCardNotes();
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
  saveFlashcards(cleanCards.length > 0 ? cleanCards : parsed.cards);
  saveCompletedModules(completedModules);
  saveDailyState(dailyState);
  saveStudyNotes(studyNotes);
  saveCardNotes(cardNotes);
  savePointsState(pointsState);
  saveMistakes(mistakes);
  savePassedExams(passedExams);
  if (parsed.battleStats && typeof parsed.battleStats === "object") {
    saveBattleStats(parsed.battleStats);
  }
  if (parsed.prefs && typeof parsed.prefs === "object") {
    savePreferences({ ...loadPreferences(), ...parsed.prefs });
  }

  return {
    version: 2,
    exportedAt: parsed.exportedAt || new Date().toISOString(),
    xp,
    dailyState,
    history,
    cards: cleanCards.length > 0 ? cleanCards : parsed.cards,
    completedModules,
    studyNotes,
    cardNotes,
    pointsState,
    mistakes,
    passedExams,
    battleStats: parsed.battleStats,
    prefs: parsed.prefs,
  };
}

export function resetAllLocalProgress(todayStr: string = getLocalDateISO()): void {
  Object.values(KEYS).forEach((k) => {
    localStorage.removeItem(k);
  });
  localStorage.removeItem(`${KEYS.battleStats}_JLPT`);
  localStorage.removeItem(`${KEYS.battleStats}_HSK`);
  localStorage.removeItem(KEYS.legacyChecked);
  saveFlashcards(createInitialFlashcards(todayStr));
}

export interface ForecastDayPoint {
  dayLabel: string;
  isoDate: string;
  count: number;
}

export function buildSrs7DayForecast(
  cards: Flashcard[],
  program: ProgramType,
  todayStr: string = getLocalDateISO(),
  lang: AppLang = "id"
): ForecastDayPoint[] {
  const scoped = cards.filter((c) => c.program === program);
  const points: ForecastDayPoint[] = [];
  for (let offset = 0; offset < 7; offset++) {
    const isoDate = addDaysISO(todayStr, offset);
    const count = scoped.filter((c) =>
      offset === 0 ? c.nextReview <= todayStr : c.nextReview === isoDate
    ).length;
    const dayLabel =
      offset === 0 ? (lang === "en" ? "Today" : "Hari ini") : `+${offset}${lang === "en" ? "d" : "h"}`;
    points.push({ dayLabel, isoDate, count });
  }
  return points;
}

export interface HeatmapWeekCell {
  isoDate: string;
  hours: number;
  intensity: 0 | 1 | 2 | 3 | 4;
}

export function build16WeekHeatmap(
  history: Record<string, DailyHistoryEntry>,
  todayLoggedHours: number,
  todayStr: string = getLocalDateISO()
): HeatmapWeekCell[] {
  const totalDays = 16 * 7; // 112 days
  const cells: HeatmapWeekCell[] = [];
  for (let offset = totalDays - 1; offset >= 0; offset--) {
    const isoDate = addDaysISO(todayStr, -offset);
    const hrs =
      offset === 0
        ? Math.max(todayLoggedHours, history[isoDate]?.hours ?? 0)
        : (history[isoDate]?.hours ?? 0);
    const intensity: 0 | 1 | 2 | 3 | 4 =
      hrs <= 0 ? 0 : hrs < 2 ? 1 : hrs < 5 ? 2 : hrs < 8 ? 3 : 4;
    cells.push({ isoDate, hours: Number(hrs.toFixed(1)), intensity });
  }
  return cells;
}

export interface ProficiencyRow {
  level: string;
  total: number;
  mature: number;
  learning: number;
}

export function computeProficiencyMatrix(
  cards: Flashcard[],
  program: ProgramType
): ProficiencyRow[] {
  const levels =
    program === "JLPT"
      ? ["N5", "N4", "N3", "N2", "N1"]
      : ["HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"];
  const scoped = cards.filter((c) => c.program === program);
  return levels.map((level) => {
    const atLevel = scoped.filter((c) => c.level === level);
    const mature = atLevel.filter((c) => c.intervalDays >= 6).length;
    const learning = atLevel.filter((c) => c.repetitions > 0 && c.intervalDays < 6).length;
    return { level, total: atLevel.length, mature, learning };
  });
}
