import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { CheckCircle2, RotateCcw, Timer, Volume2, Zap } from "lucide-react";
import { BATTLE_DRILL_POOL, BattleQuestion, ProgramType } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";
import {
  isProgramLevelLocked,
  type HskTier,
  type JlptTier,
} from "../utils/progression";
import { convertNumberedPinyinToToneMarks } from "../utils/linguistics";
import { isDictationMatch } from "../utils/pronunciation";
import { playPentatonicSuccess, playSoftError } from "../utils/sound";
import {
  loadBattleStatsForProgram,
  loadBattleWrongWeights,
  saveBattleStatsForProgram,
  saveBattleWrongWeights,
  type BattleStats,
  type MistakeEntry,
} from "../utils/storage";

interface SpeedRecallDrillProps {
  program: ProgramType;
  unlockedJlptTiers?: JlptTier[];
  unlockedHskTiers?: HskTier[];
  mistakes?: MistakeEntry[];
  onResolveMistake?: (mistakeId: string) => void;
  soundEnabled?: boolean;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  onAwardXp: (amount: number) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
  onSpeak: (text: string, prog: ProgramType) => void;
}

const ITEMS_PER_SET = 10;

function pickWeightedQuestion(
  pool: BattleQuestion[],
  recentIds: string[],
  wrongWeights: Record<string, number>,
  excludeId?: string
): BattleQuestion {
  const fresh = pool.filter((q) => q.id !== excludeId && !recentIds.includes(q.id));
  const candidates =
    fresh.length > 0
      ? fresh
      : pool.length > 1 && excludeId
      ? pool.filter((q) => q.id !== excludeId)
      : pool;

  const weights = candidates.map((q) => 1 + (wrongWeights[q.id] ?? 0) * 2);
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);
  let r = Math.random() * totalWeight;
  for (let i = 0; i < candidates.length; i += 1) {
    r -= weights[i];
    if (r <= 0) return candidates[i];
  }
  return candidates[candidates.length - 1];
}

export default function SpeedRecallDrill({
  program,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  unlockedHskTiers,
  mistakes = [],
  onResolveMistake,
  soundEnabled = true,
  accentBg,
  accentBorder,
  accentText,
  onAwardXp,
  onRecordMistakes,
  onSpeak,
}: SpeedRecallDrillProps) {
  const { t, lang } = useI18n();
  const isEn = lang === "en";

  const [drillMode, setDrillMode] = useState<"standard" | "mistakes">("standard");
  const [inputMode, setInputMode] = useState<"choice" | "typing">("choice");
  const [typedInput, setTypedInput] = useState<string>("");
  const [mistakeIdx, setMistakeIdx] = useState<number>(0);
  const [mistakeStreaks, setMistakeStreaks] = useState<Record<string, number>>({});
  const [mistakeFeedback, setMistakeFeedback] = useState<string | null>(null);

  const programMistakes = useMemo(
    () => mistakes.filter((m) => m.program === program),
    [mistakes, program]
  );

  const pool = useMemo(() => {
    const progPool = BATTLE_DRILL_POOL.filter((q) => q.program === program);
    const unlockedPool = progPool.filter(
      (q) => !isProgramLevelLocked(program, q.level, unlockedJlptTiers, unlockedHskTiers)
    );
    return unlockedPool.length > 0 ? unlockedPool : progPool;
  }, [program, unlockedJlptTiers, unlockedHskTiers]);

  const recentIdsRef = useRef<string[]>([]);
  const wrongWeightsRef = useRef<Record<string, number>>(loadBattleWrongWeights());
  const promptStartedAtRef = useRef<number>(Date.now());

  const [autoSpeak, setAutoSpeak] = useState<boolean>(false);
  const [timedActive, setTimedActive] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(60);
  const [setNumber, setSetNumber] = useState<number>(1);
  const [answeredCount, setAnsweredCount] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [totalResponseMs, setTotalResponseMs] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [sessionDone, setSessionDone] = useState<boolean>(false);
  const [records, setRecords] = useState<BattleStats>(() => loadBattleStatsForProgram(program));
  const [question, setQuestion] = useState<BattleQuestion>(() => pool[0]);
  const [hasActed, setHasActed] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ kind: "neutral" | "ok" | "err"; text: string }>(() => ({
    kind: "neutral",
    text: t("battleInitLog"),
  }));

  const pickNextQuestion = useCallback(
    (excludeId?: string) => {
      const nextQ = pickWeightedQuestion(
        pool,
        recentIdsRef.current,
        wrongWeightsRef.current,
        excludeId
      );
      recentIdsRef.current = [...recentIdsRef.current.slice(-7), nextQ.id];
      return nextQ;
    },
    [pool]
  );

  useEffect(() => {
    setRecords(loadBattleStatsForProgram(program));
  }, [program]);

  useEffect(() => {
    if (!timedActive || secondsLeft <= 0 || sessionDone) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timedActive, secondsLeft, sessionDone]);

  useEffect(() => {
    if (timedActive && secondsLeft === 0) {
      setTimedActive(false);
      setSessionDone(true);
      setFeedback({
        kind: "neutral",
        text: isEn ? "60s timed sprint finished." : "Sesi berwaktu 60 detik selesai.",
      });
    }
  }, [timedActive, secondsLeft, isEn]);

  useEffect(() => {
    if (!hasActed) {
      setFeedback({ kind: "neutral", text: t("battleInitLog") });
    }
  }, [lang, hasActed, t]);

  const activeQuestion = question.program === program ? question : pool[0];
  const activeOptions = isEn ? activeQuestion.optionsEn : activeQuestion.options;
  const activeAnswer = isEn ? activeQuestion.answerEn : activeQuestion.answer;

  const accuracyPct =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 100;
  const avgResponseSec =
    answeredCount > 0 ? (totalResponseMs / answeredCount / 1000).toFixed(2) : "—";

  const updateRecords = useCallback(
    (nextScore: number, nextSet: number) => {
      setRecords((prev) => {
        if (nextScore <= prev.bestScore && nextSet <= prev.bestWave) return prev;
        const updated: BattleStats = {
          bestScore: Math.max(prev.bestScore, nextScore),
          bestWave: Math.max(prev.bestWave, nextSet),
        };
        saveBattleStatsForProgram(program, updated);
        return updated;
      });
    },
    [program]
  );

  useEffect(() => {
    promptStartedAtRef.current = Date.now();
    if (autoSpeak && drillMode === "standard" && !sessionDone && activeQuestion.character) {
      onSpeak(activeQuestion.character, program);
    }
  }, [activeQuestion.id, autoSpeak, drillMode, sessionDone, onSpeak, program, activeQuestion.character]);

  const handleReset = useCallback(
    (advanceSet = false) => {
      setSessionDone(false);
      setStreak(0);
      setAnsweredCount(0);
      setCorrectCount(0);
      setTotalResponseMs(0);
      promptStartedAtRef.current = Date.now();
      if (advanceSet) {
        setSetNumber((w) => {
          const nw = w + 1;
          updateRecords(score, nw);
          return nw;
        });
      } else {
        setSetNumber(1);
        setScore(0);
      }
      setHasActed(false);
      setQuestion(pickNextQuestion(activeQuestion.id));
      setFeedback({
        kind: "neutral",
        text: advanceSet ? t("battleNextWaveLog") : t("battleNewGameLog"),
      });
    },
    [pickNextQuestion, activeQuestion.id, score, t, updateRecords]
  );

  const handleAnswer = useCallback(
    (option: string, isTypedMode = false) => {
      if (sessionDone) return;
      setHasActed(true);
      const elapsed = Math.min(30000, Math.max(0, Date.now() - promptStartedAtRef.current));
      const nextAnswered = answeredCount + 1;
      setAnsweredCount(nextAnswered);
      setTotalResponseMs((ms) => ms + elapsed);

      const normalizedInput =
        program === "HSK" && isTypedMode ? convertNumberedPinyinToToneMarks(option) : option;
      const isRight = isTypedMode
        ? isDictationMatch(normalizedInput, activeQuestion.reading, activeQuestion.character) ||
          option.trim().toLowerCase() === activeAnswer.trim().toLowerCase()
        : option === activeAnswer;
      setTypedInput("");
      if (isRight) {
        if (soundEnabled) playPentatonicSuccess();
        if (wrongWeightsRef.current[activeQuestion.id]) {
          wrongWeightsRef.current[activeQuestion.id] = Math.max(
            0,
            wrongWeightsRef.current[activeQuestion.id] - 1
          );
          saveBattleWrongWeights(wrongWeightsRef.current);
        }
        const nextStreak = streak + 1;
        const nextScore = score + 100 + Math.min(nextStreak * 10, 50);
        setCorrectCount((c) => c + 1);
        setStreak(nextStreak);
        setScore(nextScore);
        updateRecords(nextScore, setNumber);
        onAwardXp(15);
        setFeedback({
          kind: "ok",
          text: isEn
            ? `Correct: 「${activeQuestion.character}」 (${activeQuestion.reading}) = ${activeAnswer} (${(elapsed / 1000).toFixed(2)}s)`
            : `Benar: 「${activeQuestion.character}」 (${activeQuestion.reading}) = ${activeAnswer} (${(elapsed / 1000).toFixed(2)}d)`,
        });
      } else {
        if (soundEnabled) playSoftError();
        wrongWeightsRef.current[activeQuestion.id] =
          (wrongWeightsRef.current[activeQuestion.id] ?? 0) + 1;
        saveBattleWrongWeights(wrongWeightsRef.current);
        setStreak(0);
        onRecordMistakes?.([
          {
            program: activeQuestion.program,
            source: `Recall Drill (${activeQuestion.level})`,
            prompt: isEn
              ? `Meaning of 「${activeQuestion.character}」 (${activeQuestion.reading})?`
              : `Arti dari 「${activeQuestion.character}」 (${activeQuestion.reading})?`,
            userAnswer: normalizedInput || "-",
            correctAnswer: isTypedMode ? `${activeQuestion.reading} / ${activeAnswer}` : activeAnswer,
            explanation: isEn
              ? `「${activeQuestion.character}」 (${activeQuestion.reading}) means "${activeAnswer}".`
              : `「${activeQuestion.character}」 dibaca ${activeQuestion.reading} dan berarti "${activeAnswer}".`,
          },
        ]);
        setFeedback({
          kind: "err",
          text: isEn
            ? `Missed 「${activeQuestion.character}」 — ${activeQuestion.reading} / "${activeAnswer}".`
            : `Kurang tepat 「${activeQuestion.character}」 — ${activeQuestion.reading} / "${activeAnswer}".`,
        });
      }

      if (!timedActive && nextAnswered >= ITEMS_PER_SET) {
        setSessionDone(true);
        onAwardXp(isRight ? 50 : 25);
      } else {
        setQuestion(pickNextQuestion(activeQuestion.id));
      }
    },
    [
      sessionDone,
      answeredCount,
      activeAnswer,
      activeQuestion,
      program,
      soundEnabled,
      streak,
      score,
      setNumber,
      timedActive,
      isEn,
      pickNextQuestion,
      onAwardXp,
      onRecordMistakes,
      updateRecords,
    ]
  );

  // Keyboard shortcuts: 1-3 answer (choice mode), Space/A play audio
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const tag = (ev.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (drillMode !== "standard") return;
      if (inputMode === "choice" && (ev.key === "1" || ev.key === "2" || ev.key === "3")) {
        const idx = Number(ev.key) - 1;
        const opt = activeOptions[idx];
        if (opt && !sessionDone) {
          ev.preventDefault();
          handleAnswer(opt);
        }
      } else if (ev.key.toLowerCase() === "a" || ev.code === "Space") {
        ev.preventDefault();
        onSpeak(activeQuestion.character, program);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeQuestion.character, activeOptions, sessionDone, drillMode, inputMode, handleAnswer, onSpeak, program]);

  const activeMistake =
    programMistakes.length > 0
      ? programMistakes[mistakeIdx % programMistakes.length]
      : null;

  const mistakeOptions = useMemo(() => {
    if (!activeMistake) return [];
    const set = new Set<string>([activeMistake.correctAnswer]);
    if (activeMistake.userAnswer && activeMistake.userAnswer !== "-") {
      set.add(activeMistake.userAnswer);
    }
    for (const q of pool) {
      if (set.size >= 3) break;
      const candidate = isEn ? q.answerEn : q.answer;
      if (candidate) set.add(candidate);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [activeMistake, pool, isEn]);

  const handleAnswerMistake = (chosen: string) => {
    if (!activeMistake) return;
    if (chosen === activeMistake.correctAnswer) {
      if (soundEnabled) playPentatonicSuccess();
      const nextStreak = (mistakeStreaks[activeMistake.id] ?? 0) + 1;
      setMistakeStreaks((prev) => ({ ...prev, [activeMistake.id]: nextStreak }));
      if (nextStreak >= 2 && onResolveMistake) {
        onAwardXp(25);
        setMistakeFeedback(
          isEn
            ? "Verified twice consecutively — removed from mistake queue."
            : "Benar 2x beruntun — dihapus dari daftar kesalahan."
        );
        onResolveMistake(activeMistake.id);
      } else {
        onAwardXp(10);
        setMistakeFeedback(
          isEn
            ? "Correct — 1 more consecutive answer to clear."
            : "Benar — 1x jawaban tepat lagi untuk menuntaskan."
        );
        setMistakeIdx((i) => i + 1);
      }
    } else {
      if (soundEnabled) playSoftError();
      setMistakeStreaks((prev) => ({ ...prev, [activeMistake.id]: 0 }));
      setMistakeFeedback(
        isEn
          ? `Incorrect — ${activeMistake.explanation}`
          : `Belum tepat — ${activeMistake.explanation}`
      );
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fadeIn">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b b-hairline">
        <div>
          <h2 className="text-lg font-semibold tracking-tight ink flex items-center gap-2">
            <Zap className={`w-4 h-4 ${program === "JLPT" ? "c-jp" : "c-zh"}`} />
            {isEn ? `Speed Recall Drill (${program})` : `Latihan Recall Cepat (${program})`}
          </h2>
          <p className="text-xs ink-2 mt-0.5">{t("battleSubtitle")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <div className="flex bg-canvas border b-hairline p-0.5 rounded">
            <button
              type="button"
              onClick={() => {
                setInputMode("choice");
                setTypedInput("");
              }}
              className={`px-2 py-0.5 rounded font-medium ${
                inputMode === "choice" ? "bg-surface ink border b-strong" : "ink-3"
              }`}
            >
              {isEn ? "MCQ" : "Pilihan"}
            </button>
            <button
              type="button"
              onClick={() => {
                setInputMode("typing");
                setTypedInput("");
              }}
              className={`px-2 py-0.5 rounded font-medium ${
                inputMode === "typing" ? "bg-surface ink border b-strong" : "ink-3"
              }`}
            >
              {isEn ? "Type" : "Ketik"}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAutoSpeak((v) => !v)}
            className={`px-2.5 py-1 rounded border transition inline-flex items-center gap-1 ${
              autoSpeak
                ? "bg-surface ink border b-strong font-semibold"
                : "bg-panel b-hairline ink-2 hover:ink"
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            {autoSpeak ? (isEn ? "Auto-Audio" : "Auto-Audio") : "Audio"}
          </button>

          <button
            type="button"
            onClick={() => {
              if (timedActive) {
                setTimedActive(false);
              } else {
                handleReset(false);
                setSecondsLeft(60);
                setTimedActive(true);
              }
            }}
            className={`px-2.5 py-1 rounded border transition inline-flex items-center gap-1 tnum ${
              timedActive
                ? "border-rose-500/60 bg-rose-950/40 text-rose-300 font-semibold"
                : "bg-panel b-hairline ink-2 hover:ink"
            }`}
          >
            <Timer className="w-3.5 h-3.5" />
            {timedActive ? `${secondsLeft}s` : isEn ? "60s Timed" : "60d Berwaktu"}
          </button>

          {programMistakes.length > 0 && (
            <div className="flex bg-canvas border b-hairline p-0.5 rounded">
              <button
                type="button"
                onClick={() => setDrillMode("standard")}
                className={`px-2 py-0.5 rounded font-medium ${
                  drillMode === "standard" ? "bg-surface ink border b-strong" : "ink-3"
                }`}
              >
                {isEn ? "Standard" : "Umum"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrillMode("mistakes");
                  setMistakeFeedback(null);
                }}
                className={`px-2 py-0.5 rounded font-medium ${
                  drillMode === "mistakes" ? "bg-surface ink border b-strong" : "text-amber-400"
                }`}
              >
                {isEn ? `Mistakes (${programMistakes.length})` : `Salah (${programMistakes.length})`}
              </button>
            </div>
          )}
        </div>
      </div>

      {drillMode === "mistakes" ? (
        activeMistake ? (
          <div className={`bg-panel border ${accentBorder} rounded-md p-6 space-y-5`}>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="px-2 py-0.5 rounded bg-surface border b-hairline ink-2">
                {activeMistake.source}
              </span>
              <span className="ink-3 tnum">
                {mistakeStreaks[activeMistake.id] ?? 0} / 2 · {programMistakes.length}{" "}
                {isEn ? "remaining" : "tersisa"}
              </span>
            </div>

            <div className="bg-canvas border b-hairline rounded p-5 space-y-2.5">
              <p className="text-base font-medium ink whitespace-pre-line">{activeMistake.prompt}</p>
              <button
                type="button"
                onClick={() => onSpeak(activeMistake.prompt, program)}
                className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded border b-hairline bg-panel hover-surface ink-2 hover:ink"
              >
                <Volume2 className="w-3.5 h-3.5" /> {isEn ? "Listen" : "Putar Audio"}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {mistakeOptions.map((opt, i) => (
                <button
                  key={`${activeMistake.id}-${i}`}
                  type="button"
                  onClick={() => handleAnswerMistake(opt)}
                  className="py-3 px-3.5 rounded bg-canvas border b-hairline hover-surface hover:b-strong text-xs sm:text-sm font-medium ink transition text-left"
                >
                  {opt}
                </button>
              ))}
            </div>

            {mistakeFeedback && (
              <div className="bg-canvas border b-hairline rounded px-4 py-2.5 text-xs ink-2">
                {mistakeFeedback}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-panel border b-hairline rounded-md p-8 text-center space-y-3">
            <CheckCircle2 className="w-7 h-7 text-emerald-400 mx-auto" />
            <h3 className="text-sm font-semibold ink">
              {isEn ? "Mistake queue cleared" : "Semua kesalahan telah dituntaskan"}
            </h3>
            <button
              type="button"
              onClick={() => setDrillMode("standard")}
              className="btn-solid px-4 py-2 text-xs font-medium"
            >
              {isEn ? "Return to Drill" : "Kembali ke Latihan"}
            </button>
          </div>
        )
      ) : (
        <>
          {/* Session Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border b-hairline rounded-md bg-panel divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)] tnum font-mono">
            <div className="px-3.5 py-2.5">
              <div className="text-[10px] uppercase tracking-wider ink-3">
                {timedActive ? (isEn ? "Time Left" : "Sisa Waktu") : isEn ? "Progress" : "Progres"}
              </div>
              <div className="text-base font-semibold ink">
                {timedActive ? `${secondsLeft}s` : `${answeredCount}/${ITEMS_PER_SET}`}
              </div>
            </div>
            <div className="px-3.5 py-2.5">
              <div className="text-[10px] uppercase tracking-wider ink-3">
                {isEn ? "Accuracy" : "Akurasi"}
              </div>
              <div className={`text-base font-semibold ${accuracyPct >= 80 ? "text-emerald-400" : "ink"}`}>
                {accuracyPct}%
              </div>
            </div>
            <div className="px-3.5 py-2.5">
              <div className="text-[10px] uppercase tracking-wider ink-3">
                {isEn ? "Avg Time" : "Rata Waktu"}
              </div>
              <div className="text-base font-semibold ink">
                {avgResponseSec === "—" ? "—" : `${avgResponseSec}s`}
              </div>
            </div>
            <div className="px-3.5 py-2.5">
              <div className="text-[10px] uppercase tracking-wider ink-3">
                {t("battleScore")} / {t("battleBestScore")}
              </div>
              <div className="text-base font-semibold ink">
                {score} <span className="text-[11px] ink-3">/ {records.bestScore}</span>
              </div>
            </div>
          </div>

          {/* Drill Prompt Card */}
          <div className="bg-panel border b-hairline rounded-md p-6 sm:p-8 text-center space-y-5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="px-2 py-0.5 rounded bg-surface border b-hairline ink-2">
                {t("battleWave")} {setNumber} · {activeQuestion.level}
              </span>
              <span className="ink-3 tnum">
                {isEn ? `Streak: ${streak}` : `Beruntun: ${streak}`}
              </span>
            </div>

            {!sessionDone ? (
              <>
                <div className="py-3">
                  <div className="font-serif text-5xl sm:text-6xl font-medium tracking-wide ink">
                    {activeQuestion.character}
                  </div>
                  <div className="mt-3 flex items-center justify-center gap-2">
                    {inputMode === "choice" && (
                      <span className="text-sm font-mono ink-2">{activeQuestion.reading}</span>
                    )}
                    <button
                      type="button"
                      onClick={() => onSpeak(activeQuestion.character, program)}
                      className="p-1.5 rounded border b-hairline bg-canvas hover-surface ink-2 hover:ink transition"
                      title={isEn ? "Play audio (Space / A)" : "Putar audio (Spasi / A)"}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div
                  className={`text-xs font-mono px-3.5 py-2 rounded border ${
                    feedback.kind === "ok"
                      ? "bg-emerald-950/30 border-emerald-700/50 text-emerald-300"
                      : feedback.kind === "err"
                      ? "bg-rose-950/30 border-rose-700/50 text-rose-300"
                      : "bg-canvas b-hairline ink-2"
                  }`}
                >
                  {feedback.text}
                </div>

                {inputMode === "choice" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                    {activeOptions.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswer(opt)}
                        className="py-3 px-3.5 rounded bg-canvas border b-hairline hover-surface hover:b-strong text-sm font-medium ink transition flex items-center justify-center gap-2"
                      >
                        <span className="kbd">{idx + 1}</span>
                        <span>{opt}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!typedInput.trim()) return;
                      handleAnswer(typedInput, true);
                    }}
                    className="pt-1 flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
                  >
                    <input
                      type="text"
                      value={typedInput}
                      onChange={(e) =>
                        setTypedInput(
                          program === "HSK"
                            ? convertNumberedPinyinToToneMarks(e.target.value)
                            : e.target.value
                        )
                      }
                      placeholder={
                        program === "HSK"
                          ? isEn
                            ? "Type Pinyin (e.g. ni3 hao3) or meaning..."
                            : "Ketik Pinyin (mis. ni3 hao3) atau arti..."
                          : isEn
                          ? "Type Kana/Romaji or meaning..."
                          : "Ketik Kana/Romaji atau arti..."
                      }
                      className="flex-1 px-3 py-2.5 rounded bg-canvas border b-hairline text-sm ink focus:outline-none focus:b-strong"
                      autoFocus
                    />
                    <button
                      type="submit"
                      className={`px-4 py-2.5 rounded text-xs font-semibold ${accentBg} text-[#0C0D10] hover:opacity-90 transition`}
                    >
                      {isEn ? "Check" : "Periksa"}
                    </button>
                  </form>
                )}
              </>
            ) : (
              <div className="py-4 space-y-4">
                <div className="space-y-1">
                  <div className={`font-mono text-xs uppercase tracking-wider ${accentText}`}>
                    {isEn ? "Set Complete" : "Set Selesai"}
                  </div>
                  <p className="text-xl font-semibold ink tnum">
                    {correctCount} / {answeredCount} ({accuracyPct}%) · {avgResponseSec}s avg
                  </p>
                  <p className="text-xs ink-2">{feedback.text}</p>
                </div>
                <div className="flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleReset(true)}
                    className={`px-5 py-2.5 rounded text-xs font-semibold ${accentBg} text-[#0C0D10] hover:opacity-90 transition`}
                  >
                    {t("battleNextWave")} {setNumber + 1}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReset(false)}
                    className="px-5 py-2.5 rounded border b-hairline bg-canvas hover-surface ink text-xs font-medium inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> {t("battleRestart")}
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
