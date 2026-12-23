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
import {
  clearExcludedIds,
  loadExcludedIds,
  normalizeSectionKey,
  saveExcludedIds,
} from "../utils/examUtils";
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
  onPassLevel?: (
    level: string,
    pct: number,
    timed?: boolean,
    sectionBreakdown?: Record<string, { hit: number; total: number; pct: number }>
  ) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
  onSpeak?: (text: string, prog: ProgramType) => void;
}

const EXAM_DURATION_SEC = 20 * 60;

const JLPT_SECTION_LABELS: Array<{ key: string; id: string; en: string }> = [
  { key: "ALL", id: "Semua Bagian", en: "All Sections" },
  { key: "moji_goi", id: "Moji・Goi", en: "Moji・Goi" },
  { key: "bunpo", id: "Bunpou", en: "Bunpou" },
  { key: "dokkai", id: "Dokkai", en: "Dokkai" },
  { key: "choukai", id: "Choukai", en: "Choukai" },
];

const HSK_SECTION_LABELS: Array<{ key: string; id: string; en: string }> = [
  { key: "ALL", id: "Semua Bagian", en: "All Sections" },
  { key: "listening", id: "Listening", en: "Listening" },
  { key: "grammar", id: "Grammar & Nada", en: "Grammar & Tones" },
  { key: "reading", id: "Reading & Hanzi", en: "Reading & Hanzi" },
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
  const [questionCap, setQuestionCap] = useState<number>(25);
  const [shuffleSeed, setShuffleSeed] = useState<number>(1);
  const [excludedWrongIds, setExcludedWrongIds] = useState<string[]>(() =>
    loadExcludedIds(program)
  );
  const [examTimed, setExamTimed] = useState<boolean>(false);
  const [strictAudio, setStrictAudio] = useState<boolean>(false);
  const [playedOnceIds, setPlayedOnceIds] = useState<Set<string>>(() => new Set());
  const [examSecondsLeft, setExamSecondsLeft] = useState<number>(EXAM_DURATION_SEC);
  const [focusedIdx, setFocusedIdx] = useState<number>(0);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    setExcludedWrongIds(loadExcludedIds(program));
  }, [program]);

  useEffect(() => {
    let cancelled = false;
    const loadProgramQuestions =
      program === "JLPT"
        ? Promise.all([
            import("../data/expandedExamBankJlpt"),
            import("../data/generatedQuestionBank"),
          ]).then(([jlptMod, genMod]) => [
            ...jlptMod.EXPANDED_MOCK_QUESTIONS_JLPT,
            ...genMod.buildGeneratedMockQuestions().filter((q) => q.program === "JLPT"),
          ])
        : Promise.all([
            import("../data/expandedExamBankHsk"),
            import("../data/hskExtendedData"),
            import("../data/generatedQuestionBank"),
          ]).then(([hskMod, hskExtMod, genMod]) => [
            ...hskMod.EXPANDED_MOCK_QUESTIONS_HSK,
            ...hskExtMod.HSK_EXTRA_MOCK_QUESTIONS,
            ...genMod.buildGeneratedMockQuestions().filter((q) => q.program === "HSK"),
          ]);

    loadProgramQuestions
      .then((loaded) => {
        if (!cancelled) {
          setExtraQuestions(loaded);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [program]);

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

  const excludedSet = useMemo(() => new Set(excludedWrongIds), [excludedWrongIds]);

  const levelAndSectionPool = useMemo(() => {
    return programQuestions.filter((q) => {
      const lvlOk = levelFilter === "ALL" || q.level === levelFilter;
      const normSec = normalizeSectionKey(program, q.section);
      const secOk = sectionFilter === "ALL" || normSec === sectionFilter;
      return lvlOk && secOk;
    });
  }, [programQuestions, program, levelFilter, sectionFilter]);

  // Exclude previously failed question IDs so failed questions are replaced completely
  const freshPool = useMemo(
    () => levelAndSectionPool.filter((q) => !excludedSet.has(q.id)),
    [levelAndSectionPool, excludedSet]
  );

  const questions = useMemo(() => {
    const activePool = freshPool.length > 0 ? freshPool : levelAndSectionPool;
    const base = [...activePool];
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
  }, [freshPool, levelAndSectionPool, shuffleSeed, questionCap]);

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
      const newFailedIds: string[] = [];

      questions.forEach((item) => {
        const userIdx = quizAnswers[item.id];
        const qText = lang === "en" ? item.qEn : item.q;
        const opts = lang === "en" ? item.optionsEn : item.options;
        const expl = lang === "en" ? item.explanationEn : item.explanation;

        if (userIdx === item.correct) {
          correct += 1;
        } else {
          newFailedIds.push(item.id);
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

      if (newFailedIds.length > 0) {
        setExcludedWrongIds((prev) => {
          const merged = Array.from(new Set([...prev, ...newFailedIds]));
          saveExcludedIds(program, merged);
          return merged;
        });
      }

      const pct = Math.round((correct / questions.length) * 100);
      setCorrectCount(correct);
      setQuizScore(pct);
      setQuizSubmitted(true);
      if (soundEnabled) {
        if (pct >= passThreshold) playPentatonicSuccess();
        else playSoftError();
      }
      const secBreakdown: Record<string, { hit: number; total: number; pct: number }> = {};
      questions.forEach((q) => {
        const sk = normalizeSectionKey(program, q.section);
        if (!secBreakdown[sk]) secBreakdown[sk] = { hit: 0, total: 0, pct: 0 };
        secBreakdown[sk].total += 1;
        if (quizAnswers[q.id] === q.correct) secBreakdown[sk].hit += 1;
      });
      Object.values(secBreakdown).forEach((s) => {
        s.pct = Math.round((s.hit / Math.max(1, s.total)) * 100);
      });
      const totalInLevel =
        levelFilter === "ALL"
          ? 0
          : programQuestions.filter((q) => q.level === levelFilter).length;
      const minUnlockQuestions = Math.min(25, Math.max(10, totalInLevel));
      if (
        pct >= passThreshold &&
        levelFilter !== "ALL" &&
        questions.length >= minUnlockQuestions
      ) {
        onPassLevel?.(levelFilter, pct, examTimed, secBreakdown);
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
      program,
      examTimed,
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
    setPlayedOnceIds(new Set());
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
          <p className="text-xs ink-2">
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
                : "bg-panel b-hairline ink-2 hover:b-strong"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            {examTimed
              ? `${examMins}:${examSecs}`
              : lang === "en"
              ? "Exam Timer (20m)"
              : "Timer Ujian (20m)"}
          </button>

          <button
            type="button"
            onClick={() => {
              setShuffleSeed((Date.now() & 0xfffffff) || 1);
              handleReset();
            }}
            className="px-3 py-1.5 rounded-xl border bg-panel b-hairline hover:b-strong text-xs font-semibold ink-2 flex items-center gap-1.5 transition"
          >
            <Shuffle className="w-3.5 h-3.5" />
            {lang === "en" ? "New 25Q Set" : "Ganti Soal Baru"}
          </button>
          {excludedWrongIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                // Reset only the currently filtered level/section IDs when filtered, else all
                if (levelFilter === "ALL" && sectionFilter === "ALL") {
                  setExcludedWrongIds([]);
                  clearExcludedIds(program);
                } else {
                  const activeIds = new Set(levelAndSectionPool.map((q) => q.id));
                  setExcludedWrongIds((prev) => {
                    const remaining = prev.filter((id) => !activeIds.has(id));
                    saveExcludedIds(program, remaining);
                    return remaining;
                  });
                }
                setShuffleSeed((Date.now() & 0xfffffff) || 1);
                handleReset();
              }}
              className="px-2.5 py-1.5 rounded-xl border bg-canvas b-hairline hover:b-strong text-[11px] font-mono ink-3 hover:ink transition"
              title={
                lang === "en"
                  ? "Reset retired wrong IDs for current filter"
                  : "Reset daftar soal salah untuk filter aktif"
              }
            >
              {lang === "en"
                ? `Retired: ${excludedWrongIds.length} (Reset)`
                : `Diganti: ${excludedWrongIds.length} (Reset)`}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setStrictAudio((v) => !v);
              setPlayedOnceIds(new Set());
            }}
            className={`px-2.5 py-1.5 rounded border text-[11px] font-mono transition ${
              strictAudio
                ? "bg-amber-950/60 border-amber-600/60 text-amber-300 font-semibold"
                : "bg-canvas b-hairline ink-3 hover:ink"
            }`}
            title={
              lang === "en"
                ? "Exam-strict mode: listening audio plays once per question"
                : "Mode ketat ujian: audio listening hanya bisa diputar 1x"
            }
          >
            {strictAudio
              ? lang === "en"
                ? "Audio: 1x Strict"
                : "Audio: 1x Ketat"
              : lang === "en"
              ? "Audio: Free"
              : "Audio: Bebas"}
          </button>
        </div>
      </div>

      {quizScore !== null && (() => {
        const passed = quizScore >= passThreshold;
        return (
          <div className="flex flex-wrap items-center justify-between gap-2 bg-panel border border-emerald-500/50 px-4 py-2.5 rounded-md font-mono font-bold text-sm">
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
              <div className="w-full pt-2 mt-1 border-t b-hairline flex flex-wrap gap-2 text-[11px]">
                {sectionBreakdown.map((sb) => (
                  <span
                    key={sb.sec}
                    className="px-2 py-0.5 rounded bg-canvas border b-hairline ink-2 font-normal"
                  >
                    {sb.sec}: <strong className="ink">{sb.hit}/{sb.total}</strong> ({sb.pct}%)
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      <div className="bg-panel border b-hairline rounded-md px-4 py-2.5 text-xs ink-2 flex flex-wrap items-center justify-between gap-2">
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
          {[25, 50, 0].map((cap) => (
            <button
              key={cap}
              type="button"
              onClick={() => {
                setQuestionCap(cap);
                handleReset();
              }}
              className={`px-2 py-0.5 rounded-lg font-mono text-[11px] ${
                questionCap === cap
                  ? `${accentBg} text-[#0C0D10] font-bold`
                  : "bg-canvas border b-hairline ink-2"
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
              className="px-2 py-0.5 rounded-lg font-mono text-[11px] bg-surface hover-surface ink"
            >
              {lang === "en" ? "Next Unanswered" : "Ke Belum Dijawab"}
            </button>
          )}
        </div>
      </div>

      {/* Level Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5 bg-panel border b-hairline rounded-md px-4 py-2.5">
        <button
          type="button"
          disabled={isN5GateActive || Boolean(isHskGateActive)}
          onClick={() => {
            setLevelFilter("ALL");
            handleReset();
          }}
          className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1 transition ${
            isN5GateActive || isHskGateActive
              ? "ink-3 cursor-not-allowed"
              : levelFilter === "ALL"
              ? `${accentBg} text-[#0C0D10] font-bold`
              : "ink-2 hover:ink"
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
                  ? "ink-3 cursor-not-allowed border b-hairline"
                  : levelFilter === lvl
                  ? `${accentBg} text-[#0C0D10] font-bold`
                  : lvl === recommendedLevel
                  ? "border border-amber-500/40 text-amber-300"
                  : "ink-2 hover:ink"
              }`}
            >
              {locked && <Lock className="w-3 h-3" />}
              {lvl}
              {!locked && lvl === recommendedLevel ? " ·" : ""}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-1.5 px-1">
        {(program === "JLPT" ? JLPT_SECTION_LABELS : HSK_SECTION_LABELS).map((sec) => {
          const countInSec =
            sec.key === "ALL"
              ? programQuestions.filter((q) => levelFilter === "ALL" || q.level === levelFilter).length
              : programQuestions.filter(
                  (q) =>
                    (levelFilter === "ALL" || q.level === levelFilter) &&
                    normalizeSectionKey(program, q.section) === sec.key
                ).length;
          return (
            <button
              key={sec.key}
              type="button"
              onClick={() => {
                setSectionFilter(sec.key);
                handleReset();
              }}
              className={`px-2.5 py-1 rounded text-[11px] font-mono transition ${
                sectionFilter === sec.key
                  ? "btn-solid font-bold"
                  : "bg-panel border b-hairline ink-2 hover:ink"
              }`}
            >
              {lang === "en" ? sec.en : sec.id} ({countInSec})
            </button>
          );
        })}
      </div>

      {questions.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5 bg-panel border b-hairline rounded-md px-3.5 py-2">
          <span className="text-[11px] font-mono ink-3 mr-1">
            {lang === "en" ? "Jump:" : "Soal:"}
          </span>
          {questions.map((qItem, idx) => {
            const ans = quizAnswers[qItem.id];
            const isAnswered = ans !== undefined;
            const isRight = quizSubmitted && ans === qItem.correct;
            const isWrong = quizSubmitted && ans !== qItem.correct;
            let pillCls = "bg-canvas b-hairline ink-2 hover:b-strong";
            if (isRight) {
              pillCls = "bg-emerald-950/60 border-emerald-500/60 text-emerald-300";
            } else if (isWrong) {
              pillCls = "bg-rose-950/60 border-rose-500/60 text-rose-300";
            } else if (idx === focusedIdx) {
              pillCls = `${accentBg} text-[#0C0D10] border-transparent font-bold`;
            } else if (isAnswered) {
              pillCls = "bg-surface b-strong ink";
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
        {levelAndSectionPool.length > 0 && freshPool.length === 0 && (
          <div className="bg-amber-950/30 border border-amber-600/40 rounded px-4 py-2 text-[11px] font-mono text-amber-300">
            {lang === "en"
              ? "All fresh questions in this filter were attempted/retired. Showing full pool until you reset Retired IDs."
              : "Seluruh soal segar pada filter ini telah dikerjakan/diganti. Menampilkan ulang pool penuh sampai Anda Reset."}
          </div>
        )}
        {questions.length === 0 ? (
          <div className="bg-panel border b-hairline rounded-md p-8 text-center text-xs ink-2">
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
              className={`bg-panel border rounded-md p-6 space-y-4 transition ${
                idx === focusedIdx ? `${accentBorder} ring-1 ring-white/10` : "b-hairline"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-semibold text-sm leading-relaxed whitespace-pre-line">
                  {idx + 1}. {qText}
                </h4>
                <div className="flex items-center gap-1.5 shrink-0">
                  {item.speakText && onSpeak && (() => {
                    const lockedReplay = strictAudio && playedOnceIds.has(item.id);
                    return (
                      <button
                        type="button"
                        disabled={lockedReplay}
                        onClick={() => {
                          if (lockedReplay) return;
                          if (strictAudio) {
                            setPlayedOnceIds((prev) => new Set(prev).add(item.id));
                          }
                          onSpeak(item.speakText!, item.program);
                        }}
                        className="p-1.5 rounded-lg bg-surface hover-surface ink disabled:opacity-35 disabled:cursor-not-allowed"
                        title={
                          lockedReplay
                            ? lang === "en"
                              ? "Strict mode: audio already played once"
                              : "Mode ketat: audio sudah diputar 1x"
                            : lang === "en"
                            ? "Play question audio"
                            : "Putar audio soal"
                        }
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    );
                  })()}
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface ink-2">
                    {item.level}{item.section ? ` • ${item.section.toUpperCase()}` : ""}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {opts.map((opt, optIdx) => {
                  const selected = userChoice === optIdx;
                  const isCorrectOpt = optIdx === item.correct;

                  let btnStyle =
                    "b-hairline bg-canvas ink-2 hover:b-strong";
                  if (quizSubmitted) {
                    if (isCorrectOpt) {
                      btnStyle = "border-emerald-500/60 bg-emerald-950/40 text-emerald-200";
                    } else if (selected && !isCorrectOpt) {
                      btnStyle = "border-rose-500/60 bg-rose-950/40 text-rose-200";
                    } else {
                      btnStyle = "b-hairline bg-canvas ink-3";
                    }
                  } else if (selected) {
                    btnStyle = `${accentBorder} bg-surface text-white`;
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
                      : "bg-canvas b-hairline ink-2"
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
                ? `${accentBg} text-[#0C0D10] hover:opacity-90`
                : "bg-surface ink-3 cursor-not-allowed"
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
            className="w-full py-3.5 rounded-xl font-bold text-sm bg-surface hover-surface ink transition flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> {t("mockRetry")}
          </button>
        )}
      </div>
    </div>
  );
}
