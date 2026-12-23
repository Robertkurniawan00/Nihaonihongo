import { useState, useEffect, useCallback, useMemo, useRef, lazy, Suspense } from "react";
import { invoke } from "@tauri-apps/api/core";
import {
  Flame,
  Clock,
  BookOpen,
  Layers,
  BarChart3,
  Radio,
  FileText,
  Zap,
  GraduationCap,
  UserCheck,
  Search,
  Sun,
  Moon,
  Keyboard,
  WifiOff,
  RefreshCw,
  Menu,
  X,
} from "lucide-react";
import {
  DAILY_BLOCKS,
  FALLBACK_TARGETS,
  DailyTarget,
  Flashcard,
  ProgramType,
  createInitialFlashcards,
} from "./data/curriculumData";
import { VocabularyItem } from "./data/listeningData";
import { calculateSm2, getLocalDateISO, ReviewQuality } from "./utils/sm2";
import { calculateFsrs } from "./utils/fsrs";
import {
  clearReviewLog,
  computeTrueRetention,
  detectLeechKeys,
  loadReviewLog,
  saveReviewLog,
  type ReviewLogEntry,
} from "./utils/reviewLog";
import { revokeAllSpeechCache } from "./utils/pronunciation";
import { playCompletionChime } from "./utils/sound";
import { useFocusTimer } from "./hooks/useFocusTimer";
import { useAudioEngine } from "./hooks/useAudioEngine";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import {
  buildLast7DaysChart,
  buildLast14DaysHeatmap,
  computeStreak,
  getRecommendedLevelForMonth,
  getXpRankProgress,
  loadDailyState,
  loadFlashcards,
  loadHistory,
  loadXp,
  loadCompletedModules,
  loadPreferences,
  loadStudyNotes,
  loadMistakes,
  loadPassedExams,
  loadLastBackupAt,
  loadCardNotes,
  saveCardNotes,
  loadMockHistory,
  saveMockHistory,
  exportAllBackupJson,
  importAllBackupJson,
  resetAllLocalProgress,
  saveCompletedModules,
  saveDailyState,
  saveFlashcards,
  saveHistory,
  saveMistakes,
  savePassedExams,
  savePreferences,
  saveStudyNotes,
  saveXp,
  type AppTheme,
  type DailyHistoryEntry,
  type MistakeEntry,
  type MockAttemptEntry,
} from "./utils/storage";
import {
  evaluateHsk1GraduationStatus,
  evaluateJlptN5Graduation,
  getUnlockedHskTiers,
  getUnlockedJlptTiers,
  isHskMonthLocked,
  isJlptMonthLocked,
} from "./utils/progression";
import { I18nProvider } from "./i18n/I18nContext";
import { TRANSLATIONS, type AppLang, type TranslationKey } from "./i18n/translations";
import AppIcon from "./components/AppIcon";
import DashboardTab from "./components/DashboardTab";
import CommandPaletteModal from "./components/CommandPaletteModal";
import ShortcutsModal from "./components/ShortcutsModal";
import OnboardingModal from "./components/OnboardingModal";
import OfflineDictionaryModal from "./components/OfflineDictionaryModal";
import ToastHost from "./components/ToastHost";
import { useToast } from "./hooks/useToast";
import { buildMarkdownStudyGuide } from "./utils/markdownExport";

const VirtualTeacherTab = lazy(() => import("./components/VirtualTeacherTab"));
const PracticeModulesTab = lazy(() => import("./components/PracticeModulesTab"));
const SrsFlashcardTab = lazy(() => import("./components/SrsFlashcardTab"));
const ListeningTab = lazy(() => import("./components/ListeningTab"));
const MockTestTab = lazy(() => import("./components/MockTestTab"));
const SpeedRecallDrill = lazy(() => import("./components/SpeedRecallDrill"));
const FocusTimerTab = lazy(() => import("./components/FocusTimerTab"));
const AnalyticsTab = lazy(() => import("./components/AnalyticsTab"));

type TabType =
  | "dashboard"
  | "teacher"
  | "modules"
  | "srs"
  | "listening"
  | "mocktest"
  | "battle"
  | "timer"
  | "analytics";

export default function App() {
  const [todayStr, setTodayStr] = useState<string>(() => getLocalDateISO());
  const initialPrefs = useMemo(() => loadPreferences(), []);

  const [program, setProgram] = useState<ProgramType>(initialPrefs.program);
  const [month, setMonth] = useState<number>(initialPrefs.month);
  const [lang, setLang] = useState<AppLang>(initialPrefs.lang);
  const [theme, setTheme] = useState<AppTheme>(initialPrefs.theme ?? "dark");
  const [dailyIntensityHours, setDailyIntensityHours] = useState<2 | 5 | 10>(
    initialPrefs.dailyIntensityHours ?? 10
  );
  const [srsDueOnlyPref, setSrsDueOnlyPref] = useState<boolean>(initialPrefs.srsDueOnly ?? false);
  const [srsNewCapPref, setSrsNewCapPref] = useState<number>(initialPrefs.srsNewCap ?? 0);
  const [scheduler, setScheduler] = useState<"fsrs" | "sm2">(initialPrefs.scheduler ?? "fsrs");
  const [desiredRetention, setDesiredRetention] = useState<number>(
    initialPrefs.desiredRetention ?? 0.9
  );
  const [reviewLog, setReviewLog] = useState<ReviewLogEntry[]>(() => loadReviewLog());
  const [cmdOpen, setCmdOpen] = useState<boolean>(false);
  const [shortcutsOpen, setShortcutsOpen] = useState<boolean>(false);
  const [railOpen, setRailOpen] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [srsInitialLevel, setSrsInitialLevel] = useState<string>("ALL");
  const [srsUndoStack, setSrsUndoStack] = useState<
    Array<{ card: Flashcard; xpDelta: number; logEntryId?: string }>
  >([]);
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== "undefined" ? !navigator.onLine : false
  );
  const [swUpdateAvailable, setSwUpdateAvailable] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [target, setTarget] = useState<DailyTarget>(
    FALLBACK_TARGETS[`${initialPrefs.program}-${initialPrefs.month}`] || FALLBACK_TARGETS["JLPT-1"]
  );
  const [isTauri, setIsTauri] = useState<boolean>(false);

  const t = useCallback((key: TranslationKey) => TRANSLATIONS[lang][key], [lang]);

  // Persisted Daily Checklist & Session Counter (auto-resets on a new calendar day)
  const initialDaily = useMemo(() => loadDailyState(getLocalDateISO()), []);
  const [checked, setChecked] = useState<boolean[]>(initialDaily.checked);
  const [sessionsDone, setSessionsDone] = useState<number>(initialDaily.sessionsDone);
  const [history, setHistory] = useState<Record<string, DailyHistoryEntry>>(() => loadHistory());

  // Persisted XP, Flashcards, Notes & Completed Modules
  const [xp, setXp] = useState<number>(() => loadXp());
  const [cards, setCards] = useState<Flashcard[]>(() => loadFlashcards(todayStr));
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>(() =>
    loadCompletedModules()
  );
  const [studyNotes, setStudyNotes] = useState<string>(() => loadStudyNotes());
  const [cardNotes, setCardNotes] = useState<Record<string, string>>(() => loadCardNotes());
  const [mistakes, setMistakes] = useState<MistakeEntry[]>(() => loadMistakes());
  const [passedExams, setPassedExams] = useState<Record<string, number>>(() => loadPassedExams());
  const [mockHistory, setMockHistory] = useState<MockAttemptEntry[]>(() => loadMockHistory());
  const [n5BannerVisible, setN5BannerVisible] = useState<boolean>(false);
  const checkedRef = useRef(checked);
  checkedRef.current = checked;
  const programRef = useRef(program);
  programRef.current = program;
  const todayRef = useRef(todayStr);
  todayRef.current = todayStr;
  const timerPresetRef = useRef(25 * 60);

  const awardXp = useCallback((amount: number) => {
    setXp((x) => Math.max(0, x + amount));
  }, []);

  const handleCompleteFocusSession = useCallback(() => {
    setSessionsDone((s) => s + 1);
    awardXp(100);
    const focusHours = timerPresetRef.current / 3600;
    const activeChecked = checkedRef.current;
    const activeDate = todayRef.current;
    const activeProgram = programRef.current;
    const checkedHoursNow = activeChecked.reduce(
      (acc, val, i) => (val ? acc + DAILY_BLOCKS[i].durationHours : acc),
      0
    );
    setHistory((prev) => {
      const currentHours = Math.max(checkedHoursNow, prev[activeDate]?.hours ?? 0);
      const updatedHours = Math.min(14, Number((currentHours + focusHours).toFixed(1)));
      const next = {
        ...prev,
        [activeDate]: {
          hours: updatedHours,
          program: activeProgram,
          blocksDone: activeChecked.filter(Boolean).length,
        },
      };
      saveHistory(next);
      invoke("save_daily_progress", {
        date: activeDate,
        program: activeProgram,
        minutes: Math.round(updatedHours * 60),
      }).catch(() => {});
      return next;
    });
  }, [awardXp]);

  const {
    timerPreset,
    timerRunning,
    timerSoundEnabled,
    setTimerSoundEnabled,
    mins,
    secs,
    handleToggleTimer,
    handleResetTimer,
  } = useFocusTimer({
    initialSoundEnabled: initialPrefs.timerSoundEnabled,
    onCompleteSession: handleCompleteFocusSession,
  });
  timerPresetRef.current = timerPreset;

  const {
    playingAudioId,
    speechRate,
    setSpeechRate,
    preferredVoiceJa,
    setPreferredVoiceJa,
    preferredVoiceZh,
    setPreferredVoiceZh,
    goServiceStatus,
    handleCheckGoService,
    speakText,
  } = useAudioEngine({
    initialSpeechRate: initialPrefs.speechRate,
    initialVoiceJa: initialPrefs.preferredVoiceJa ?? "",
    initialVoiceZh: initialPrefs.preferredVoiceZh ?? "",
  });

  // Midnight day-rollover guard so open sessions reset daily checklist cleanly
  useEffect(() => {
    const syncDateRollover = () => {
      const current = getLocalDateISO();
      setTodayStr((prev) => {
        if (prev === current) return prev;
        setChecked(Array(DAILY_BLOCKS.length).fill(false));
        setSessionsDone(0);
        return current;
      });
    };
    const interval = window.setInterval(syncDateRollover, 30000);
    window.addEventListener("focus", syncDateRollover);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", syncDateRollover);
    };
  }, []);

  const [backupMessage, setBackupMessage] = useState<string | null>(null);
  const [lastBackupAt, setLastBackupAt] = useState<string | null>(() => loadLastBackupAt());

  // Sync HTML lang attribute and Swiss-Japanese Dark/Light theme class
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0C0D10" : "#F6F5F1");
    }
  }, [theme]);

  // Network connectivity & PWA service worker update events
  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    const onSwUpdate = () => setSwUpdateAvailable(true);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    window.addEventListener("nihao-sw-update", onSwUpdate);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("nihao-sw-update", onSwUpdate);
    };
  }, []);

  // Live active-session elapsed timer (MM:SS) in top utility bar
  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Global keyboard shortcuts via extracted hook
  const { toasts, showToast, dismissToast } = useToast();
  const [compactDensity, setCompactDensity] = useState<boolean>(() => {
    try {
      return localStorage.getItem("nihaonihongo_density_v1") === "compact";
    } catch {
      return false;
    }
  });
  const [onboardingOpen, setOnboardingOpen] = useState<boolean>(false);
  const [dictOpen, setDictOpen] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.classList.toggle("density-compact", compactDensity);
    try {
      localStorage.setItem("nihaonihongo_density_v1", compactDensity ? "compact" : "comfortable");
    } catch {
      // ignore storage errors
    }
  }, [compactDensity]);

  const handleToggleCmd = useCallback(() => setCmdOpen((prev) => !prev), []);
  const handleOpenCmd = useCallback(() => setCmdOpen(true), []);
  const handleToggleShortcuts = useCallback(() => setShortcutsOpen((prev) => !prev), []);
  const handleToggleTheme = useCallback(
    () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
    []
  );
  const handleToggleDensity = useCallback(() => {
    setCompactDensity((prev) => {
      const next = !prev;
      showToast({
        message: next
          ? lang === "en"
            ? "Compact density enabled."
            : "Kerapatan kompak diaktifkan."
          : lang === "en"
          ? "Comfortable density enabled."
          : "Kerapatan nyaman diaktifkan.",
        tone: "neutral",
      });
      return next;
    });
  }, [lang, showToast]);
  const handleSelectTabByIndex = useCallback((idx: number) => {
    const order: TabType[] = [
      "dashboard",
      "teacher",
      "modules",
      "srs",
      "listening",
      "mocktest",
      "battle",
      "timer",
      "analytics",
    ];
    const target = order[idx];
    if (target) {
      setActiveTab(target);
      setRailOpen(false);
    }
  }, []);
  const handleToggleDictionary = useCallback(() => setDictOpen((prev) => !prev), []);
  const handleEscapeOverlays = useCallback(() => {
    setCmdOpen(false);
    setShortcutsOpen(false);
    setOnboardingOpen(false);
    setDictOpen(false);
    setRailOpen(false);
  }, []);
  useKeyboardShortcuts({
    onToggleCommandPalette: handleToggleCmd,
    onOpenCommandPalette: handleOpenCmd,
    onToggleShortcuts: handleToggleShortcuts,
    onToggleTheme: handleToggleTheme,
    onSelectTabByIndex: handleSelectTabByIndex,
    onToggleDensity: handleToggleDensity,
    onToggleDictionary: handleToggleDictionary,
    onEscape: handleEscapeOverlays,
  });

  // Persist XP, daily state, review log, and flashcards
  useEffect(() => {
    saveXp(xp);
  }, [xp]);

  useEffect(() => {
    saveReviewLog(reviewLog);
    invoke("save_kv_state", {
      key: "review_log",
      value: JSON.stringify(reviewLog),
    }).catch(() => {});
  }, [reviewLog]);

  useEffect(() => {
    saveDailyState({ date: todayStr, checked, sessionsDone });
  }, [todayStr, checked, sessionsDone]);

  useEffect(() => {
    saveFlashcards(cards);
  }, [cards]);

  useEffect(() => {
    saveCompletedModules(completedModuleIds);
  }, [completedModuleIds]);

  useEffect(() => {
    savePassedExams(passedExams);
  }, [passedExams]);

  useEffect(() => {
    saveStudyNotes(studyNotes);
  }, [studyNotes]);

  useEffect(() => {
    saveCardNotes(cardNotes);
  }, [cardNotes]);

  useEffect(() => {
    saveMockHistory(mockHistory);
  }, [mockHistory]);

  useEffect(() => {
    saveMistakes(mistakes);
  }, [mistakes]);

  useEffect(() => {
    savePreferences({
      program,
      month,
      speechRate,
      timerSoundEnabled,
      lang,
      theme,
      srsDueOnly: srsDueOnlyPref,
      srsNewCap: srsNewCapPref,
      scheduler,
      desiredRetention,
      dailyIntensityHours,
      preferredVoiceJa,
      preferredVoiceZh,
    });
    invoke("save_kv_state", {
      key: "srs_prefs",
      value: JSON.stringify({ scheduler, desiredRetention }),
    }).catch(() => {});
  }, [
    program,
    month,
    speechRate,
    timerSoundEnabled,
    lang,
    theme,
    srsDueOnlyPref,
    srsNewCapPref,
    scheduler,
    desiredRetention,
    dailyIntensityHours,
    preferredVoiceJa,
    preferredVoiceZh,
  ]);

  // Two-way Tauri SQLite hydration on startup (graceful fallback in Web Mode)
  useEffect(() => {
    let active = true;

    invoke<Array<{ log_date: string; program: string; total_minutes: number }>>("get_weekly_logs")
      .then((logs) => {
        if (!active || !Array.isArray(logs) || logs.length === 0) return;
        setHistory((prev) => {
          let changed = false;
          const next = { ...prev };
          logs.forEach((row) => {
            if (!row.log_date || next[row.log_date]) return;
            const prog: ProgramType = row.program === "HSK" ? "HSK" : "JLPT";
            next[row.log_date] = {
              hours: Number((row.total_minutes / 60).toFixed(1)),
              program: prog,
              blocksDone: Math.min(5, Math.max(0, Math.round(row.total_minutes / 120))),
            };
            changed = true;
          });
          if (changed) saveHistory(next);
          return changed ? next : prev;
        });
      })
      .catch(() => {
        // Web preview fallback
      });

    invoke<
      Array<{
        id: number;
        program: string;
        level: string;
        character: string;
        reading: string;
        meaning: string;
        example: string;
        ease_factor: number;
        interval_days: number;
        repetitions: number;
        next_review?: string;
        stability?: number | null;
        difficulty?: number | null;
        lapses?: number | null;
      }>
    >("get_flashcards")
      .then((dbCards) => {
        if (!active || !Array.isArray(dbCards) || dbCards.length === 0) return;
        setCards((prev) => {
          const existingKeys = new Set(prev.map((c) => `${c.program}:${c.character}`));
          let maxId = prev.reduce((m, c) => Math.max(m, c.id), 0);
          const additions: Flashcard[] = [];
          dbCards.forEach((c) => {
            const prog: ProgramType = c.program === "HSK" ? "HSK" : "JLPT";
            const key = `${prog}:${c.character}`;
            if (!existingKeys.has(key)) {
              existingKeys.add(key);
              maxId += 1;
              additions.push({
                id: maxId,
                program: prog,
                level: c.level,
                character: c.character,
                reading: c.reading,
                meaning: c.meaning,
                example: c.example,
                easeFactor: c.ease_factor || 2.5,
                intervalDays: c.interval_days || 1,
                repetitions: c.repetitions || 0,
                nextReview: c.next_review && c.next_review.length >= 10 ? c.next_review : todayStr,
                stability: typeof c.stability === "number" ? c.stability : undefined,
                difficulty: typeof c.difficulty === "number" ? c.difficulty : undefined,
                lapses: typeof c.lapses === "number" ? c.lapses : undefined,
                isCustom: true,
              });
            }
          });
          return additions.length > 0 ? [...prev, ...additions] : prev;
        });
      })
      .catch(() => {
        // Web preview fallback
      });

    invoke<string | null>("load_kv_state", { key: "srs_prefs" })
      .then((raw) => {
        if (!active || !raw) return;
        const parsed = JSON.parse(raw) as { scheduler?: string; desiredRetention?: number };
        if (parsed.scheduler === "fsrs" || parsed.scheduler === "sm2") {
          setScheduler(parsed.scheduler);
        }
        if (
          typeof parsed.desiredRetention === "number" &&
          parsed.desiredRetention >= 0.8 &&
          parsed.desiredRetention <= 0.95
        ) {
          setDesiredRetention(Number(parsed.desiredRetention.toFixed(2)));
        }
      })
      .catch(() => {});

    invoke<string | null>("load_kv_state", { key: "review_log" })
      .then((raw) => {
        if (!active || !raw) return;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed) || parsed.length === 0) return;
        setReviewLog((prev) => {
          const seen = new Set(prev.map((e) => e.id));
          const merged = [...prev];
          parsed.forEach((row) => {
            if (row && typeof row.id === "string" && !seen.has(row.id)) {
              seen.add(row.id);
              merged.push(row as ReviewLogEntry);
            }
          });
          return merged.slice(-2000);
        });
      })
      .catch(() => {
        // Web preview fallback
      });

    return () => {
      active = false;
    };
  }, [todayStr]);

  // Fetch phase target from Tauri Rust backend with graceful web fallback
  useEffect(() => {
    const key = `${program}-${month}`;
    invoke<DailyTarget>("get_phase_target", { program, month })
      .then((res) => {
        setTarget(res);
        setIsTauri(true);
      })
      .catch(() => {
        setTarget(
          FALLBACK_TARGETS[key] || {
            phase: `${program} - Bulan ${month}`,
            quota: "Ikuti kuota intensif harian",
            focus: "Drilling buku teks, membaca teks asli, dan shadowing audio.",
          }
        );
        setIsTauri(false);
      });
  }, [program, month]);

  // Live countdown in window/tab title while Deep Work timer is running
  useEffect(() => {
    if (timerRunning) {
      document.title = `[${mins}:${secs}] NihaoNihongo`;
    } else {
      document.title = "NihaoNihongo - JLPT & HSK";
    }
    return () => {
      document.title = "NihaoNihongo - JLPT & HSK";
    };
  }, [timerRunning, mins, secs]);

  const completedHours = checked.reduce(
    (acc, val, i) => (val ? acc + DAILY_BLOCKS[i].durationHours : acc),
    0
  );
  const todayLoggedHours = Math.max(completedHours, history[todayStr]?.hours ?? 0);
  const progress = Math.min(100, Math.round((completedHours / dailyIntensityHours) * 100));
  const streak = useMemo(
    () => computeStreak(history, todayLoggedHours, todayStr),
    [history, todayLoggedHours, todayStr]
  );
  const weeklyChart = useMemo(
    () => buildLast7DaysChart(history, todayLoggedHours, todayStr, lang),
    [history, todayLoggedHours, todayStr, lang]
  );
  const heatmap14 = useMemo(
    () => buildLast14DaysHeatmap(history, todayLoggedHours, todayStr),
    [history, todayLoggedHours, todayStr]
  );
  const rankInfo = useMemo(() => getXpRankProgress(xp), [xp]);
  const n5Status = useMemo(
    () => evaluateJlptN5Graduation({ completedModuleIds, cards, passedExams }),
    [completedModuleIds, cards, passedExams]
  );
  const n5Graduated = n5Status.graduated;
  const unlockedJlptTiers = useMemo(
    () => getUnlockedJlptTiers(n5Graduated, passedExams),
    [n5Graduated, passedExams]
  );
  const hsk1Status = useMemo(
    () => evaluateHsk1GraduationStatus({ completedModuleIds, cards, passedExams }),
    [completedModuleIds, cards, passedExams]
  );
  const hsk1Graduated = hsk1Status.graduated;
  const unlockedHskTiers = useMemo(
    () => getUnlockedHskTiers(hsk1Graduated, passedExams),
    [hsk1Graduated, passedExams]
  );

  useEffect(() => {
    if (
      isJlptMonthLocked(month, program, unlockedJlptTiers) ||
      isHskMonthLocked(month, program, unlockedHskTiers)
    ) {
      setMonth(1);
    }
  }, [month, program, unlockedJlptTiers, unlockedHskTiers]);

  useEffect(() => {
    if (n5Graduated && !completedModuleIds.includes("milestone-n5-grad")) {
      setCompletedModuleIds((prev) =>
        prev.includes("milestone-n5-grad") ? prev : [...prev, "milestone-n5-grad"]
      );
      awardXp(150);
      if (timerSoundEnabled) {
        playCompletionChime();
      }
      setN5BannerVisible(true);
    }
  }, [n5Graduated, completedModuleIds, awardXp, timerSoundEnabled]);

  const handleChangeMonth = useCallback(
    (nextMonth: number) => {
      if (
        isJlptMonthLocked(nextMonth, program, unlockedJlptTiers) ||
        isHskMonthLocked(nextMonth, program, unlockedHskTiers)
      ) {
        return;
      }
      setMonth(nextMonth);
    },
    [program, unlockedJlptTiers, unlockedHskTiers]
  );

  const recommendedLevel = useMemo(
    () => getRecommendedLevelForMonth(program, month),
    [program, month]
  );
  const weeklyTotalHours = useMemo(
    () => weeklyChart.reduce((sum, point) => sum + point.hours, 0),
    [weeklyChart]
  );

  const toggleBlock = (idx: number) => {
    const updated = [...checked];
    updated[idx] = !updated[idx];
    setChecked(updated);

    const blockXp = DAILY_BLOCKS[idx].xp;
    if (updated[idx]) {
      awardXp(blockXp);
    } else {
      setXp((prev) => Math.max(0, prev - blockXp));
    }

    const newBlockHours = updated.reduce(
      (acc, val, i) => (val ? acc + DAILY_BLOCKS[i].durationHours : acc),
      0
    );
    const blocksDone = updated.filter(Boolean).length;
    const prevBlockHours = completedHours;
    const prevExtraFocus = Math.max(0, (history[todayStr]?.hours ?? 0) - prevBlockHours);
    const finalTotalHours = Math.min(14, Number((newBlockHours + prevExtraFocus).toFixed(1)));

    setHistory((prev) => {
      const next = {
        ...prev,
        [todayStr]: { hours: finalTotalHours, program, blocksDone },
      };
      saveHistory(next);
      return next;
    });

    const minutes = Math.round(finalTotalHours * 60);
    invoke("save_daily_progress", { date: todayStr, program, minutes }).catch(() => {
      // Web preview fallback
    });
  };

  const handleRateCard = (cardId: number, quality: ReviewQuality, elapsedMs = 0) => {
    const targetCard = cards.find((c) => c.id === cardId);
    if (!targetCard) return;
    const xpDelta = quality === "again" ? 5 : 25;
    const logEntryId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const logEntry: ReviewLogEntry = {
      id: logEntryId,
      cardKey: `${targetCard.program}:${targetCard.character}`,
      program: targetCard.program,
      level: targetCard.level,
      quality,
      elapsedMs: Math.max(0, Math.round(elapsedMs)),
      date: todayStr,
    };
    setSrsUndoStack((prev) => [
      ...prev.slice(-24),
      { card: { ...targetCard }, xpDelta, logEntryId },
    ]);
    setReviewLog((prev) => [...prev.slice(-1999), logEntry]);
    let easeFactor: number;
    let intervalDays: number;
    let repetitions: number;
    let nextReview: string;
    let fsrsUpdate: Partial<Pick<Flashcard, "stability" | "difficulty" | "lapses">> = {};
    if (scheduler === "fsrs") {
      const fsrsRes = calculateFsrs(quality, targetCard, todayStr, desiredRetention);
      easeFactor = fsrsRes.easeFactor;
      intervalDays = fsrsRes.intervalDays;
      repetitions = fsrsRes.repetitions;
      nextReview = fsrsRes.nextReview;
      fsrsUpdate = {
        stability: fsrsRes.stability,
        difficulty: fsrsRes.difficulty,
        lapses: fsrsRes.lapses,
      };
    } else {
      const sm2Res = calculateSm2(quality, targetCard, todayStr);
      easeFactor = sm2Res.easeFactor;
      intervalDays = sm2Res.intervalDays;
      repetitions = sm2Res.repetitions;
      nextReview = sm2Res.nextReview;
    }
    setCards((prev) =>
      prev.map((c) =>
        c.id === cardId
          ? {
              ...c,
              easeFactor,
              intervalDays,
              repetitions,
              nextReview,
              ...fsrsUpdate,
            }
          : c
      )
    );
    invoke("update_flashcard_sm2", {
      program: targetCard.program,
      character: targetCard.character,
      easeFactor,
      intervalDays,
      repetitions,
      nextReview,
      stability: fsrsUpdate.stability ?? targetCard.stability ?? null,
      difficulty: fsrsUpdate.difficulty ?? targetCard.difficulty ?? null,
      lapses: fsrsUpdate.lapses ?? targetCard.lapses ?? null,
    }).catch(() => {});
    awardXp(xpDelta);
  };

  const handleUndoRateCard = useCallback(() => {
    const lastEntry = srsUndoStack[srsUndoStack.length - 1];
    if (!lastEntry) return;
    setSrsUndoStack((prev) => prev.slice(0, -1));
    if (lastEntry.logEntryId) {
      setReviewLog((prev) => prev.filter((e) => e.id !== lastEntry.logEntryId));
    }
    setCards((prev) =>
      prev.map((c) => (c.id === lastEntry.card.id ? { ...lastEntry.card } : c))
    );
    setXp((prev) => Math.max(0, prev - lastEntry.xpDelta));
    invoke("update_flashcard_sm2", {
      program: lastEntry.card.program,
      character: lastEntry.card.character,
      easeFactor: lastEntry.card.easeFactor,
      intervalDays: lastEntry.card.intervalDays,
      repetitions: lastEntry.card.repetitions,
      nextReview: lastEntry.card.nextReview,
    }).catch(() => {});
  }, [srsUndoStack]);

  const handleAddCard = (
    card: Omit<Flashcard, "id" | "easeFactor" | "intervalDays" | "repetitions" | "nextReview">
  ) => {
    setCards((prev) => {
      const nextId = prev.reduce((maxId, c) => Math.max(maxId, c.id), 0) + 1;
      return [
        ...prev,
        {
          ...card,
          id: nextId,
          easeFactor: 2.5,
          intervalDays: 1,
          repetitions: 0,
          nextReview: todayStr,
        },
      ];
    });
    invoke("save_flashcard", {
      program: card.program,
      level: card.level,
      character: card.character,
      reading: card.reading,
      meaning: card.meaning,
      example: card.example,
    }).catch(() => {});
    awardXp(10);
  };

  const handleUpdateCard = useCallback(
    (cardId: number, updates: { reading: string; meaning: string; example: string }) => {
      const target = cards.find((c) => c.id === cardId);
      setCards((prev) =>
        prev.map((c) =>
          c.id === cardId
            ? {
                ...c,
                reading: updates.reading,
                meaning: updates.meaning,
                example: updates.example,
              }
            : c
        )
      );
      if (target) {
        invoke("update_flashcard_content", {
          program: target.program,
          character: target.character,
          reading: updates.reading,
          meaning: updates.meaning,
          example: updates.example,
        }).catch(() => {});
      }
    },
    [cards]
  );

  const handleDeleteCard = (cardId: number) => {
    const doomed = cards.find((c) => c.id === cardId);
    setCards((prev) => prev.filter((c) => c.id !== cardId));
    if (doomed) {
      invoke("delete_flashcard", {
        program: doomed.program,
        character: doomed.character,
      }).catch(() => {});
      showToast({
        message:
          lang === "en"
            ? `Deleted card "${doomed.character}".`
            : `Menghapus kartu "${doomed.character}".`,
        tone: "warn",
        actionLabel: lang === "en" ? "Undo" : "Urungkan",
        onAction: () => {
          setCards((prev) => [doomed, ...prev]);
        },
      });
    }
  };

  const handleResetDeck = () => {
    setCards(createInitialFlashcards(todayStr));
  };

  const handleTogglePlayTrack = (track: VocabularyItem) => {
    speakText(track.audioText, track.program, track.id);
  };

  const handleResetAll = () => {
    revokeAllSpeechCache();
    resetAllLocalProgress(todayStr);
    clearReviewLog();
    invoke("reset_database").catch(() => {});
    setChecked(Array(DAILY_BLOCKS.length).fill(false));
    setSessionsDone(0);
    setHistory({});
    setXp(0);
    setReviewLog([]);
    setCompletedModuleIds([]);
    setStudyNotes("");
    setCardNotes({});
    setMistakes([]);
    setPassedExams({});
    setMockHistory([]);
    setLastBackupAt(null);
    setN5BannerVisible(false);
    setCards(createInitialFlashcards(todayStr));
  };

  const handleToggleSuspendCard = useCallback((cardId: number) => {
    const target = cards.find((c) => c.id === cardId);
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, suspended: !c.suspended } : c))
    );
    if (target) {
      const nextSuspended = !target.suspended;
      showToast({
        message: nextSuspended
          ? lang === "en"
            ? `Suspended "${target.character}".`
            : `Menangguhkan "${target.character}".`
          : lang === "en"
          ? `Resumed "${target.character}".`
          : `Mengaktifkan kembali "${target.character}".`,
        tone: "neutral",
        actionLabel: lang === "en" ? "Undo" : "Urungkan",
        onAction: () => {
          setCards((prev) =>
            prev.map((c) => (c.id === cardId ? { ...c, suspended: target.suspended } : c))
          );
        },
      });
    }
  }, [cards, lang, showToast]);

  const handlePassExamLevel = useCallback(
    (
      prog: ProgramType,
      level: string,
      pct: number,
      timed = false,
      sectionBreakdown?: Record<string, { hit: number; total: number; pct: number }>
    ) => {
      const key = `${prog}:${level}`;
      const rounded = Math.round(pct);
      setPassedExams((prev) => {
        const nextBest = Math.max(prev[key] ?? 0, rounded);
        if (nextBest === prev[key]) return prev;
        return { ...prev, [key]: nextBest };
      });
      setMockHistory((prev) =>
        [
          {
            id: `${Date.now()}`,
            date: todayStr,
            program: prog,
            level,
            pct: rounded,
            timed,
            sectionBreakdown,
          },
          ...prev,
        ].slice(0, 12)
      );
    },
    [todayStr]
  );

  const handleSaveCardNote = useCallback((cardKey: string, note: string) => {
    setCardNotes((prev) => ({ ...prev, [cardKey]: note }));
  }, []);

  const handleRecordMistakes = useCallback(
    (items: Omit<MistakeEntry, "id" | "recordedAt">[]) => {
      if (items.length === 0) return;
      setMistakes((prev) => {
        const existingPrompts = new Set(prev.map((m) => `${m.program}:${m.prompt}`));
        const additions: MistakeEntry[] = [];
        items.forEach((it, idx) => {
          if (!existingPrompts.has(`${it.program}:${it.prompt}`)) {
            additions.push({
              ...it,
              id: `${Date.now()}-${idx}`,
              recordedAt: todayStr,
            });
          }
        });
        return [...additions, ...prev].slice(0, 25);
      });
    },
    [todayStr]
  );

  const handleResolveMistake = useCallback((mistakeId: string) => {
    setMistakes((prev) => prev.filter((m) => m.id !== mistakeId));
  }, []);

  const handleClearAllMistakes = useCallback(() => {
    setMistakes((prev) => prev.filter((m) => m.program !== program));
  }, [program]);

  const handleCompleteModule = useCallback((moduleId: string, xpReward: number) => {
    setCompletedModuleIds((prev) => {
      if (prev.includes(moduleId)) return prev;
      awardXp(xpReward);
      return [...prev, moduleId];
    });
  }, [awardXp]);

  const handleImportToSrs = (item: {
    program: ProgramType;
    level: string;
    character: string;
    reading: string;
    meaning: string;
    example: string;
  }) => {
    const exists = cards.some(
      (c) => c.program === item.program && c.character === item.character
    );
    if (exists) return;
    handleAddCard({ ...item, isCustom: true });
  };

  const handleImportCards = (
    imported: Omit<Flashcard, "id" | "easeFactor" | "intervalDays" | "repetitions" | "nextReview">[]
  ): number => {
    const existingSet = new Set(cards.map((c) => `${c.program}:${c.character}`));
    let maxId = cards.reduce((m, c) => Math.max(m, c.id), 0);
    const additions: Flashcard[] = [];

    imported.forEach((item) => {
      const key = `${item.program}:${item.character}`;
      if (!existingSet.has(key)) {
        existingSet.add(key);
        maxId += 1;
        additions.push({
          ...item,
          id: maxId,
          easeFactor: 2.5,
          intervalDays: 1,
          repetitions: 0,
          nextReview: todayStr,
        });
      }
    });

    if (additions.length === 0) return 0;

    setCards((prev) => [...prev, ...additions]);
    additions.forEach((card) => {
      invoke("save_flashcard", {
        program: card.program,
        level: card.level,
        character: card.character,
        reading: card.reading,
        meaning: card.meaning,
        example: card.example,
      }).catch(() => {});
    });
    awardXp(additions.length * 5);
    return additions.length;
  };

  const handleExportBackup = () => {
    const json = exportAllBackupJson(todayStr);
    const blob = new Blob([json], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nihaonihongo_backup_${todayStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setLastBackupAt(loadLastBackupAt());
    setBackupMessage(t("backupDownloaded"));
  };

  const applyBackupPayload = useCallback(
    (raw: string) => {
      const restored = importAllBackupJson(raw);
      setXp(restored.xp);
      setHistory(restored.history);
      setCards(restored.cards);
      setCompletedModuleIds(restored.completedModules);
      setStudyNotes(restored.studyNotes ?? "");
      if (restored.mistakes) {
        setMistakes(restored.mistakes);
      }
      if (restored.passedExams) {
        setPassedExams(restored.passedExams);
      }
      if (restored.reviewLog) {
        setReviewLog(restored.reviewLog);
      }
      if (restored.dailyState.date === todayStr) {
        setChecked(restored.dailyState.checked);
        setSessionsDone(restored.dailyState.sessionsDone);
      }
      setBackupMessage(t("backupRestored"));
      return restored;
    },
    [todayStr, t]
  );

  const handleImportBackupFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const raw = await file.text();
      applyBackupPayload(raw);
    } catch {
      setBackupMessage(t("backupInvalid"));
    } finally {
      e.target.value = "";
    }
  };

  const sessionClockStr = `${String(Math.floor(elapsedSeconds / 60)).padStart(2, "0")}:${String(
    elapsedSeconds % 60
  ).padStart(2, "0")}`;

  const retention7d = useMemo(
    () => computeTrueRetention(reviewLog, program, 7, todayStr),
    [reviewLog, program, todayStr]
  );
  const retention30d = useMemo(
    () => computeTrueRetention(reviewLog, program, 30, todayStr),
    [reviewLog, program, todayStr]
  );
  const leechKeys = useMemo(
    () => detectLeechKeys(reviewLog, program, 4, 14, todayStr),
    [reviewLog, program, todayStr]
  );

  const handleExportStudyGuide = useCallback(() => {
    const md = buildMarkdownStudyGuide({
      program,
      dateStr: todayStr,
      cards,
      cardNotes,
      mistakes,
      leechKeys,
      lang,
    });
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nihaonihongo-${program.toLowerCase()}-guide-${todayStr}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast({
      message:
        lang === "en"
          ? "Study guide exported (.md)."
          : "Panduan belajar berhasil diekspor (.md).",
      tone: "success",
    });
  }, [program, todayStr, cards, cardNotes, mistakes, leechKeys, lang, showToast]);

  const existingCardCharacters = useMemo(
    () => new Set(cards.map((c) => c.character)),
    [cards]
  );

  const programCardsSummary = useMemo(() => {
    const scoped = cards.filter((c) => c.program === program);
    const due = scoped.filter((c) => !c.suspended && c.nextReview <= todayStr).length;
    const mature = scoped.filter((c) => !c.suspended && c.intervalDays >= 6).length;
    const learning = scoped.filter((c) => !c.suspended && c.repetitions > 0 && c.intervalDays < 6).length;
    return { total: scoped.length, due, mature, learning };
  }, [cards, program, todayStr]);

  const accentBg = program === "JLPT" ? "bg-emerald-500" : "bg-amber-500";
  const accentText = program === "JLPT" ? "text-emerald-400" : "text-amber-400";
  const accentBorder = program === "JLPT" ? "border-emerald-500/40" : "border-amber-500/40";

  const TAB_ITEMS = useMemo(
    () => [
      { id: "dashboard", label: t("tabDashboard"), icon: BookOpen, badge: 0 },
      { id: "srs", label: t("tabSrs"), icon: Layers, badge: programCardsSummary.due },
      { id: "modules", label: t("tabModules"), icon: GraduationCap, badge: 0 },
      {
        id: "teacher",
        label: t("tabTeacher"),
        icon: UserCheck,
        badge: mistakes.filter((m) => m.program === program).length,
      },
      { id: "listening", label: t("tabListening"), icon: Radio, badge: 0 },
      { id: "mocktest", label: t("tabMocktest"), icon: FileText, badge: 0 },
      { id: "battle", label: t("tabBattle"), icon: Zap, badge: 0 },
      { id: "timer", label: t("tabTimer"), icon: Clock, badge: 0 },
      { id: "analytics", label: t("tabAnalytics"), icon: BarChart3, badge: 0 },
    ],
    [t, mistakes, program, programCardsSummary.due]
  );

  return (
    <I18nProvider lang={lang} onChangeLang={setLang}>
      <div className="h-[100dvh] w-full flex flex-col bg-canvas ink overflow-hidden">
        <CommandPaletteModal
          open={cmdOpen}
          lang={lang}
          program={program}
          cards={cards}
          onClose={() => setCmdOpen(false)}
          onSelectTab={(tab) => {
            setActiveTab(tab as TabType);
            setRailOpen(false);
          }}
          onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
          onToggleDensity={handleToggleDensity}
          onExportStudyGuide={handleExportStudyGuide}
          onOpenOnboarding={() => setOnboardingOpen(true)}
          onOpenDictionary={() => setDictOpen(true)}
          onPrintPage={() => window.print()}
          onSpeak={(txt, prog) => speakText(txt, prog)}
        />
        <OfflineDictionaryModal
          open={dictOpen}
          lang={lang}
          program={program}
          existingCharacters={existingCardCharacters}
          onClose={() => setDictOpen(false)}
          onSpeak={(txt, prog, rate) => speakText(txt, prog, undefined, rate)}
          onImportToSrs={handleImportToSrs}
          onNotify={(msg, tone) => showToast({ message: msg, tone })}
        />
        <ShortcutsModal
          open={shortcutsOpen}
          lang={lang}
          onClose={() => setShortcutsOpen(false)}
        />
        <OnboardingModal
          open={onboardingOpen}
          lang={lang}
          initialProgram={program}
          initialHours={dailyIntensityHours}
          onClose={() => setOnboardingOpen(false)}
          onComplete={({ program: nextProg, dailyIntensityHours: nextHours, recommendedTier }) => {
            setProgram(nextProg);
            setDailyIntensityHours(nextHours);
            setOnboardingOpen(false);
            showToast({
              message:
                lang === "en"
                  ? `Goal set: ${nextProg} (${nextHours}h/day) · Focus ${recommendedTier}`
                  : `Target diatur: ${nextProg} (${nextHours}j/hari) · Fokus ${recommendedTier}`,
              tone: "success",
            });
          }}
        />
        <ToastHost toasts={toasts} onDismiss={dismissToast} />

        {/* 44px TOP UTILITY BAR */}
        <header className="h-[44px] shrink-0 bg-panel border-b b-hairline px-3.5 flex items-center justify-between gap-2.5 z-30">
          {/* Left: Mobile Drawer Trigger + Brand + Track Switcher */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setRailOpen((o) => !o)}
              className="lg:hidden p-1.5 rounded-md border border-transparent hover-surface ink"
              aria-label={lang === "en" ? "Toggle navigation rail" : "Buka panel navigasi"}
            >
              {railOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <div className="flex items-center gap-2 pr-2.5 border-r b-hairline shrink-0">
              <AppIcon program={program} size={22} />
              <h1 className="font-semibold text-[13px] tracking-tight ink hidden sm:inline">
                {t("appTitle")}
              </h1>
            </div>

            <div
              className="flex items-center gap-0.5 p-0.5 rounded-md border b-hairline bg-canvas"
              role="group"
              aria-label="Track switcher"
            >
              <button
                type="button"
                onClick={() => {
                  setProgram("JLPT");
                  setMonth(1);
                }}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors flex items-center gap-1.5 ${
                  program === "JLPT"
                    ? "bg-surface ink border b-strong"
                    : "ink-2 hover:ink"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-jp" />
                {t("jlptBtn")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setProgram("HSK");
                  setMonth(1);
                }}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors flex items-center gap-1.5 ${
                  program === "HSK"
                    ? "bg-surface ink border b-strong"
                    : "ink-2 hover:ink"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-zh" />
                {t("hskBtn")}
              </button>
            </div>
          </div>

          {/* Center: Command Palette Trigger */}
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="hidden md:flex items-center justify-between w-56 lg:w-72 px-2.5 py-1 rounded-md border b-hairline bg-canvas hover-surface text-xs ink-3 transition-colors"
            title={lang === "en" ? "Command Palette (Ctrl+K or /)" : "Palet Perintah (Ctrl+K atau /)"}
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {lang === "en" ? "Search cards, modules, commands..." : "Cari kosakata, modul, perintah..."}
              </span>
            </span>
            <span className="kbd shrink-0">⌘K</span>
          </button>

          {/* Right: Telemetry, Theme (Dark / Paper), Shortcuts, Language */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-2.5 px-2.5 py-1 rounded-md border b-hairline bg-canvas font-mono text-[11px] tnum">
              <span
                className="hidden xl:flex items-center gap-1 ink-2"
                title={lang === "en" ? "Active session duration" : "Durasi sesi aktif"}
              >
                <Clock className="w-3 h-3" />
                <span>{sessionClockStr}</span>
              </span>
              <span className="hidden xl:inline w-px h-3 bg-[var(--border)]" />
              <span className="flex items-center gap-1 ink-2 font-medium" title={lang === "en" ? "Active study streak" : "Rentetan hari belajar"}>
                <Flame className="w-3 h-3 c-jp" /> {streak}
                {t("streakSuffix")}
              </span>
              <span className="w-px h-3 bg-[var(--border)]" />
              <span
                className="ink-2 font-medium"
                title={lang === "en" ? "Due flashcards today" : "Kartu jatuh tempo hari ini"}
              >
                {lang === "en" ? "Due" : "Tempo"} <strong className="ink">{programCardsSummary.due}</strong>
              </span>
              <span className="hidden lg:inline w-px h-3 bg-[var(--border)]" />
              <span
                className="hidden lg:inline ink-2 font-medium"
                title={lang === "en" ? "True 30-day SRS retention rate" : "Retensi nyata SRS 30 hari"}
              >
                Ret{" "}
                <strong className="ink">
                  {retention30d.retentionPct !== null ? `${retention30d.retentionPct}%` : "—"}
                </strong>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="md:hidden p-1.5 rounded-md border b-hairline bg-canvas hover-surface ink-2"
              title={lang === "en" ? "Command Palette (/)" : "Palet Perintah (/)"}
              aria-label="Open command palette"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setDictOpen(true)}
              className="p-1.5 rounded-md border b-hairline bg-canvas hover-surface ink-2 hover:ink transition-colors"
              title={lang === "en" ? "Offline Dictionary (Alt+L)" : "Kamus Offline (Alt+L)"}
              aria-label={lang === "en" ? "Open offline dictionary" : "Buka kamus offline"}
            >
              <BookOpen className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
              className="p-1.5 rounded-md border b-hairline bg-canvas hover-surface ink-2 hover:ink transition-colors"
              title={lang === "en" ? "Toggle Dark / Paper Theme (T)" : "Ganti Tema Gelap / Kertas (T)"}
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setShortcutsOpen(true)}
              className="p-1.5 rounded-md border b-hairline bg-canvas hover-surface ink-2 hover:ink transition-colors"
              title={lang === "en" ? "Keyboard Shortcuts (?)" : "Pintasan Keyboard (?)"}
              aria-label="Keyboard shortcuts"
            >
              <Keyboard className="w-3.5 h-3.5" />
            </button>

            <div
              className="flex bg-canvas p-0.5 rounded-md border b-hairline"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang("id")}
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition ${
                  lang === "id" ? "bg-surface ink border b-strong" : "ink-3 hover:ink"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition ${
                  lang === "en" ? "bg-surface ink border b-strong" : "ink-3 hover:ink"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </header>

        {/* BODY SHELL: 224px LEFT NAVIGATION RAIL + INDEPENDENT MAIN WORKSPACE */}
        <div className="flex-1 flex min-h-0 relative">
          {railOpen && (
            <div
              onClick={() => setRailOpen(false)}
              className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            />
          )}

          <aside
            id="left-rail"
            className={`fixed lg:static inset-y-0 left-0 z-40 w-[228px] shrink-0 bg-panel border-r b-hairline flex flex-col justify-between transition-transform duration-200 ${
              railOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
            }`}
          >
            <div className="p-3 space-y-4 overflow-y-auto">
              <div>
                <div className="px-2.5 pb-2 font-mono text-[10px] uppercase tracking-wider ink-3">
                  {lang === "en" ? "Workspace" : "Ruang Kerja"}
                </div>
                <nav
                  role="tablist"
                  aria-label="Primary navigation"
                  className="space-y-1"
                >
                  {TAB_ITEMS.map((tab, idx) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setActiveTab(tab.id as TabType);
                          setRailOpen(false);
                        }}
                        onKeyDown={(ev) => {
                          if (ev.key === "ArrowDown" || ev.key === "ArrowRight") {
                            ev.preventDefault();
                            setActiveTab(TAB_ITEMS[(idx + 1) % TAB_ITEMS.length].id as TabType);
                          } else if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") {
                            ev.preventDefault();
                            setActiveTab(
                              TAB_ITEMS[(idx - 1 + TAB_ITEMS.length) % TAB_ITEMS.length]
                                .id as TabType
                            );
                          } else if (ev.key === "Home") {
                            ev.preventDefault();
                            setActiveTab(TAB_ITEMS[0].id as TabType);
                          } else if (ev.key === "End") {
                            ev.preventDefault();
                            setActiveTab(TAB_ITEMS[TAB_ITEMS.length - 1].id as TabType);
                          }
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-[12.5px] font-medium transition-colors ${
                          active
                            ? "bg-surface ink border b-strong"
                            : "border border-transparent ink-2 hover:ink hover-surface"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0 truncate">
                          <Icon
                            className={`w-3.5 h-3.5 shrink-0 ${
                              active ? (program === "JLPT" ? "c-jp" : "c-zh") : ""
                            }`}
                          />
                          <span className="truncate">{tab.label}</span>
                        </span>
                        {tab.badge > 0 && (
                          <span
                            className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full tnum shrink-0 ${
                              tab.id === "teacher"
                                ? "bg-rose-500/20 text-rose-300"
                                : "bg-canvas ink-2 border b-hairline"
                            }`}
                          >
                            {tab.badge > 99 ? "99+" : tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Live SRS Engine Telemetry */}
              <div className="pt-3 border-t b-hairline px-2 space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-wider ink-3">
                  {scheduler.toUpperCase()} {lang === "en" ? "Engine" : "Mesin"} ({program})
                </div>
                <div className="flex items-center justify-between text-xs tnum">
                  <span className="ink-2">{lang === "en" ? "Total Cards" : "Total Kartu"}</span>
                  <span className="font-mono ink">{programCardsSummary.total}</span>
                </div>
                <div className="flex items-center justify-between text-xs tnum">
                  <span className="ink-2">{lang === "en" ? "Due Today" : "Jatuh Tempo"}</span>
                  <span className="font-mono ink">{programCardsSummary.due}</span>
                </div>
                <div className="flex items-center justify-between text-xs tnum">
                  <span className="ink-2">{lang === "en" ? "Mature (≥6d)" : "Matang (≥6h)"}</span>
                  <span className="font-mono ink">{programCardsSummary.mature}</span>
                </div>
                <div className="flex items-center justify-between text-xs tnum">
                  <span className="ink-2">{lang === "en" ? "Learning" : "Belajar"}</span>
                  <span className="font-mono ink">{programCardsSummary.learning}</span>
                </div>
                <div className="pt-1 text-[10px] font-mono ink-3 truncate" title={rankInfo.rank}>
                  {rankInfo.rank}
                </div>
              </div>
            </div>

            {/* Rail Footer: Storage Mode + Go TTS Status */}
            <div className="p-2.5 border-t b-hairline space-y-1.5 text-[10px] font-mono">
              <div className="flex items-center justify-between gap-1.5">
                <span className="flex items-center gap-1.5 ink-2 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-zh shrink-0" />
                  {isTauri ? t("tauriSqlite") : t("webMode")}
                </span>
                <button
                  type="button"
                  onClick={() => void handleCheckGoService()}
                  title={
                    lang === "en"
                      ? "Re-check Go Audio Service (:8080)"
                      : "Cek ulang Go Audio Service (:8080)"
                  }
                  className={`px-1.5 py-0.5 rounded border flex items-center gap-1 transition ${
                    goServiceStatus === "online"
                      ? "bg-emerald-950/50 border-emerald-700/60 text-emerald-300"
                      : "bg-surface b-hairline ink-2 hover:b-strong"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      goServiceStatus === "online"
                        ? "bg-emerald-400"
                        : goServiceStatus === "offline"
                        ? "bg-zinc-500"
                        : "bg-amber-400"
                    }`}
                  />
                  TTS
                </button>
              </div>
              {isOffline && (
                <div className="flex items-center gap-1 text-amber-300">
                  <WifiOff className="w-3 h-3" /> Offline Mode
                </div>
              )}
              {swUpdateAvailable && (
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="w-full py-1 rounded bg-emerald-500 text-[#0C0D10] font-bold flex items-center justify-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  {lang === "en" ? "Update Ready" : "Pembaruan"}
                </button>
              )}
            </div>
          </aside>

          {/* MAIN WORKSPACE */}
          <main className="flex-1 min-w-0 min-h-0 overflow-y-auto bg-canvas">
            <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-5 space-y-5">
              {n5BannerVisible && program === "JLPT" && (
                <div className="bg-emerald-950/50 border border-emerald-500/60 rounded p-4 flex flex-wrap items-center justify-between gap-3 animate-scalePop">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-emerald-300">
                      {lang === "en"
                        ? "JLPT N5 Passed — Level N4 & Month 2 Unlocked (+150 XP / +150 Pts)"
                        : "Lulus JLPT N5 — Level N4 & Bulan 2 Terbuka (+150 XP / +150 Poin)"}
                    </p>
                    <p className="text-xs ink-2">
                      {lang === "en"
                        ? "Level N4 lessons, textbooks, flashcards, and exams are now open (pass N4 ≥75% to unlock N3)."
                        : "Materi, buku teks, kartu kata, dan ujian Level N4 kini terbuka (lulus ujian N4 ≥75% untuk buka N3)."}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {month === 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setMonth(2);
                          setN5BannerVisible(false);
                        }}
                        className="px-3.5 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-[#0C0D10] text-xs font-bold transition"
                      >
                        {lang === "en" ? "Start N4 (Month 2) →" : "Lanjut N4 (Bulan 2) →"}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setN5BannerVisible(false)}
                      className="px-3 py-1.5 rounded border b-hairline bg-surface ink-2 hover:ink text-xs font-semibold"
                    >
                      {lang === "en" ? "Dismiss" : "Tutup"}
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "dashboard" && (
                <DashboardTab
                  program={program}
                  month={month}
                  recommendedLevel={recommendedLevel}
                  target={target}
                  checked={checked}
                  completedHours={completedHours}
                  dailyIntensityHours={dailyIntensityHours}
                  onChangeDailyIntensity={setDailyIntensityHours}
                  progress={progress}
                  xp={xp}
                  rankInfo={rankInfo}
                  n5Status={n5Status}
                  hsk1Status={hsk1Status}
                  unlockedJlptTiers={unlockedJlptTiers}
                  unlockedHskTiers={unlockedHskTiers}
                  sessionsDone={sessionsDone}
                  timerRunning={timerRunning}
                  mins={mins}
                  secs={secs}
                  studyNotes={studyNotes}
                  accentBg={accentBg}
                  accentBorder={accentBorder}
                  accentText={accentText}
                  cards={cards}
                  history={history}
                  todayLoggedHours={todayLoggedHours}
                  streak={streak}
                  passedExams={passedExams}
                  retention30d={retention30d}
                  leechCount={leechKeys.size}
                  todayStr={todayStr}
                  onNavigateSrsLevel={(lvl) => {
                    setSrsInitialLevel(lvl);
                    setActiveTab("srs");
                  }}
                  onChangeMonth={handleChangeMonth}
                  onToggleBlock={toggleBlock}
                  onToggleTimer={handleToggleTimer}
                  onResetTimer={() => handleResetTimer(timerPreset)}
                  onChangeNotes={setStudyNotes}
                  onOpenOnboarding={() => setOnboardingOpen(true)}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

        <Suspense
          fallback={
            <div className="bg-panel border b-hairline rounded-md p-10 text-center text-sm font-mono ink-2 animate-pulse">
              {t("loadingModule")}
            </div>
          }
        >
          {activeTab === "teacher" && (
            <VirtualTeacherTab
              key={`teacher-${program}`}
              program={program}
              month={month}
              recommendedLevel={recommendedLevel}
              cards={cards}
              checkedBlocks={checked}
              completedModuleIds={completedModuleIds}
              mistakes={mistakes}
              reviewLog={reviewLog}
              mockHistory={mockHistory}
              accentBg={accentBg}
              accentBorder={accentBorder}
              accentText={accentText}
              onCompleteModule={handleCompleteModule}
              onResolveMistake={handleResolveMistake}
              onClearAllMistakes={handleClearAllMistakes}
              onAwardXp={awardXp}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onSpeak={(txt, prog) => speakText(txt, prog)}
            />
          )}

          {activeTab === "modules" && (
            <PracticeModulesTab
              key={`modules-${program}`}
              program={program}
              recommendedLevel={recommendedLevel}
              n5Graduated={n5Graduated}
              unlockedJlptTiers={unlockedJlptTiers}
              unlockedHskTiers={unlockedHskTiers}
              cards={cards}
              completedModuleIds={completedModuleIds}
              accentBg={accentBg}
              accentBorder={accentBorder}
              accentText={accentText}
              onCompleteModule={handleCompleteModule}
              onImportToSrs={handleImportToSrs}
              onRecordMistakes={handleRecordMistakes}
              onSpeak={(txt, prog) => speakText(txt, prog)}
              onAwardXp={awardXp}
            />
          )}

          {activeTab === "srs" && (
            <SrsFlashcardTab
              key={`srs-${program}`}
              program={program}
              recommendedLevel={recommendedLevel}
              initialLevelFilter={srsInitialLevel}
              unlockedJlptTiers={unlockedJlptTiers}
              unlockedHskTiers={unlockedHskTiers}
              cards={cards}
              cardNotes={cardNotes}
              onSaveCardNote={handleSaveCardNote}
              initialDueOnly={srsDueOnlyPref}
              initialNewCap={srsNewCapPref}
              onChangeDueOnlyPref={setSrsDueOnlyPref}
              onChangeNewCapPref={setSrsNewCapPref}
              scheduler={scheduler}
              onChangeScheduler={setScheduler}
              desiredRetention={desiredRetention}
              onChangeDesiredRetention={setDesiredRetention}
              leechKeys={leechKeys}
              retention30d={retention30d}
              accentBg={accentBg}
              accentBorder={accentBorder}
              accentText={accentText}
              canUndo={srsUndoStack.length > 0}
              onUndoRate={handleUndoRateCard}
              onRateCard={handleRateCard}
              onAddCard={handleAddCard}
              onImportCards={handleImportCards}
              onUpdateCard={handleUpdateCard}
              onDeleteCard={handleDeleteCard}
              onToggleSuspendCard={handleToggleSuspendCard}
              onResetDeck={handleResetDeck}
              onSpeak={(txt, prog, rateOverride) => speakText(txt, prog, undefined, rateOverride)}
            />
          )}

          {activeTab === "listening" && (
            <ListeningTab
              key={`listening-${program}`}
              program={program}
              accentBg={accentBg}
              accentBorder={accentBorder}
              playingAudioId={playingAudioId}
              speechRate={speechRate}
              onChangeSpeechRate={setSpeechRate}
              onTogglePlay={handleTogglePlayTrack}
              goServiceStatus={goServiceStatus}
              onCheckGoService={handleCheckGoService}
              preferredVoiceUri={program === "JLPT" ? preferredVoiceJa : preferredVoiceZh}
              onChangePreferredVoiceUri={(uri) =>
                program === "JLPT" ? setPreferredVoiceJa(uri) : setPreferredVoiceZh(uri)
              }
              onAwardXp={awardXp}
            />
          )}

          {activeTab === "mocktest" && (
            <MockTestTab
              key={`mock-${program}`}
              program={program}
              recommendedLevel={recommendedLevel}
              n5Graduated={n5Graduated}
              unlockedJlptTiers={unlockedJlptTiers}
              unlockedHskTiers={unlockedHskTiers}
              soundEnabled={timerSoundEnabled}
              accentBg={accentBg}
              accentBorder={accentBorder}
              onAwardXp={awardXp}
              onPassLevel={(lvl, pct, timed, breakdown) =>
                handlePassExamLevel(program, lvl, pct, timed, breakdown)
              }
              onRecordMistakes={handleRecordMistakes}
              onSpeak={(txt, prog) => speakText(txt, prog)}
            />
          )}

          {activeTab === "battle" && (
            <SpeedRecallDrill
              key={`battle-${program}`}
              program={program}
              unlockedJlptTiers={unlockedJlptTiers}
              unlockedHskTiers={unlockedHskTiers}
              mistakes={mistakes}
              onResolveMistake={handleResolveMistake}
              soundEnabled={timerSoundEnabled}
              accentBg={accentBg}
              accentBorder={accentBorder}
              accentText={accentText}
              onAwardXp={awardXp}
              onRecordMistakes={handleRecordMistakes}
              onSpeak={(txt, prog) => speakText(txt, prog)}
            />
          )}

          {activeTab === "timer" && (
            <FocusTimerTab
              mins={mins}
              secs={secs}
              sessionsDone={sessionsDone}
              timerPreset={timerPreset}
              timerRunning={timerRunning}
              timerSoundEnabled={timerSoundEnabled}
              accentBg={accentBg}
              accentBorder={accentBorder}
              onToggleSound={() => setTimerSoundEnabled((s) => !s)}
              onSelectPreset={handleResetTimer}
              onToggleTimer={handleToggleTimer}
              onResetTimer={() => handleResetTimer(timerPreset)}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === "analytics" && (
            <AnalyticsTab
              program={program}
              todayStr={todayStr}
              weeklyChart={weeklyChart}
              weeklyTotalHours={weeklyTotalHours}
              heatmap14={heatmap14}
              passedExams={passedExams}
              mockHistory={mockHistory}
              retention7d={retention7d}
              retention30d={retention30d}
              leechCount={leechKeys.size}
              lastBackupAt={lastBackupAt}
              isTauri={isTauri}
              goServiceStatus={goServiceStatus}
              backupMessage={backupMessage}
              accentBg={accentBg}
              accentText={accentText}
              onExportBackup={handleExportBackup}
              onExportStudyGuide={handleExportStudyGuide}
              onImportBackupFile={handleImportBackupFile}
              onApplyBackupPayload={applyBackupPayload}
              onNotify={(msg, tone) => showToast({ message: msg, tone })}
              onResetAll={handleResetAll}
            />
          )}
        </Suspense>
            </div>
          </main>
        </div>
      </div>
    </I18nProvider>
  );
}
