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
import { speakWithFallback, stopAllSpeech, revokeAllSpeechCache } from "./utils/pronunciation";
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
  DailyHistoryEntry,
  MistakeEntry,
  PointsState,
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
  const [mistakes, setMistakes] = useState<MistakeEntry[]>(() => loadMistakes());
  const [passedExams, setPassedExams] = useState<Record<string, number>>(() => loadPassedExams());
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

  // Sync HTML lang attribute cleanly for screen readers and browser spell/hyphens
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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
    savePointsState(pointsState);
  }, [pointsState]);

  useEffect(() => {
    saveMistakes(mistakes);
  }, [mistakes]);

  useEffect(() => {
    savePreferences({ program, month, speechRate, timerSoundEnabled, lang });
  }, [program, month, speechRate, timerSoundEnabled, lang]);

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

  // Countdown tick (pure updater; completion handled separately so StrictMode never double-awards)
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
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
      setTimerRunning(false);
      setSessionsDone((s) => s + 1);
      awardXp(100);
      if (timerSoundEnabled) {
        playCompletionChime();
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
  const progress = Math.round((completedHours / 10) * 100);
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
    awardXp(quality === "again" ? 5 : 25);
  };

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
    },
    []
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
    (text: string, prog: ProgramType, trackId?: string) => {
      if (trackId && playingAudioId === trackId) {
        stopAllSpeech();
        setPlayingAudioId(null);
        return;
      }
      void speakWithFallback({
        text,
        program: prog,
        rate: speechRate,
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
    setChecked(Array(DAILY_BLOCKS.length).fill(false));
    setSessionsDone(0);
    setHistory({});
    setXp(0);
    setPointsState(createDefaultPointsState(todayStr));
    setCompletedModuleIds([]);
    setStudyNotes("");
    setMistakes([]);
    setPassedExams({});
    setLastBackupAt(null);
    setN5BannerVisible(false);
    setCards(createInitialFlashcards(todayStr));
  };

  const handlePassExamLevel = useCallback((prog: ProgramType, level: string, pct: number) => {
    const key = `${prog}:${level}`;
    setPassedExams((prev) => {
      const nextBest = Math.max(prev[key] ?? 0, Math.round(pct));
      if (nextBest === prev[key]) return prev;
      return { ...prev, [key]: nextBest };
    });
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

  const accentBg = program === "JLPT" ? "bg-emerald-500" : "bg-amber-500";
  const accentText = program === "JLPT" ? "text-emerald-400" : "text-amber-400";
  const accentBorder = program === "JLPT" ? "border-emerald-500/40" : "border-amber-500/40";
  const mascotMood: MascotMood = mascotCelebrate
    ? "celebrate"
    : timerRunning
    ? "focused"
    : "idle";

  return (
    <I18nProvider lang={lang} onChangeLang={setLang}>
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
        <SparkleBurst burstKey={burstKey} />
        {xpToast && (
          <div
            key={xpToast.id}
            className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-2xl bg-zinc-900 border border-yellow-500/60 shadow-2xl text-yellow-300 font-mono text-sm font-bold flex items-center gap-2 animate-bounceJoy"
          >
            <Sparkles className="w-4 h-4 text-yellow-400" /> +{xpToast.amount} XP &amp; 🪙{" "}
            {t("xpToastSuffix")}
          </div>
        )}

        {/* Top Header */}
        <header className="border-b border-zinc-800/80 bg-zinc-900/60 backdrop-blur-md sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <AppIcon program={program} size={42} />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg sm:text-xl font-bold tracking-tight">
                    {t("appTitle")}
                  </h1>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 font-mono">
                    {isTauri ? t("tauriSqlite") : t("webMode")}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCheckGoService()}
                    title={lang === "en" ? "Click to re-check Go Audio Service (:8080)" : "Klik untuk cek ulang Go Audio Service (:8080)"}
                    className={`text-[11px] px-2 py-0.5 rounded-full border font-mono flex items-center gap-1 transition ${
                      goServiceStatus === "online"
                        ? "bg-emerald-950/50 border-emerald-700/60 text-emerald-300"
                        : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600"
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
                <p className="text-xs text-zinc-400">
                  {t("appSubtitlePrefix")} • {rankInfo.rank}
                </p>
              </div>
            </div>

            {/* Stats, Language Switcher & Program Switcher */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-xl text-xs font-mono">
                <span className="flex items-center gap-1 text-orange-400 font-semibold">
                  <Flame className="w-4 h-4" /> {streak}
                  {t("streakSuffix")}
                </span>
                <span className="text-zinc-700">|</span>
                <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                  <Trophy className="w-4 h-4" /> {xp} XP
                </span>
                <span className="text-zinc-700">|</span>
                <button
                  type="button"
                  onClick={() => setActiveTab("rewards")}
                  className="flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold transition"
                  title={t("openShopTooltip")}
                >
                  <Coins className="w-4 h-4 text-amber-400" /> {pointsState.points}{" "}
                  {t("pointsUnit")}
                </button>
              </div>

              {/* Language Switcher (ID / EN) */}
              <div
                className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800"
                role="group"
                aria-label="Language switcher"
              >
                <button
                  type="button"
                  onClick={() => setLang("id")}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                    lang === "id"
                      ? "bg-zinc-700 text-white shadow"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                    lang === "en"
                      ? "bg-zinc-700 text-white shadow"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  EN
                </button>
              </div>

              <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800">
                <button
                  type="button"
                  onClick={() => {
                    setProgram("JLPT");
                    setMonth(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                    program === "JLPT"
                      ? "bg-emerald-600 text-white shadow"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {t("jlptBtn")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProgram("HSK");
                    setMonth(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                    program === "HSK"
                      ? "bg-amber-600 text-white shadow"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {t("hskBtn")}
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Primary navigation"
            className="max-w-6xl mx-auto px-4 sm:px-6 flex gap-1 overflow-x-auto"
          >
            {[
              { id: "dashboard", label: t("tabDashboard"), icon: BookOpen, badge: 0 },
              {
                id: "teacher",
                label: t("tabTeacher"),
                icon: UserCheck,
                badge: mistakes.filter((m) => m.program === program).length,
              },
              { id: "modules", label: t("tabModules"), icon: GraduationCap, badge: 0 },
              {
                id: "srs",
                label: t("tabSrs"),
                icon: Layers,
                badge: cards.filter((c) => c.program === program && c.nextReview <= todayStr).length,
              },
              { id: "listening", label: t("tabListening"), icon: Radio, badge: 0 },
              { id: "mocktest", label: t("tabMocktest"), icon: FileText, badge: 0 },
              { id: "battle", label: t("tabBattle"), icon: Swords, badge: 0 },
              { id: "rewards", label: t("tabRewards"), icon: Coins, badge: 0 },
              { id: "timer", label: t("tabTimer"), icon: Clock, badge: 0 },
              { id: "analytics", label: t("tabAnalytics"), icon: BarChart3, badge: 0 },
            ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition whitespace-nowrap ${
                  active
                    ? `${accentText} ${
                        program === "JLPT" ? "border-emerald-500" : "border-amber-500"
                      }`
                    : "border-transparent text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {tab.badge > 0 && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      tab.id === "teacher"
                        ? "bg-rose-500/20 text-rose-300"
                        : "bg-zinc-800 text-zinc-300"
                    }`}
                  >
                    {tab.badge > 99 ? "99+" : tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
        {n5BannerVisible && program === "JLPT" && (
          <div className="bg-emerald-950/50 border border-emerald-500/60 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 animate-scalePop shadow-lg">
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-emerald-300">
                🎉{" "}
                {lang === "en"
                  ? "JLPT N5 Passed! Level N4 & Month 2 Unlocked (+150 XP & +150 Pts)"
                  : "Selamat! Kamu Lulus N5 — Level N4 & Bulan 2 Resmi Terbuka (+150 XP & +150 Poin)"}
              </p>
              <p className="text-xs text-zinc-300">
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
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-bold transition"
                >
                  {lang === "en" ? "Start N4 (Month 2) →" : "Lanjut N4 (Bulan 2) →"}
                </button>
              )}
              <button
                type="button"
                onClick={() => setN5BannerVisible(false)}
                className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold"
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
              unlockedJlptTiers={unlockedJlptTiers}
              unlockedHskTiers={unlockedHskTiers}
              cards={cards}
              accentBg={accentBg}
              accentBorder={accentBorder}
              accentText={accentText}
              onRateCard={handleRateCard}
              onAddCard={handleAddCard}
              onImportCards={handleImportCards}
              onUpdateCard={handleUpdateCard}
              onDeleteCard={handleDeleteCard}
              onResetDeck={handleResetDeck}
              onSpeak={(txt, prog) => speakText(txt, prog)}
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
              onPassLevel={(lvl, pct) => handlePassExamLevel(program, lvl, pct)}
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
      </main>
      </div>
    </I18nProvider>
  );
}
