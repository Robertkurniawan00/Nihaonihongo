import { useState, useMemo, useEffect } from "react";
import { Volume2, CheckCircle2, XCircle, Lock } from "lucide-react";
import { ProgramType } from "../../data/curriculumData";
import { GRAMMAR_MODULES, type GrammarModuleItem } from "../../data/authenticModules";
import { useI18n } from "../../i18n/I18nContext";
import {
  isProgramLevelLocked,
  type HskTier,
  type JlptTier,
} from "../../utils/progression";
import type { MistakeEntry } from "../../utils/storage";

interface GrammarModuleProps {
  program: ProgramType;
  unlockedJlptTiers?: JlptTier[];
  unlockedHskTiers?: HskTier[];
  accentBg: string;
  accentText: string;
  completedIds: Set<string>;
  onCompleteModule: (moduleId: string, xpReward: number) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
  onSpeak: (text: string, prog: ProgramType) => void;
}

export default function GrammarModule({
  program,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  unlockedHskTiers,
  accentBg,
  accentText,
  completedIds,
  onCompleteModule,
  onRecordMistakes,
  onSpeak,
}: GrammarModuleProps) {
  const { lang } = useI18n();
  const isEn = lang === "en";
  const [levelFilter, setLevelFilter] = useState<string>("ALL");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [extraGrammar, setExtraGrammar] = useState<GrammarModuleItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      import("../../data/expandedExamBank"),
      import("../../data/hskExtendedData"),
    ])
      .then(([jlptMod, hskMod]) => {
        if (!cancelled) {
          setExtraGrammar([
            ...jlptMod.EXPANDED_GRAMMAR_MODULES,
            ...hskMod.HSK_GRAMMAR_MODULES,
          ]);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const items = useMemo(
    () =>
      [...GRAMMAR_MODULES, ...extraGrammar].filter((g) => g.program === program),
    [program, extraGrammar]
  );

  const levels = useMemo(
    () => Array.from(new Set(items.map((g) => g.level))),
    [items]
  );

  const visibleItems = useMemo(
    () => items.filter((g) => levelFilter === "ALL" || g.level === levelFilter),
    [items, levelFilter]
  );

  const handleSelectOption = (modId: string, optIdx: number, correctIdx: number) => {
    const item = items.find((g) => g.id === modId);
    if (item && isProgramLevelLocked(program, item.level, unlockedJlptTiers, unlockedHskTiers)) {
      return;
    }
    setSelectedAnswers((prev) => ({ ...prev, [modId]: optIdx }));
    if (optIdx === correctIdx) {
      onCompleteModule(modId, 20);
    } else if (item) {
      const qPrompt = isEn && item.drillQuestionEn ? item.drillQuestionEn : item.drillQuestion;
      const qOpts = isEn && item.drillOptionsEn ? item.drillOptionsEn : item.drillOptions;
      const qMeaning = isEn && item.meaningEn ? item.meaningEn : item.meaning;
      onRecordMistakes?.([
        {
          program: item.program,
          source: isEn ? `Grammar (${item.level})` : `Tata Bahasa (${item.level})`,
          prompt: qPrompt,
          userAnswer: qOpts[optIdx] ?? "-",
          correctAnswer: qOpts[correctIdx],
          explanation: `${item.pattern}: ${qMeaning}. ${isEn ? "Example" : "Contoh"}: ${item.example}`,
        },
      ]);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/70 border border-zinc-800 rounded-2xl px-4 py-3">
        <div>
          <h3 className="font-bold text-base">
            {isEn
              ? `Grammar Patterns (${program === "JLPT" ? "N5–N1" : "HSK 1–6"})`
              : `Pola Tata Bahasa (${program === "JLPT" ? "N5–N1" : "HSK 1–6"})`}
          </h3>
          <p className="text-xs text-zinc-400">
            {isEn
              ? "Study official patterns + complete quick drills (+20 XP per module)"
              : "Pelajari pola resmi + jawab latihan kilat (+20 XP per modul selesai)"}
          </p>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setLevelFilter("ALL")}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono ${
              levelFilter === "ALL" ? `${accentBg} text-zinc-950 font-bold` : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {isEn ? "All" : "Semua"}
          </button>
          {levels.map((lvl) => {
            const lvlLocked = isProgramLevelLocked(program, lvl, unlockedJlptTiers, unlockedHskTiers);
            return (
              <button
                key={lvl}
                type="button"
                disabled={lvlLocked}
                onClick={() => setLevelFilter(lvl)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1 ${
                  lvlLocked
                    ? "text-zinc-600 cursor-not-allowed"
                    : levelFilter === lvl
                    ? `${accentBg} text-zinc-950 font-bold`
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {lvlLocked && <Lock className="w-3 h-3" />}
                {lvl}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleItems.map((item) => {
          const isDone = completedIds.has(item.id);
          const itemLocked = isProgramLevelLocked(program, item.level, unlockedJlptTiers, unlockedHskTiers);
          const chosen = selectedAnswers[item.id];
          const isCorrect = chosen === item.drillAnswer;
          const displayMeaning = isEn && item.meaningEn ? item.meaningEn : item.meaning;
          const displayDrillQuestion =
            isEn && item.drillQuestionEn ? item.drillQuestionEn : item.drillQuestion;
          const displayDrillOptions =
            isEn && item.drillOptionsEn ? item.drillOptionsEn : item.drillOptions;

          return (
            <div
              key={item.id}
              className={`bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between gap-4 ${
                itemLocked ? "opacity-65" : ""
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-200">
                    {item.level}
                  </span>
                  {itemLocked ? (
                    <span className="text-xs font-mono flex items-center gap-1 text-amber-400">
                      <Lock className="w-3.5 h-3.5" /> {isEn ? "Pass prev tier" : "Lulus level sblm"}
                    </span>
                  ) : (
                    isDone && (
                      <span className={`text-xs font-mono flex items-center gap-1 ${accentText}`}>
                        <CheckCircle2 className="w-3.5 h-3.5" /> {isEn ? "Mastered" : "Dikuasai"}
                      </span>
                    )
                  )}
                </div>

                <div>
                  <h4 className={`text-lg font-bold ${accentText}`}>{item.pattern}</h4>
                  <p className="text-xs font-mono text-zinc-400 mt-0.5">{item.structure}</p>
                  <p className="text-sm text-zinc-200 mt-1.5">{displayMeaning}</p>
                </div>

                <div className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-3.5 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-zinc-100">{item.example}</p>
                    <button
                      type="button"
                      onClick={() => onSpeak(item.example, program)}
                      className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 shrink-0"
                      title={isEn ? "Play example sentence" : "Putar contoh kalimat"}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs font-mono text-amber-400">{item.reading}</p>
                  <p className="text-xs text-zinc-400">{item.translation}</p>
                </div>
              </div>

              {/* Mini Drill */}
              <div className="border-t border-zinc-800 pt-3 space-y-2.5">
                <p className="text-xs font-semibold text-zinc-300">{displayDrillQuestion}</p>
                <div className="grid grid-cols-2 gap-2">
                  {displayDrillOptions.map((opt, idx) => {
                    const selected = chosen === idx;
                    let cls = "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600";
                    if (selected) {
                      cls = isCorrect
                        ? "bg-emerald-950/50 border-emerald-500/70 text-emerald-200"
                        : "bg-rose-950/50 border-rose-500/70 text-rose-200";
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={itemLocked}
                        onClick={() => handleSelectOption(item.id, idx, item.drillAnswer)}
                        className={`px-3 py-2 rounded-xl border text-xs font-medium text-left flex items-center justify-between transition ${
                          itemLocked ? "bg-zinc-950/40 border-zinc-800/50 text-zinc-500 cursor-not-allowed" : cls
                        }`}
                      >
                        <span>{opt}</span>
                        {selected &&
                          (isCorrect ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                          ))}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
