import { useState, useMemo } from "react";
import { Shuffle, RotateCcw, Volume2, CheckCircle2, XCircle, Sparkles, Lock } from "lucide-react";
import type { ProgramType } from "../../data/curriculumData";
import { SENTENCE_SCRAMBLE_ITEMS } from "../../data/sentenceScrambleData";
import { useI18n } from "../../i18n/I18nContext";
import { isJlptLevelLocked } from "../../utils/progression";
import type { MistakeEntry } from "../../utils/storage";

interface SentenceBuilderModuleProps {
  program: ProgramType;
  n5Graduated?: boolean;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  completedIds: Set<string>;
  onCompleteModule: (moduleId: string, xpReward: number) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
  onSpeak: (text: string, prog: ProgramType) => void;
}

export default function SentenceBuilderModule({
  program,
  n5Graduated = true,
  accentBg,
  accentBorder,
  accentText,
  completedIds,
  onCompleteModule,
  onRecordMistakes,
  onSpeak,
}: SentenceBuilderModuleProps) {
  const { lang } = useI18n();
  const isEn = lang === "en";
  const items = useMemo(
    () => SENTENCE_SCRAMBLE_ITEMS.filter((item) => item.program === program),
    [program]
  );

  const [idx, setIdx] = useState<number>(0);
  const [chosenIndices, setChosenIndices] = useState<number[]>([]);
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");

  const current = items[idx % Math.max(1, items.length)];
  if (!current) return null;

  const builtTokens = chosenIndices.map((i) => current.scrambledTokens[i]);
  const allPlaced = chosenIndices.length === current.scrambledTokens.length;

  const handlePickToken = (tokenIdx: number) => {
    if (chosenIndices.includes(tokenIdx)) return;
    setStatus("idle");
    setChosenIndices((prev) => [...prev, tokenIdx]);
  };

  const handleRemoveToken = (posInBuilt: number) => {
    setStatus("idle");
    setChosenIndices((prev) => prev.filter((_, i) => i !== posInBuilt));
  };

  const handleCheck = () => {
    if (!allPlaced) return;
    const ok = builtTokens.every((t, i) => t === current.correctTokens[i]);
    if (ok) {
      setStatus("correct");
      onCompleteModule(current.id, 25);
      onSpeak(current.correctTokens.join(""), program);
    } else {
      setStatus("wrong");
      onRecordMistakes?.([
        {
          program: current.program,
          source: isEn ? `Sentence Builder (${current.level})` : `Susun Kalimat (${current.level})`,
          prompt: current.meaningId,
          userAnswer: builtTokens.join(" "),
          correctAnswer: current.correctTokens.join(" "),
          explanation: current.grammarNote,
        },
      ]);
    }
  };

  const handleReset = () => {
    setChosenIndices([]);
    setStatus("idle");
  };

  const handleNext = () => {
    setIdx((prev) => (prev + 1) % items.length);
    setChosenIndices([]);
    setStatus("idle");
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2">
            <Shuffle className={`w-4 h-4 ${accentText}`} />
            {isEn
              ? `Sentence Builder (${program === "JLPT" ? "Mondai ★ Word Order" : "HSK 连词成句"})`
              : `Latihan Susun Kalimat (${program === "JLPT" ? "Mondai ★ Urutan Kata" : "HSK 连词成句"})`}
          </h3>
          <p className="text-xs text-zinc-400">
            {isEn
              ? "Click word tokens in order to build the correct sentence (+25 XP)"
              : "Klik potongan kata secara berurutan untuk membentuk kalimat yang benar (+25 XP)"}
          </p>
        </div>

        <div className="flex gap-1.5">
          {items.map((it, i) => {
            const active = i === idx % items.length;
            const done = completedIds.has(it.id);
            const locked = program === "JLPT" && isJlptLevelLocked(it.level, n5Graduated);
            return (
              <button
                key={it.id}
                type="button"
                disabled={locked}
                onClick={() => {
                  setIdx(i);
                  setChosenIndices([]);
                  setStatus("idle");
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono border flex items-center gap-1 transition ${
                  locked
                    ? "bg-zinc-950/60 border-zinc-800/50 text-zinc-600 cursor-not-allowed"
                    : active
                    ? `${accentBg} text-zinc-950 border-transparent font-bold`
                    : done
                    ? "bg-emerald-950/40 border-emerald-700/50 text-emerald-300"
                    : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-600"
                }`}
              >
                {locked && <Lock className="w-3 h-3" />}
                #{i + 1} {it.level}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`bg-zinc-900 border ${accentBorder} rounded-2xl p-6 space-y-5 ${
          status === "wrong" ? "animate-shake" : status === "correct" ? "animate-scalePop" : ""
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
              {current.level}
            </span>
            <p className="text-base font-semibold text-zinc-100 mt-2">
              {isEn ? "Target Meaning:" : "Arti Target:"} &ldquo;{current.meaningId}&rdquo;
            </p>
          </div>
          {completedIds.has(current.id) && (
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> {isEn ? "Mastered" : "Dikuasai"}
            </span>
          )}
        </div>

        {/* Drop/Build Zone */}
        <div className="min-h-[76px] bg-zinc-950 border border-dashed border-zinc-700 rounded-2xl p-4 flex flex-wrap items-center gap-2">
          {builtTokens.length === 0 ? (
            <span className="text-xs text-zinc-500">
              {isEn
                ? "Click the tokens below to assemble the sentence..."
                : "Klik kata-kata di bawah ini untuk menyusun kalimat..."}
            </span>
          ) : (
            builtTokens.map((tok, pos) => (
              <button
                key={`${tok}-${pos}`}
                type="button"
                onClick={() => handleRemoveToken(pos)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition hover:opacity-80 ${accentBg} text-zinc-950 border-transparent animate-scalePop`}
                title={isEn ? "Click to remove" : "Klik untuk melepas"}
              >
                {tok}
              </button>
            ))
          )}
        </div>

        {/* Scrambled Token Pool */}
        <div className="flex flex-wrap gap-2.5">
          {current.scrambledTokens.map((tok, tIdx) => {
            const used = chosenIndices.includes(tIdx);
            return (
              <button
                key={`${tok}-${tIdx}`}
                type="button"
                disabled={used}
                onClick={() => handlePickToken(tIdx)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
                  used
                    ? "bg-zinc-950/40 border-zinc-800/50 text-zinc-600 cursor-not-allowed"
                    : "bg-zinc-950 border-zinc-700 hover:border-zinc-400 text-zinc-100 hover:-translate-y-0.5"
                }`}
              >
                {tok}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {status === "correct" && (
          <div className="bg-emerald-950/40 border border-emerald-700/60 rounded-xl p-4 space-y-1.5 animate-fadeIn">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />{" "}
                {isEn ? "Correct Sentence Order!" : "Susunan Kalimat Tepat!"}
              </span>
              <button
                type="button"
                onClick={() => onSpeak(current.correctTokens.join(""), program)}
                className="text-xs px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" /> {isEn ? "Play" : "Putar"}
              </button>
            </div>
            <p className="text-xs font-mono text-amber-300">{current.reading}</p>
            <p className="text-xs text-zinc-300">{current.grammarNote}</p>
          </div>
        )}

        {status === "wrong" && (
          <div className="bg-rose-950/40 border border-rose-700/60 rounded-xl p-3.5 text-xs text-rose-300 flex items-center gap-2 animate-fadeIn">
            <XCircle className="w-4 h-4 shrink-0" />
            {isEn ? `Incorrect order. Hint: ${current.grammarNote}` : `Urutan belum tepat. Petunjuk: ${current.grammarNote}`}
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={!allPlaced}
            onClick={handleCheck}
            className={`flex-1 py-3 rounded-xl font-bold text-sm transition ${
              allPlaced
                ? `${accentBg} text-zinc-950 hover:opacity-90`
                : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
            }`}
          >
            {isEn ? "Check Order" : "Periksa Susunan"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-semibold flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" /> {isEn ? "Reset" : "Ulang"}
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-sm font-semibold"
          >
            {isEn ? "Next Prompt →" : "Soal Berikutnya →"}
          </button>
        </div>
      </div>
    </div>
  );
}
