import { useState, useMemo, useEffect } from "react";
import { Volume2, Plus, Check, Sparkles, Lock, Search, RotateCcw, PenTool } from "lucide-react";
import { ProgramType } from "../../data/curriculumData";
import ProsodyDisplay from "../ProsodyDisplay";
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
  onPracticeCalligraphy?: (char: string) => void;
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
  onPracticeCalligraphy,
}: FoundationModuleProps) {
  const { lang } = useI18n();
  const isEn = lang === "en";

  const [extendedKanaList, setExtendedKanaList] = useState<ExtendedKanaItem[]>([]);
  const [extendedKanjiList, setExtendedKanjiList] = useState<ExtendedKanjiItem[]>([]);
  const [vocabExtendedBank, setVocabExtendedBank] = useState<VocabBankItem[]>([]);
  const [hskVocabBank, setHskVocabBank] = useState<HskVocabBankItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      import("../../data/extendedKanaData"),
      import("../../data/supplementalJlptData"),
    ])
      .then(([ext, supp]) => {
        if (cancelled) return;
        setExtendedKanaList(ext.EXTENDED_KANA_LIST);
        const mappedSuppKanji: ExtendedKanjiItem[] = supp.SUPPLEMENTAL_JLPT_KANJI.map((k) => ({
          kanji: k.kanji,
          onyomi: k.onyomi,
          kunyomi: k.kunyomi,
          meaningId: k.meaningId,
          meaningEn: k.meaningEn,
          strokes: k.strokes,
          jlpt: k.jlpt === "N2" || k.jlpt === "N1" ? "N3" : "N3",
          category: "N2/N1",
          example: `${k.kanji} (${k.onyomi !== "-" ? k.onyomi : k.kunyomi})`,
        }));
        const seenKanji = new Set(ext.EXTENDED_KANJI_LIST.map((k) => k.kanji));
        setExtendedKanjiList([
          ...ext.EXTENDED_KANJI_LIST,
          ...mappedSuppKanji.filter((k) => !seenKanji.has(k.kanji)),
        ]);
        const seenVocab = new Set(ext.VOCAB_EXTENDED_BANK.map((v) => v.word));
        setVocabExtendedBank([
          ...ext.VOCAB_EXTENDED_BANK,
          ...supp.SUPPLEMENTAL_JLPT_VOCAB.filter((v) => !seenVocab.has(v.word)),
        ]);
      })
      .catch(() => {});
    Promise.all([
      import("../../data/hskExtendedData"),
      import("../../data/supplementalHskData"),
    ])
      .then(([ext, supp]) => {
        if (cancelled) return;
        const seen = new Set(ext.HSK_VOCAB_BANK.map((v) => v.hanzi));
        setHskVocabBank([
          ...ext.HSK_VOCAB_BANK,
          ...supp.SUPPLEMENTAL_HSK_VOCAB.filter((v) => !seen.has(v.hanzi)),
        ]);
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
  const [selectedJlptWordKey, setSelectedJlptWordKey] = useState<string | null>(null);
  const [kanaQuizIdx, setKanaQuizIdx] = useState<number>(0);
  const [kanaQuizFeedback, setKanaQuizFeedback] = useState<string | null>(null);
  const [kanaQuizScore, setKanaQuizScore] = useState<number>(0);

  // HSK States
  const [hskCategory, setHskCategory] = useState<string>("Semua");
  const [hskVocabLevel, setHskVocabLevel] = useState<string>("HSK1");
  const [hskVocabQuery, setHskVocabQuery] = useState<string>("");
  const [hskVocabPage, setHskVocabPage] = useState<number>(0);
  const [selectedHskWordKey, setSelectedHskWordKey] = useState<string | null>(null);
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
          <div className="lg:col-span-2 bg-panel border b-hairline rounded-md p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-base">
                  {isEn
                    ? `Interactive Kana Chart (${visibleKana.length} — Tap for Audio)`
                    : `Tabel Kana Interaktif (${visibleKana.length} — Klik untuk Audio)`}
                </h3>
                <p className="text-xs ink-2">
                  {isEn
                    ? "Master 46 Gojuon + 25 Dakuten/Handakuten + 33 Yoon characters (104 total)"
                    : "Kuasai 46 Gojuon dasar + 25 Dakuten/Handakuten + 33 Yoon (total 104 huruf)"}
                </p>
              </div>
              <div className="flex bg-canvas p-1 rounded-xl border b-hairline text-xs">
                <button
                  type="button"
                  onClick={() => setKanaScript("hiragana")}
                  className={`px-3 py-1 rounded-lg font-semibold ${
                    kanaScript === "hiragana" ? `${accentBg} text-[#0C0D10]` : "ink-2"
                  }`}
                >
                  Hiragana
                </button>
                <button
                  type="button"
                  onClick={() => setKanaScript("katakana")}
                  className={`px-3 py-1 rounded-lg font-semibold ${
                    kanaScript === "katakana" ? `${accentBg} text-[#0C0D10]` : "ink-2"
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
                      ? `${accentBg} text-[#0C0D10] font-bold`
                      : "bg-canvas border b-hairline ink-2 hover:ink"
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
                    className="bg-canvas border b-hairline hover:border-emerald-500/60 rounded-xl py-2 px-1 text-center transition group"
                  >
                    <div className="text-lg font-bold group-hover:text-emerald-400">{glyph}</div>
                    <div className="text-[11px] font-mono ink-2">{item.romaji}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kana Speed Drill */}
          <div className={`bg-panel border ${accentBorder} rounded-md p-5 flex flex-col justify-between space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm flex items-center gap-1.5">
                <Sparkles className={`w-4 h-4 ${accentText}`} /> Kana Speed Drill
              </h3>
              <span className="text-xs font-mono text-emerald-400">
                {isEn ? "Correct:" : "Benar:"} {kanaQuizScore}
              </span>
            </div>

            <div className="bg-canvas border b-hairline rounded-md py-6 text-center space-y-2">
              <div className="text-5xl font-bold">
                {kanaScript === "hiragana" ? currentKana.kana : currentKana.katakana}
              </div>
              <button
                type="button"
                onClick={() => onSpeak(currentKana.kana, "JLPT")}
                className="inline-flex items-center gap-1.5 text-xs ink-2 hover:ink px-2.5 py-1 rounded-lg bg-panel border b-hairline"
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
                  className="py-2.5 rounded-xl bg-canvas border b-hairline hover:b-strong font-mono text-sm font-semibold transition"
                >
                  {opt}
                </button>
              ))}
            </div>

            {kanaQuizFeedback && (
              <p className="text-xs ink-2 bg-canvas border b-hairline rounded-xl px-3 py-2">
                {kanaQuizFeedback}
              </p>
            )}
          </div>
        </section>

        {/* Section 2: N5–N3 Kanji Bank (32 Core + 127 Extended) */}
        <section className="bg-panel border b-hairline rounded-md p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base">
                {isEn
                  ? "JLPT Kanji Bank (N5 Core + N5–N3 Extended)"
                  : "Bank Kanji JLPT (N5 Inti + Lanjutan N5–N3)"}
              </h3>
              <p className="text-xs ink-2">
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
                        ? "bg-canvas border b-hairline ink-3 cursor-not-allowed"
                        : kanjiLevelTab === tab.id
                        ? `${accentBg} text-[#0C0D10] font-bold`
                        : "bg-canvas border b-hairline ink-2 hover:ink"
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
                        ? "btn-solid font-semibold"
                        : "bg-canvas border b-hairline ink-2 hover:ink"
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
                      className="bg-canvas border b-hairline rounded-xl p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-start justify-between">
                          <span className="text-3xl font-bold">{item.kanji}</span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onSpeak(item.kanji, "JLPT")}
                              className="p-1.5 rounded-lg bg-panel hover-surface ink-2"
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
                                  : "bg-surface hover-surface ink"
                              }`}
                            >
                              {inDeck ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                              {inDeck ? (isEn ? "In SRS" : "Di SRS") : "SRS"}
                            </button>
                          </div>
                        </div>
                        <p className="text-sm font-semibold ink mt-2">{item.meaning}</p>
                        <p className="text-[11px] font-mono text-amber-400 mt-1">On: {item.onyomi}</p>
                        <p className="text-[11px] font-mono text-emerald-400">Kun: {item.kunyomi}</p>
                      </div>
                      <p className="text-[11px] ink-2 border-t b-hairline pt-2">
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
                    className="bg-canvas border b-hairline rounded-xl p-4 flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-3xl font-bold">{item.kanji}</span>
                          <span className="ml-2 text-[10px] font-mono ink-3">
                            {item.strokes} {isEn ? "strokes" : "goresan"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onSpeak(item.kanji, "JLPT")}
                            className="p-1.5 rounded-lg bg-panel hover-surface ink-2"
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
                                : "bg-surface hover-surface ink"
                            }`}
                          >
                            {inDeck ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                            {inDeck ? (isEn ? "In SRS" : "Di SRS") : "SRS"}
                          </button>
                        </div>
                      </div>
                      <p className="text-sm font-semibold ink mt-2">{meaning}</p>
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
        <section className="bg-panel border b-hairline rounded-md p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base">
                {isEn
                  ? `JLPT Vocabulary Bank (${filteredExtendedVocab.length} unlocked / ${vocabExtendedBank.length} total)`
                  : `Bank Kosakata JLPT (${filteredExtendedVocab.length} terbuka / ${vocabExtendedBank.length} total)`}
              </h3>
              <p className="text-xs ink-2">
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
                        ? "bg-canvas border b-hairline ink-3 cursor-not-allowed"
                        : vocabLevel === lvl
                        ? `${accentBg} text-[#0C0D10] font-bold`
                        : "bg-canvas border b-hairline ink-2 hover:ink"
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
            <Search className="w-4 h-4 ink-3 absolute left-3 top-2.5" />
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
              className="w-full bg-canvas border b-hairline rounded-xl pl-9 pr-3 py-2 text-xs ink focus:outline-none focus:b-strong"
            />
          </div>

          {(() => {
            const inspectedJlpt =
              pagedVocab.find((v) => `${v.jlpt}-${v.word}-${v.romaji}` === selectedJlptWordKey) ??
              pagedVocab[0] ??
              null;
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                <div className="lg:col-span-8 border b-hairline rounded bg-canvas/40 overflow-hidden">
                  <div className="grid grid-cols-12 px-3 py-2 border-b b-hairline bg-surface font-mono text-[10px] uppercase tracking-wider ink-3">
                    <span className="col-span-4">{isEn ? "Word" : "Kosakata"}</span>
                    <span className="col-span-3">{isEn ? "Reading" : "Bacaan"}</span>
                    <span className="col-span-3">{isEn ? "Meaning" : "Arti"}</span>
                    <span className="col-span-2 text-right">{isEn ? "Level / SRS" : "Level / SRS"}</span>
                  </div>
                  <div className="divide-y divide-[var(--border)]">
                    {pagedVocab.map((v) => {
                      const rowKey = `${v.jlpt}-${v.word}-${v.romaji}`;
                      const isSelected =
                        inspectedJlpt &&
                        `${inspectedJlpt.jlpt}-${inspectedJlpt.word}-${inspectedJlpt.romaji}` === rowKey;
                      const inDeck = existingCharacters.has(v.word);
                      const meaning = isEn ? v.meaningEn : v.meaningId;
                      return (
                        <div
                          key={rowKey}
                          onClick={() => setSelectedJlptWordKey(rowKey)}
                          className={`grid grid-cols-12 items-center gap-2 px-3 py-2.5 cursor-pointer text-xs transition ${
                            isSelected ? "bg-surface ink" : "bg-panel hover-surface"
                          }`}
                        >
                          <div className="col-span-4 font-serif font-semibold text-sm truncate ink">
                            {v.word}
                          </div>
                          <div className="col-span-3 font-mono text-[11px] c-jp truncate">
                            {v.reading}
                          </div>
                          <div className="col-span-3 ink-2 truncate">{meaning}</div>
                          <div className="col-span-2 flex items-center justify-end gap-1.5">
                            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border b-hairline bg-canvas ink-2">
                              {v.jlpt}
                            </span>
                            {inDeck && <Check className="w-3.5 h-3.5 c-zh shrink-0" />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Master-Detail Inspector */}
                <aside className="lg:col-span-4 border b-hairline rounded bg-panel p-4 space-y-3 lg:sticky lg:top-4 select-text">
                  {inspectedJlpt ? (
                    (() => {
                      const inDeck = existingCharacters.has(inspectedJlpt.word);
                      const meaning = isEn ? inspectedJlpt.meaningEn : inspectedJlpt.meaningId;
                      return (
                        <>
                          <div className="flex items-start justify-between gap-2 pb-3 border-b b-hairline">
                            <div>
                              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border b-hairline bg-surface ink-2">
                                {inspectedJlpt.jlpt}
                              </span>
                              <div className="font-serif text-3xl font-medium ink mt-1.5">
                                {inspectedJlpt.word}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onSpeak(inspectedJlpt.reading || inspectedJlpt.word, "JLPT")}
                              className="p-2 rounded border b-hairline bg-surface hover-surface ink-2 hover:ink"
                              title={isEn ? "Play audio" : "Putar audio"}
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-wider ink-3 mb-1">
                              {isEn ? "Prosody & Reading" : "Prosodi & Bacaan"}
                            </div>
                            <ProsodyDisplay
                              program="JLPT"
                              character={inspectedJlpt.word}
                              reading={`${inspectedJlpt.reading} (${inspectedJlpt.romaji})`}
                            />
                          </div>

                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-wider ink-3 mb-0.5">
                              {isEn ? "Meaning" : "Arti"}
                            </div>
                            <p className="text-sm font-medium ink">{meaning}</p>
                          </div>

                          <div className="pt-2 border-t b-hairline flex flex-wrap gap-2">
                            <button
                              type="button"
                              disabled={inDeck}
                              onClick={() =>
                                onImportToSrs({
                                  program: "JLPT",
                                  level: inspectedJlpt.jlpt,
                                  character: inspectedJlpt.word,
                                  reading: `${inspectedJlpt.reading} (${inspectedJlpt.romaji})`,
                                  meaning,
                                  example: "-",
                                })
                              }
                              className={`flex-1 py-2 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                                inDeck
                                  ? "border b-hairline bg-surface c-zh"
                                  : "btn-solid"
                              }`}
                            >
                              {inDeck ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                              {inDeck ? (isEn ? "In SRS" : "Sudah di SRS") : "+SRS"}
                            </button>
                            {onPracticeCalligraphy && (
                              <button
                                type="button"
                                onClick={() => onPracticeCalligraphy(inspectedJlpt.word)}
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
                    <p className="text-xs ink-3 text-center py-6">
                      {isEn ? "No matching entries" : "Tidak ada entri cocok"}
                    </p>
                  )}
                </aside>
              </div>
            );
          })()}

          {totalVocabPages > 1 && (
            <div className="flex items-center justify-between pt-2 border-t b-hairline text-xs font-mono ink-2">
              <button
                type="button"
                disabled={vocabPage === 0}
                onClick={() => setVocabPage((p) => Math.max(0, p - 1))}
                className="px-3 py-1.5 rounded-lg bg-canvas border b-hairline disabled:opacity-40"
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
                className="px-3 py-1.5 rounded-lg bg-canvas border b-hairline disabled:opacity-40"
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
        <div className="lg:col-span-2 bg-panel border b-hairline rounded-md p-5 space-y-4">
          <div>
            <h3 className="font-bold text-base">
              {isEn ? "Mandarin 4-Tone Trainer (Pinyin Tone Matrix)" : "Pelatih 4 Nada Mandarin (Pinyin Tone Matrix)"}
            </h3>
            <p className="text-xs ink-2">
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
                    className="bg-canvas border b-hairline hover:border-amber-500/60 rounded-xl p-3 text-left transition group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold group-hover:text-amber-400">
                        {t.hanzi}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-panel ink-2">
                        {isEn ? `Tone ${t.tone}` : `Nada ${t.tone}`}
                      </span>
                    </div>
                    <div className="text-sm font-mono text-amber-400 mt-1">{t.pinyin}</div>
                    <div className="text-[11px] ink-2 mt-0.5 line-clamp-1">{t.meaning}</div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Tone Guessing Quiz */}
        <div className={`bg-panel border ${accentBorder} rounded-md p-5 flex flex-col justify-between space-y-4`}>
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm flex items-center gap-1.5">
              <Sparkles className={`w-4 h-4 ${accentText}`} />{" "}
              {isEn ? "Tone Guessing Quiz" : "Kuis Tebak Nada"}
            </h3>
            <button
              type="button"
              onClick={handleNextToneQuiz}
              className="text-xs px-2.5 py-1 rounded-lg bg-surface hover-surface ink flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> {isEn ? "New Prompt" : "Soal Baru"}
            </button>
          </div>

          <div className="bg-canvas border b-hairline rounded-md py-6 text-center space-y-3">
            <p className="text-xs ink-2">
              {isEn ? "Base syllable:" : "Suku kata dasar:"}{" "}
              <span className="font-mono ink">{activeToneGroup.syllable}</span>
            </p>
            <button
              type="button"
              onClick={() => onSpeak(activeToneItem.hanzi, "HSK")}
              className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 ${accentBg} text-[#0C0D10] hover:opacity-90`}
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
                className="py-2.5 rounded-xl bg-canvas border b-hairline hover:border-amber-500/60 font-mono text-xs font-semibold transition"
              >
                {isEn ? `Tone ${toneNum}` : `Nada ${toneNum}`}
              </button>
            ))}
          </div>

          {toneFeedback && (
            <p className="text-xs ink-2 bg-canvas border b-hairline rounded-xl px-3 py-2">
              {toneFeedback}
            </p>
          )}
        </div>
      </section>

      {/* Section 2: HSK 1 Core Vocabulary */}
      <section className="bg-panel border b-hairline rounded-md p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base">
              {isEn
                ? `HSK 1 Standard Core Vocabulary (${filteredHskWords.length} Words)`
                : `Kosakata Inti Standar HSK 1 (${filteredHskWords.length} Kata)`}
            </h3>
            <p className="text-xs ink-2">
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
                    ? `${accentBg} text-[#0C0D10] font-semibold`
                    : "bg-canvas border b-hairline ink-2 hover:ink"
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
                className="bg-canvas border b-hairline rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-2xl font-bold">{item.hanzi}</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onSpeak(item.example, "HSK")}
                        className="p-1.5 rounded-lg bg-panel hover-surface ink-2"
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
                            : "bg-surface hover-surface ink"
                        }`}
                      >
                        {inDeck ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        {inDeck ? (isEn ? "In SRS" : "Di SRS") : "SRS"}
                      </button>
                    </div>
                  </div>
                  <p className="text-xs font-mono text-amber-400 mt-1">{item.pinyin}</p>
                  <p className="text-sm font-semibold ink mt-0.5">{item.meaning}</p>
                </div>
                <div className="text-[11px] ink-2 border-t b-hairline pt-2 space-y-0.5">
                  <p className="ink">{item.example}</p>
                  <p className="font-mono">{item.examplePinyin}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Searchable HSK 1-6 Vocabulary Bank (120 Words, Gated by Tier) */}
      <section className="bg-panel border b-hairline rounded-md p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base">
              {isEn
                ? `HSK 1–6 Vocabulary Bank (${filteredHskBank.length} unlocked / ${hskVocabBank.length} total)`
                : `Bank Kosakata HSK 1–6 (${filteredHskBank.length} terbuka / ${hskVocabBank.length} total)`}
            </h3>
            <p className="text-xs ink-2">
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
                      ? "bg-canvas border b-hairline ink-3 cursor-not-allowed"
                      : hskVocabLevel === lvl
                      ? `${accentBg} text-[#0C0D10] font-bold`
                      : "bg-canvas border b-hairline ink-2 hover:ink"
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
          <Search className="w-4 h-4 ink-3 absolute left-3 top-2.5" />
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
            className="w-full bg-canvas border b-hairline rounded-xl pl-9 pr-3 py-2 text-xs ink focus:outline-none focus:b-strong"
          />
        </div>

        {(() => {
          const inspectedHsk =
            pagedHskVocab.find((v) => `${v.level}-${v.hanzi}` === selectedHskWordKey) ??
            pagedHskVocab[0] ??
            null;
          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-8 border b-hairline rounded bg-canvas/40 overflow-hidden">
                <div className="grid grid-cols-12 px-3 py-2 border-b b-hairline bg-surface font-mono text-[10px] uppercase tracking-wider ink-3">
                  <span className="col-span-3">{isEn ? "Hanzi" : "Hanzi"}</span>
                  <span className="col-span-3">Pinyin</span>
                  <span className="col-span-4">{isEn ? "Meaning" : "Arti"}</span>
                  <span className="col-span-2 text-right">{isEn ? "Level / SRS" : "Level / SRS"}</span>
                </div>
                <div className="divide-y divide-[var(--border)]">
                  {pagedHskVocab.map((v) => {
                    const rowKey = `${v.level}-${v.hanzi}`;
                    const isSelected =
                      inspectedHsk && `${inspectedHsk.level}-${inspectedHsk.hanzi}` === rowKey;
                    const inDeck = existingCharacters.has(v.hanzi);
                    const meaning = isEn ? v.meaningEn : v.meaningId;
                    return (
                      <div
                        key={rowKey}
                        onClick={() => setSelectedHskWordKey(rowKey)}
                        className={`grid grid-cols-12 items-center gap-2 px-3 py-2.5 cursor-pointer text-xs transition ${
                          isSelected ? "bg-surface ink" : "bg-panel hover-surface"
                        }`}
                      >
                        <div className="col-span-3 font-serif font-semibold text-sm truncate ink">
                          {v.hanzi}
                        </div>
                        <div className="col-span-3 font-mono text-[11px] c-zh truncate">
                          {v.pinyin}
                        </div>
                        <div className="col-span-4 ink-2 truncate">{meaning}</div>
                        <div className="col-span-2 flex items-center justify-end gap-1.5">
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border b-hairline bg-canvas ink-2">
                            {v.level}
                          </span>
                          {inDeck && <Check className="w-3.5 h-3.5 c-zh shrink-0" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <aside className="lg:col-span-4 border b-hairline rounded bg-panel p-4 space-y-3 lg:sticky lg:top-4 select-text">
                {inspectedHsk ? (
                  (() => {
                    const inDeck = existingCharacters.has(inspectedHsk.hanzi);
                    const meaning = isEn ? inspectedHsk.meaningEn : inspectedHsk.meaningId;
                    return (
                      <>
                        <div className="flex items-start justify-between gap-2 pb-3 border-b b-hairline">
                          <div>
                            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border b-hairline bg-surface ink-2">
                              {inspectedHsk.level}
                            </span>
                            <div className="font-serif text-3xl font-medium ink mt-1.5">
                              {inspectedHsk.hanzi}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSpeak(inspectedHsk.hanzi, "HSK")}
                            className="p-2 rounded border b-hairline bg-surface hover-surface ink-2 hover:ink"
                            title={isEn ? "Play audio" : "Putar audio"}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-wider ink-3 mb-1">
                            {isEn ? "Tones & Pinyin" : "Nada & Pinyin"}
                          </div>
                          <ProsodyDisplay
                            program="HSK"
                            character={inspectedHsk.hanzi}
                            reading={inspectedHsk.pinyin}
                          />
                        </div>

                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-wider ink-3 mb-0.5">
                            {isEn ? "Meaning" : "Arti"}
                          </div>
                          <p className="text-sm font-medium ink">{meaning}</p>
                        </div>

                        <div className="pt-2 border-t b-hairline flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={inDeck}
                            onClick={() =>
                              onImportToSrs({
                                program: "HSK",
                                level: inspectedHsk.level,
                                character: inspectedHsk.hanzi,
                                reading: inspectedHsk.pinyin,
                                meaning,
                                example: "-",
                              })
                            }
                            className={`flex-1 py-2 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                              inDeck ? "border b-hairline bg-surface c-zh" : "btn-solid"
                            }`}
                          >
                            {inDeck ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                            {inDeck ? (isEn ? "In SRS" : "Sudah di SRS") : "+SRS"}
                          </button>
                          {onPracticeCalligraphy && (
                            <button
                              type="button"
                              onClick={() => onPracticeCalligraphy(inspectedHsk.hanzi)}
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
                  <p className="text-xs ink-3 text-center py-6">
                    {isEn ? "No matching entries" : "Tidak ada entri cocok"}
                  </p>
                )}
              </aside>
            </div>
          );
        })()}

        {totalHskPages > 1 && (
          <div className="flex items-center justify-between pt-2 border-t b-hairline text-xs font-mono ink-2">
            <button
              type="button"
              disabled={hskVocabPage === 0}
              onClick={() => setHskVocabPage((p) => Math.max(0, p - 1))}
              className="px-3 py-1.5 rounded-lg bg-canvas border b-hairline disabled:opacity-40"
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
              className="px-3 py-1.5 rounded-lg bg-canvas border b-hairline disabled:opacity-40"
            >
              {isEn ? "Next" : "Berikut."} →
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
