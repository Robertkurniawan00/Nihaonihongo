import { useState, useMemo } from "react";
import { Volume2, Eye, EyeOff, Check, X, CheckCircle2, Lock } from "lucide-react";
import { ProgramType } from "../../data/curriculumData";
import { READING_PASSAGES } from "../../data/authenticModules";
import { useI18n } from "../../i18n/I18nContext";
import {
  isProgramLevelLocked,
  type HskTier,
  type JlptTier,
} from "../../utils/progression";
import type { MistakeEntry } from "../../utils/storage";

interface ReadingModuleProps {
  program: ProgramType;
  unlockedJlptTiers?: JlptTier[];
  unlockedHskTiers?: HskTier[];
  accentBg: string;
  accentBorder: string;
  accentText: string;
  completedIds: Set<string>;
  onCompleteModule: (moduleId: string, xpReward: number) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
  onSpeak: (text: string, prog: ProgramType) => void;
}

export default function ReadingModule({
  program,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  unlockedHskTiers,
  accentBg,
  accentBorder,
  accentText,
  completedIds,
  onCompleteModule,
  onRecordMistakes,
  onSpeak,
}: ReadingModuleProps) {
  const { lang } = useI18n();
  const isEn = lang === "en";
  const passages = useMemo(
    () => READING_PASSAGES.filter((r) => r.program === program),
    [program]
  );

  const [selectedId, setSelectedId] = useState<string>(passages[0]?.id ?? "");
  const [showReadingAid, setShowReadingAid] = useState<boolean>(false);
  const [showTranslation, setShowTranslation] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const [useSerif, setUseSerif] = useState<boolean>(true);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checkedPassageIds, setCheckedPassageIds] = useState<Record<string, boolean>>({});

  const activePassage =
    passages.find((p) => p.id === selectedId) ?? passages[0];

  if (!activePassage) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center text-sm text-zinc-400">
        {isEn ? "No reading passages available for this program yet." : "Belum ada bacaan untuk program ini."}
      </div>
    );
  }

  const isChecked = Boolean(checkedPassageIds[activePassage.id]);
  const isModuleCompleted = completedIds.has(activePassage.id);

  const handleEvaluate = () => {
    setCheckedPassageIds((prev) => ({ ...prev, [activePassage.id]: true }));
    const wrongList: Omit<MistakeEntry, "id" | "recordedAt">[] = [];
    let correctCount = 0;

    activePassage.questions.forEach((q, idx) => {
      const userChoice = answers[`${activePassage.id}-${idx}`];
      if (userChoice === q.correct) {
        correctCount += 1;
      } else {
        wrongList.push({
          program: activePassage.program,
          source: isEn ? `Reading (${activePassage.level})` : `Bacaan (${activePassage.level})`,
          prompt: q.q,
          userAnswer:
            userChoice !== undefined
              ? q.options[userChoice]
              : isEn
              ? "(Unanswered)"
              : "(Belum dijawab)",
          correctAnswer: q.options[q.correct],
          explanation: q.explanation,
        });
      }
    });

    if (wrongList.length > 0) {
      onRecordMistakes?.(wrongList);
    }
    if (correctCount === activePassage.questions.length) {
      onCompleteModule(activePassage.id, correctCount * 30);
    }
  };

  return (
    <div className="space-y-5">
      {/* Passage Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/70 border border-zinc-800 rounded-2xl px-4 py-3">
        <div>
          <h3 className="font-bold text-base">
            {isEn
              ? `Authentic Reading Comprehension (${program === "JLPT" ? "Dokkai" : "Yuedu"})`
              : `Latihan Membaca Otentik (${program === "JLPT" ? "Dokkai" : "Yuedu"})`}
          </h3>
          <p className="text-xs text-zinc-400">
            {isEn
              ? "Read the passage without translation first, listen to audio narration, then answer comprehension questions"
              : "Baca teks tanpa terjemahan dulu, dengarkan audio narasi, lalu jawab soal pemahaman"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {passages.map((p) => {
            const active = p.id === activePassage.id;
            const done = completedIds.has(p.id);
            const locked = isProgramLevelLocked(
              program,
              p.level,
              unlockedJlptTiers,
              unlockedHskTiers
            );
            return (
              <button
                key={p.id}
                type="button"
                disabled={locked}
                onClick={() => {
                  setSelectedId(p.id);
                  setShowReadingAid(false);
                  setShowTranslation(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                  locked
                    ? "bg-zinc-950 border border-zinc-800/60 text-zinc-600 cursor-not-allowed"
                    : active
                    ? `${accentBg} text-zinc-950`
                    : "bg-zinc-950 border border-zinc-800 text-zinc-300 hover:border-zinc-600"
                }`}
              >
                {locked && <Lock className="w-3 h-3" />}
                <span>{p.level}</span>
                {done && !locked && <CheckCircle2 className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Passage Card */}
      <div className={`bg-zinc-900 border ${accentBorder} rounded-2xl p-6 space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-200">
              {activePassage.level}
            </span>
            <h4 className="font-bold text-base">{activePassage.title}</h4>
            {isModuleCompleted && (
              <span className={`text-xs font-mono ${accentText}`}>• {isEn ? "Passed" : "Lulus"}</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSpeak(activePassage.passage, program)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${accentBg} text-zinc-950 hover:opacity-90`}
            >
              <Volume2 className="w-3.5 h-3.5" /> {isEn ? "Listen" : "Dengarkan Teks"}
            </button>
            <button
              type="button"
              onClick={() => setShowReadingAid((v) => !v)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-950 border border-zinc-800 hover:border-zinc-600 text-zinc-300 flex items-center gap-1.5"
            >
              {showReadingAid ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {program === "JLPT" ? "Romaji" : "Pinyin"}
            </button>
            <div className="flex items-center border border-zinc-800 rounded-xl overflow-hidden text-xs font-mono">
              {(["sm", "md", "lg"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className={`px-2 py-1 uppercase ${
                    fontSize === sz ? `${accentBg} text-zinc-950 font-bold` : "bg-zinc-950 text-zinc-400"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setUseSerif((s) => !s)}
              className="px-2.5 py-1.5 rounded-xl text-xs font-mono bg-zinc-950 border border-zinc-800 text-zinc-300"
            >
              {useSerif ? "Serif" : "Sans"}
            </button>
            <button
              type="button"
              onClick={() => setShowTranslation((v) => !v)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-950 border border-zinc-800 hover:border-zinc-600 text-zinc-300"
            >
              {showTranslation
                ? isEn
                  ? "Hide Meaning"
                  : "Sembunyikan Arti"
                : isEn
                ? "Show Translation"
                : "Lihat Terjemahan"}
            </button>
          </div>
        </div>

        <div
          className={`bg-zinc-950 border border-zinc-800 rounded-xl p-5 leading-loose whitespace-pre-line font-medium text-zinc-100 select-text ${
            fontSize === "sm" ? "text-base" : fontSize === "lg" ? "text-2xl" : "text-lg sm:text-xl"
          } ${useSerif ? "font-serif" : "font-sans"}`}
        >
          {activePassage.passage}
        </div>

        {showReadingAid && (
          <div className="bg-zinc-950/70 border border-amber-500/30 rounded-xl p-4 text-xs font-mono text-amber-300 leading-relaxed">
            {activePassage.readingAid}
          </div>
        )}

        {showTranslation && (
          <div className="bg-zinc-950/70 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-300 leading-relaxed">
            {activePassage.translation}
          </div>
        )}
      </div>

      {/* Comprehension Questions */}
      <div className="space-y-4">
        {activePassage.questions.map((q, qIdx) => {
          const key = `${activePassage.id}-${qIdx}`;
          const chosen = answers[key];
          return (
            <div key={key} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
              <h5 className="font-semibold text-sm">
                {qIdx + 1}. {q.q}
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const selected = chosen === optIdx;
                  const isCorrectOpt = optIdx === q.correct;

                  let cls = "border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600";
                  if (isChecked) {
                    if (isCorrectOpt) {
                      cls = "border-emerald-500/60 bg-emerald-950/40 text-emerald-200";
                    } else if (selected) {
                      cls = "border-rose-500/60 bg-rose-950/40 text-rose-200";
                    }
                  } else if (selected) {
                    cls = `${accentBorder} bg-zinc-800 text-white`;
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        if (isChecked) return;
                        setAnswers((prev) => ({ ...prev, [key]: optIdx }));
                      }}
                      className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center justify-between transition ${cls}`}
                    >
                      <span>{opt}</span>
                      {isChecked && isCorrectOpt && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                      {isChecked && selected && !isCorrectOpt && <X className="w-4 h-4 text-rose-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {isChecked && (
                <p className="text-xs text-zinc-300 bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5">
                  <span className="font-semibold">{isEn ? "Explanation:" : "Pembahasan:"}</span> {q.explanation}
                </p>
              )}
            </div>
          );
        })}

        <div className="flex gap-3">
          <button
            type="button"
            disabled={isChecked}
            onClick={handleEvaluate}
            className={`flex-1 py-3 rounded-xl font-bold text-sm transition ${
              isChecked
                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                : `${accentBg} text-zinc-950 hover:opacity-90`
            }`}
          >
            {isChecked
              ? isEn
                ? "Already Evaluated"
                : "Sudah Dievaluasi"
              : isEn
              ? "Check Reading Answers"
              : "Periksa Jawaban Bacaan"}
          </button>
          {isChecked && (
            <button
              type="button"
              onClick={() => {
                setCheckedPassageIds((prev) => ({ ...prev, [activePassage.id]: false }));
              }}
              className="px-5 py-3 rounded-xl font-bold text-sm bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
            >
              {isEn ? "Try Again" : "Coba Lagi"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
