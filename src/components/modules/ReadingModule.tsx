import { useState, useMemo, useEffect } from "react";
import { Volume2, Eye, EyeOff, Check, X, CheckCircle2, Lock, Plus, PenTool } from "lucide-react";
import { Flashcard, ProgramType } from "../../data/curriculumData";
import {
  GRAMMAR_MODULES,
  HSK1_CORE_WORDS,
  JLPT_N5_KANJI_CORE,
  READING_PASSAGES,
} from "../../data/authenticModules";
import type { VocabBankItem } from "../../data/extendedKanaData";
import type { HskVocabBankItem } from "../../data/hskExtendedData";
import { useI18n } from "../../i18n/I18nContext";
import {
  isProgramLevelLocked,
  type HskTier,
  type JlptTier,
} from "../../utils/progression";
import type { MistakeEntry } from "../../utils/storage";
import { parsePinyinSyllablesWithTones } from "../../utils/prosody";
import {
  tokenizeTextByLexicon,
  type TokenLexiconEntry,
} from "../../utils/tokenizer";
import { wrapWordAsCloze } from "../../utils/cloze";
import ProsodyDisplay from "../ProsodyDisplay";

interface ReadingModuleProps {
  program: ProgramType;
  unlockedJlptTiers?: JlptTier[];
  unlockedHskTiers?: HskTier[];
  cards?: Flashcard[];
  existingCharacters?: Set<string>;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  completedIds: Set<string>;
  onCompleteModule: (moduleId: string, xpReward: number) => void;
  onImportToSrs?: (item: {
    program: ProgramType;
    level: string;
    character: string;
    reading: string;
    meaning: string;
    example: string;
  }) => void;
  onPracticeCalligraphy?: (char: string) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
  onSpeak: (text: string, prog: ProgramType) => void;
}

export default function ReadingModule({
  program,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  unlockedHskTiers,
  cards = [],
  existingCharacters = new Set(),
  accentBg,
  accentBorder,
  accentText,
  completedIds,
  onCompleteModule,
  onImportToSrs,
  onPracticeCalligraphy,
  onRecordMistakes,
  onSpeak,
}: ReadingModuleProps) {
  const { lang } = useI18n();
  const isEn = lang === "en";
  const passages = useMemo(
    () => READING_PASSAGES.filter((r) => r.program === program),
    [program]
  );

  const [selectedId, setSelectedId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(`nihaonihongo_reader_passage_${program}`);
      if (saved && passages.some((p) => p.id === saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return passages[0]?.id ?? "";
  });
  const [showReadingAid, setShowReadingAid] = useState<boolean>(false);
  const [showRubyTokens, setShowRubyTokens] = useState<boolean>(true);
  const [rubyScalePct, setRubyScalePct] = useState<number>(56);
  const [showToneColors, setShowToneColors] = useState<boolean>(true);
  const [showTranslation, setShowTranslation] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const [useSerif, setUseSerif] = useState<boolean>(true);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(null);
  const [selectedToken, setSelectedToken] = useState<TokenLexiconEntry | null>(null);
  const [inspectorTab, setInspectorTab] = useState<"lexical" | "grammar">("lexical");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checkedPassageIds, setCheckedPassageIds] = useState<Record<string, boolean>>({});
  const [extJlptVocab, setExtJlptVocab] = useState<VocabBankItem[]>([]);
  const [extHskVocab, setExtHskVocab] = useState<HskVocabBankItem[]>([]);

  useEffect(() => {
    try {
      if (selectedId) {
        localStorage.setItem(`nihaonihongo_reader_passage_${program}`, selectedId);
      }
    } catch {
      // ignore storage errors
    }
  }, [program, selectedId]);

  const dueOrLeechWords = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const set = new Set<string>();
    for (const c of cards) {
      if (c.program !== program) continue;
      if ((c.lapses ?? 0) >= 3 || (!c.suspended && c.nextReview <= today)) {
        set.add(c.character);
      }
    }
    return set;
  }, [cards, program]);

  useEffect(() => {
    let cancelled = false;
    if (program === "JLPT") {
      Promise.all([
        import("../../data/extendedKanaData"),
        import("../../data/supplementalJlptData"),
      ])
        .then(([ext, supp]) => {
          if (!cancelled) {
            setExtJlptVocab([...ext.VOCAB_EXTENDED_BANK, ...supp.SUPPLEMENTAL_JLPT_VOCAB]);
          }
        })
        .catch(() => {});
    } else {
      Promise.all([
        import("../../data/hskExtendedData"),
        import("../../data/supplementalHskData"),
      ])
        .then(([ext, supp]) => {
          if (!cancelled) {
            setExtHskVocab([...ext.HSK_VOCAB_BANK, ...supp.SUPPLEMENTAL_HSK_VOCAB]);
          }
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, [program]);

  const activePassage =
    passages.find((p) => p.id === selectedId) ?? passages[0];

  const { lexMap, orderedKeys } = useMemo(() => {
    const map = new Map<string, TokenLexiconEntry>();
    if (program === "JLPT") {
      JLPT_N5_KANJI_CORE.forEach((k) => {
        if (!map.has(k.kanji)) {
          map.set(k.kanji, {
            word: k.kanji,
            reading: k.kunyomi !== "-" ? k.kunyomi : k.onyomi,
            meaning: k.meaning,
            level: "N5",
          });
        }
      });
      extJlptVocab.forEach((v) => {
        if (!map.has(v.word)) {
          map.set(v.word, {
            word: v.word,
            reading: v.reading,
            meaning: isEn ? v.meaningEn : v.meaningId,
            level: v.jlpt,
          });
        }
      });
    } else {
      HSK1_CORE_WORDS.forEach((w) => {
        if (!map.has(w.hanzi)) {
          map.set(w.hanzi, {
            word: w.hanzi,
            reading: w.pinyin,
            meaning: w.meaning,
            level: "HSK1",
          });
        }
      });
      extHskVocab.forEach((v) => {
        if (!map.has(v.hanzi)) {
          map.set(v.hanzi, {
            word: v.hanzi,
            reading: v.pinyin,
            meaning: isEn ? v.meaningEn : v.meaningId,
            level: v.level,
          });
        }
      });
    }
    cards
      .filter((c) => c.program === program)
      .forEach((c) => {
        map.set(c.character, {
          word: c.character,
          reading: c.reading,
          meaning: isEn && c.meaningEn ? c.meaningEn : c.meaning,
          level: c.level,
        });
      });
    const keys = Array.from(map.keys())
      .filter((k) => k.trim().length > 0)
      .sort((a, b) => b.length - a.length);
    return { lexMap: map, orderedKeys: keys };
  }, [program, cards, isEn, extJlptVocab, extHskVocab]);

  const passageSentences = useMemo(() => {
    if (!activePassage) return [];
    const raw = activePassage.passage
      .split(/(?<=[。！？\n])/)
      .map((s) => s.trim())
      .filter(Boolean);
    return raw.map((sentence) => ({
      text: sentence,
      segments: tokenizeTextByLexicon(sentence, orderedKeys, lexMap, program === "JLPT"),
    }));
  }, [activePassage, orderedKeys, lexMap, program]);

  const relatedGrammar = useMemo(() => {
    if (!activePassage) return [];
    return GRAMMAR_MODULES.filter(
      (g) =>
        g.program === program &&
        (g.level === activePassage.level ||
          activePassage.passage.includes(g.pattern.replace(/〜|~/g, "")))
    ).slice(0, 6);
  }, [activePassage, program]);

  if (!activePassage) {
    return (
      <div className="bg-panel border b-hairline rounded-md p-8 text-center text-sm ink-2">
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
      <div className="flex flex-wrap items-center justify-between gap-3 bg-panel border b-hairline rounded-md px-4 py-3">
        <div>
          <h3 className="font-bold text-base">
            {isEn
              ? `Authentic Reading Comprehension (${program === "JLPT" ? "Dokkai" : "Yuedu"})`
              : `Latihan Membaca Otentik (${program === "JLPT" ? "Dokkai" : "Yuedu"})`}
          </h3>
          <p className="text-xs ink-2">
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
                  setSelectedToken(null);
                  setActiveSentenceIdx(null);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                  locked
                    ? "bg-canvas border b-hairline ink-3 cursor-not-allowed"
                    : active
                    ? `${accentBg} text-[#0C0D10]`
                    : "bg-canvas border b-hairline ink-2 hover:b-strong"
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

      {/* Passage Studio Split View (Interactive Sentences + Lexical/Grammar Inspector) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className={`lg:col-span-8 bg-panel border ${accentBorder} rounded-md p-5 sm:p-6 space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-surface ink">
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
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${accentBg} text-[#0C0D10] hover:opacity-90`}
              >
                <Volume2 className="w-3.5 h-3.5" /> {isEn ? "Listen" : "Dengarkan Teks"}
              </button>
              <label className="inline-flex items-center gap-1.5 px-2 py-1 rounded border b-hairline bg-canvas text-[11px] ink-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showRubyTokens}
                  onChange={(e) => setShowRubyTokens(e.target.checked)}
                  className="accent-[var(--ink)]"
                />
                <span>{program === "JLPT" ? "Furigana" : "Pinyin"}</span>
              </label>
              {showRubyTokens && (
                <label className="inline-flex items-center gap-1.5 px-2 py-1 rounded border b-hairline bg-canvas text-[10px] font-mono ink-3">
                  <span>{rubyScalePct}%</span>
                  <input
                    type="range"
                    min={42}
                    max={78}
                    step={2}
                    value={rubyScalePct}
                    onChange={(e) => setRubyScalePct(Number(e.target.value))}
                    className="w-14 accent-[var(--ink)]"
                    aria-label={isEn ? "Furigana/Pinyin size" : "Ukuran Furigana/Pinyin"}
                  />
                </label>
              )}
              {program === "HSK" && (
                <label className="inline-flex items-center gap-1.5 px-2 py-1 rounded border b-hairline bg-canvas text-[11px] ink-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showToneColors}
                    onChange={(e) => setShowToneColors(e.target.checked)}
                    className="accent-[var(--ink)]"
                  />
                  <span>{isEn ? "Tones" : "Nada"}</span>
                </label>
              )}
              <button
                type="button"
                onClick={() => setShowReadingAid((v) => !v)}
                className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-canvas border b-hairline hover:b-strong ink-2 flex items-center gap-1.5"
              >
                {showReadingAid ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {program === "JLPT" ? "Romaji" : "Gloss"}
              </button>
              <div className="flex items-center border b-hairline rounded-xl overflow-hidden text-xs font-mono">
                {(["sm", "md", "lg"] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setFontSize(sz)}
                    className={`px-2 py-1 uppercase ${
                      fontSize === sz ? `${accentBg} text-[#0C0D10] font-bold` : "bg-canvas ink-2"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setUseSerif((s) => !s)}
                className="px-2.5 py-1.5 rounded-xl text-xs font-mono bg-canvas border b-hairline ink-2"
              >
                {useSerif ? "Serif" : "Sans"}
              </button>
              <button
                type="button"
                onClick={() => setShowTranslation((v) => !v)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-canvas border b-hairline hover:b-strong ink-2"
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
            style={{ "--ruby-size": `${(rubyScalePct / 100).toFixed(2)}em` } as React.CSSProperties}
            className={`reader-ruby bg-canvas border b-hairline rounded-xl p-4 sm:p-5 space-y-2.5 select-text ${
              !showRubyTokens ? "hide-ruby" : ""
            } ${fontSize === "sm" ? "text-base" : fontSize === "lg" ? "text-2xl" : "text-lg sm:text-xl"} ${
              useSerif ? "font-serif" : "font-sans"
            }`}
          >
            {passageSentences.map((sent, sIdx) => {
              const isSentActive = activeSentenceIdx === sIdx;
              return (
                <div
                  key={`${activePassage.id}-s-${sIdx}`}
                  className={`sentence-block flex items-start justify-between gap-3 pl-3 pr-2 py-1.5 rounded border-l-2 border-transparent transition-colors ${
                    isSentActive ? "active-sentence" : ""
                  }`}
                >
                  <p className="leading-loose ink flex-1">
                    {sent.segments.map((seg, segIdx) => {
                      if (!seg.entry) return <span key={segIdx}>{seg.text}</span>;
                      const isTokenActive = selectedToken?.word === seg.entry.word;
                      const isDueOrLeech = dueOrLeechWords.has(seg.entry.word);
                      const shortReading = seg.entry.reading.split(/[(/|]/)[0].trim();
                      const firstTone =
                        program === "HSK" && showToneColors
                          ? parsePinyinSyllablesWithTones(shortReading)[0]?.tone ?? 5
                          : null;
                      return (
                        <span
                          key={segIdx}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            setSelectedToken(seg.entry!);
                            setInspectorTab("lexical");
                            setActiveSentenceIdx(sIdx);
                          }}
                          onKeyDown={(ev) => {
                            if (ev.key === "Enter" || ev.key === " ") {
                              ev.preventDefault();
                              setSelectedToken(seg.entry!);
                              setInspectorTab("lexical");
                              setActiveSentenceIdx(sIdx);
                            }
                          }}
                          title={isDueOrLeech ? (isEn ? "Due / weak in SRS" : "Jatuh tempo / lemah di SRS") : undefined}
                          className={`reader-token mx-0.5 inline-block ${
                            isTokenActive ? "active-token" : ""
                          } ${isDueOrLeech ? "underline decoration-amber-500/70 decoration-dotted underline-offset-4" : ""} ${
                            firstTone ? `tone-${firstTone}` : ""
                          }`}
                        >
                          {showRubyTokens && shortReading ? (
                            <ruby>
                              {seg.text}
                              <rt>{shortReading}</rt>
                            </ruby>
                          ) : (
                            seg.text
                          )}
                        </span>
                      );
                    })}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSentenceIdx(sIdx);
                      onSpeak(sent.text, program);
                    }}
                    className="p-1.5 rounded border b-hairline bg-panel hover-surface ink-3 hover:ink shrink-0 mt-1"
                    title={isEn ? "Listen to sentence" : "Putar kalimat ini"}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {showReadingAid && (
            <div className="bg-canvas border border-amber-500/30 rounded-xl p-4 text-xs font-mono text-amber-300 leading-relaxed">
              {activePassage.readingAid}
            </div>
          )}

          {showTranslation && (
            <div className="bg-canvas border b-hairline rounded-xl p-4 text-sm ink-2 leading-relaxed">
              {activePassage.translation}
            </div>
          )}
        </div>

        {/* Right Lexical & Grammar Inspector */}
        <aside className="lg:col-span-4 border b-hairline rounded-md bg-panel overflow-hidden flex flex-col">
          <div className="flex border-b b-hairline text-xs font-medium">
            <button
              type="button"
              onClick={() => setInspectorTab("lexical")}
              className={`flex-1 py-2.5 text-center border-b-2 transition ${
                inspectorTab === "lexical"
                  ? `${program === "JLPT" ? "border-[var(--jp)]" : "border-[var(--zh)]"} ink font-semibold`
                  : "border-transparent ink-3 hover:ink"
              }`}
            >
              {isEn ? "Lexical Inspector" : "Inspektor Leksikal"}
            </button>
            <button
              type="button"
              onClick={() => setInspectorTab("grammar")}
              className={`flex-1 py-2.5 text-center border-b-2 transition ${
                inspectorTab === "grammar"
                  ? `${program === "JLPT" ? "border-[var(--jp)]" : "border-[var(--zh)]"} ink font-semibold`
                  : "border-transparent ink-3 hover:ink"
              }`}
            >
              {isEn ? "Grammar Notes" : "Tata Bahasa"} ({relatedGrammar.length})
            </button>
          </div>

          <div className="p-4 space-y-3 select-text">
            {inspectorTab === "lexical" ? (
              selectedToken ? (
                (() => {
                  const inDeck = existingCharacters.has(selectedToken.word);
                  return (
                    <>
                      <div className="flex items-start justify-between gap-2 pb-3 border-b b-hairline">
                        <div>
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border b-hairline bg-surface ink-2">
                            {selectedToken.level}
                          </span>
                          <div className="font-serif text-3xl font-medium ink mt-1.5">
                            {selectedToken.word}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSpeak(selectedToken.word, program)}
                          className="p-2 rounded border b-hairline bg-surface hover-surface ink-2 hover:ink"
                          title={isEn ? "Speak word" : "Putar kata"}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      <ProsodyDisplay
                        program={program}
                        character={selectedToken.word}
                        reading={selectedToken.reading}
                      />

                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider ink-3 mb-0.5">
                          {isEn ? "Meaning" : "Arti"}
                        </div>
                        <p className="text-sm font-medium ink">{selectedToken.meaning}</p>
                      </div>

                      <div className="pt-2 border-t b-hairline flex flex-wrap gap-2">
                        {onImportToSrs && (
                          <button
                            type="button"
                            disabled={inDeck}
                            onClick={() =>
                              onImportToSrs({
                                program,
                                level: selectedToken.level,
                                character: selectedToken.word,
                                reading: selectedToken.reading,
                                meaning: selectedToken.meaning,
                                example:
                                  activeSentenceIdx !== null && passageSentences[activeSentenceIdx]
                                    ? passageSentences[activeSentenceIdx].text
                                    : activePassage.title,
                              })
                            }
                            className={`flex-1 py-2 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                              inDeck ? "border b-hairline bg-surface c-zh" : "btn-solid"
                            }`}
                          >
                            {inDeck ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            {inDeck ? (isEn ? "In SRS" : "Sudah di SRS") : "+SRS"}
                          </button>
                        )}
                        {onImportToSrs &&
                          activeSentenceIdx !== null &&
                          passageSentences[activeSentenceIdx] && (
                            <button
                              type="button"
                              onClick={() => {
                                const ctxSentence = passageSentences[activeSentenceIdx].text;
                                onImportToSrs({
                                  program,
                                  level: selectedToken.level,
                                  character: wrapWordAsCloze(ctxSentence, selectedToken.word),
                                  reading: selectedToken.reading,
                                  meaning: `${selectedToken.word}: ${selectedToken.meaning}`,
                                  example: ctxSentence,
                                });
                              }}
                              className="py-2 px-2.5 rounded border b-hairline bg-canvas hover-surface text-xs font-mono ink-2 hover:ink"
                              title={
                                isEn
                                  ? "Mine full sentence as a Cloze SRS card"
                                  : "Tambang kalimat sebagai kartu Cloze SRS"
                              }
                            >
                              +Cloze
                            </button>
                          )}
                        {onPracticeCalligraphy && (
                          <button
                            type="button"
                            onClick={() => onPracticeCalligraphy(selectedToken.word)}
                            className="py-2 px-3 rounded border b-hairline bg-canvas hover-surface text-xs font-medium ink flex items-center gap-1.5"
                          >
                            <PenTool className="w-3.5 h-3.5" />
                            {isEn ? "Calligraphy" : "Kaligrafi"}
                          </button>
                        )}
                      </div>
                    </>
                  );
                })()
              ) : (
                <div className="text-xs ink-3 py-8 text-center space-y-1.5">
                  <p className="font-medium ink-2">
                    {isEn ? "Click any underlined word" : "Klik kata bergaris bawah di teks"}
                  </p>
                  <p>
                    {isEn
                      ? "Inspect prosody, meaning, add to SRS, or open in Calligraphy."
                      : "Lihat prosodi, arti, tambahkan ke SRS, atau latih di Kaligrafi."}
                  </p>
                </div>
              )
            ) : relatedGrammar.length > 0 ? (
              <div className="space-y-2.5">
                {relatedGrammar.map((g) => (
                  <div key={g.id} className="p-3 rounded border b-hairline bg-canvas/50 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold ink">{g.pattern}</span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface border b-hairline ink-3">
                        {g.level}
                      </span>
                    </div>
                    <p className="text-[11px] font-mono ink-3">{g.structure}</p>
                    <p className="text-xs ink-2">{isEn && g.meaningEn ? g.meaningEn : g.meaning}</p>
                    <p className="text-[11px] font-serif ink pt-1 border-t b-hairline">{g.example}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs ink-3 text-center py-8">
                {isEn ? "No grammar notes matched for this level." : "Belum ada catatan tata bahasa level ini."}
              </p>
            )}
          </div>
        </aside>
      </div>

      {/* Comprehension Questions */}
      <div className="space-y-4">
        {activePassage.questions.map((q, qIdx) => {
          const key = `${activePassage.id}-${qIdx}`;
          const chosen = answers[key];
          return (
            <div key={key} className="bg-panel border b-hairline rounded-md p-5 space-y-3">
              <h5 className="font-semibold text-sm">
                {qIdx + 1}. {q.q}
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const selected = chosen === optIdx;
                  const isCorrectOpt = optIdx === q.correct;

                  let cls = "b-hairline bg-canvas ink-2 hover:b-strong";
                  if (isChecked) {
                    if (isCorrectOpt) {
                      cls = "border-emerald-500/60 bg-emerald-950/40 text-emerald-200";
                    } else if (selected) {
                      cls = "border-rose-500/60 bg-rose-950/40 text-rose-200";
                    }
                  } else if (selected) {
                    cls = `${accentBorder} bg-surface text-white`;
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
                <p className="text-xs ink-2 bg-canvas border b-hairline rounded-xl px-3.5 py-2.5">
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
                ? "bg-surface ink-3 cursor-not-allowed"
                : `${accentBg} text-[#0C0D10] hover:opacity-90`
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
              className="px-5 py-3 rounded-xl font-bold text-sm bg-surface hover-surface ink"
            >
              {isEn ? "Try Again" : "Coba Lagi"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
