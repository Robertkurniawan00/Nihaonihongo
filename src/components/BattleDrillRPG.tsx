import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { Swords, Heart, Flame, RotateCcw, Volume2, ShieldAlert, Trophy } from "lucide-react";
import { BATTLE_DRILL_POOL, BattleQuestion, ProgramType } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";
import { isJlptLevelLocked, type JlptTier } from "../utils/progression";
import { playPentatonicSuccess, playSoftError } from "../utils/sound";
import { loadBattleStats, saveBattleStats, type BattleStats, type MistakeEntry } from "../utils/storage";

interface BattleDrillRPGProps {
  program: ProgramType;
  unlockedJlptTiers?: JlptTier[];
  soundEnabled?: boolean;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  onAwardXp: (amount: number) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
  onSpeak: (text: string, prog: ProgramType) => void;
}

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

export default function BattleDrillRPG({
  program,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  soundEnabled = true,
  accentBg,
  accentBorder,
  accentText,
  onAwardXp,
  onRecordMistakes,
  onSpeak,
}: BattleDrillRPGProps) {
  const { t, lang } = useI18n();
  const pool = useMemo(() => {
    const progPool = BATTLE_DRILL_POOL.filter((q) => q.program === program);
    if (program !== "JLPT") return progPool;
    const unlockedPool = progPool.filter((q) => !isJlptLevelLocked(q.level, unlockedJlptTiers));
    return unlockedPool.length > 0 ? unlockedPool : progPool;
  }, [program, unlockedJlptTiers]);

  const recentIdsRef = useRef<string[]>([]);
  const wrongWeightsRef = useRef<Record<string, number>>({});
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

  const [playerHp, setPlayerHp] = useState<number>(100);
  const [bossHp, setBossHp] = useState<number>(100);
  const [combo, setCombo] = useState<number>(0);
  const [wave, setWave] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [records, setRecords] = useState<BattleStats>(() => loadBattleStats());
  const [question, setQuestion] = useState<BattleQuestion>(() => pool[0]);
  const [hitState, setHitState] = useState<"idle" | "boss" | "player">("idle");
  const [hasActed, setHasActed] = useState<boolean>(false);
  const [battleLog, setBattleLog] = useState<string>(() => t("battleInitLog"));
  const hitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!hasActed) {
      setBattleLog(t("battleInitLog"));
    }
  }, [lang, hasActed, t]);

  useEffect(() => {
    return () => {
      if (hitTimerRef.current !== null) {
        window.clearTimeout(hitTimerRef.current);
      }
    };
  }, []);

  // Sync question when program switches
  const activeQuestion = question.program === program ? question : pool[0];
  const activeOptions = lang === "en" ? activeQuestion.optionsEn : activeQuestion.options;
  const activeAnswer = lang === "en" ? activeQuestion.answerEn : activeQuestion.answer;

  const isVictory = bossHp <= 0;
  const isDefeat = playerHp <= 0;
  const isOver = isVictory || isDefeat;

  const updateRecords = useCallback((nextScore: number, nextWave: number) => {
    setRecords((prev) => {
      if (nextScore <= prev.bestScore && nextWave <= prev.bestWave) return prev;
      const updated: BattleStats = {
        bestScore: Math.max(prev.bestScore, nextScore),
        bestWave: Math.max(prev.bestWave, nextWave),
      };
      saveBattleStats(updated);
      return updated;
    });
  }, []);

  const handleReset = useCallback(
    (nextWave = false) => {
      setPlayerHp(100);
      setBossHp(100);
      setCombo(0);
      if (nextWave) {
        setWave((w) => {
          const nw = w + 1;
          updateRecords(score, nw);
          return nw;
        });
      } else {
        setWave(1);
        setScore(0);
      }
      setHasActed(false);
      setQuestion(pickNextQuestion(activeQuestion.id));
      setBattleLog(nextWave ? t("battleNextWaveLog") : t("battleNewGameLog"));
    },
    [pickNextQuestion, activeQuestion.id, score, t, updateRecords]
  );

  const handleAnswer = useCallback(
    (option: string) => {
      if (isOver) return;
      setHasActed(true);
      if (hitTimerRef.current !== null) {
        window.clearTimeout(hitTimerRef.current);
      }

      if (option === activeAnswer) {
        if (soundEnabled) playPentatonicSuccess();
        if (wrongWeightsRef.current[activeQuestion.id]) {
          wrongWeightsRef.current[activeQuestion.id] = Math.max(
            0,
            wrongWeightsRef.current[activeQuestion.id] - 1
          );
        }
        const nextCombo = combo + 1;
        const dmg = 25 + Math.min(nextCombo * 5, 25);
        const nextBossHp = Math.max(0, bossHp - dmg);
        const nextScore = score + 100 * nextCombo;
        setCombo(nextCombo);
        setBossHp(nextBossHp);
        setScore(nextScore);
        updateRecords(nextScore, wave);
        setHitState("boss");
        hitTimerRef.current = window.setTimeout(() => {
          setHitState("idle");
          hitTimerRef.current = null;
        }, 350);

        if (nextBossHp === 0) {
          onAwardXp(120);
          setBattleLog(
            lang === "en"
              ? `STAGE CLEAR! Boss defeated (-${dmg} HP). You earned +120 XP!`
              : `STAGE CLEAR! Boss tumbang (-${dmg} HP). Kamu mendapat +120 XP!`
          );
        } else {
          onAwardXp(15);
          setBattleLog(
            lang === "en"
              ? `DIRECT HIT! -${dmg} HP (Combo ${nextCombo}x). +15 XP!`
              : `SERANGAN MASUK! -${dmg} HP (Combo ${nextCombo}x). +15 XP!`
          );
          setQuestion(pickNextQuestion(activeQuestion.id));
        }
      } else {
        if (soundEnabled) playSoftError();
        wrongWeightsRef.current[activeQuestion.id] =
          (wrongWeightsRef.current[activeQuestion.id] ?? 0) + 1;
        const nextPlayerHp = Math.max(0, playerHp - 20);
        setCombo(0);
        setPlayerHp(nextPlayerHp);
        setHitState("player");
        hitTimerRef.current = window.setTimeout(() => {
          setHitState("idle");
          hitTimerRef.current = null;
        }, 350);

        onRecordMistakes?.([
          {
            program: activeQuestion.program,
            source: `Battle Drill (${activeQuestion.level})`,
            prompt:
              lang === "en"
                ? `Meaning of 「${activeQuestion.character}」 (${activeQuestion.reading})?`
                : `Apa arti 「${activeQuestion.character}」 (${activeQuestion.reading})?`,
            userAnswer: option,
            correctAnswer: activeAnswer,
            explanation:
              lang === "en"
                ? `「${activeQuestion.character}」 (${activeQuestion.reading}) means "${activeAnswer}".`
                : `「${activeQuestion.character}」 dibaca ${activeQuestion.reading} dan berarti "${activeAnswer}".`,
          },
        ]);

        if (nextPlayerHp === 0) {
          setBattleLog(
            lang === "en"
              ? `GAME OVER! Correct answer for "${activeQuestion.character}": "${activeAnswer}".`
              : `GAME OVER! Jawaban benar untuk "${activeQuestion.character}" adalah "${activeAnswer}".`
          );
        } else {
          setBattleLog(
            lang === "en"
              ? `MISS! Correct answer: "${activeAnswer}". You took -20 HP.`
              : `SALAH! Jawaban benar: "${activeAnswer}". Kamu terkena -20 HP.`
          );
          setQuestion(pickNextQuestion(activeQuestion.id));
        }
      }
    },
    [
      isOver,
      activeQuestion,
      activeAnswer,
      soundEnabled,
      combo,
      bossHp,
      score,
      wave,
      playerHp,
      pickNextQuestion,
      lang,
      onAwardXp,
      onRecordMistakes,
      updateRecords,
    ]
  );

  // Keyboard shortcuts: 1-3 answer, Space/A play audio
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const tag = (ev.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (ev.key === "1" || ev.key === "2" || ev.key === "3") {
        const idx = Number(ev.key) - 1;
        const opt = activeOptions[idx];
        if (opt && !isOver) {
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
  }, [activeQuestion.character, activeOptions, isOver, handleAnswer, onSpeak, program]);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Swords className={`w-5 h-5 ${accentText}`} />
            Battle Drill RPG ({program})
          </h2>
          <p className="text-xs text-zinc-400">{t("battleSubtitle")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300">
            {t("battleWave")} #{wave}
          </span>
          <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-yellow-400">
            {t("battleScore")}: {score}
          </span>
          <span className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-emerald-300">
            {t("battleBestScore")}: {records.bestScore} (W{records.bestWave})
          </span>
        </div>
      </div>

      {/* HP Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Heart className="w-4 h-4" /> Player HP
            </span>
            <span className="font-mono">{playerHp} / 100</span>
          </div>
          <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${playerHp}%` }}
            />
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-rose-400">
              <ShieldAlert className="w-4 h-4" /> Boss HP
            </span>
            <span className="font-mono">{bossHp} / 100</span>
          </div>
          <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-rose-500 transition-all duration-300"
              style={{ width: `${bossHp}%` }}
            />
          </div>
        </div>
      </div>

      {/* Arena Card */}
      <div
        className={`bg-zinc-900 border ${accentBorder} rounded-3xl p-8 text-center space-y-5 shadow-xl transition-transform ${
          hitState === "player"
            ? "animate-shake border-rose-500"
            : hitState === "boss"
            ? "animate-scalePop border-emerald-400"
            : ""
        }`}
      >
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300">
            {activeQuestion.level}
          </span>
          <span className="flex items-center gap-1 text-orange-400">
            <Flame className="w-4 h-4" /> Combo {combo}x
          </span>
        </div>

        <div className="py-2">
          <div className="text-5xl sm:text-6xl font-bold tracking-wide">
            {activeQuestion.character}
          </div>
          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="text-sm font-mono text-zinc-400">
              {activeQuestion.reading}
            </span>
            <button
              type="button"
              onClick={() => onSpeak(activeQuestion.character, program)}
              className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition"
              title="Dengarkan pelafalan"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <p
          className={`text-xs font-mono px-4 py-2.5 rounded-xl border ${
            isVictory
              ? "bg-emerald-950/50 border-emerald-700/60 text-emerald-300"
              : isDefeat
              ? "bg-rose-950/50 border-rose-700/60 text-rose-300"
              : "bg-zinc-950 border-zinc-800 text-zinc-300"
          }`}
        >
          {battleLog}
        </p>

        {!isOver ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {activeOptions.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleAnswer(opt)}
                className="py-3.5 px-4 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-500 hover:bg-zinc-800 text-sm font-semibold transition flex items-center justify-center gap-2"
              >
                <span className="text-[11px] font-mono text-zinc-500 border border-zinc-700 px-1.5 rounded">
                  {idx + 1}
                </span>
                <span>{opt}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {isVictory && (
              <button
                type="button"
                onClick={() => handleReset(true)}
                className={`px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 ${accentBg} text-zinc-950 hover:opacity-90 transition`}
              >
                <Trophy className="w-4 h-4" /> {t("battleNextWave")} #{wave + 1}
              </button>
            )}
            <button
              type="button"
              onClick={() => handleReset(false)}
              className="px-6 py-3 rounded-xl font-bold text-sm bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center gap-2 transition"
            >
              <RotateCcw className="w-4 h-4" /> {t("battleRestart")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
