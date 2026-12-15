import { useState, useMemo } from "react";
import { Volume2, Plus, Check, Sparkles, RotateCcw } from "lucide-react";
import { ProgramType } from "../../data/curriculumData";
import {
  HSK1_CORE_WORDS,
  JLPT_N5_KANJI_CORE,
  KANA_CHART,
  MANDARIN_TONE_GROUPS,
} from "../../data/authenticModules";

interface FoundationModuleProps {
  program: ProgramType;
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

export default function FoundationModule({
  program,
  accentBg,
  accentBorder,
  accentText,
  existingCharacters,
  onSpeak,
  onImportToSrs,
  onAwardXp,
}: FoundationModuleProps) {
  // JLPT States
  const [kanaScript, setKanaScript] = useState<"hiragana" | "katakana">("hiragana");
  const [kanjiCategory, setKanjiCategory] = useState<string>("Semua");
  const [kanaQuizIdx, setKanaQuizIdx] = useState<number>(0);
  const [kanaQuizFeedback, setKanaQuizFeedback] = useState<string | null>(null);
  const [kanaQuizScore, setKanaQuizScore] = useState<number>(0);

  // HSK States
  const [hskCategory, setHskCategory] = useState<string>("Semua");
  const [toneQuizTarget, setToneQuizTarget] = useState<{
    groupIdx: number;
    toneIdx: number;
  }>({ groupIdx: 0, toneIdx: 0 });
  const [toneFeedback, setToneFeedback] = useState<string | null>(null);

  const kanaQuizOptions = useMemo(() => {
    const target = KANA_CHART[kanaQuizIdx % KANA_CHART.length];
    const distractors = KANA_CHART.filter((k) => k.romaji !== target.romaji)
      .slice(0, 12)
      .sort((a, b) => a.romaji.localeCompare(b.romaji))
      .slice(0, 3)
      .map((d) => d.romaji);
    return [target.romaji, ...distractors].sort();
  }, [kanaQuizIdx]);

  const filteredKanji = useMemo(
    () =>
      JLPT_N5_KANJI_CORE.filter(
        (k) => kanjiCategory === "Semua" || k.category === kanjiCategory
      ),
    [kanjiCategory]
  );

  const filteredHskWords = useMemo(
    () =>
      HSK1_CORE_WORDS.filter(
        (w) => hskCategory === "Semua" || w.category === hskCategory
      ),
    [hskCategory]
  );

  const handleAnswerKana = (choice: string) => {
    const target = KANA_CHART[kanaQuizIdx % KANA_CHART.length];
    if (choice === target.romaji) {
      setKanaQuizScore((s) => s + 1);
      onAwardXp(10);
      setKanaQuizFeedback(`Benar! "${kanaScript === "hiragana" ? target.kana : target.katakana}" dibaca "${target.romaji}" (+10 XP)`);
      setKanaQuizIdx((i) => (i + 7) % KANA_CHART.length);
    } else {
      setKanaQuizFeedback(`Kurang tepat. Jawaban benar adalah "${target.romaji}".`);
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
        `Tepat! "${activeToneItem.hanzi}" (${activeToneItem.pinyin}) adalah Nada ${activeToneItem.tone} (+10 XP).`
      );
    } else {
      setToneFeedback(
        `Salah — itu Nada ${activeToneItem.tone}: ${activeToneItem.hanzi} (${activeToneItem.pinyin}) = ${activeToneItem.meaning}.`
      );
    }
  };

  if (program === "JLPT") {
    const currentKana = KANA_CHART[kanaQuizIdx % KANA_CHART.length];
    return (
      <div className="space-y-6">
        {/* Section 1: Kana Chart & Speed Drill */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-base">Tabel Gojuon Interaktif (Klik untuk Audio)</h3>
                <p className="text-xs text-zinc-400">
                  Target Hari 1–3 JLPT N5: Kuasai 46 Hiragana &amp; Katakana dasar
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

            <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
              {KANA_CHART.map((item) => {
                const glyph = kanaScript === "hiragana" ? item.kana : item.katakana;
                return (
                  <button
                    key={item.romaji + item.kana}
                    type="button"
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
              <span className="text-xs font-mono text-emerald-400">Benar: {kanaQuizScore}</span>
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
                <Volume2 className="w-3.5 h-3.5" /> Dengar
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

        {/* Section 2: N5 Core Kanji Bank */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base">Bank Kanji Inti JLPT N5 ({filteredKanji.length} Karakter)</h3>
              <p className="text-xs text-zinc-400">
                Kanji fundamental On&apos;yomi &amp; Kun&apos;yomi — klik &ldquo;+ SRS&rdquo; untuk memasukkan ke deck latihan harian
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Semua", "Angka", "Waktu & Alam", "Orang & Tempat", "Kata Kerja & Sifat"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setKanjiCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                    kanjiCategory === cat
                      ? `${accentBg} text-zinc-950 font-semibold`
                      : "bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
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
                          title="Putar audio"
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
                          {inDeck ? "Di SRS" : "SRS"}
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
            <h3 className="font-bold text-base">Pelatih 4 Nada Mandarin (Pinyin Tone Matrix)</h3>
            <p className="text-xs text-zinc-400">
              Target Minggu 1 HSK 1: Bedakan Nada 1 (datar), Nada 2 (naik), Nada 3 (turun-naik), dan Nada 4 (tegas)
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
                        Nada {t.tone}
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
              <Sparkles className={`w-4 h-4 ${accentText}`} /> Kuis Tebak Nada
            </h3>
            <button
              type="button"
              onClick={handleNextToneQuiz}
              className="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Soal Baru
            </button>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl py-6 text-center space-y-3">
            <p className="text-xs text-zinc-400">Suku kata dasar: <span className="font-mono text-zinc-200">{activeToneGroup.syllable}</span></p>
            <button
              type="button"
              onClick={() => onSpeak(activeToneItem.hanzi, "HSK")}
              className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 ${accentBg} text-zinc-950 hover:opacity-90`}
            >
              <Volume2 className="w-4 h-4" /> Putar Audio Nada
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
                Nada {toneNum}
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
            <h3 className="font-bold text-base">Kosakata Inti Standar HSK 1 ({filteredHskWords.length} Kata)</h3>
            <p className="text-xs text-zinc-400">
              Kosakata esensial HSK 1 lengkap dengan Pinyin bernada &amp; contoh kalimat — klik &ldquo;+ SRS&rdquo; untuk simpan ke deck
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Semua", "Kata Ganti & Orang", "Kata Kerja", "Benda & Makanan", "Waktu & Tanya"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setHskCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                  hskCategory === cat
                    ? `${accentBg} text-zinc-950 font-semibold`
                    : "bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {cat}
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
                        title="Putar contoh kalimat"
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
                        {inDeck ? "Di SRS" : "SRS"}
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
    </div>
  );
}
