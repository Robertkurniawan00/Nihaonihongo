import { useState, useMemo } from "react";
import { BookOpen, Volume2, Plus, Check, CheckCircle2, XCircle, Lock } from "lucide-react";
import { ProgramType } from "../../data/curriculumData";
import {
  TEXTBOOK_SERIES,
  TEXTBOOK_UNITS,
  TextbookSeriesId,
} from "../../data/textbookModules";
import { useI18n } from "../../i18n/I18nContext";
import {
  isProgramLevelLocked,
  type HskTier,
  type JlptTier,
} from "../../utils/progression";
import type { MistakeEntry } from "../../utils/storage";

interface TextbookModuleProps {
  program: ProgramType;
  unlockedJlptTiers?: JlptTier[];
  unlockedHskTiers?: HskTier[];
  accentBg: string;
  accentBorder: string;
  accentText: string;
  existingCharacters: Set<string>;
  completedIds: Set<string>;
  onCompleteModule: (moduleId: string, xpReward: number) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
  onImportToSrs: (item: {
    program: ProgramType;
    level: string;
    character: string;
    reading: string;
    meaning: string;
    example: string;
  }) => void;
  onSpeak: (text: string, prog: ProgramType) => void;
}

export default function TextbookModule({
  program,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  unlockedHskTiers,
  accentBg,
  accentBorder,
  accentText,
  existingCharacters,
  completedIds,
  onCompleteModule,
  onRecordMistakes,
  onImportToSrs,
  onSpeak,
}: TextbookModuleProps) {
  const { lang } = useI18n();
  const isEn = lang === "en";
  const seriesList = useMemo(
    () => TEXTBOOK_SERIES.filter((s) => s.program === program),
    [program]
  );

  const [selectedSeries, setSelectedSeries] = useState<TextbookSeriesId>(
    seriesList[0]?.id ?? "marugoto"
  );
  const [unitSearch, setUnitSearch] = useState<string>("");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [shakeUnitId, setShakeUnitId] = useState<string | null>(null);

  const activeSeriesMeta =
    seriesList.find((s) => s.id === selectedSeries) ?? seriesList[0];

  const units = useMemo(() => {
    const q = unitSearch.trim().toLowerCase();
    return TEXTBOOK_UNITS.filter((u) => {
      if (u.program !== program) return false;
      if (!q) return u.series === (activeSeriesMeta?.id ?? selectedSeries);
      return (
        u.topic.toLowerCase().includes(q) ||
        u.levelTag.toLowerCase().includes(q) ||
        u.keyPatterns.some((p) => p.toLowerCase().includes(q)) ||
        u.example.toLowerCase().includes(q)
      );
    });
  }, [program, activeSeriesMeta, selectedSeries, unitSearch]);

  const handleAnswer = (unitId: string, optIdx: number, correctIdx: number) => {
    const targetUnit = units.find((u) => u.id === unitId);
    if (
      targetUnit &&
      isProgramLevelLocked(program, targetUnit.levelTag, unlockedJlptTiers, unlockedHskTiers)
    ) {
      return;
    }
    setAnswers((prev) => ({ ...prev, [unitId]: optIdx }));
    if (optIdx === correctIdx) {
      onCompleteModule(unitId, 25);
    } else {
      setShakeUnitId(unitId);
      window.setTimeout(() => setShakeUnitId(null), 400);
      if (targetUnit) {
        onRecordMistakes?.([
          {
            program: targetUnit.program,
            source: isEn ? `Textbook (${targetUnit.levelTag})` : `Buku Teks (${targetUnit.levelTag})`,
            prompt: targetUnit.drill.question,
            userAnswer: targetUnit.drill.options[optIdx] ?? "-",
            correctAnswer: targetUnit.drill.options[correctIdx],
            explanation: targetUnit.drill.explanation,
          },
        ]);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Series Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {seriesList.map((series) => {
          const active = series.id === activeSeriesMeta?.id;
          const seriesUnits = TEXTBOOK_UNITS.filter((u) => u.series === series.id);
          const doneCount = seriesUnits.filter((u) => completedIds.has(u.id)).length;
          const seriesLocked = seriesUnits.every((u) =>
            isProgramLevelLocked(program, u.levelTag, unlockedJlptTiers, unlockedHskTiers)
          );
          return (
            <button
              key={series.id}
              type="button"
              disabled={seriesLocked}
              onClick={() => setSelectedSeries(series.id)}
              className={`text-left rounded-2xl p-4 border transition-all duration-200 ${
                seriesLocked
                  ? "bg-zinc-900/30 border-zinc-800/50 opacity-55 cursor-not-allowed"
                  : active
                  ? `bg-zinc-900 ${accentBorder} shadow-lg hover:-translate-y-0.5`
                  : "bg-zinc-900/60 border-zinc-800 hover:border-zinc-600 hover:-translate-y-0.5"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 truncate">
                  {series.publisher}
                </span>
                <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1 shrink-0">
                  {seriesLocked ? (
                    <>
                      <Lock className="w-3.5 h-3.5 text-amber-400" /> N4+
                    </>
                  ) : (
                    <>
                      {doneCount}/{seriesUnits.length}
                      <BookOpen className={`w-3.5 h-3.5 ${active ? accentText : "text-zinc-500"}`} />
                    </>
                  )}
                </span>
              </div>
              <h3 className={`font-bold text-sm mt-2.5 ${active ? accentText : "text-zinc-100"}`}>
                {series.name}
              </h3>
              <p className="text-[11px] font-mono text-zinc-400 mt-0.5">{series.levels}</p>
            </button>
          );
        })}
      </div>

      {/* Selected Series Banner + Unit Pattern Search */}
      {activeSeriesMeta && (
        <div className={`bg-zinc-900/80 border ${accentBorder} rounded-2xl p-5 space-y-3 animate-slideUp`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold">{activeSeriesMeta.name}</h3>
              <p className="text-xs text-zinc-400 mt-0.5">{activeSeriesMeta.description}</p>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-300">
              {units.filter((u) => completedIds.has(u.id)).length} / {units.length}{" "}
              {isEn ? "Units Done" : "Bab Selesai"}
            </span>
          </div>
          <input
            type="text"
            value={unitSearch}
            onChange={(e) => setUnitSearch(e.target.value)}
            placeholder={
              isEn
                ? "Search grammar pattern, topic, or level across all textbooks (e.g. N5, 起来, ば)..."
                : "Cari pola tata bahasa, topik, atau level di semua buku teks (mis. N5, 起来, ば)..."
            }
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-zinc-500"
          />
        </div>
      )}

      {/* Lesson Units */}
      <div className="space-y-4">
        {units.map((unit) => {
          const isDone = completedIds.has(unit.id);
          const isUnitLocked = isProgramLevelLocked(
            program,
            unit.levelTag,
            unlockedJlptTiers,
            unlockedHskTiers
          );
          const chosen = answers[unit.id];
          const isCorrect = chosen === unit.drill.correct;
          const isShaking = shakeUnitId === unit.id;

          return (
            <div
              key={unit.id}
              className={`bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4 transition-all animate-slideUp ${
                isUnitLocked ? "opacity-65" : ""
              } ${isShaking ? "animate-shake border-rose-500/70" : ""}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-200">
                      {unit.volume}
                    </span>
                    <span className={`text-xs font-mono font-semibold ${accentText}`}>
                      {unit.levelTag}
                    </span>
                    {isUnitLocked ? (
                      <span className="text-xs font-mono text-amber-400 flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" /> {isEn ? "Pass N5 first" : "Lulus N5 dulu"}
                      </span>
                    ) : (
                      isDone && (
                        <span className="text-xs font-mono text-emerald-400 flex items-center gap-1 animate-scalePop">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {isEn ? "Mastered (+25 XP)" : "Dikuasai (+25 XP)"}
                        </span>
                      )
                    )}
                  </div>
                  <h4 className="text-base font-bold mt-2">{unit.topic}</h4>
                  <p className="text-xs text-zinc-400 mt-1">{unit.canDoOrFocus}</p>
                </div>

                {unit.vocabImport && (
                  <button
                    type="button"
                    disabled={isUnitLocked || existingCharacters.has(unit.vocabImport.character)}
                    onClick={() =>
                      onImportToSrs({
                        program: unit.program,
                        level: unit.levelTag,
                        character: unit.vocabImport!.character,
                        reading: unit.vocabImport!.reading,
                        meaning: unit.vocabImport!.meaning,
                        example: `${unit.example} (${unit.meaning})`,
                      })
                    }
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0 transition ${
                      isUnitLocked
                        ? "bg-zinc-950 text-zinc-600 border border-zinc-800 cursor-not-allowed"
                        : existingCharacters.has(unit.vocabImport.character)
                        ? "bg-emerald-950/60 text-emerald-400 border border-emerald-800/50"
                        : `${accentBg} text-zinc-950 hover:opacity-90`
                    }`}
                  >
                    {existingCharacters.has(unit.vocabImport.character) ? (
                      <>
                        <Check className="w-3.5 h-3.5" />{" "}
                        {isEn ? `${unit.vocabImport.character} in SRS` : `${unit.vocabImport.character} di SRS`}
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />{" "}
                        {isEn
                          ? `Save "${unit.vocabImport.character}" to SRS`
                          : `Simpan "${unit.vocabImport.character}" ke SRS`}
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Patterns Pills */}
              <div className="flex flex-wrap gap-2">
                {unit.keyPatterns.map((pat) => (
                  <span
                    key={pat}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200"
                  >
                    {pat}
                  </span>
                ))}
              </div>

              {/* Example Sentence */}
              <div className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-4 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-sm sm:text-base font-medium text-zinc-100">{unit.example}</p>
                  <p className="text-xs font-mono text-amber-400">{unit.reading}</p>
                  <p className="text-xs text-zinc-400">{unit.meaning}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSpeak(unit.example, unit.program)}
                  className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 shrink-0 transition"
                  title={isEn ? "Play example sentence" : "Putar contoh kalimat"}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* Unit Mini Drill */}
              <div className="border-t border-zinc-800 pt-3.5 space-y-2.5">
                <p className="text-xs font-semibold text-zinc-300">{unit.drill.question}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {unit.drill.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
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
                        disabled={isUnitLocked}
                        onClick={() => handleAnswer(unit.id, optIdx, unit.drill.correct)}
                        className={`px-3 py-2.5 rounded-xl border text-xs font-medium text-left flex items-center justify-between transition ${
                          isUnitLocked
                            ? "bg-zinc-950/40 border-zinc-800/50 text-zinc-500 cursor-not-allowed"
                            : cls
                        }`}
                      >
                        <span>{opt}</span>
                        {selected &&
                          (isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          ))}
                      </button>
                    );
                  })}
                </div>
                {chosen !== undefined && (
                  <p className="text-xs text-zinc-400 bg-zinc-950/70 border border-zinc-800 rounded-xl px-3 py-2 animate-fadeIn">
                    <strong className="text-zinc-200">{isEn ? "Explanation:" : "Penjelasan:"}</strong>{" "}
                    {unit.drill.explanation}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
