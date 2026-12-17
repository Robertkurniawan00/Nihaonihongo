import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { Award, Check, X, RotateCcw, Clock, Shuffle, Lock, Volume2 } from "lucide-react";
import { MOCK_QUESTIONS, type MockQuestion, type ProgramType } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";
import {
  getHighestUnlockedJlptTier,
  HSK_MOCK_PASS_PCT,
  isProgramLevelLocked,
  JLPT_UPPER_MOCK_PASS_PCT,
  N5_MOCK_PASS_PCT,
  type HskTier,
  type JlptTier,
} from "../utils/progression";
import { playPentatonicSuccess, playSoftError } from "../utils/sound";
import type { MistakeEntry } from "../utils/storage";

interface MockTestTabProps {
  program: ProgramType;
  recommendedLevel?: string;
  n5Graduated?: boolean;
  unlockedJlptTiers?: JlptTier[];
  unlockedHskTiers?: HskTier[];
  soundEnabled?: boolean;
  accentBg: string;
  accentBorder: string;
  onAwardXp: (amount: number) => void;
  onPassLevel?: (level: string, pct: number, timed?: boolean) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
  onSpeak?: (text: string, prog: ProgramType) => void;
}

const EXAM_DURATION_SEC = 10 * 60;

const SECTION_LABELS: Array<{ key: string; id: string; en: string }> = [
  { key: "ALL", id: "Semua Bagian", en: "All Sections" },
  { key: "moji_goi", id: "Moji・Goi", en: "Moji・Goi" },
  { key: "bunpo", id: "Bunpou", en: "Bunpou" },
  { key: "dokkai", id: "Dokkai", en: "Dokkai" },
  { key: "choukai", id: "Choukai", en: "Choukai" },
];

export default function MockTestTab({
  program,
  recommendedLevel,
  n5Graduated = true,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  unlockedHskTiers,
  soundEnabled = true,
  accentBg,
  accentBorder,
  onAwardXp,
  onPassLevel,
  onRecordMistakes,
  onSpeak,
}: MockTestTabProps) {
  const { t, lang } = useI18n();
  const isN5GateActive = program === "JLPT" && !n5Graduated;
  const isHskGateActive =
    program === "HSK" && unlockedHskTiers && unlockedHskTiers.length <= 1;
  const highestTier =
    program === "JLPT"
      ? getHighestUnlockedJlptTier(unlockedJlptTiers)
      : unlockedHskTiers?.[unlockedHskTiers.length - 1] ?? "HSK6";
  const [extraQuestions, setExtraQuestions] = useState<MockQuestion[]>([]);
  const [levelFilter, setLevelFilter] = useState<string>(
    isN5GateActive ? "N5" : isHskGateActive ? "HSK1" : "ALL"
  );
  const [sectionFilter, setSectionFilter] = useState<string>("ALL");
  const [questionCap, setQuestionCap] = useState<number>(10);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [examTimed, setExamTimed] = useState<boolean>(false);
  const [examSecondsLeft, setExamSecondsLeft] = useState<number>(EXAM_DURATION_SEC);
  const [focusedIdx, setFocusedIdx] = useState<number>(0);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      import("../data/expandedExamBank"),
      import("../data/hskExtendedData"),
    ])
      .then(([jlptMod, hskMod]) => {
        if (!cancelled) {
          setExtraQuestions([
            ...jlptMod.EXPANDED_MOCK_QUESTIONS,
            ...hskMod.HSK_EXTRA_MOCK_QUESTIONS,
          ]);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isN5GateActive && levelFilter !== "N5") {
      setLevelFilter("N5");
    } else if (isHskGateActive && levelFilter !== "HSK1") {
      setLevelFilter("HSK1");
    }
  }, [isN5GateActive, isHskGateActive, levelFilter]);

  const combinedQuestions = useMemo(
    () => [...MOCK_QUESTIONS, ...extraQuestions],
    [extraQuestions]
  );

  const programQuestions = useMemo(
    () =>
      combinedQuestions.filter(
        (q) =>
          q.program === program &&
          !isProgramLevelLocked(program, q.level, unlockedJlptTiers, unlockedHskTiers)
      ),
    [combinedQuestions, program, unlockedJlptTiers, unlockedHskTiers]
  );

  const allProgramLevels = useMemo(
    () =>
      Array.from(
        new Set(combinedQuestions.filter((q) => q.program === program).map((q) => q.level))
      ),
    [combinedQuestions, program]
  );

  const levelAndSectionPool = useMemo(() => {
    return programQuestions.filter((q) => {
      const lvlOk = levelFilter === "ALL" || q.level === levelFilter;
      const secOk =
        sectionFilter === "ALL" || (q.section || "bunpo") === sectionFilter;
      return lvlOk && secOk;
    });
  }, [programQuestions, levelFilter, sectionFilter]);

  const questions = useMemo(() => {
    const base = [...levelAndSectionPool];
    if (shuffleSeed !== 0) {
      let s = shuffleSeed;
      const nextRand = () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 0xffffffff;
      };
      for (let i = base.length - 1; i > 0; i--) {
        const j = Math.floor(nextRand() * (i + 1));
        [base[i], base[j]] = [base[j], base[i]];
      }
    }
    return questionCap > 0 && base.length > questionCap ? base.slice(0, questionCap) : base;
  }, [levelAndSectionPool, shuffleSeed, questionCap]);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
    try {
      if (typeof sessionStorage !== "undefined") {
        const raw = sessionStorage.getItem(`nihao_mock_draft_${program}`);
        if (raw) {
          const parsed = JSON.parse(raw) as Record<string, number>;
          if (parsed && typeof parsed === "object") return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return {};
  });
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);

  useEffect(() => {
    try {
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem(`nihao_mock_draft_${program}`, JSON.stringify(quizAnswers));
      }
    } catch {
      // ignore
    }
  }, [program, quizAnswers]);

  const sectionBreakdown = useMemo(() => {
    if (!quizSubmitted) return [];
    const map: Record<string, { total: number; hit: number }> = {};
    questions.forEach((q) => {
      const sec = q.section || q.level;
      if (!map[sec]) map[sec] = { total: 0, hit: 0 };
      map[sec].total += 1;
      if (quizAnswers[q.id] === q.correct) map[sec].hit += 1;
    });
    return Object.entries(map).map(([sec, s]) => ({
      sec,
      hit: s.hit,
      total: s.total,
      pct: Math.round((s.hit / Math.max(1, s.total)) * 100),
    }));
  }, [quizSubmitted, questions, quizAnswers]);

  const answeredCount = questions.filter((q) => quizAnswers[q.id] !== undefined).length;
  const allAnswered = answeredCount === questions.length && questions.length > 0;
  const passThreshold =
    program === "JLPT"
      ? levelFilter === "N5"
        ? N5_MOCK_PASS_PCT
        : JLPT_UPPER_MOCK_PASS_PCT
      : HSK_MOCK_PASS_PCT;

  // Keyboard navigation & option selection: 1-4 answer, ArrowUp/ArrowDown move question, P speak
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const tag = (ev.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (questions.length === 0) return;
      const safeFocus = Math.max(0, Math.min(questions.length - 1, focusedIdx));
      const focusedQ = questions[safeFocus];
      if (!focusedQ) return;

      const focusAndScroll = (nextIdx: number) => {
        setFocusedIdx(nextIdx);
        cardRefs.current[nextIdx]?.scrollIntoView({ behavior: "smooth", block: "center" });
      };

      if (ev.key === "ArrowDown" || ev.key.toLowerCase() === "j") {
        ev.preventDefault();
        focusAndScroll(Math.min(questions.length - 1, safeFocus + 1));
      } else if (ev.key === "ArrowUp" || ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        focusAndScroll(Math.max(0, safeFocus - 1));
      } else if (!quizSubmitted && ["1", "2", "3", "4"].includes(ev.key)) {
        const optIdx = Number(ev.key) - 1;
        if (optIdx < focusedQ.options.length) {
          ev.preventDefault();
          setQuizAnswers((prev) => ({ ...prev, [focusedQ.id]: optIdx }));
          if (safeFocus < questions.length - 1) {
            focusAndScroll(safeFocus + 1);
          }
        }
      } else if (ev.key.toLowerCase() === "p" && focusedQ.speakText && onSpeak) {
        ev.preventDefault();
        onSpeak(focusedQ.speakText, focusedQ.program);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [questions, focusedIdx, quizSubmitted, onSpeak]);

  const evaluateQuiz = useCallback(
    (forceSubmit = false) => {
      if (quizSubmitted || (!allAnswered && !forceSubmit) || questions.length === 0) return;
      let correct = 0;
      const wrongList: Omit<MistakeEntry, "id" | "recordedAt">[] = [];

      questions.forEach((item) => {
        const userIdx = quizAnswers[item.id];
        const qText = lang === "en" ? item.qEn : item.q;
        const opts = lang === "en" ? item.optionsEn : item.options;
        const expl = lang === "en" ? item.explanationEn : item.explanation;

        if (userIdx === item.correct) {
          correct += 1;
        } else {
          wrongList.push({
            program: item.program,
            source: `Mock Test (${item.level})`,
            prompt: qText,
            userAnswer: userIdx !== undefined ? opts[userIdx] ?? "-" : lang === "en" ? "(Time out)" : "(Waktu habis)",
            correctAnswer: opts[item.correct],
            explanation: expl,
          });
        }
      });

      const pct = Math.round((correct / questions.length) * 100);
      setCorrectCount(correct);
      setQuizScore(pct);
      setQuizSubmitted(true);
      if (soundEnabled) {
        if (pct >= passThreshold) playPentatonicSuccess();
        else playSoftError();
      }
      const totalInLevel =
        levelFilter === "ALL"
          ? 0
          : programQuestions.filter((q) => q.level === levelFilter).length;
      const minUnlockQuestions = Math.min(10, totalInLevel);
      if (
        pct >= passThreshold &&
        levelFilter !== "ALL" &&
        questions.length >= minUnlockQuestions
      ) {
        onPassLevel?.(levelFilter, pct, examTimed);
      }
      if (wrongList.length > 0) {
        onRecordMistakes?.(wrongList);
      }
      if (correct > 0) {
        onAwardXp(correct * 25);
      }
    },
    [
      quizSubmitted,
      allAnswered,
      questions,
      programQuestions,
      quizAnswers,
      lang,
      soundEnabled,
      passThreshold,
      levelFilter,
      onPassLevel,
      onRecordMistakes,
      onAwardXp,
    ]
  );

  // Exam timer tick
  useEffect(() => {
    if (!examTimed || quizSubmitted) return;
    const id = window.setInterval(() => {
      setExamSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [examTimed, quizSubmitted]);

  // Auto-submit when exam timer hits zero
  useEffect(() => {
    if (examTimed && !quizSubmitted && examSecondsLeft === 0) {
      evaluateQuiz(true);
    }
  }, [examTimed, quizSubmitted, examSecondsLeft, evaluateQuiz]);

  const handleReset = useCallback(() => {
    setQuizSubmitted(false);
    setQuizAnswers({});
    setQuizScore(null);
    setCorrectCount(0);
    setFocusedIdx(0);
    setExamSecondsLeft(EXAM_DURATION_SEC);
  }, []);

  const examMins = String(Math.floor(examSecondsLeft / 60)).padStart(2, "0");
  const examSecs = String(examSecondsLeft % 60).padStart(2, "0");

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">
            {t("mockTitle")} ({program})
          </h2>
          <p className="text-xs text-zinc-400">
            {t("mockSubtitle")} {answeredCount} / {questions.length} {t("mockQuestionsWord")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setExamTimed((prev) => !prev);
              handleReset();
            }}
            className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-semibold flex items-center gap-1.5 transition ${
              examTimed
                ? examSecondsLeft <= 60 && !quizSubmitted
                  ? "bg-rose-950/70 border-rose-500 text-rose-300 animate-pulse"
                  : "bg-amber-950/60 border-amber-600/60 text-amber-300"
                : "bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-600"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            {examTimed
              ? `${examMins}:${examSecs}`
              : lang === "en"
              ? "Exam Timer (10m)"
              : "Timer Ujian (10m)"}
          </button>

          <button
            type="button"
            onClick={() => {
              setShuffleSeed((Date.now() & 0xfffffff) || 1);
              handleReset();
            }}
            className="px-3 py-1.5 rounded-xl border bg-zinc-900 border-zinc-800 hover:border-zinc-600 text-xs font-semibold text-zinc-300 flex items-center gap-1.5 transition"
          >
            <Shuffle className="w-3.5 h-3.5" />
            {lang === "en" ? "Shuffle" : "Acak Soal"}
          </button>
        </div>
      </div>

      {quizScore !== null && (() => {
        const passed = quizScore >= passThreshold;
        return (
          <div className="flex flex-wrap items-center justify-between gap-2 bg-zinc-900 border border-emerald-500/50 px-4 py-2.5 rounded-2xl font-mono font-bold text-sm">
            <div className="flex items-center gap-2">
              <Award className={`w-5 h-5 ${passed ? "text-emerald-400" : "text-amber-400"}`} />
              <span className={passed ? "text-emerald-400" : "text-amber-400"}>
                {t("mockScoreLabel")}: {quizScore}% ({correctCount}/{questions.length})
              </span>
            </div>
            <span
              className={`text-[11px] px-2.5 py-0.5 rounded-full ${
                passed
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-amber-500/20 text-amber-300"
              }`}
            >
              {passed ? `${t("mockPassBadge")} (≥ ${passThreshold}%)` : `${t("mockReviewBadge")} (< ${passThreshold}%)`}
            </span>
            {sectionBreakdown.length > 0 && (
              <div className="w-full pt-2 mt-1 border-t border-zinc-800 flex flex-wrap gap-2 text-[11px]">
                {sectionBreakdown.map((sb) => (
                  <span
                    key={sb.sec}
                    className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-300 font-normal"
                  >
                    {sb.sec}: <strong className="text-zinc-100">{sb.hit}/{sb.total}</strong> ({sb.pct}%)
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl px-4 py-2.5 text-xs text-zinc-300 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {(program === "JLPT" && isN5GateActive) || isHskGateActive ? (
            <Lock className="w-4 h-4 text-amber-400 shrink-0" />
          ) : (
            <Award className="w-4 h-4 text-emerald-400 shrink-0" />
          )}
          <span>
            {program === "JLPT" && isN5GateActive
              ? lang === "en"
                ? `N4–N1 exams are locked until you graduate JLPT N5 (min. ${N5_MOCK_PASS_PCT}% on N5 exam + N5 checklist on Home).`
                : `Ujian N4–N1 terkunci sampai lulus JLPT N5 (min. ${N5_MOCK_PASS_PCT}% di ujian N5 + syarat N5 di Beranda).`
              : isHskGateActive
              ? lang === "en"
                ? `HSK 2–6 exams unlock after scoring ≥ ${HSK_MOCK_PASS_PCT}% on HSK1.`
                : `Ujian HSK 2–6 terbuka setelah lulus ujian HSK1 dengan skor ≥ ${HSK_MOCK_PASS_PCT}%.`
              : lang === "en"
              ? `Unlocked up to ${highestTier}. Score ≥ ${passThreshold}% on a level test to unlock the next tier. Shortcuts: 1–4 answer, ↑/↓ navigate.`
              : `Tier terbuka s.d. ${highestTier}. Raih skor ≥ ${passThreshold}% per-level untuk membuka tier berikutnya. Shortcut: 1–4 jawab, ↑/↓ pindah soal.`}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {[10, 0].map((cap) => (
            <button
              key={cap}
              type="button"
              onClick={() => {
                setQuestionCap(cap);
                handleReset();
              }}
              className={`px-2 py-0.5 rounded-lg font-mono text-[11px] ${
                questionCap === cap
                  ? `${accentBg} text-zinc-950 font-bold`
                  : "bg-zinc-950 border border-zinc-800 text-zinc-400"
              }`}
            >
              {cap === 0 ? (lang === "en" ? "All" : "Semua") : `${cap} ${t("mockQuestionsWord")}`}
            </button>
          ))}
          {!quizSubmitted && answeredCount < questions.length && (
            <button
              type="button"
              onClick={() => {
                const firstUnanswered = questions.findIndex((q) => quizAnswers[q.id] === undefined);
                if (firstUnanswered >= 0) {
                  setFocusedIdx(firstUnanswered);
                  cardRefs.current[firstUnanswered]?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });
                }
              }}
              className="px-2 py-0.5 rounded-lg font-mono text-[11px] bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
            >
              {lang === "en" ? "Next Unanswered" : "Ke Belum Dijawab"}
            </button>
          )}
        </div>
      </div>

      {/* Level Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5 bg-zinc-900/70 border border-zinc-800 rounded-2xl px-4 py-2.5">
        <button
          type="button"
          disabled={isN5GateActive || Boolean(isHskGateActive)}
          onClick={() => {
            setLevelFilter("ALL");
            handleReset();
          }}
          className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1 transition ${
            isN5GateActive || isHskGateActive
              ? "text-zinc-600 cursor-not-allowed"
              : levelFilter === "ALL"
              ? `${accentBg} text-zinc-950 font-bold`
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          {(isN5GateActive || isHskGateActive) && <Lock className="w-3 h-3" />}
          {t("mockLevelAll")} ({programQuestions.length})
        </button>
        {allProgramLevels.map((lvl) => {
          const locked = isProgramLevelLocked(program, lvl, unlockedJlptTiers, unlockedHskTiers);
          return (
            <button
              key={lvl}
              type="button"
              disabled={locked}
              onClick={() => {
                setLevelFilter(lvl);
                handleReset();
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1 transition ${
                locked
                  ? "text-zinc-600 cursor-not-allowed border border-zinc-800/50"
                  : levelFilter === lvl
                  ? `${accentBg} text-zinc-950 font-bold`
                  : lvl === recommendedLevel
                  ? "border border-amber-500/40 text-amber-300"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {locked && <Lock className="w-3 h-3" />}
              {lvl}
              {!locked && lvl === recommendedLevel ? " ★" : ""}
            </button>
          );
        })}
      </div>

      {program === "JLPT" && (
        <div className="flex flex-wrap items-center gap-1.5 px-1">
          {SECTION_LABELS.map((sec) => (
            <button
              key={sec.key}
              type="button"
              onClick={() => {
                setSectionFilter(sec.key);
                handleReset();
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition ${
                sectionFilter === sec.key
                  ? "bg-zinc-200 text-zinc-950 font-bold"
                  : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {lang === "en" ? sec.en : sec.id}
            </button>
          ))}
        </div>
      )}

      {questions.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5 bg-zinc-900/50 border border-zinc-800/80 rounded-2xl px-3.5 py-2">
          <span className="text-[11px] font-mono text-zinc-500 mr-1">
            {lang === "en" ? "Jump:" : "Soal:"}
          </span>
          {questions.map((qItem, idx) => {
            const ans = quizAnswers[qItem.id];
            const isAnswered = ans !== undefined;
            const isRight = quizSubmitted && ans === qItem.correct;
            const isWrong = quizSubmitted && ans !== qItem.correct;
            let pillCls = "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-600";
            if (isRight) {
              pillCls = "bg-emerald-950/60 border-emerald-500/60 text-emerald-300";
            } else if (isWrong) {
              pillCls = "bg-rose-950/60 border-rose-500/60 text-rose-300";
            } else if (idx === focusedIdx) {
              pillCls = `${accentBg} text-zinc-950 border-transparent font-bold`;
            } else if (isAnswered) {
              pillCls = "bg-zinc-800 border-zinc-600 text-zinc-100";
            }
            return (
              <button
                key={`jump-${qItem.id}`}
                type="button"
                onClick={() => {
                  setFocusedIdx(idx);
                  cardRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className={`w-7 h-7 rounded-lg border text-[11px] font-mono transition ${pillCls}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-5">
        {questions.length === 0 ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center text-xs text-zinc-400">
            {lang === "en"
              ? "No questions match this level & section filter yet. Try 'All Sections'."
              : "Belum ada soal pada kombinasi level & bagian ini. Coba pilih 'Semua Bagian'."}
          </div>
        ) : (
          questions.map((item, idx) => {
          const userChoice = quizAnswers[item.id];
          const isRight = quizSubmitted && userChoice === item.correct;
          const qText = lang === "en" ? item.qEn : item.q;
          const opts = lang === "en" ? item.optionsEn : item.options;
          const expl = lang === "en" ? item.explanationEn : item.explanation;

          return (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => setFocusedIdx(idx)}
              className={`bg-zinc-900 border rounded-2xl p-6 space-y-4 transition ${
                idx === focusedIdx ? `${accentBorder} ring-1 ring-white/10` : "border-zinc-800"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-semibold text-sm leading-relaxed whitespace-pre-line">
                  {idx + 1}. {qText}
                </h4>
                <div className="flex items-center gap-1.5 shrink-0">
                  {item.speakText && onSpeak && (
                    <button
                      type="button"
                      onClick={() => onSpeak(item.speakText!, item.program)}
                      className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                      title={lang === "en" ? "Play question audio" : "Putar audio soal"}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                    {item.level}{item.section ? ` • ${item.section.toUpperCase()}` : ""}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {opts.map((opt, optIdx) => {
                  const selected = userChoice === optIdx;
                  const isCorrectOpt = optIdx === item.correct;

                  let btnStyle =
                    "border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700";
                  if (quizSubmitted) {
                    if (isCorrectOpt) {
                      btnStyle = "border-emerald-500/60 bg-emerald-950/40 text-emerald-200";
                    } else if (selected && !isCorrectOpt) {
                      btnStyle = "border-rose-500/60 bg-rose-950/40 text-rose-200";
                    } else {
                      btnStyle = "border-zinc-800 bg-zinc-950/50 text-zinc-500";
                    }
                  } else if (selected) {
                    btnStyle = `${accentBorder} bg-zinc-800 text-white`;
                  }

                  return (
                    <button
                      key={`${item.id}-${optIdx}`}
                      type="button"
                      disabled={quizSubmitted}
                      onClick={() => setQuizAnswers((prev) => ({ ...prev, [item.id]: optIdx }))}
                      className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {quizSubmitted && isCorrectOpt && (
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {quizSubmitted && selected && !isCorrectOpt && (
                        <X className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {quizSubmitted && (
                <div
                  className={`text-xs px-3.5 py-2.5 rounded-xl border ${
                    isRight
                      ? "bg-emerald-950/30 border-emerald-800/50 text-emerald-300"
                      : "bg-zinc-950 border-zinc-800 text-zinc-300"
                  }`}
                >
                  <span className="font-semibold">{t("mockExplanationLabel")}:</span> {expl}
                </div>
              )}
            </div>
          );
        })
        )}

        {!quizSubmitted ? (
          <button
            type="button"
            disabled={!allAnswered}
            onClick={() => evaluateQuiz(false)}
            className={`w-full py-3.5 rounded-xl font-bold text-sm transition ${
              allAnswered
                ? `${accentBg} text-zinc-950 hover:opacity-90`
                : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
            }`}
          >
            {allAnswered
              ? t("mockSubmit")
              : `${t("mockAnswerAllFirst")} (${answeredCount}/${questions.length})`}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="w-full py-3.5 rounded-xl font-bold text-sm bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> {t("mockRetry")}
          </button>
        )}
      </div>
    </div>
  );
}
