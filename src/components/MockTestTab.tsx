import { useState, useMemo, useEffect, useCallback } from "react";
import { Award, Check, X, RotateCcw, Clock, Shuffle } from "lucide-react";
import { MOCK_QUESTIONS, ProgramType } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";
import { playPentatonicSuccess, playSoftError } from "../utils/sound";
import type { MistakeEntry } from "../utils/storage";

interface MockTestTabProps {
  program: ProgramType;
  recommendedLevel?: string;
  soundEnabled?: boolean;
  accentBg: string;
  accentBorder: string;
  onAwardXp: (amount: number) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
}

const EXAM_DURATION_SEC = 10 * 60;

export default function MockTestTab({
  program,
  recommendedLevel,
  soundEnabled = true,
  accentBg,
  accentBorder,
  onAwardXp,
  onRecordMistakes,
}: MockTestTabProps) {
  const { t, lang } = useI18n();
  const [levelFilter, setLevelFilter] = useState<string>("ALL");
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [examTimed, setExamTimed] = useState<boolean>(false);
  const [examSecondsLeft, setExamSecondsLeft] = useState<number>(EXAM_DURATION_SEC);

  const programQuestions = useMemo(
    () => MOCK_QUESTIONS.filter((q) => q.program === program),
    [program]
  );

  const levels = useMemo(
    () => Array.from(new Set(programQuestions.map((q) => q.level))),
    [programQuestions]
  );

  const questions = useMemo(() => {
    const base =
      levelFilter === "ALL"
        ? [...programQuestions]
        : programQuestions.filter((q) => q.level === levelFilter);
    if (shuffleSeed === 0) return base;
    // Deterministic Fisher-Yates shuffle using shuffleSeed
    let s = shuffleSeed;
    const nextRand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 0xffffffff;
    };
    for (let i = base.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      [base[i], base[j]] = [base[j], base[i]];
    }
    return base;
  }, [programQuestions, levelFilter, shuffleSeed]);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);

  const answeredCount = questions.filter((q) => quizAnswers[q.id] !== undefined).length;
  const allAnswered = answeredCount === questions.length && questions.length > 0;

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
        if (pct >= 70) playPentatonicSuccess();
        else playSoftError();
      }
      if (wrongList.length > 0) {
        onRecordMistakes?.(wrongList);
      }
      if (correct > 0) {
        onAwardXp(correct * 40);
      }
    },
    [quizSubmitted, allAnswered, questions, quizAnswers, lang, soundEnabled, onRecordMistakes, onAwardXp]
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
                ? "bg-amber-950/60 border-amber-600/60 text-amber-300"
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

      {quizScore !== null && (
        <div className="flex flex-wrap items-center justify-between gap-2 bg-zinc-900 border border-emerald-500/50 px-4 py-2.5 rounded-2xl font-mono font-bold text-sm">
          <div className="flex items-center gap-2">
            <Award className={`w-5 h-5 ${quizScore >= 70 ? "text-emerald-400" : "text-amber-400"}`} />
            <span className={quizScore >= 70 ? "text-emerald-400" : "text-amber-400"}>
              {t("mockScoreLabel")}: {quizScore}% ({correctCount}/{questions.length})
            </span>
          </div>
          <span
            className={`text-[11px] px-2.5 py-0.5 rounded-full ${
              quizScore >= 70
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-amber-500/20 text-amber-300"
            }`}
          >
            {quizScore >= 70 ? t("mockPassBadge") : t("mockReviewBadge")}
          </span>
        </div>
      )}

      {/* Level Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5 bg-zinc-900/70 border border-zinc-800 rounded-2xl px-4 py-2.5">
        <button
          type="button"
          onClick={() => {
            setLevelFilter("ALL");
            handleReset();
          }}
          className={`px-2.5 py-1 rounded-lg text-xs font-mono transition ${
            levelFilter === "ALL"
              ? `${accentBg} text-zinc-950 font-bold`
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          {t("mockLevelAll")} ({programQuestions.length})
        </button>
        {levels.map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => {
              setLevelFilter(lvl);
              handleReset();
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition ${
              levelFilter === lvl
                ? `${accentBg} text-zinc-950 font-bold`
                : lvl === recommendedLevel
                ? "border border-amber-500/40 text-amber-300"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {lvl}
            {lvl === recommendedLevel ? " ★" : ""}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {questions.map((item, idx) => {
          const userChoice = quizAnswers[item.id];
          const isRight = quizSubmitted && userChoice === item.correct;
          const qText = lang === "en" ? item.qEn : item.q;
          const opts = lang === "en" ? item.optionsEn : item.options;
          const expl = lang === "en" ? item.explanationEn : item.explanation;

          return (
            <div
              key={item.id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-semibold text-sm leading-relaxed">
                  {idx + 1}. {qText}
                </h4>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 shrink-0">
                  {item.level}
                </span>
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
        })}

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
