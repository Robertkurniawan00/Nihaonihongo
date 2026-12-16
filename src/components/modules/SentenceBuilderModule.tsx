import { useState, useMemo, useEffect } from "react";
import { Shuffle, RotateCcw, Volume2, CheckCircle2, XCircle, Sparkles, Lock, Layers } from "lucide-react";
import type { ProgramType } from "../../data/curriculumData";
import type { HanziRadicalPuzzle } from "../../data/hskExtendedData";
import { RADICAL_BUILD_PUZZLES } from "../../data/roleplayAndRadicals";
import { SENTENCE_SCRAMBLE_ITEMS } from "../../data/sentenceScrambleData";
import { useI18n } from "../../i18n/I18nContext";
import {
  isProgramLevelLocked,
  type HskTier,
  type JlptTier,
} from "../../utils/progression";
import type { MistakeEntry } from "../../utils/storage";

interface SentenceBuilderModuleProps {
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
  onAwardXp?: (amount: number) => void;
}

export default function SentenceBuilderModule({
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
  onAwardXp,
}: SentenceBuilderModuleProps) {
  const { lang } = useI18n();
  const isEn = lang === "en";
  const [builderMode, setBuilderMode] = useState<"sentence" | "radicals">("sentence");
  const [hanziRadicals, setHanziRadicals] = useState<HanziRadicalPuzzle[]>([]);

  useEffect(() => {
    if (program !== "HSK") return;
    let cancelled = false;
    import("../../data/hskExtendedData")
      .then((m) => {
        if (!cancelled) setHanziRadicals(m.HANZI_RADICAL_PUZZLES);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [program]);

  // Unified Radical Assembly Puzzles (JLPT Kanji + HSK Hanzi)
  const availableRadicals = useMemo(() => {
    const raw =
      program === "JLPT"
        ? RADICAL_BUILD_PUZZLES.map((p) => ({
            glyph: p.kanji,
            radicals: p.radicals,
            meaningId: p.meaning,
            meaningEn: p.meaningEn,
            reading: p.reading,
            level: p.level,
            distractors: p.distractors,
          }))
        : hanziRadicals.map((p) => ({
            glyph: p.hanzi,
            radicals: p.radicals,
            meaningId: p.meaningId,
            meaningEn: p.meaningEn,
            reading: p.pinyin,
            level: p.level,
            distractors: p.distractors,
          }));
    return raw.filter(
      (p) => !isProgramLevelLocked(program, p.level, unlockedJlptTiers, unlockedHskTiers)
    );
  }, [program, hanziRadicals, unlockedJlptTiers, unlockedHskTiers]);
  const [radIdx, setRadIdx] = useState<number>(0);
  const [radPicked, setRadPicked] = useState<string[]>([]);
  const [radStatus, setRadStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [radSolved, setRadSolved] = useState<Record<string, boolean>>({});
  const currentRad =
    availableRadicals[radIdx % Math.max(1, availableRadicals.length)];
  const radicalChoices = useMemo(() => {
    if (!currentRad) return [];
    const pool = Array.from(
      new Set([...currentRad.radicals, ...currentRad.distractors])
    );
    return pool.sort((a, b) => a.localeCompare(b));
  }, [currentRad]);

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

  const handleCheckRadical = (picked: string[]) => {
    if (!currentRad || picked.length < 2) return;
    const expectedSorted = [...currentRad.radicals].sort();
    const pickedSorted = [...picked].sort();
    const ok =
      expectedSorted[0] === pickedSorted[0] &&
      expectedSorted[1] === pickedSorted[1];
    if (ok) {
      setRadStatus("correct");
      onSpeak(currentRad.glyph, program);
      if (!radSolved[currentRad.glyph]) {
        setRadSolved((prev) => ({ ...prev, [currentRad.glyph]: true }));
        onAwardXp?.(15);
      }
    } else {
      setRadStatus("wrong");
    }
  };

  if (builderMode === "radicals" && currentRad) {
    return (
      <div className="space-y-5 animate-fadeIn">
        <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base flex items-center gap-2">
              <Layers className={`w-4 h-4 ${accentText}`} />
              {isEn
                ? `${program === "JLPT" ? "Kanji" : "Hanzi"} Radical Assembly (${availableRadicals.length})`
                : `Susun Radikal ${program === "JLPT" ? "Kanji" : "Hanzi"} (${availableRadicals.length})`}
            </h3>
            <p className="text-xs text-zinc-400">
              {isEn
                ? `Pick 2 component radicals that combine into the target ${program === "JLPT" ? "Kanji" : "Hanzi"} (+15 XP)`
                : `Pilih 2 komponen radikal yang membentuk ${program === "JLPT" ? "Kanji" : "Hanzi"} target (+15 XP)`}
            </p>
          </div>
          <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800 text-xs">
            <button
              type="button"
              onClick={() => setBuilderMode("sentence")}
              className="px-3 py-1 rounded-lg text-zinc-400 hover:text-zinc-200 font-semibold"
            >
              {isEn ? "Sentences" : "Susun Kalimat"}
            </button>
            <button
              type="button"
              onClick={() => setBuilderMode("radicals")}
              className={`px-3 py-1 rounded-lg font-semibold ${accentBg} text-zinc-950`}
            >
              {program === "JLPT"
                ? isEn
                  ? "Kanji Radicals"
                  : "Radikal Kanji"
                : isEn
                ? "Hanzi Radicals"
                : "Radikal Hanzi"}
            </button>
          </div>
        </div>

        <div className={`bg-zinc-900 border ${accentBorder} rounded-2xl p-6 space-y-5 ${radStatus === "wrong" ? "animate-shake" : radStatus === "correct" ? "animate-scalePop" : ""}`}>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
                {currentRad.level} • #{(radIdx % availableRadicals.length) + 1}/{availableRadicals.length}
              </span>
              <h4 className="text-lg font-bold text-zinc-100 mt-2">
                {isEn
                  ? `Build ${program === "JLPT" ? "Kanji" : "Hanzi"} for: ${currentRad.meaningEn}`
                  : `Bentuk ${program === "JLPT" ? "Kanji" : "Hanzi"} untuk: ${currentRad.meaningId}`}
              </h4>
              <p className="text-xs font-mono text-zinc-400">{currentRad.reading}</p>
            </div>
            <div className="text-center px-4 py-2 rounded-2xl bg-zinc-950 border border-zinc-800">
              <p className="text-[10px] font-mono text-zinc-500">TARGET</p>
              <p className={`text-3xl font-bold ${radStatus === "correct" ? "text-emerald-400" : "text-zinc-300"}`}>
                {radStatus === "correct" ? currentRad.glyph : "?"}
              </p>
            </div>
          </div>

          <div className="bg-zinc-950 border border-dashed border-zinc-700 rounded-2xl p-4 flex items-center justify-center gap-3 min-h-[72px]">
            {[0, 1].map((slot) => (
              <div
                key={slot}
                className="w-16 h-14 rounded-xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-2xl font-bold text-zinc-100"
              >
                {radPicked[slot] ?? "＿"}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {radicalChoices.map((part) => {
              const selected = radPicked.includes(part);
              return (
                <button
                  key={part}
                  type="button"
                  disabled={radStatus === "correct" || (selected && currentRad.radicals[0] !== currentRad.radicals[1])}
                  onClick={() => {
                    if (radPicked.length >= 2) return;
                    const next = [...radPicked, part];
                    setRadPicked(next);
                    if (next.length === 2) {
                      handleCheckRadical(next);
                    }
                  }}
                  className={`py-3 rounded-xl border text-2xl font-bold transition ${
                    selected
                      ? `${accentBorder} bg-zinc-800 text-white`
                      : "bg-zinc-950 border-zinc-800 hover:border-zinc-600 text-zinc-200"
                  }`}
                >
                  {part}
                </button>
              );
            })}
          </div>

          {radStatus === "correct" && (
            <div className="bg-emerald-950/40 border border-emerald-700/60 rounded-xl p-3 text-xs text-emerald-300 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {currentRad.radicals.join(" + ")} = <strong>{currentRad.glyph}</strong> ({currentRad.reading})
              </span>
              <button
                type="button"
                onClick={() => onSpeak(currentRad.glyph, program)}
                className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-200 flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" /> Audio
              </button>
            </div>
          )}

          {radStatus === "wrong" && (
            <div className="bg-rose-950/40 border border-rose-700/60 rounded-xl p-3 text-xs text-rose-300 flex items-center gap-2">
              <XCircle className="w-4 h-4 shrink-0" />
              {isEn ? "That radical pair doesn't match. Try resetting." : "Kombinasi radikal belum cocok. Coba ulangi."}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setRadPicked([]);
                setRadStatus("idle");
              }}
              className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {isEn ? "Reset" : "Ulang"}
            </button>
            <button
              type="button"
              onClick={() => {
                setRadIdx((prev) => (prev + 1) % availableRadicals.length);
                setRadPicked([]);
                setRadStatus("idle");
              }}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold ${accentBg} text-zinc-950`}
            >
              {isEn ? "Next Character →" : "Karakter Berikutnya →"}
            </button>
          </div>
        </div>
      </div>
    );
  }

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

        <div className="flex flex-wrap items-center gap-2">
          {availableRadicals.length > 0 && (
            <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800 text-xs">
              <button
                type="button"
                onClick={() => setBuilderMode("sentence")}
                className={`px-2.5 py-1 rounded-lg font-semibold ${accentBg} text-zinc-950`}
              >
                {isEn ? "Sentences" : "Kalimat"}
              </button>
              <button
                type="button"
                onClick={() => setBuilderMode("radicals")}
                className="px-2.5 py-1 rounded-lg text-zinc-400 hover:text-zinc-200 font-semibold"
              >
                {program === "JLPT"
                  ? isEn
                    ? "Kanji Radicals"
                    : "Radikal Kanji"
                  : isEn
                  ? "Hanzi Radicals"
                  : "Radikal Hanzi"}
              </button>
            </div>
          )}

          <div className="flex gap-1.5 flex-wrap">
            {items.map((it, i) => {
              const active = i === idx % items.length;
              const done = completedIds.has(it.id);
              const locked = isProgramLevelLocked(program, it.level, unlockedJlptTiers, unlockedHskTiers);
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
