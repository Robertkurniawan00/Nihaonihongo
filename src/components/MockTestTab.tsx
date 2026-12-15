import { useState, useMemo } from "react";
import { Award, Check, X, RotateCcw } from "lucide-react";
import { MOCK_QUESTIONS, ProgramType } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";
import type { MistakeEntry } from "../utils/storage";

interface MockTestTabProps {
  program: ProgramType;
  recommendedLevel?: string;
  accentBg: string;
  accentBorder: string;
  onAwardXp: (amount: number) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
}

export default function MockTestTab({
  program,
  recommendedLevel,
  accentBg,
  accentBorder,
  onAwardXp,
  onRecordMistakes,
}: MockTestTabProps) {
  const { t } = useI18n();
  const [levelFilter, setLevelFilter] = useState<string>("ALL");

  const programQuestions = useMemo(
    () => MOCK_QUESTIONS.filter((q) => q.program === program),
    [program]
  );

  const levels = useMemo(
    () => Array.from(new Set(programQuestions.map((q) => q.level))),
    [programQuestions]
  );

  const questions = useMemo(
    () =>
      levelFilter === "ALL"
        ? programQuestions
        : programQuestions.filter((q) => q.level === levelFilter),
    [programQuestions, levelFilter]
  );

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);

  const answeredCount = questions.filter((q) => quizAnswers[q.id] !== undefined).length;
  const allAnswered = answeredCount === questions.length && questions.length > 0;

  const handleEvaluateQuiz = () => {
    if (quizSubmitted || !allAnswered) return;
    let correct = 0;
    const wrongList: Omit<MistakeEntry, "id" | "recordedAt">[] = [];

    questions.forEach((item) => {
      const userIdx = quizAnswers[item.id];
      if (userIdx === item.correct) {
        correct += 1;
      } else {
        wrongList.push({
          program: item.program,
          source: `Mock Test (${item.level})`,
          prompt: item.q,
          userAnswer: item.options[userIdx] ?? "-",
          correctAnswer: item.options[item.correct],
          explanation: item.explanation,
        });
      }
    });
    const pct = Math.round((correct / questions.length) * 100);
    setCorrectCount(correct);
    setQuizScore(pct);
    setQuizSubmitted(true);
    if (wrongList.length > 0) {
      onRecordMistakes?.(wrongList);
    }
    if (correct > 0) {
      onAwardXp(correct * 40);
    }
  };

  const handleReset = () => {
    setQuizSubmitted(false);
    setQuizAnswers({});
    setQuizScore(null);
    setCorrectCount(0);
  };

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
        {quizScore !== null && (
          <div className="flex items-center gap-2 bg-zinc-900 border border-emerald-500/50 px-3.5 py-1.5 rounded-xl font-mono font-bold text-sm">
            <Award className={`w-5 h-5 ${quizScore >= 70 ? "text-emerald-400" : "text-amber-400"}`} />
            <span className={quizScore >= 70 ? "text-emerald-400" : "text-amber-400"}>
              {t("mockScoreLabel")}: {quizScore}% ({correctCount}/{questions.length})
            </span>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full ${
                quizScore >= 70
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-amber-500/20 text-amber-300"
              }`}
            >
              {quizScore >= 70 ? t("mockPassBadge") : t("mockReviewBadge")}
            </span>
          </div>
        )}
      </div>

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
          return (
            <div
              key={item.id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-semibold text-sm leading-relaxed">
                  {idx + 1}. {item.q}
                </h4>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 shrink-0">
                  {item.level}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {item.options.map((opt, optIdx) => {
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
                      key={opt}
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
                  <span className="font-semibold">{t("mockExplanationLabel")}:</span> {item.explanation}
                </div>
              )}
            </div>
          );
        })}

        {!quizSubmitted ? (
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleEvaluateQuiz}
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
