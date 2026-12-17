import { useState, useEffect, useCallback, useMemo, useRef, lazy, Suspense } from "react";
import { invoke } from "@tauri-apps/api/core";
import {
  Flame,
  Trophy,
  Clock,
  BookOpen,
  Layers,
  BarChart3,
  Radio,
  FileText,
  Swords,
  GraduationCap,
  Sparkles,
  Coins,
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
import { FORTUNE_GACHA_POOL, FortuneQuote, MASCOT_SHOP_ITEMS } from "./data/rewardsData";
import { calculateSm2, getLocalDateISO, ReviewQuality } from "./utils/sm2";
import {
  speakWithFallback,
  stopAllSpeech,
  revokeAllSpeechCache,
  setPreferredVoiceURI,
} from "./utils/pronunciation";
import { playCompletionChime } from "./utils/sound";
import {
  buildLast7DaysChart,
  buildLast14DaysHeatmap,
  computeStreak,
  createDefaultPointsState,
  getRecommendedLevelForMonth,
  getXpRankProgress,
  loadDailyState,
  loadFlashcards,
  loadHistory,
  loadPointsState,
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
  savePointsState,
  savePreferences,
  saveStudyNotes,
  saveXp,
  type AppTheme,
  type DailyHistoryEntry,
  type MistakeEntry,
  type MockAttemptEntry,
  type PointsState,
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
import type { MascotMood } from "./components/MascotBuddy";
import SparkleBurst from "./components/SparkleBurst";
import CommandPaletteModal from "./components/CommandPaletteModal";
import ShortcutsModal from "./components/ShortcutsModal";

const VirtualTeacherTab = lazy(() => import("./components/VirtualTeacherTab"));
const PracticeModulesTab = lazy(() => import("./components/PracticeModulesTab"));
const SrsFlashcardTab = lazy(() => import("./components/SrsFlashcardTab"));
const ListeningTab = lazy(() => import("./components/ListeningTab"));
const MockTestTab = lazy(() => import("./components/MockTestTab"));
const BattleDrillRPG = lazy(() => import("./components/BattleDrillRPG"));
const PointsQuestsShopTab = lazy(() => import("./components/PointsQuestsShopTab"));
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
  | "rewards"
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
  const [preferredVoiceJa, setPreferredVoiceJa] = useState<string>(initialPrefs.preferredVoiceJa ?? "");
  const [preferredVoiceZh, setPreferredVoiceZh] = useState<string>(initialPrefs.preferredVoiceZh ?? "");
  const [srsDueOnlyPref, setSrsDueOnlyPref] = useState<boolean>(initialPrefs.srsDueOnly ?? false);
  const [srsNewCapPref, setSrsNewCapPref] = useState<number>(initialPrefs.srsNewCap ?? 0);
  const [cmdOpen, setCmdOpen] = useState<boolean>(false);
  const [shortcutsOpen, setShortcutsOpen] = useState<boolean>(false);
  const [railOpen, setRailOpen] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [srsInitialLevel, setSrsInitialLevel] = useState<string>("ALL");
  const [srsUndoStack, setSrsUndoStack] = useState<Array<{ card: Flashcard; xpDelta: number }>>([]);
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

  // Persisted XP, Points, Flashcards, Notes & Completed Modules
  const [xp, setXp] = useState<number>(() => loadXp());
  const [pointsState, setPointsState] = useState<PointsState>(() => loadPointsState(todayStr));
  const [cards, setCards] = useState<Flashcard[]>(() => loadFlashcards(todayStr));
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>(() =>
    loadCompletedModules()
  );
  const [studyNotes, setStudyNotes] = useState<string>(() => loadStudyNotes());
  const [cardNotes, setCardNotes] = useState<Record<string, string>>(() => loadCardNotes());
  const [mistakes, setMistakes] = useState<MistakeEntry[]>(() => loadMistakes());
  const [passedExams, setPassedExams] = useState<Record<string, number>>(() => loadPassedExams());
  const [mockHistory, setMockHistory] = useState<MockAttemptEntry[]>(() => loadMockHistory());
  const timerEndAtRef = useRef<number | null>(null);
  const [n5BannerVisible, setN5BannerVisible] = useState<boolean>(false);
  const [xpToast, setXpToast] = useState<{ id: number; amount: number } | null>(null);
  const [burstKey, setBurstKey] = useState<number>(0);
  const [mascotCelebrate, setMascotCelebrate] = useState<boolean>(false);
  const toastSeqRef = useRef<number>(0);
  const toastTimerRef = useRef<number | null>(null);
  const celebrateTimerRef = useRef<number | null>(null);

  // Midnight day-rollover guard so open sessions reset daily checklist & quests cleanly
  useEffect(() => {
    const syncDateRollover = () => {
      const current = getLocalDateISO();
      setTodayStr((prev) => {
        if (prev === current) return prev;
        setChecked(Array(DAILY_BLOCKS.length).fill(false));
        setSessionsDone(0);
        setPointsState((ps) =>
          ps.claimedQuestsDate === current
            ? ps
            : { ...ps, claimedQuestsDate: current, claimedQuests: [] }
        );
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

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (celebrateTimerRef.current !== null) window.clearTimeout(celebrateTimerRef.current);
    };
  }, []);

  // Focus Timer state
  const [timerPreset, setTimerPreset] = useState<number>(25 * 60);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [timerSoundEnabled, setTimerSoundEnabled] = useState<boolean>(
    initialPrefs.timerSoundEnabled
  );

  // Audio Shadowing state
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(initialPrefs.speechRate);
  const [goServiceStatus, setGoServiceStatus] = useState<"unknown" | "online" | "offline">("unknown");
  const [backupMessage, setBackupMessage] = useState<string | null>(null);
  const [lastBackupAt, setLastBackupAt] = useState<string | null>(() => loadLastBackupAt());

  // Sync HTML lang attribute and Swiss-Japanese Dark/Light theme class
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("theme-doraemon", theme === "doraemon");
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        theme === "dark" ? "#0B1220" : theme === "doraemon" ? "#EAF4FC" : "#F6F4ED"
      );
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

  // Global keyboard shortcuts: Ctrl/Cmd+K or / (Command Palette), ? (Shortcuts), T (Theme), Esc (Modals/Rail)
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        setCmdOpen((prev) => !prev);
        return;
      }
      if (ev.key === "Escape") {
        setCmdOpen(false);
        setShortcutsOpen(false);
        setRailOpen(false);
        return;
      }
      const tag = (ev.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (ev.key === "/") {
        ev.preventDefault();
        setCmdOpen(true);
      } else if (ev.key === "?") {
        ev.preventDefault();
        setShortcutsOpen((prev) => !prev);
      } else if (ev.key.toLowerCase() === "t" && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
        ev.preventDefault();
        setTheme((prev) =>
          prev === "dark" ? "doraemon" : prev === "doraemon" ? "light" : "dark"
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Sync preferred Web Speech voice URIs
  useEffect(() => {
    setPreferredVoiceURI("JLPT", preferredVoiceJa);
    setPreferredVoiceURI("HSK", preferredVoiceZh);
  }, [preferredVoiceJa, preferredVoiceZh]);

  // Persist XP, daily state, and flashcards
  useEffect(() => {
    saveXp(xp);
  }, [xp]);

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
    savePointsState(pointsState);
  }, [pointsState]);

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
      dailyIntensityHours,
      preferredVoiceJa,
      preferredVoiceZh,
    });
  }, [
    program,
    month,
    speechRate,
    timerSoundEnabled,
    lang,
    theme,
    srsDueOnlyPref,
    srsNewCapPref,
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

  // Wall-clock timestamp Focus Timer so background tab throttling never skews duration
  useEffect(() => {
    if (!timerRunning) {
      timerEndAtRef.current = null;
      return;
    }
    if (!timerEndAtRef.current) {
      timerEndAtRef.current = Date.now() + secondsLeft * 1000;
    }
    const id = window.setInterval(() => {
      if (!timerEndAtRef.current) return;
      const remaining = Math.max(0, Math.ceil((timerEndAtRef.current - Date.now()) / 1000));
      setSecondsLeft(remaining);
    }, 500);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const triggerCelebrate = useCallback(() => {
    setBurstKey((k) => k + 1);
    setMascotCelebrate(true);
    if (celebrateTimerRef.current !== null) {
      window.clearTimeout(celebrateTimerRef.current);
    }
    celebrateTimerRef.current = window.setTimeout(() => {
      setMascotCelebrate(false);
      celebrateTimerRef.current = null;
    }, 1200);
  }, []);

  const awardXp = useCallback((amount: number) => {
    setXp((x) => Math.max(0, x + amount));
    if (amount > 0) {
      toastSeqRef.current += 1;
      const toastId = toastSeqRef.current;
      setPointsState((prev) => ({
        ...prev,
        points: prev.points + amount,
        pointLog:
          amount >= 15
            ? [
                {
                  id: `${Date.now()}-${toastId}`,
                  label: lang === "en" ? "Study & Practice Activity" : "Aktivitas Belajar & Latihan",
                  delta: amount,
                  timestamp: todayStr,
                },
                ...prev.pointLog,
              ].slice(0, 30)
            : prev.pointLog,
      }));
      setXpToast({ id: toastId, amount });
      if (amount >= 20) {
        triggerCelebrate();
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setXpToast((curr) => (curr?.id === toastId ? null : curr));
        toastTimerRef.current = null;
      }, 2200);
    }
  }, [todayStr, triggerCelebrate, lang]);

  useEffect(() => {
    if (timerRunning && secondsLeft === 0) {
      timerEndAtRef.current = null;
      setTimerRunning(false);
      setSessionsDone((s) => s + 1);
      awardXp(100);
      if (timerSoundEnabled) {
        playCompletionChime();
      }
      if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        try {
          new Notification("NihaoNihongo Focus Complete", {
            body: lang === "en" ? "+100 XP awarded for completing your focus session." : "+100 XP untuk sesi fokus selesai.",
          });
        } catch {
          // ignore desktop notification restrictions
        }
      }
      const focusHours = timerPreset / 3600;
      const checkedHours = checked.reduce(
        (acc, val, i) => (val ? acc + DAILY_BLOCKS[i].durationHours : acc),
        0
      );
      setHistory((prev) => {
        const currentHours = Math.max(checkedHours, prev[todayStr]?.hours ?? 0);
        const updatedHours = Math.min(14, Number((currentHours + focusHours).toFixed(1)));
        const next = {
          ...prev,
          [todayStr]: {
            hours: updatedHours,
            program,
            blocksDone: checked.filter(Boolean).length,
          },
        };
        saveHistory(next);
        invoke("save_daily_progress", {
          date: todayStr,
          program,
          minutes: Math.round(updatedHours * 60),
        }).catch(() => {});
        return next;
      });
    }
  }, [timerRunning, secondsLeft, timerSoundEnabled, awardXp, timerPreset, checked, todayStr, program]);

  // Live countdown in window/tab title while Deep Work timer is running
  useEffect(() => {
    if (timerRunning) {
      const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
      const s = String(secondsLeft % 60).padStart(2, "0");
      document.title = `[${m}:${s}] NihaoNihongo`;
    } else {
      document.title = "NihaoNihongo - JLPT & HSK";
    }
    return () => {
      document.title = "NihaoNihongo - JLPT & HSK";
    };
  }, [timerRunning, secondsLeft]);

  // Cancel speech playback cleanly on unmount
  useEffect(() => {
    return () => {
      stopAllSpeech();
    };
  }, []);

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

  const handleToggleTimer = () => {
    if (timerRunning) {
      setTimerRunning(false);
    } else {
      if (secondsLeft <= 0) {
        setSecondsLeft(timerPreset);
      }
      setTimerRunning(true);
    }
  };

  const handleResetTimer = (presetSec: number = timerPreset) => {
    setTimerRunning(false);
    setTimerPreset(presetSec);
    setSecondsLeft(presetSec);
  };

  const handleRateCard = (cardId: number, quality: ReviewQuality) => {
    const targetCard = cards.find((c) => c.id === cardId);
    if (!targetCard) return;
    const xpDelta = quality === "again" ? 5 : 25;
    setSrsUndoStack((prev) => [...prev.slice(-24), { card: { ...targetCard }, xpDelta }]);
    const result = calculateSm2(quality, targetCard, todayStr);
    setCards((prev) =>
      prev.map((c) =>
        c.id === cardId
          ? {
              ...c,
              easeFactor: result.easeFactor,
              intervalDays: result.intervalDays,
              repetitions: result.repetitions,
              nextReview: result.nextReview,
            }
          : c
      )
    );
    invoke("update_flashcard_sm2", {
      program: targetCard.program,
      character: targetCard.character,
      easeFactor: result.easeFactor,
      intervalDays: result.intervalDays,
      repetitions: result.repetitions,
      nextReview: result.nextReview,
    }).catch(() => {});
    awardXp(xpDelta);
  };

  const handleUndoRateCard = useCallback(() => {
    const lastEntry = srsUndoStack[srsUndoStack.length - 1];
    if (!lastEntry) return;
    setSrsUndoStack((prev) => prev.slice(0, -1));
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
    }
  };

  const handleResetDeck = () => {
    setCards(createInitialFlashcards(todayStr));
  };

  const speakText = useCallback(
    (text: string, prog: ProgramType, trackId?: string, rateOverride?: number) => {
      if (trackId && playingAudioId === trackId) {
        stopAllSpeech();
        setPlayingAudioId(null);
        return;
      }
      void speakWithFallback({
        text,
        program: prog,
        rate: rateOverride ?? speechRate,
        goServiceOnline: goServiceStatus === "online",
        onStart: trackId ? () => setPlayingAudioId(trackId) : undefined,
        onEnd: trackId ? () => setPlayingAudioId(null) : undefined,
        onError: trackId ? () => setPlayingAudioId(null) : undefined,
      });
    },
    [playingAudioId, speechRate, goServiceStatus]
  );

  const handleTogglePlayTrack = (track: VocabularyItem) => {
    speakText(track.audioText, track.program, track.id);
  };

  const handleCheckGoService = useCallback(async () => {
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 1500);
      const res = await fetch("http://localhost:8080/health", { signal: controller.signal });
      window.clearTimeout(timeout);
      setGoServiceStatus(res.ok ? "online" : "offline");
    } catch {
      setGoServiceStatus("offline");
    }
  }, []);

  // Quietly detect Go audio service once on startup
  useEffect(() => {
    void handleCheckGoService();
  }, [handleCheckGoService]);

  const handleResetAll = () => {
    revokeAllSpeechCache();
    resetAllLocalProgress(todayStr);
    invoke("reset_database").catch(() => {});
    setChecked(Array(DAILY_BLOCKS.length).fill(false));
    setSessionsDone(0);
    setHistory({});
    setXp(0);
    setPointsState(createDefaultPointsState(todayStr));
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

  const handlePassExamLevel = useCallback(
    (prog: ProgramType, level: string, pct: number, timed = false) => {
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

  const handleClaimQuest = (questId: string, reward: number, label: string) => {
    setPointsState((prev) => {
      if (prev.claimedQuests.includes(questId)) return prev;
      return {
        ...prev,
        points: prev.points + reward,
        claimedQuestsDate: todayStr,
        claimedQuests: [...prev.claimedQuests, questId],
        pointLog: [
          { id: `${Date.now()}`, label, delta: reward, timestamp: todayStr },
          ...prev.pointLog,
        ].slice(0, 30),
      };
    });
    triggerCelebrate();
  };

  const handleBuyOrToggleItem = (itemId: string) => {
    const item = MASCOT_SHOP_ITEMS.find((x) => x.id === itemId);
    if (!item) return;

    setPointsState((prev) => {
      const alreadyUnlocked = prev.unlockedItems.includes(itemId);
      if (alreadyUnlocked) {
        const isEquipped = prev.equippedItems.includes(itemId);
        return {
          ...prev,
          equippedItems: isEquipped
            ? prev.equippedItems.filter((id) => id !== itemId)
            : [...prev.equippedItems, itemId],
        };
      }
      if (prev.points < item.cost) return prev;
      return {
        ...prev,
        points: prev.points - item.cost,
        unlockedItems: [...prev.unlockedItems, itemId],
        equippedItems: [...prev.equippedItems, itemId],
        pointLog: [
          {
            id: `${Date.now()}`,
            label: `Beli: ${item.name}`,
            delta: -item.cost,
            timestamp: todayStr,
          },
          ...prev.pointLog,
        ].slice(0, 30),
      };
    });
    triggerCelebrate();
  };

  const handleSpinFortune = (): FortuneQuote | null => {
    if (pointsState.points < 50) return null;
    const picked = FORTUNE_GACHA_POOL[Math.floor(Math.random() * FORTUNE_GACHA_POOL.length)];
    setPointsState((prev) => {
      if (prev.points < 50) return prev;
      return {
        ...prev,
        points: prev.points - 50,
        pointLog: [
          {
            id: `${Date.now()}`,
            label: `Gacha Omikuji (${picked.japaneseOrChinese})`,
            delta: -50,
            timestamp: todayStr,
          },
          ...prev.pointLog,
        ].slice(0, 30),
      };
    });
    triggerCelebrate();
    return picked;
  };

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

  const handleImportBackupFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const raw = await file.text();
      const restored = importAllBackupJson(raw);
      setXp(restored.xp);
      setHistory(restored.history);
      setCards(restored.cards);
      setCompletedModuleIds(restored.completedModules);
      setStudyNotes(restored.studyNotes ?? "");
      if (restored.pointsState) {
        setPointsState(restored.pointsState);
      }
      if (restored.mistakes) {
        setMistakes(restored.mistakes);
      }
      if (restored.passedExams) {
        setPassedExams(restored.passedExams);
      }
      if (restored.dailyState.date === todayStr) {
        setChecked(restored.dailyState.checked);
        setSessionsDone(restored.dailyState.sessionsDone);
      }
      setBackupMessage(t("backupRestored"));
    } catch {
      setBackupMessage(t("backupInvalid"));
    } finally {
      e.target.value = "";
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const sessionClockStr = `${String(Math.floor(elapsedSeconds / 60)).padStart(2, "0")}:${String(
    elapsedSeconds % 60
  ).padStart(2, "0")}`;

  const programCardsSummary = useMemo(() => {
    const scoped = cards.filter((c) => c.program === program);
    const due = scoped.filter((c) => c.nextReview <= todayStr).length;
    const mature = scoped.filter((c) => c.intervalDays >= 6).length;
    const learning = scoped.filter((c) => c.repetitions > 0 && c.intervalDays < 6).length;
    return { total: scoped.length, due, mature, learning };
  }, [cards, program, todayStr]);

  const accentBg = program === "JLPT" ? "bg-emerald-500" : "bg-amber-500";
  const accentText = program === "JLPT" ? "text-emerald-400" : "text-amber-400";
  const accentBorder = program === "JLPT" ? "border-emerald-500/40" : "border-amber-500/40";
  const mascotMood: MascotMood = mascotCelebrate
    ? "celebrate"
    : timerRunning
    ? "focused"
    : "idle";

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
      { id: "battle", label: t("tabBattle"), icon: Swords, badge: 0 },
      { id: "rewards", label: t("tabRewards"), icon: Coins, badge: 0 },
      { id: "timer", label: t("tabTimer"), icon: Clock, badge: 0 },
      { id: "analytics", label: t("tabAnalytics"), icon: BarChart3, badge: 0 },
    ],
    [t, mistakes, program, programCardsSummary.due]
  );

  return (
    <I18nProvider lang={lang} onChangeLang={setLang}>
      <div className="h-[100dvh] w-full flex flex-col bg-canvas ink overflow-hidden">
        <SparkleBurst burstKey={burstKey} />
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
          onToggleTheme={() =>
            setTheme((prev) =>
              prev === "dark" ? "doraemon" : prev === "doraemon" ? "light" : "dark"
            )
          }
          onSpeak={(txt, prog) => speakText(txt, prog)}
        />
        <ShortcutsModal
          open={shortcutsOpen}
          lang={lang}
          onClose={() => setShortcutsOpen(false)}
        />
        {xpToast && (
          <div
            key={xpToast.id}
            className="fixed bottom-4 right-4 z-50 px-4 py-2 rounded-xl border b-strong bg-panel text-amber-400 font-mono text-xs font-semibold flex items-center gap-2 animate-scalePop tnum"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> +{xpToast.amount} XP · +{xpToast.amount}{" "}
            {t("xpToastSuffix")}
          </div>
        )}

        {/* Signature Doraemon / Studio Accent Hairline */}
        {theme === "doraemon" && (
          <div className="h-[3px] w-full shrink-0 doraemon-top-stripe z-40" aria-hidden="true" />
        )}

        {/* COMFORTABLE 48px TOP UTILITY BAR */}
        <header className="h-[48px] shrink-0 bg-panel border-b b-hairline px-3.5 flex items-center justify-between gap-2.5 z-30">
          {/* Left: Mobile Drawer Trigger + Brand + Track Switcher */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setRailOpen((o) => !o)}
              className="lg:hidden p-1.5 rounded-lg border border-transparent hover-surface ink"
              aria-label={lang === "en" ? "Toggle navigation rail" : "Buka panel navigasi"}
            >
              {railOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <div className="flex items-center gap-2 pr-2.5 border-r b-hairline shrink-0">
              <AppIcon program={program} size={24} />
              <h1 className="font-semibold text-[13px] tracking-tight ink hidden sm:inline">
                {t("appTitle")}
              </h1>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-full border b-hairline bg-surface ink-2 hidden md:inline">
                PRO
              </span>
            </div>

            <div
              className="flex items-center gap-0.5 p-0.5 rounded-full border b-hairline bg-canvas"
              role="group"
              aria-label="Track switcher"
            >
              <button
                type="button"
                onClick={() => {
                  setProgram("JLPT");
                  setMonth(1);
                }}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors flex items-center gap-1 ${
                  program === "JLPT"
                    ? "bg-surface ink border b-strong shadow-sm"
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
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors flex items-center gap-1 ${
                  program === "HSK"
                    ? "bg-surface ink border b-strong shadow-sm"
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
            className="hidden md:flex items-center justify-between w-56 lg:w-72 px-3 py-1.5 rounded-xl border b-hairline bg-canvas hover-surface text-xs ink-3 transition-colors"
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

          {/* Right: Telemetry, Theme Switcher (Sky / Night / Washi), Shortcuts, Language */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-2.5 px-2.5 py-1 rounded-xl border b-hairline bg-canvas font-mono text-[11px] tnum">
              <span
                className="hidden xl:flex items-center gap-1 ink-2"
                title={lang === "en" ? "Active session duration" : "Durasi sesi aktif"}
              >
                <Clock className="w-3 h-3" />
                <span>{sessionClockStr}</span>
              </span>
              <span className="hidden xl:inline w-px h-3 bg-[var(--border)]" />
              <span className="flex items-center gap-1 text-orange-400 font-semibold">
                <Flame className="w-3 h-3" /> {streak}
                {t("streakSuffix")}
              </span>
              <span className="w-px h-3 bg-[var(--border)]" />
              <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                <Trophy className="w-3 h-3" /> {xp}
              </span>
              <span className="w-px h-3 bg-[var(--border)]" />
              <button
                type="button"
                onClick={() => setActiveTab("rewards")}
                className="flex items-center gap-1 text-amber-300 font-semibold transition hover:opacity-80"
                title={t("openShopTooltip")}
              >
                <Coins className="w-3 h-3 text-amber-400" /> {pointsState.points}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="md:hidden p-1.5 rounded-lg border b-hairline bg-canvas hover-surface ink-2"
              title={lang === "en" ? "Command Palette (/)" : "Palet Perintah (/)"}
              aria-label="Open command palette"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            {/* 3-Theme Studio Switcher: Doraemon Sky / Midnight Night / Washi Paper */}
            <div
              className="flex items-center bg-canvas p-0.5 rounded-xl border b-hairline"
              role="group"
              aria-label="Color theme switcher"
              title={lang === "en" ? "Switch Theme (Shortcut: T)" : "Ganti Tema (Pintasan: T)"}
            >
              <button
                type="button"
                onClick={() => setTheme("doraemon")}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-mono font-semibold inline-flex items-center gap-1 transition ${
                  theme === "doraemon"
                    ? "bg-[#0093DD] text-white"
                    : "ink-3 hover:ink"
                }`}
                title="Doraemon Sky"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${theme === "doraemon" ? "bg-[#F5B800]" : "bg-[#0093DD]"}`} />
                <span className="hidden xl:inline">Sky</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`p-1 rounded-lg transition inline-flex items-center gap-1 text-[10px] font-mono ${
                  theme === "dark" ? "bg-surface ink border b-strong" : "ink-3 hover:ink"
                }`}
                title={lang === "en" ? "Midnight Dark" : "Gelap Malam"}
                aria-label="Midnight dark theme"
              >
                <Moon className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`p-1 rounded-lg transition inline-flex items-center gap-1 text-[10px] font-mono ${
                  theme === "light" ? "bg-surface ink border b-strong" : "ink-3 hover:ink"
                }`}
                title={lang === "en" ? "Light Washi" : "Terang Washi"}
                aria-label="Light washi theme"
              >
                <Sun className="w-3 h-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShortcutsOpen(true)}
              className="p-1.5 rounded-lg border b-hairline bg-canvas hover-surface ink-2 hover:ink transition-colors"
              title={lang === "en" ? "Keyboard Shortcuts (?)" : "Pintasan Keyboard (?)"}
              aria-label="Keyboard shortcuts"
            >
              <Keyboard className="w-3.5 h-3.5" />
            </button>

            <div
              className="flex bg-canvas p-0.5 rounded-xl border b-hairline"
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
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12.5px] font-medium transition-all duration-150 ${
                          active
                            ? theme === "doraemon"
                              ? "bg-[#0093DD]/12 ink border border-[#0093DD]/35"
                              : "bg-surface ink border b-strong"
                            : "border border-transparent ink-2 hover:ink hover-surface"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0 truncate">
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              active
                                ? theme === "doraemon"
                                  ? "text-[#0093DD]"
                                  : program === "JLPT"
                                  ? "c-jp"
                                  : "c-zh"
                                : ""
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

              {/* Live SM-2 Engine Telemetry */}
              <div className="pt-3 border-t b-hairline px-2 space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-wider ink-3">
                  {lang === "en" ? "SM-2 Engine" : "Status Mesin SM-2"} ({program})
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
                  className="w-full py-1 rounded bg-emerald-500 text-zinc-950 font-bold flex items-center justify-center gap-1"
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
                        className="px-3.5 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-bold transition"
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
                  mascotMood={mascotMood}
                  equippedItems={pointsState.equippedItems}
                  points={pointsState.points}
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
                  onNavigateTab={(tab) => setActiveTab(tab)}
                  onSpeak={(txt, prog) => speakText(txt, prog)}
                />
              )}

        <Suspense
          fallback={
            <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-10 text-center text-sm font-mono text-zinc-400 animate-pulse">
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
              onPassLevel={(lvl, pct, timed) => handlePassExamLevel(program, lvl, pct, timed)}
              onRecordMistakes={handleRecordMistakes}
              onSpeak={(txt, prog) => speakText(txt, prog)}
            />
          )}

          {activeTab === "battle" && (
            <BattleDrillRPG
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

          {activeTab === "rewards" && (
            <PointsQuestsShopTab
              program={program}
              pointsState={pointsState}
              blocksDoneToday={checked.filter(Boolean).length}
              sessionsDoneToday={sessionsDone}
              completedModulesCount={completedModuleIds.length}
              accentBg={accentBg}
              accentBorder={accentBorder}
              accentText={accentText}
              onClaimQuest={handleClaimQuest}
              onBuyOrToggleItem={handleBuyOrToggleItem}
              onSpinFortune={handleSpinFortune}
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
              lastBackupAt={lastBackupAt}
              isTauri={isTauri}
              goServiceStatus={goServiceStatus}
              backupMessage={backupMessage}
              accentBg={accentBg}
              accentText={accentText}
              onExportBackup={handleExportBackup}
              onImportBackupFile={handleImportBackupFile}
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
