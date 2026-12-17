import { useState, useMemo, useEffect } from "react";
import { Volume2, Plus, Check, Sparkles, Lock, Search, RotateCcw } from "lucide-react";
import { ProgramType } from "../../data/curriculumData";
import {
  HSK1_CORE_WORDS,
  JLPT_N5_KANJI_CORE,
  KANA_CHART,
  MANDARIN_TONE_GROUPS,
} from "../../data/authenticModules";
import type {
  ExtendedKanaItem,
  ExtendedKanjiItem,
  VocabBankItem,
} from "../../data/extendedKanaData";
import type { HskVocabBankItem } from "../../data/hskExtendedData";
import { useI18n } from "../../i18n/I18nContext";
import {
  isHskLevelLocked,
  isJlptLevelLocked,
  type HskTier,
  type JlptTier,
} from "../../utils/progression";
import { convertNumberedPinyinToToneMarks } from "../../utils/linguistics";

interface FoundationModuleProps {
  program: ProgramType;
  unlockedJlptTiers?: JlptTier[];
  unlockedHskTiers?: HskTier[];
  accentBg: string;
  accentBorder: string;
  accentText: string;
  existingCharacters: Set<string>;
  onSpeak: (text: string, prog: ProgramType) => void;
  onImportToSrs: (item: {
    program: ProgramType;
    level: string;
    character: string;
    reading: string;
    meaning: string;
    example: string;
  }) => void;
  onAwardXp: (amount: number) => void;
}

const KANJI_CATEGORIES = [
  { key: "Semua", id: "Semua", en: "All" },
  { key: "Angka", id: "Angka", en: "Numbers" },
  { key: "Waktu & Alam", id: "Waktu & Alam", en: "Time & Nature" },
  { key: "Orang & Tempat", id: "Orang & Tempat", en: "People & Places" },
  { key: "Kata Kerja & Sifat", id: "Kata Kerja & Sifat", en: "Verbs & Adjectives" },
];

const HSK_CATEGORIES = [
  { key: "Semua", id: "Semua", en: "All" },
  { key: "Kata Ganti & Orang", id: "Kata Ganti & Orang", en: "Pronouns & People" },
  { key: "Kata Kerja", id: "Kata Kerja", en: "Verbs" },
  { key: "Benda & Makanan", id: "Benda & Makanan", en: "Nouns & Food" },
  { key: "Waktu & Tanya", id: "Waktu & Tanya", en: "Time & Questions" },
];

export default function FoundationModule({
  program,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  unlockedHskTiers = ["HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"],
  accentBg,
  accentBorder,
  accentText,
  existingCharacters,
  onSpeak,
  onImportToSrs,
  onAwardXp,
}: FoundationModuleProps) {
  const { lang } = useI18n();
  const isEn = lang === "en";

  const [extendedKanaList, setExtendedKanaList] = useState<ExtendedKanaItem[]>([]);
  const [extendedKanjiList, setExtendedKanjiList] = useState<ExtendedKanjiItem[]>([]);
  const [vocabExtendedBank, setVocabExtendedBank] = useState<VocabBankItem[]>([]);
  const [hskVocabBank, setHskVocabBank] = useState<HskVocabBankItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    import("../../data/extendedKanaData")
      .then((m) => {
        if (cancelled) return;
        setExtendedKanaList(m.EXTENDED_KANA_LIST);
        setExtendedKanjiList(m.EXTENDED_KANJI_LIST);
        setVocabExtendedBank(m.VOCAB_EXTENDED_BANK);
      })
      .catch(() => {});
    import("../../data/hskExtendedData")
      .then((m) => {
        if (!cancelled) setHskVocabBank(m.HSK_VOCAB_BANK);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // JLPT States
  const [kanaScript, setKanaScript] = useState<"hiragana" | "katakana">("hiragana");
  const [kanaGroup, setKanaGroup] = useState<"gojuon" | "dakuten" | "yoon" | "all">("gojuon");
  const [kanjiCategory, setKanjiCategory] = useState<string>("Semua");
  const [kanjiLevelTab, setKanjiLevelTab] = useState<"N5-core" | "N5-ext" | "N4" | "N3">("N5-core");
  const [vocabLevel, setVocabLevel] = useState<string>("N5");
  const [vocabQuery, setVocabQuery] = useState<string>("");
  const [vocabPage, setVocabPage] = useState<number>(0);
  const [kanaQuizIdx, setKanaQuizIdx] = useState<number>(0);
  const [kanaQuizFeedback, setKanaQuizFeedback] = useState<string | null>(null);
  const [kanaQuizScore, setKanaQuizScore] = useState<number>(0);

  // HSK States
  const [hskCategory, setHskCategory] = useState<string>("Semua");
  const [hskVocabLevel, setHskVocabLevel] = useState<string>("HSK1");
  const [hskVocabQuery, setHskVocabQuery] = useState<string>("");
  const [hskVocabPage, setHskVocabPage] = useState<number>(0);
  const [toneQuizTarget, setToneQuizTarget] = useState<{
    groupIdx: number;
    toneIdx: number;
  }>({ groupIdx: 0, toneIdx: 0 });
  const [toneFeedback, setToneFeedback] = useState<string | null>(null);

  const visibleKana = useMemo(() => {
    const gojuon = KANA_CHART.map((k) => ({ ...k, mnemonic: "" }));
    if (kanaGroup === "gojuon") return gojuon;
    if (kanaGroup === "dakuten") {
      return extendedKanaList.filter(
        (k) => k.type === "dakuten" || k.type === "handakuten"
      );
    }
    if (kanaGroup === "yoon") {
      return extendedKanaList.filter((k) => k.type.startsWith("yoon"));
    }
    return [...gojuon, ...extendedKanaList];
  }, [kanaGroup, extendedKanaList]);

  const kanaQuizPool = visibleKana.length >= 4 ? visibleKana : KANA_CHART;

  const kanaQuizOptions = useMemo(() => {
    const target = kanaQuizPool[kanaQuizIdx % kanaQuizPool.length];
    const distractors = kanaQuizPool
      .filter((k) => k.romaji !== target.romaji)
      .slice(0, 12)
      .sort((a, b) => a.romaji.localeCompare(b.romaji))
      .slice(0, 3)
      .map((d) => d.romaji);
    return [target.romaji, ...distractors].sort();
  }, [kanaQuizIdx, kanaQuizPool]);

  const filteredKanji = useMemo(
    () =>
      JLPT_N5_KANJI_CORE.filter(
        (k) => kanjiCategory === "Semua" || k.category === kanjiCategory
      ),
    [kanjiCategory]
  );

  const filteredExtendedKanji = useMemo(() => {
    if (kanjiLevelTab === "N5-core") return [];
    const targetTier = kanjiLevelTab === "N5-ext" ? "N5" : kanjiLevelTab;
    return extendedKanjiList.filter((k) => k.jlpt === targetTier);
  }, [kanjiLevelTab, extendedKanjiList]);

  const filteredExtendedVocab = useMemo(() => {
    const q = vocabQuery.trim().toLowerCase();
    return vocabExtendedBank.filter((v) => {
      if (isJlptLevelLocked(v.jlpt, unlockedJlptTiers)) return false;
      if (vocabLevel !== "ALL" && v.jlpt !== vocabLevel) return false;
      if (!q) return true;
      return (
        v.word.toLowerCase().includes(q) ||
        v.reading.toLowerCase().includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meaningId.toLowerCase().includes(q) ||
        v.meaningEn.toLowerCase().includes(q)
      );
    });
  }, [vocabExtendedBank, vocabLevel, vocabQuery, unlockedJlptTiers]);

  const filteredHskBank = useMemo(() => {
    const q = hskVocabQuery.trim().toLowerCase();
    const tonedQ = q ? convertNumberedPinyinToToneMarks(q) : "";
    return hskVocabBank.filter((v) => {
      if (isHskLevelLocked(v.level, unlockedHskTiers)) return false;
      if (hskVocabLevel !== "ALL" && v.level !== hskVocabLevel) return false;
      if (!q) return true;
      const py = v.pinyin.toLowerCase();
      return (
        v.hanzi.toLowerCase().includes(q) ||
        py.includes(q) ||
        (tonedQ !== q && py.includes(tonedQ)) ||
        v.meaningId.toLowerCase().includes(q) ||
        v.meaningEn.toLowerCase().includes(q)
      );
    });
  }, [hskVocabBank, hskVocabLevel, hskVocabQuery, unlockedHskTiers]);

  const VOCAB_PAGE_SIZE = 18;
  const totalVocabPages = Math.max(1, Math.ceil(filteredExtendedVocab.length / VOCAB_PAGE_SIZE));
  const pagedVocab = filteredExtendedVocab.slice(
    vocabPage * VOCAB_PAGE_SIZE,
    (vocabPage + 1) * VOCAB_PAGE_SIZE
  );
  const totalHskPages = Math.max(1, Math.ceil(filteredHskBank.length / VOCAB_PAGE_SIZE));
  const pagedHskVocab = filteredHskBank.slice(
    hskVocabPage * VOCAB_PAGE_SIZE,
    (hskVocabPage + 1) * VOCAB_PAGE_SIZE
  );

  const filteredHskWords = useMemo(
    () =>
      HSK1_CORE_WORDS.filter(
        (w) => hskCategory === "Semua" || w.category === hskCategory
      ),
    [hskCategory]
  );

  const handleAnswerKana = (choice: string) => {
    const target = kanaQuizPool[kanaQuizIdx % kanaQuizPool.length];
    if (choice === target.romaji) {
      setKanaQuizScore((s) => s + 1);
      onAwardXp(10);
      setKanaQuizFeedback(
        isEn
          ? `Correct! "${kanaScript === "hiragana" ? target.kana : target.katakana}" is read "${target.romaji}" (+10 XP)`
          : `Benar! "${kanaScript === "hiragana" ? target.kana : target.katakana}" dibaca "${target.romaji}" (+10 XP)`
      );
      setKanaQuizIdx((i) => (i + 7) % kanaQuizPool.length);
    } else {
      setKanaQuizFeedback(
        isEn
          ? `Not quite. The correct answer is "${target.romaji}".`
          : `Kurang tepat. Jawaban benar adalah "${target.romaji}".`
      );
    }
  };

  const activeToneGroup = MANDARIN_TONE_GROUPS[toneQuizTarget.groupIdx];
  const activeToneItem = activeToneGroup.tones[toneQuizTarget.toneIdx];

  const handleNextToneQuiz = () => {
    const nextGroup = Math.floor(Math.random() * MANDARIN_TONE_GROUPS.length);
    const nextTone = Math.floor(Math.random() * 4);
    setToneQuizTarget({ groupIdx: nextGroup, toneIdx: nextTone });
    setToneFeedback(null);
    const item = MANDARIN_TONE_GROUPS[nextGroup].tones[nextTone];
    onSpeak(item.hanzi, "HSK");
  };

  const handleGuessTone = (toneNum: 1 | 2 | 3 | 4) => {
    if (toneNum === activeToneItem.tone) {
      onAwardXp(10);
      setToneFeedback(
        isEn
          ? `Spot on! "${activeToneItem.hanzi}" (${activeToneItem.pinyin}) is Tone ${activeToneItem.tone} (+10 XP).`
          : `Tepat! "${activeToneItem.hanzi}" (${activeToneItem.pinyin}) adalah Nada ${activeToneItem.tone} (+10 XP).`
      );
    } else {
      setToneFeedback(
        isEn
          ? `Incorrect — that is Tone ${activeToneItem.tone}: ${activeToneItem.hanzi} (${activeToneItem.pinyin}) = ${activeToneItem.meaning}.`
          : `Salah — itu Nada ${activeToneItem.tone}: ${activeToneItem.hanzi} (${activeToneItem.pinyin}) = ${activeToneItem.meaning}.`
      );
    }
  };

  if (program === "JLPT") {
    const currentKana = kanaQuizPool[kanaQuizIdx % kanaQuizPool.length];
    return (
      <div className="space-y-6">
        {/* Section 1: Kana Chart (104 Gojuon + Dakuten + Yoon) & Speed Drill */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-base">
                  {isEn
                    ? `Interactive Kana Chart (${visibleKana.length} — Tap for Audio)`
                    : `Tabel Kana Interaktif (${visibleKana.length} — Klik untuk Audio)`}
                </h3>
                <p className="text-xs text-zinc-400">
                  {isEn
                    ? "Master 46 Gojuon + 25 Dakuten/Handakuten + 33 Yoon characters (104 total)"
                    : "Kuasai 46 Gojuon dasar + 25 Dakuten/Handakuten + 33 Yoon (total 104 huruf)"}
                </p>
              </div>
              <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800 text-xs">
                <button
                  type="button"
                  onClick={() => setKanaScript("hiragana")}
                  className={`px-3 py-1 rounded-lg font-semibold ${
                    kanaScript === "hiragana" ? `${accentBg} text-zinc-950` : "text-zinc-400"
                  }`}
                >
                  Hiragana
                </button>
                <button
                  type="button"
                  onClick={() => setKanaScript("katakana")}
                  className={`px-3 py-1 rounded-lg font-semibold ${
                    kanaScript === "katakana" ? `${accentBg} text-zinc-950` : "text-zinc-400"
                  }`}
                >
                  Katakana
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { key: "gojuon", label: "Gojuon (46)" },
                  { key: "dakuten", label: "Dakuten & Handakuten (25)" },
                  { key: "yoon", label: "Yoon / Kombinasi (33)" },
                  { key: "all", label: isEn ? "All (104)" : "Semua (104)" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setKanaGroup(tab.key);
                    setKanaQuizIdx(0);
                    setKanaQuizFeedback(null);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono transition ${
                    kanaGroup === tab.key
                      ? `${accentBg} text-zinc-950 font-bold`
                      : "bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
              {visibleKana.map((item) => {
                const glyph = kanaScript === "hiragana" ? item.kana : item.katakana;
                return (
                  <button
                    key={item.romaji + item.kana}
                    type="button"
                    title={item.mnemonic || undefined}
                    onClick={() => onSpeak(item.kana, "JLPT")}
                    className="bg-zinc-950 border border-zinc-800 hover:border-emerald-500/60 rounded-xl py-2 px-1 text-center transition group"
                  >
                    <div className="text-lg font-bold group-hover:text-emerald-400">{glyph}</div>
                    <div className="text-[11px] font-mono text-zinc-400">{item.romaji}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kana Speed Drill */}
          <div className={`bg-zinc-900 border ${accentBorder} rounded-2xl p-5 flex flex-col justify-between space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm flex items-center gap-1.5">
                <Sparkles className={`w-4 h-4 ${accentText}`} /> Kana Speed Drill
              </h3>
              <span className="text-xs font-mono text-emerald-400">
                {isEn ? "Correct:" : "Benar:"} {kanaQuizScore}
              </span>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl py-6 text-center space-y-2">
              <div className="text-5xl font-bold">
                {kanaScript === "hiragana" ? currentKana.kana : currentKana.katakana}
              </div>
              <button
                type="button"
                onClick={() => onSpeak(currentKana.kana, "JLPT")}
                className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800"
              >
                <Volume2 className="w-3.5 h-3.5" /> {isEn ? "Listen" : "Dengar"}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {kanaQuizOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswerKana(opt)}
                  className="py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-500 font-mono text-sm font-semibold transition"
                >
                  {opt}
                </button>
              ))}
            </div>

            {kanaQuizFeedback && (
              <p className="text-xs text-zinc-300 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2">
                {kanaQuizFeedback}
              </p>
            )}
          </div>
        </section>

        {/* Section 2: N5–N3 Kanji Bank (32 Core + 127 Extended) */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base">
                {isEn
                  ? "JLPT Kanji Bank (N5 Core + N5–N3 Extended)"
                  : "Bank Kanji JLPT (N5 Inti + Lanjutan N5–N3)"}
              </h3>
              <p className="text-xs text-zinc-400">
                {isEn
                  ? "Fundamental On'yomi & Kun'yomi kanji — click \"+ SRS\" to add to your daily review deck"
                  : "Kanji fundamental On'yomi & Kun'yomi — klik \"+ SRS\" untuk memasukkan ke deck latihan harian"}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "N5-core", tier: "N5", label: isEn ? "N5 Core (32)" : "N5 Inti (32)" },
                  { id: "N5-ext", tier: "N5", label: isEn ? "N5 Extended (64)" : "N5 Lanjutan (64)" },
                  { id: "N4", tier: "N4", label: "N4 (35)" },
                  { id: "N3", tier: "N3", label: "N3 (28)" },
                ] as const
              ).map((tab) => {
                const locked = isJlptLevelLocked(tab.tier, unlockedJlptTiers);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    disabled={locked}
                    onClick={() => setKanjiLevelTab(tab.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1 transition ${
                      locked
                        ? "bg-zinc-950 border border-zinc-800/60 text-zinc-600 cursor-not-allowed"
                        : kanjiLevelTab === tab.id
                        ? `${accentBg} text-zinc-950 font-bold`
                        : "bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {locked && <Lock className="w-3 h-3" />}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {kanjiLevelTab === "N5-core" ? (
            <>
              <div className="flex flex-wrap gap-1.5">
                {KANJI_CATEGORIES.map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setKanjiCategory(cat.key)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      kanjiCategory === cat.key
                        ? "bg-zinc-200 text-zinc-950 font-semibold"
                        : "bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {isEn ? cat.en : cat.id}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {filteredKanji.map((item) => {
                  const inDeck = existingCharacters.has(item.kanji);
                  return (
                    <div
                      key={item.kanji}
                      className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-start justify-between">
                          <span className="text-3xl font-bold">{item.kanji}</span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onSpeak(item.kanji, "JLPT")}
                              className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300"
                              title={isEn ? "Play audio" : "Putar audio"}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={inDeck}
                              onClick={() =>
                                onImportToSrs({
                                  program: "JLPT",
                                  level: "N5",
                                  character: item.kanji,
                                  reading: `On: ${item.onyomi} | Kun: ${item.kunyomi}`,
                                  meaning: item.meaning,
                                  example: item.example,
                                })
                              }
                              className={`px-2 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 ${
                                inDeck
                                  ? "bg-emerald-950/60 text-emerald-400 border border-emerald-800/50"
                                  : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                              }`}
                            >
                              {inDeck ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                              {inDeck ? (isEn ? "In SRS" : "Di SRS") : "SRS"}
                            </button>
                          </div>
                        </div>
                        <p className="text-sm font-semibold text-zinc-100 mt-2">{item.meaning}</p>
                        <p className="text-[11px] font-mono text-amber-400 mt-1">On: {item.onyomi}</p>
                        <p className="text-[11px] font-mono text-emerald-400">Kun: {item.kunyomi}</p>
                      </div>
                      <p className="text-[11px] text-zinc-400 border-t border-zinc-800/80 pt-2">
                        {item.example}
                      </p>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {filteredExtendedKanji.map((item) => {
                const inDeck = existingCharacters.has(item.kanji);
                const meaning = isEn ? item.meaningEn : item.meaningId;
                return (
                  <div
                    key={item.kanji}
                    className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-3xl font-bold">{item.kanji}</span>
                          <span className="ml-2 text-[10px] font-mono text-zinc-500">
                            {item.strokes} {isEn ? "strokes" : "goresan"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onSpeak(item.kanji, "JLPT")}
                            className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={inDeck}
                            onClick={() =>
                              onImportToSrs({
                                program: "JLPT",
                                level: item.jlpt,
                                character: item.kanji,
                                reading: `On: ${item.onyomi} | Kun: ${item.kunyomi}`,
                                meaning,
                                example: "-",
                              })
                            }
                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 ${
                              inDeck
                                ? "bg-emerald-950/60 text-emerald-400 border border-emerald-800/50"
                                : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                            }`}
                          >
                            {inDeck ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                            {inDeck ? (isEn ? "In SRS" : "Di SRS") : "SRS"}
                          </button>
                        </div>
                      </div>
                      <p className="text-sm font-semibold text-zinc-100 mt-2">{meaning}</p>
                      <p className="text-[11px] font-mono text-amber-400 mt-1">On: {item.onyomi}</p>
                      <p className="text-[11px] font-mono text-emerald-400">Kun: {item.kunyomi}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Section 3: Searchable JLPT Vocabulary Bank (661 Entries, Gated by Unlocked Tier) */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base">
                {isEn
                  ? `JLPT Vocabulary Bank (${filteredExtendedVocab.length} unlocked / ${vocabExtendedBank.length} total)`
                  : `Bank Kosakata JLPT (${filteredExtendedVocab.length} terbuka / ${vocabExtendedBank.length} total)`}
              </h3>
              <p className="text-xs text-zinc-400">
                {isEn
                  ? "Search by Kanji, Hiragana, Romaji, or meaning and send directly to SRS"
                  : "Cari berdasarkan Kanji, Hiragana, Romaji, atau arti lalu kirim langsung ke SRS"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {(["ALL", "N5", "N4", "N3", "N2", "N1"] as const).map((lvl) => {
                const locked = lvl !== "ALL" && isJlptLevelLocked(lvl, unlockedJlptTiers);
                return (
                  <button
                    key={lvl}
                    type="button"
                    disabled={locked}
                    onClick={() => {
                      setVocabLevel(lvl);
                      setVocabPage(0);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1 transition ${
                      locked
                        ? "bg-zinc-950 border border-zinc-800/60 text-zinc-600 cursor-not-allowed"
                        : vocabLevel === lvl
                        ? `${accentBg} text-zinc-950 font-bold`
                        : "bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {locked && <Lock className="w-3 h-3" />}
                    {lvl === "ALL" ? (isEn ? "All" : "Semua") : lvl}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={vocabQuery}
              onChange={(e) => {
                setVocabQuery(e.target.value);
                setVocabPage(0);
              }}
              placeholder={
                isEn ? "Search word, reading, romaji, or meaning..." : "Cari kata, cara baca, romaji, atau arti..."
              }
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-zinc-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {pagedVocab.map((v) => {
              const inDeck = existingCharacters.has(v.word);
              const meaning = isEn ? v.meaningEn : v.meaningId;
              return (
                <div
                  key={`${v.jlpt}-${v.word}-${v.romaji}`}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-zinc-100 truncate">{v.word}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">
                        {v.jlpt}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-emerald-400 truncate">
                      {v.reading} ({v.romaji})
                    </p>
                    <p className="text-xs text-zinc-300 mt-1 line-clamp-2">{meaning}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSpeak(v.reading || v.word, "JLPT")}
                      className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300"
                      title={isEn ? "Play audio" : "Putar audio"}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={inDeck}
                      onClick={() =>
                        onImportToSrs({
                          program: "JLPT",
                          level: v.jlpt,
                          character: v.word,
                          reading: `${v.reading} (${v.romaji})`,
                          meaning,
                          example: "-",
                        })
                      }
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold flex items-center gap-1 ${
                        inDeck
                          ? "bg-emerald-950/60 text-emerald-400 border border-emerald-800/50"
                          : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                      }`}
                    >
                      {inDeck ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      {inDeck ? "SRS" : "+SRS"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {totalVocabPages > 1 && (
            <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-xs font-mono text-zinc-400">
              <button
                type="button"
                disabled={vocabPage === 0}
                onClick={() => setVocabPage((p) => Math.max(0, p - 1))}
                className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 disabled:opacity-40"
              >
                ← {isEn ? "Prev" : "Seb."}
              </button>
              <span>
                {vocabPage + 1} / {totalVocabPages}
              </span>
              <button
                type="button"
                disabled={vocabPage + 1 >= totalVocabPages}
                onClick={() => setVocabPage((p) => Math.min(totalVocabPages - 1, p + 1))}
                className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 disabled:opacity-40"
              >
                {isEn ? "Next" : "Berikut."} →
              </button>
            </div>
          )}
        </section>
      </div>
    );
  }

  // HSK Foundation Mode
  return (
    <div className="space-y-6">
      {/* Section 1: Mandarin 4-Tone Trainer + Tone Quiz */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
          <div>
            <h3 className="font-bold text-base">
              {isEn ? "Mandarin 4-Tone Trainer (Pinyin Tone Matrix)" : "Pelatih 4 Nada Mandarin (Pinyin Tone Matrix)"}
            </h3>
            <p className="text-xs text-zinc-400">
              {isEn
                ? "HSK 1 Week 1 Goal: Distinguish Tone 1 (flat), Tone 2 (rising), Tone 3 (dipping), and Tone 4 (falling)"
                : "Target Minggu 1 HSK 1: Bedakan Nada 1 (datar), Nada 2 (naik), Nada 3 (turun-naik), dan Nada 4 (tegas)"}
            </p>
          </div>

          <div className="space-y-3">
            {MANDARIN_TONE_GROUPS.map((group) => (
              <div key={group.syllable} className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {group.tones.map((t) => (
                  <button
                    key={t.pinyin}
                    type="button"
                    onClick={() => onSpeak(t.hanzi, "HSK")}
                    className="bg-zinc-950 border border-zinc-800 hover:border-amber-500/60 rounded-xl p-3 text-left transition group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold group-hover:text-amber-400">
                        {t.hanzi}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-400">
                        {isEn ? `Tone ${t.tone}` : `Nada ${t.tone}`}
                      </span>
                    </div>
                    <div className="text-sm font-mono text-amber-400 mt-1">{t.pinyin}</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5 line-clamp-1">{t.meaning}</div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Tone Guessing Quiz */}
        <div className={`bg-zinc-900 border ${accentBorder} rounded-2xl p-5 flex flex-col justify-between space-y-4`}>
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm flex items-center gap-1.5">
              <Sparkles className={`w-4 h-4 ${accentText}`} />{" "}
              {isEn ? "Tone Guessing Quiz" : "Kuis Tebak Nada"}
            </h3>
            <button
              type="button"
              onClick={handleNextToneQuiz}
              className="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> {isEn ? "New Prompt" : "Soal Baru"}
            </button>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl py-6 text-center space-y-3">
            <p className="text-xs text-zinc-400">
              {isEn ? "Base syllable:" : "Suku kata dasar:"}{" "}
              <span className="font-mono text-zinc-200">{activeToneGroup.syllable}</span>
            </p>
            <button
              type="button"
              onClick={() => onSpeak(activeToneItem.hanzi, "HSK")}
              className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 ${accentBg} text-zinc-950 hover:opacity-90`}
            >
              <Volume2 className="w-4 h-4" /> {isEn ? "Play Tone Audio" : "Putar Audio Nada"}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {([1, 2, 3, 4] as const).map((toneNum) => (
              <button
                key={toneNum}
                type="button"
                onClick={() => handleGuessTone(toneNum)}
                className="py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/60 font-mono text-xs font-semibold transition"
              >
                {isEn ? `Tone ${toneNum}` : `Nada ${toneNum}`}
              </button>
            ))}
          </div>

          {toneFeedback && (
            <p className="text-xs text-zinc-300 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2">
              {toneFeedback}
            </p>
          )}
        </div>
      </section>

      {/* Section 2: HSK 1 Core Vocabulary */}
      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base">
              {isEn
                ? `HSK 1 Standard Core Vocabulary (${filteredHskWords.length} Words)`
                : `Kosakata Inti Standar HSK 1 (${filteredHskWords.length} Kata)`}
            </h3>
            <p className="text-xs text-zinc-400">
              {isEn
                ? "Essential HSK 1 words with toned Pinyin & example sentences — click \"+ SRS\" to save to deck"
                : "Kosakata esensial HSK 1 lengkap dengan Pinyin bernada & contoh kalimat — klik \"+ SRS\" untuk simpan ke deck"}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {HSK_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setHskCategory(cat.key)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                  hskCategory === cat.key
                    ? `${accentBg} text-zinc-950 font-semibold`
                    : "bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {isEn ? cat.en : cat.id}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {filteredHskWords.map((item) => {
            const inDeck = existingCharacters.has(item.hanzi);
            return (
              <div
                key={item.hanzi}
                className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-2xl font-bold">{item.hanzi}</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onSpeak(item.example, "HSK")}
                        className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300"
                        title={isEn ? "Play example sentence" : "Putar contoh kalimat"}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={inDeck}
                        onClick={() =>
                          onImportToSrs({
                            program: "HSK",
                            level: "HSK1",
                            character: item.hanzi,
                            reading: item.pinyin,
                            meaning: item.meaning,
                            example: `${item.example} (${item.exampleMeaning})`,
                          })
                        }
                        className={`px-2 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 ${
                          inDeck
                            ? "bg-amber-950/60 text-amber-400 border border-amber-800/50"
                            : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                        }`}
                      >
                        {inDeck ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        {inDeck ? (isEn ? "In SRS" : "Di SRS") : "SRS"}
                      </button>
                    </div>
                  </div>
                  <p className="text-xs font-mono text-amber-400 mt-1">{item.pinyin}</p>
                  <p className="text-sm font-semibold text-zinc-100 mt-0.5">{item.meaning}</p>
                </div>
                <div className="text-[11px] text-zinc-400 border-t border-zinc-800/80 pt-2 space-y-0.5">
                  <p className="text-zinc-200">{item.example}</p>
                  <p className="font-mono">{item.examplePinyin}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Searchable HSK 1-6 Vocabulary Bank (120 Words, Gated by Tier) */}
      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base">
              {isEn
                ? `HSK 1–6 Vocabulary Bank (${filteredHskBank.length} unlocked / ${hskVocabBank.length} total)`
                : `Bank Kosakata HSK 1–6 (${filteredHskBank.length} terbuka / ${hskVocabBank.length} total)`}
            </h3>
            <p className="text-xs text-zinc-400">
              {isEn
                ? "Filter by HSK level, search Hanzi/Pinyin/meaning, and send straight to SRS"
                : "Filter per level HSK, cari Hanzi/Pinyin/arti, lalu kirim langsung ke SRS"}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(["ALL", "HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"] as const).map((lvl) => {
              const locked = lvl !== "ALL" && isHskLevelLocked(lvl, unlockedHskTiers);
              return (
                <button
                  key={lvl}
                  type="button"
                  disabled={locked}
                  onClick={() => {
                    setHskVocabLevel(lvl);
                    setHskVocabPage(0);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1 transition ${
                    locked
                      ? "bg-zinc-950 border border-zinc-800/60 text-zinc-600 cursor-not-allowed"
                      : hskVocabLevel === lvl
                      ? `${accentBg} text-zinc-950 font-bold`
                      : "bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {locked && <Lock className="w-3 h-3" />}
                  {lvl === "ALL" ? (isEn ? "All" : "Semua") : lvl}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={hskVocabQuery}
            onChange={(e) => {
              setHskVocabQuery(e.target.value);
              setHskVocabPage(0);
            }}
            placeholder={
              isEn ? "Search Hanzi, Pinyin, or meaning..." : "Cari Hanzi, Pinyin, atau arti..."
            }
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-zinc-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {pagedHskVocab.map((v) => {
            const inDeck = existingCharacters.has(v.hanzi);
            const meaning = isEn ? v.meaningEn : v.meaningId;
            return (
              <div
                key={`${v.level}-${v.hanzi}`}
                className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-zinc-100 truncate">{v.hanzi}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">
                      {v.level}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-amber-400 truncate">{v.pinyin}</p>
                  <p className="text-xs text-zinc-300 mt-1 line-clamp-2">{meaning}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSpeak(v.hanzi, "HSK")}
                    className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300"
                    title={isEn ? "Play audio" : "Putar audio"}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={inDeck}
                    onClick={() =>
                      onImportToSrs({
                        program: "HSK",
                        level: v.level,
                        character: v.hanzi,
                        reading: v.pinyin,
                        meaning,
                        example: "-",
                      })
                    }
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold flex items-center gap-1 ${
                      inDeck
                        ? "bg-amber-950/60 text-amber-400 border border-amber-800/50"
                        : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                    }`}
                  >
                    {inDeck ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                    {inDeck ? "SRS" : "+SRS"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {totalHskPages > 1 && (
          <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-xs font-mono text-zinc-400">
            <button
              type="button"
              disabled={hskVocabPage === 0}
              onClick={() => setHskVocabPage((p) => Math.max(0, p - 1))}
              className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 disabled:opacity-40"
            >
              ← {isEn ? "Prev" : "Seb."}
            </button>
            <span>
              {hskVocabPage + 1} / {totalHskPages}
            </span>
            <button
              type="button"
              disabled={hskVocabPage + 1 >= totalHskPages}
              onClick={() => setHskVocabPage((p) => Math.min(totalHskPages - 1, p + 1))}
              className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 disabled:opacity-40"
            >
              {isEn ? "Next" : "Berikut."} →
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
