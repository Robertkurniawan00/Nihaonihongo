import { useState, useMemo } from "react";
import {
  UserCheck,
  BookOpen,
  CheckCircle2,
  XCircle,
  Volume2,
  Search,
  AlertTriangle,
  ArrowRight,
  Sliders,
  Trash2,
  Info,
} from "lucide-react";
import { DAILY_BLOCKS, Flashcard, ProgramType } from "../data/curriculumData";
import {
  GUIDED_TEACHER_LESSONS,
  TEACHER_KB_ENTRIES,
} from "../data/virtualTeacherLessons";
import {
  analyzeMandarinPinyinSandhi,
  conjugateJapaneseVerb,
  CURATED_JLPT_VERBS,
  CURATED_SANDHI_PRESETS,
  type VerbGroup,
} from "../utils/linguistics";
import { getLocalDateISO } from "../utils/sm2";
import { useI18n } from "../i18n/I18nContext";
import type { MistakeEntry } from "../utils/storage";

type TeacherMode = "coach" | "lessons" | "lab" | "clinic";

interface VirtualTeacherTabProps {
  program: ProgramType;
  month: number;
  recommendedLevel?: string;
  cards: Flashcard[];
  checkedBlocks: boolean[];
  completedModuleIds: string[];
  mistakes: MistakeEntry[];
  accentBg: string;
  accentBorder: string;
  accentText: string;
  onCompleteModule: (moduleId: string, xpReward: number) => void;
  onResolveMistake: (mistakeId: string) => void;
  onClearAllMistakes: () => void;
  onNavigateTab: (tab: "dashboard" | "modules" | "srs" | "listening" | "mocktest") => void;
  onSpeak: (text: string, prog: ProgramType) => void;
}

export default function VirtualTeacherTab({
  program,
  month,
  recommendedLevel,
  cards,
  checkedBlocks,
  completedModuleIds,
  mistakes,
  accentBg,
  accentBorder,
  accentText,
  onCompleteModule,
  onResolveMistake,
  onClearAllMistakes,
  onNavigateTab,
  onSpeak,
}: VirtualTeacherTabProps) {
  const { t, lang } = useI18n();
  const todayStr = getLocalDateISO();
  const [mode, setMode] = useState<TeacherMode>("coach");

  // Guided Lessons State
  const lessons = useMemo(
    () => GUIDED_TEACHER_LESSONS.filter((l) => l.program === program),
    [program]
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(lessons[0]?.id ?? "");
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [chosenOption, setChosenOption] = useState<number | null>(null);

  // Linguistics Lab State
  const [selectedVerbIdx, setSelectedVerbIdx] = useState<number>(0);
  const [useCustomVerb, setUseCustomVerb] = useState<boolean>(false);
  const [customVerbDict, setCustomVerbDict] = useState<string>("飲む");
  const [customVerbReading, setCustomVerbReading] = useState<string>("のむ");
  const [customVerbMeaning, setCustomVerbMeaning] = useState<string>("minum");
  const [customVerbGroup, setCustomVerbGroup] = useState<VerbGroup>("godan");
  const [sandhiInput, setSandhiInput] = useState<string>(CURATED_SANDHI_PRESETS[0].basePinyin);
  const [sandhiHanzi, setSandhiHanzi] = useState<string>(CURATED_SANDHI_PRESETS[0].hanzi);

  // Verified Q&A Search State
  const [kbQuery, setKbQuery] = useState<string>("");

  // Diagnostic computations grounded in real app state
  const programCards = useMemo(
    () => cards.filter((c) => c.program === program),
    [cards, program]
  );
  const dueCards = useMemo(
    () => programCards.filter((c) => c.nextReview <= todayStr),
    [programCards, todayStr]
  );
  const weakestCard = useMemo(() => {
    if (programCards.length === 0) return null;
    return [...programCards].sort((a, b) => a.easeFactor - b.easeFactor)[0];
  }, [programCards]);
  const programMistakes = useMemo(
    () => mistakes.filter((m) => m.program === program),
    [mistakes, program]
  );
  const nextPendingBlock = useMemo(() => {
    const idx = checkedBlocks.findIndex((done) => !done);
    return idx >= 0 ? DAILY_BLOCKS[idx] : null;
  }, [checkedBlocks]);

  const activeLesson = lessons.find((l) => l.id === selectedLessonId) ?? lessons[0];
  const safeStepIdx = activeLesson ? Math.min(stepIndex, activeLesson.steps.length - 1) : 0;
  const activeStep = activeLesson?.steps[safeStepIdx];

  const { conjugatedVerb, verbError } = useMemo(() => {
    const entry = useCustomVerb
      ? {
          dictionary: customVerbDict.trim(),
          reading: customVerbReading.trim() || customVerbDict.trim(),
          meaning: customVerbMeaning.trim() || "Kata kerja kustom",
          group: customVerbGroup,
          level: recommendedLevel || "Custom",
        }
      : CURATED_JLPT_VERBS[selectedVerbIdx % CURATED_JLPT_VERBS.length];

    if (!entry.dictionary) {
      return {
        conjugatedVerb: null,
        verbError: "Masukkan kata kerja bentuk kamus (mis. 読む, 食べる, 勉強する).",
      };
    }

    try {
      return { conjugatedVerb: conjugateJapaneseVerb(entry), verbError: null };
    } catch (err) {
      return {
        conjugatedVerb: null,
        verbError:
          err instanceof Error
            ? err.message
            : "Akhiran kata kerja tidak valid untuk golongan yang dipilih.",
      };
    }
  }, [
    useCustomVerb,
    customVerbDict,
    customVerbReading,
    customVerbMeaning,
    customVerbGroup,
    recommendedLevel,
    selectedVerbIdx,
  ]);
  const sandhiAnalysis = useMemo(
    () => analyzeMandarinPinyinSandhi(sandhiInput),
    [sandhiInput]
  );

  const kbMatches = useMemo(() => {
    const q = kbQuery.trim().toLowerCase();
    const pool = TEACHER_KB_ENTRIES.filter((e) => e.program === program || e.program === "ALL");
    if (!q) return pool;
    const tokens = q.split(/\s+/).filter(Boolean);
    return pool.filter((entry) => {
      const hay = `${entry.title} ${entry.summary} ${entry.rule} ${entry.keywords.join(" ")}`.toLowerCase();
      return tokens.some((t) => hay.includes(t));
    });
  }, [kbQuery, program]);

  const handleSelectLessonOption = (optIdx: number) => {
    setChosenOption(optIdx);
    if (
      activeLesson &&
      activeStep &&
      optIdx === activeStep.correctIndex &&
      safeStepIdx === activeLesson.steps.length - 1
    ) {
      onCompleteModule(activeLesson.id, 30);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className={`bg-zinc-900 border ${accentBorder} rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4`}>
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <UserCheck className={`w-6 h-6 ${accentText}`} />
            {program === "JLPT" ? "Virtual Sensei (先生)" : "Virtual Lǎoshī (老师)"} —{" "}
            {lang === "en" ? "Verified Language Tutor" : "Guru Bahasa Terverifikasi"}
          </h2>
          <p className="text-xs text-zinc-400 mt-1">{t("teacherSubtitle")}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "coach", label: t("teacherTabCoach"), icon: Info },
            { id: "lessons", label: t("teacherTabLessons"), icon: BookOpen },
            {
              id: "lab",
              label: program === "JLPT" ? t("teacherTabLabJlpt") : t("teacherTabLabHsk"),
              icon: Sliders,
            },
            {
              id: "clinic",
              label: `${t("teacherTabClinic")} (${programMistakes.length}) ${t("teacherTabClinicSuffix")}`,
              icon: AlertTriangle,
            },
          ].map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id as TeacherMode)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                  active
                    ? `${accentBg} text-zinc-950 border-transparent shadow`
                    : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* MODE 1: REAL DATA DIAGNOSTIC COACH */}
      {mode === "coach" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Laporan Guru — {program} Bulan {month}
                </span>
                <h3 className="text-lg font-bold mt-1">Rekomendasi Prioritas Latihan Saat Ini</h3>
              </div>
              {recommendedLevel && (
                <span className={`text-xs font-mono px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 ${accentText}`}>
                  {t("teacherPhaseTarget")}: {recommendedLevel}
                </span>
              )}
            </div>

            <div className="space-y-3">
              {/* Diagnostic 1: Mistakes */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-rose-400 font-semibold">
                    Prioritas 1 • Klinik Kesalahan
                  </p>
                  <p className="text-sm text-zinc-200">
                    {programMistakes.length > 0
                      ? `Terdapat ${programMistakes.length} kesalahan tercatat pada ${program}. Perbaiki pola ini sebelum menambah materi baru.`
                      : `Belum ada kesalahan tercatat pada ${program}. Lanjutkan evaluasi di Mock Test atau Susun Kalimat.`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    programMistakes.length > 0 ? setMode("clinic") : onNavigateTab("mocktest")
                  }
                  className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold flex items-center gap-1.5 shrink-0"
                >
                  {programMistakes.length > 0 ? "Buka Klinik" : "Uji Mock Test"}{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Diagnostic 2: SRS Due & Weakest Card */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-amber-400 font-semibold">
                    Prioritas 2 • Retensi Memori (SM-2)
                  </p>
                  <p className="text-sm text-zinc-200">
                    {dueCards.length} kartu {program} jatuh tempo hari ini.{" "}
                    {weakestCard
                      ? `Kartu dengan Ease Factor terendah saat ini: 「${weakestCard.character}」 (${weakestCard.meaning}, EF ${weakestCard.easeFactor.toFixed(2)}).`
                      : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab("srs")}
                  className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold flex items-center gap-1.5 shrink-0"
                >
                  Review SRS <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Diagnostic 3: Next Daily Block */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-emerald-400 font-semibold">
                    Prioritas 3 • Target Jadwal Harian
                  </p>
                  <p className="text-sm text-zinc-200">
                    {nextPendingBlock
                      ? `Blok jadwal berikutnya yang belum selesai: ${nextPendingBlock.title} (${nextPendingBlock.time} • ${nextPendingBlock.durationHours} jam).`
                      : "Seluruh 5 blok jadwal harian (10 jam) hari ini sudah selesai!"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab("modules")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 ${accentBg} text-zinc-950 hover:opacity-90`}
                >
                  Buka Modul Latihan <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Summary Metrics */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-base">Ringkasan Diagnostik</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                <span className="text-zinc-400">Kartu SRS ({program})</span>
                <span className="font-mono font-bold text-zinc-100">{programCards.length} kartu</span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                <span className="text-zinc-400">Jatuh Tempo Hari Ini</span>
                <span className="font-mono font-bold text-amber-400">{dueCards.length} kartu</span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                <span className="text-zinc-400">Pelajaran Guru Lulus</span>
                <span className="font-mono font-bold text-emerald-400">
                  {lessons.filter((l) => completedModuleIds.includes(l.id)).length} / {lessons.length}
                </span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                <span className="text-zinc-400">Kesalahan Belum Ditinjau</span>
                <span className="font-mono font-bold text-rose-400">{programMistakes.length}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMode("lessons")}
              className={`w-full py-3 rounded-xl font-bold text-xs ${accentBg} text-zinc-950 hover:opacity-90 transition`}
            >
              Mulai Sesi Mengajar Terstruktur →
            </button>
          </div>
        </div>
      )}

      {/* MODE 2: GUIDED STRUCTURED LESSONS */}
      {mode === "lessons" && activeLesson && activeStep && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lesson Sidebar */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-2.5 h-fit">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 px-1">
              Daftar Pelajaran Inti ({program})
            </h3>
            {lessons.map((lesson) => {
              const active = lesson.id === activeLesson.id;
              const done = completedModuleIds.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => {
                    setSelectedLessonId(lesson.id);
                    setStepIndex(0);
                    setChosenOption(null);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border transition ${
                    active
                      ? `bg-zinc-950 ${accentBorder}`
                      : "bg-zinc-950/50 border-zinc-800 hover:border-zinc-600"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className={accentText}>{lesson.level}</span>
                    {done && (
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Lulus
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-sm text-zinc-100 mt-1">{lesson.title}</p>
                </button>
              );
            })}
          </div>

          {/* Active Step Walkthrough */}
          <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-4">
              <div>
                <span className="text-xs font-mono text-zinc-400">
                  Langkah {safeStepIdx + 1} dari {activeLesson.steps.length} • {activeLesson.level}
                </span>
                <h3 className="text-lg font-bold mt-0.5">{activeStep.stepTitle}</h3>
                <p className="text-xs text-zinc-400 mt-0.5">{activeLesson.objective}</p>
              </div>
            </div>

            {/* Explanation */}
            <div className="text-sm text-zinc-200 leading-relaxed whitespace-pre-line">
              {activeStep.explanation}
            </div>

            {/* Correct vs Common Mistake Contrast */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-emerald-950/30 border border-emerald-800/50 rounded-xl p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400">✓ Contoh Benar</span>
                  <button
                    type="button"
                    onClick={() => onSpeak(activeStep.correctExample.text, program)}
                    className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200"
                    title="Putar audio"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-base font-bold text-zinc-100">{activeStep.correctExample.text}</p>
                <p className="text-xs font-mono text-amber-300">{activeStep.correctExample.reading}</p>
                <p className="text-xs text-zinc-300">{activeStep.correctExample.meaning}</p>
              </div>

              {activeStep.commonMistake && (
                <div className="bg-rose-950/30 border border-rose-800/50 rounded-xl p-4 space-y-1.5">
                  <span className="text-xs font-bold text-rose-400 block">✗ Kesalahan Umum</span>
                  <p className="text-base font-bold text-rose-200 line-through">
                    {activeStep.commonMistake.wrong}
                  </p>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {activeStep.commonMistake.whyWrong}
                  </p>
                </div>
              )}
            </div>

            {/* Diagnostic Check Question */}
            <div className="border-t border-zinc-800 pt-4 space-y-3">
              <p className="text-sm font-semibold text-zinc-100">{activeStep.checkQuestion}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeStep.options.map((opt, idx) => {
                  const selected = chosenOption === idx;
                  const isCorrect = idx === activeStep.correctIndex;
                  let cls = "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600";
                  if (selected) {
                    cls = isCorrect
                      ? "bg-emerald-950/50 border-emerald-500 text-emerald-200"
                      : "bg-rose-950/50 border-rose-500 text-rose-200";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectLessonOption(idx)}
                      className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center justify-between transition ${cls}`}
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

              {chosenOption !== null && (
                <div
                  className={`text-xs rounded-xl p-3.5 border ${
                    chosenOption === activeStep.correctIndex
                      ? "bg-emerald-950/30 border-emerald-700/60 text-emerald-200"
                      : "bg-rose-950/30 border-rose-700/60 text-rose-200"
                  }`}
                >
                  <strong>Diagnosis Guru:</strong> {activeStep.optionFeedbacks[chosenOption]}
                </div>
              )}

              {/* Step Pagination */}
              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  disabled={safeStepIdx === 0}
                  onClick={() => {
                    setStepIndex((i) => Math.max(0, i - 1));
                    setChosenOption(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40"
                >
                  ← Sebelumnya
                </button>
                {safeStepIdx < activeLesson.steps.length - 1 && (
                  <button
                    type="button"
                    disabled={chosenOption !== activeStep.correctIndex}
                    onClick={() => {
                      setStepIndex((i) => i + 1);
                      setChosenOption(null);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold ${
                      chosenOption === activeStep.correctIndex
                        ? `${accentBg} text-zinc-950`
                        : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                    }`}
                  >
                    Langkah Berikutnya →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: DETERMINISTIC LINGUISTICS LAB */}
      {mode === "lab" && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5">
          {program === "JLPT" ? (
            <>
              <div>
                <h3 className="text-lg font-bold">Laboratorium Konjugasi Kata Kerja Jepang</h3>
                <p className="text-xs text-zinc-400">
                  Kalkulasi deterministik berbasis aturan Godan, Ichidan, dan Irregular (termasuk pengecualian 行く &amp; 帰る).
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {CURATED_JLPT_VERBS.map((v, idx) => (
                  <button
                    key={v.dictionary}
                    type="button"
                    onClick={() => {
                      setUseCustomVerb(false);
                      setSelectedVerbIdx(idx);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      !useCustomVerb && idx === selectedVerbIdx
                        ? `${accentBg} text-zinc-950 border-transparent`
                        : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600"
                    }`}
                  >
                    {v.dictionary} ({v.meaning})
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setUseCustomVerb(true)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    useCustomVerb
                      ? `${accentBg} text-zinc-950 border-transparent`
                      : "bg-zinc-950 border-zinc-800 text-emerald-300 hover:border-emerald-500/60"
                  }`}
                >
                  + Input Kata Kerja Sendiri
                </button>
              </div>

              {useCustomVerb && (
                <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-[11px] font-mono text-zinc-400 block mb-1">
                      Bentuk Kamus (Jepang)
                    </label>
                    <input
                      type="text"
                      value={customVerbDict}
                      onChange={(e) => setCustomVerbDict(e.target.value)}
                      placeholder="mis. 読む / 見る / 勉強する"
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-zinc-400 block mb-1">
                      Bacaan (Kana/Romaji)
                    </label>
                    <input
                      type="text"
                      value={customVerbReading}
                      onChange={(e) => setCustomVerbReading(e.target.value)}
                      placeholder="mis. よむ"
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-zinc-400 block mb-1">
                      Arti
                    </label>
                    <input
                      type="text"
                      value={customVerbMeaning}
                      onChange={(e) => setCustomVerbMeaning(e.target.value)}
                      placeholder="mis. membaca"
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono text-zinc-400 block mb-1">
                      Golongan Kata Kerja
                    </label>
                    <select
                      value={customVerbGroup}
                      onChange={(e) => setCustomVerbGroup(e.target.value as VerbGroup)}
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-emerald-500"
                    >
                      <option value="godan">Godan (Kelompok 1 / う)</option>
                      <option value="ichidan">Ichidan (Kelompok 2 / る)</option>
                      <option value="irregular">Irregular (する / くる)</option>
                    </select>
                  </div>
                </div>
              )}

              {verbError ? (
                <div className="bg-rose-950/30 border border-rose-500/40 rounded-2xl p-4 text-xs text-rose-300">
                  <strong>Validasi Morfologi:</strong> {verbError}
                </div>
              ) : conjugatedVerb ? (
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono text-emerald-400">
                      {conjugatedVerb.groupLabel}
                    </span>
                    <h4 className="text-2xl font-bold mt-0.5">
                      {conjugatedVerb.dictionary}{" "}
                      <span className="text-sm font-mono text-zinc-400">
                        ({conjugatedVerb.reading}) — {conjugatedVerb.meaning}
                      </span>
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSpeak(conjugatedVerb.dictionary, "JLPT")}
                    className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Putar Bentuk Kamus
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: "Bentuk ます (Sopan)", val: conjugatedVerb.masu },
                    { label: "Bentuk て (Sambung/Minta)", val: conjugatedVerb.te },
                    { label: "Bentuk ない (Negatif)", val: conjugatedVerb.nai },
                    { label: "Bentuk た (Lampau)", val: conjugatedVerb.ta },
                    { label: "Potensial (Bisa)", val: conjugatedVerb.potential },
                    { label: "Bentuk たい (Ingin)", val: conjugatedVerb.tai },
                  ].map((cell) => (
                    <button
                      key={cell.label}
                      type="button"
                      onClick={() => onSpeak(cell.val, "JLPT")}
                      className="bg-zinc-900 border border-zinc-800 hover:border-emerald-500/60 rounded-xl p-3 text-left transition group"
                    >
                      <span className="text-[11px] font-mono text-zinc-400 block">
                        {cell.label}
                      </span>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-base font-bold text-zinc-100 group-hover:text-emerald-300">
                          {cell.val}
                        </span>
                        <Volume2 className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-300" />
                      </div>
                    </button>
                  ))}
                </div>

                <p className="text-xs text-zinc-300 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3">
                  <strong>Catatan Aturan:</strong> {conjugatedVerb.ruleNote}
                </p>
              </div>
              ) : null}
            </>
          ) : (
            <>
              <div>
                <h3 className="text-lg font-bold">Laboratorium Perubahan Nada Mandarin (Tone Sandhi)</h3>
                <p className="text-xs text-zinc-400">
                  Analisis aturan perubahan nada nyata untuk kombinasi 3+3, 不 (bù), dan 一 (yī).
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {CURATED_SANDHI_PRESETS.map((preset) => (
                  <button
                    key={preset.hanzi}
                    type="button"
                    onClick={() => {
                      setSandhiInput(preset.basePinyin);
                      setSandhiHanzi(preset.hanzi);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      sandhiInput === preset.basePinyin
                        ? `${accentBg} text-zinc-950 border-transparent`
                        : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600"
                    }`}
                  >
                    {preset.hanzi} ({preset.basePinyin})
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 items-center">
                <input
                  type="text"
                  value={sandhiInput}
                  onChange={(e) => {
                    setSandhiInput(e.target.value);
                    setSandhiHanzi("");
                  }}
                  placeholder="Masukkan Pinyin bernada, mis: nǐ hǎo atau yī gè..."
                  className="flex-1 min-w-[240px] bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-sm font-mono focus:outline-none focus:border-zinc-500"
                />
                {sandhiHanzi && (
                  <button
                    type="button"
                    onClick={() => onSpeak(sandhiHanzi, "HSK")}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${accentBg} text-zinc-950`}
                  >
                    <Volume2 className="w-4 h-4" /> Putar 「{sandhiHanzi}」
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {sandhiAnalysis.syllables.map((syl, i) => (
                  <div
                    key={`${syl.syllable}-${i}`}
                    className="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 space-y-1"
                  >
                    <div className="text-lg font-mono font-bold text-amber-400">
                      {syl.syllable}
                    </div>
                    <div className="text-xs font-mono text-zinc-400">
                      Nada Asli: {syl.baseTone === 5 ? "Netral" : `Nada ${syl.baseTone}`}
                    </div>
                    <div
                      className={`text-xs font-mono font-bold ${
                        syl.sandhiApplied ? "text-emerald-400" : "text-zinc-200"
                      }`}
                    >
                      Dibaca: {syl.spokenTone === 5 ? "Netral" : `Nada ${syl.spokenTone}`}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-1 text-xs text-zinc-300">
                <strong className="text-zinc-100 block">Aturan Sandhi Terdeteksi:</strong>
                {sandhiAnalysis.summaryNotes.map((note) => (
                  <p key={note}>• {note}</p>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* MODE 4: MISTAKE CLINIC & VERIFIED Q&A LOOKUP */}
      {mode === "clinic" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Mistake Clinic */}
          <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">Klinik Kesalahan ({program})</h3>
                <p className="text-xs text-zinc-400">
                  Otomatis mencatat jawaban salah dari Mock Test agar bisa ditinjau ulang.
                </p>
              </div>
              {programMistakes.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAllMistakes}
                  className="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" /> Bersihkan
                </button>
              )}
            </div>

            {programMistakes.length === 0 ? (
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 text-center text-xs text-zinc-400">
                Belum ada kesalahan yang tercatat untuk {program}. Selesaikan Mock Test untuk menguji diri Anda!
              </div>
            ) : (
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {programMistakes.map((m) => (
                  <div
                    key={m.id}
                    className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                      <span>
                        {m.source} • {m.recordedAt}
                      </span>
                      <button
                        type="button"
                        onClick={() => onResolveMistake(m.id)}
                        className="text-emerald-400 hover:underline"
                      >
                        Tandai Paham ✓
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-zinc-100">{m.prompt}</p>
                    <p className="text-xs text-rose-400">Jawaban Anda: {m.userAnswer}</p>
                    <p className="text-xs text-emerald-400">Jawaban Benar: {m.correctAnswer}</p>
                    <p className="text-xs text-zinc-400">{m.explanation}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Verified Knowledge Lookup */}
          <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <div>
              <h3 className="font-bold text-base">Tanya Basis Pengetahuan Terverifikasi</h3>
              <p className="text-xs text-zinc-400">
                Hanya menjawab dari aturan tata bahasa terverifikasi — tidak pernah mengarang jika topik belum tersedia.
              </p>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={kbQuery}
                onChange={(e) => setKbQuery(e.target.value)}
                placeholder="Cari topik: wa vs ga, te-form, sandhi, 把, 不 vs 没..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-zinc-500"
              />
            </div>

            {kbMatches.length === 0 ? (
              <div className="bg-zinc-950 border border-amber-500/30 rounded-xl p-4 text-xs text-amber-200 space-y-1">
                <strong>Topik belum tersedia di basis data terverifikasi.</strong>
                <p className="text-zinc-400">
                  Agar bebas halusinasi, guru tidak mengarang penjelasan di luar materi terverifikasi. Coba kata kunci seperti{" "}
                  <span className="font-mono text-zinc-200">wa, ni, te, sandhi, bu, de, ba, passing</span>{" "}
                  atau periksa kamus resmi di tab Modul Latihan → Referensi Resmi.
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {kbMatches.map((entry) => (
                  <div
                    key={entry.id}
                    className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className={`font-bold text-sm ${accentText}`}>{entry.title}</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                        {entry.program}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-200">{entry.summary}</p>
                    <p className="text-xs text-zinc-400">
                      <strong className="text-zinc-300">Aturan:</strong> {entry.rule}
                    </p>
                    <p className="text-xs font-mono text-amber-300 pt-1">
                      {entry.example} — {entry.reading}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
