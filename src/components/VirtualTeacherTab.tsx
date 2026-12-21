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
  Target,
} from "lucide-react";
import { DAILY_BLOCKS, Flashcard, ProgramType } from "../data/curriculumData";
import {
  GUIDED_TEACHER_LESSONS,
  TEACHER_KB_ENTRIES,
} from "../data/virtualTeacherLessons";
import {
  analyzeMandarinPinyinSandhi,
  conjugateJapaneseVerb,
  convertNumberedPinyinToToneMarks,
  CURATED_JLPT_VERBS,
  CURATED_SANDHI_PRESETS,
  type VerbGroup,
} from "../utils/linguistics";
import { getLocalDateISO } from "../utils/sm2";
import { playPentatonicSuccess, playSoftError } from "../utils/sound";
import { useI18n } from "../i18n/I18nContext";
import type { MistakeEntry, MockAttemptEntry } from "../utils/storage";
import type { ReviewLogEntry } from "../utils/reviewLog";

type TeacherMode = "coach" | "lessons" | "lab" | "clinic";

interface VirtualTeacherTabProps {
  program: ProgramType;
  month: number;
  recommendedLevel?: string;
  cards: Flashcard[];
  checkedBlocks: boolean[];
  completedModuleIds: string[];
  mistakes: MistakeEntry[];
  reviewLog?: ReviewLogEntry[];
  mockHistory?: MockAttemptEntry[];
  accentBg: string;
  accentBorder: string;
  accentText: string;
  onCompleteModule: (moduleId: string, xpReward: number) => void;
  onResolveMistake: (mistakeId: string) => void;
  onClearAllMistakes: () => void;
  onAwardXp?: (amount: number) => void;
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
  reviewLog = [],
  mockHistory = [],
  accentBg,
  accentBorder,
  accentText,
  onCompleteModule,
  onResolveMistake,
  onClearAllMistakes,
  onAwardXp,
  onNavigateTab,
  onSpeak,
}: VirtualTeacherTabProps) {
  const { t, lang } = useI18n();
  const isEn = lang === "en";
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
  const [verbQuizOpen, setVerbQuizOpen] = useState<boolean>(false);
  const [verbQuizIdx, setVerbQuizIdx] = useState<number>(0);
  const [verbQuizTarget, setVerbQuizTarget] = useState<"masu" | "te" | "nai" | "ta">("te");
  const [verbQuizFeedback, setVerbQuizFeedback] = useState<{
    correct: boolean;
    expected: string;
  } | null>(null);

  // Clinic Re-Drill State
  const [clinicDrillOpen, setClinicDrillOpen] = useState<boolean>(false);
  const [clinicWrongPick, setClinicWrongPick] = useState<string | null>(null);
  const [clinicResolvedToast, setClinicResolvedToast] = useState<{
    prompt: string;
    answer: string;
  } | null>(null);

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

  // Adaptive weakness ranking grounded in real reviewLog lapses, mistakes, and mock scores
  const weaknessRows = useMemo(() => {
    const byLevel = new Map<string, { total: number; lapses: number; mistakes: number }>();
    for (const entry of reviewLog) {
      if (entry.program !== program) continue;
      const row = byLevel.get(entry.level) ?? { total: 0, lapses: 0, mistakes: 0 };
      row.total += 1;
      if (entry.quality === "again") row.lapses += 1;
      byLevel.set(entry.level, row);
    }
    for (const m of programMistakes) {
      const matchLvl = m.source.match(/\(([^)]+)\)/)?.[1] ?? (program === "JLPT" ? "N5" : "HSK1");
      const row = byLevel.get(matchLvl) ?? { total: 0, lapses: 0, mistakes: 0 };
      row.mistakes += 1;
      byLevel.set(matchLvl, row);
    }
    return Array.from(byLevel.entries())
      .map(([level, s]) => ({
        level,
        totalReviews: s.total,
        lapses: s.lapses,
        mistakes: s.mistakes,
        lapsePct: s.total > 0 ? Math.round((s.lapses / s.total) * 100) : 0,
        severity: s.mistakes * 3 + s.lapses * 2,
      }))
      .sort((a, b) => b.severity - a.severity)
      .slice(0, 5);
  }, [reviewLog, programMistakes, program]);

  const lowestMockAttempt = useMemo(() => {
    const scoped = mockHistory.filter((h) => h.program === program);
    if (scoped.length === 0) return null;
    return [...scoped].sort((a, b) => a.pct - b.pct)[0];
  }, [mockHistory, program]);

  const weakExamSections = useMemo(() => {
    const agg: Record<string, { hit: number; total: number }> = {};
    mockHistory
      .filter((h) => h.program === program && h.sectionBreakdown)
      .forEach((h) => {
        Object.entries(h.sectionBreakdown!).forEach(([sec, stat]) => {
          if (!agg[sec]) agg[sec] = { hit: 0, total: 0 };
          agg[sec].hit += stat.hit;
          agg[sec].total += stat.total;
        });
      });
    return Object.entries(agg)
      .map(([sec, s]) => ({
        sec,
        hit: s.hit,
        total: s.total,
        pct: Math.round((s.hit / Math.max(1, s.total)) * 100),
      }))
      .sort((a, b) => a.pct - b.pct);
  }, [mockHistory, program]);

  const [clinicSkipIdx, setClinicSkipIdx] = useState<number>(0);
  const activeClinicMistake =
    programMistakes.length > 0
      ? programMistakes[clinicSkipIdx % programMistakes.length]
      : null;
  const clinicOptions = useMemo(() => {
    if (!activeClinicMistake) return [];
    const fallbackPool =
      program === "JLPT"
        ? ["は", "が", "を", "に", "で", "て-form", "ない-form", "た-form"]
        : ["不 (bù)", "没 (méi)", "了 (le)", "把 (bǎ)", "被 (bèi)", "在 (zài)"];
    const candidates = [
      activeClinicMistake.correctAnswer,
      activeClinicMistake.userAnswer,
      ...programMistakes.map((m) => m.correctAnswer),
      ...fallbackPool,
    ].filter((v) => v && v.trim() !== "-" && v.trim() !== "(Belum dijawab)" && v.trim() !== "(Unanswered)");

    const distractors: string[] = [];
    for (const c of candidates) {
      if (c !== activeClinicMistake.correctAnswer && !distractors.includes(c)) {
        distractors.push(c);
      }
      if (distractors.length >= 3) break;
    }
    return [activeClinicMistake.correctAnswer, ...distractors].sort((a, b) =>
      a.localeCompare(b)
    );
  }, [activeClinicMistake, programMistakes, program]);

  const handleAnswerClinic = (pick: string) => {
    if (!activeClinicMistake) return;
    if (pick === activeClinicMistake.correctAnswer) {
      playPentatonicSuccess();
      setClinicWrongPick(null);
      setClinicResolvedToast({
        prompt: activeClinicMistake.prompt,
        answer: activeClinicMistake.correctAnswer,
      });
      onAwardXp?.(15);
      onResolveMistake(activeClinicMistake.id);
    } else {
      playSoftError();
      setClinicWrongPick(pick);
      // Swap to another mistake item immediately so failed prompts are not repeated back-to-back
      if (programMistakes.length > 1) {
        setClinicSkipIdx((i) => i + 1);
      }
    }
  };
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
          meaning: customVerbMeaning.trim() || (isEn ? "Custom verb" : "Kata kerja kustom"),
          group: customVerbGroup,
          level: recommendedLevel || "Custom",
        }
      : CURATED_JLPT_VERBS[selectedVerbIdx % CURATED_JLPT_VERBS.length];

    if (!entry.dictionary) {
      return {
        conjugatedVerb: null,
        verbError: isEn
          ? "Enter a dictionary-form verb (e.g. 読む, 食べる, 勉強する)."
          : "Masukkan kata kerja bentuk kamus (mis. 読む, 食べる, 勉強する).",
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
            : isEn
            ? "Invalid verb ending for the selected conjugation group."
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
    isEn,
  ]);
  const sandhiAnalysis = useMemo(
    () => analyzeMandarinPinyinSandhi(sandhiInput),
    [sandhiInput]
  );

  const verbQuizData = useMemo(() => {
    const verb = CURATED_JLPT_VERBS[verbQuizIdx % CURATED_JLPT_VERBS.length];
    const result = conjugateJapaneseVerb(verb);
    const expected = result[verbQuizTarget];
    const distractorSet = new Set<string>([
      result.masu,
      result.te,
      result.nai,
      result.ta,
      result.potential,
      result.tai,
    ]);
    distractorSet.delete(expected);
    const options = [expected, ...Array.from(distractorSet).slice(0, 3)].sort((a, b) =>
      a.localeCompare(b)
    );
    return { verb, result, expected, options };
  }, [verbQuizIdx, verbQuizTarget]);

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
      <div className={`bg-panel border ${accentBorder} rounded-md p-5 flex flex-wrap items-center justify-between gap-4`}>
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <UserCheck className={`w-6 h-6 ${accentText}`} />
            {program === "JLPT"
              ? isEn
                ? "Japanese Tutor (Sensei)"
                : "Tutor Bahasa Jepang (Sensei)"
              : isEn
              ? "Mandarin Tutor (Laoshi)"
              : "Tutor Bahasa Mandarin (Laoshi)"}
          </h2>
          <p className="text-xs ink-2 mt-1">{t("teacherSubtitle")}</p>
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
                    ? `${accentBg} text-[#0C0D10] border-transparent shadow`
                    : "bg-canvas b-hairline ink-2 hover:b-strong"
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
          <div className="lg:col-span-2 bg-panel border b-hairline rounded-md p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider ink-2">
                  {isEn ? `Teacher Report — ${program} Month ${month}` : `Laporan Guru — ${program} Bulan ${month}`}
                </span>
                <h3 className="text-lg font-bold mt-1">
                  {isEn ? "Current Priority Study Recommendations" : "Rekomendasi Prioritas Latihan Saat Ini"}
                </h3>
              </div>
              {recommendedLevel && (
                <span className={`text-xs font-mono px-2.5 py-1 rounded-lg bg-canvas border b-hairline ${accentText}`}>
                  {t("teacherPhaseTarget")}: {recommendedLevel}
                </span>
              )}
            </div>

            <div className="space-y-3">
              {/* Diagnostic 1: Mistakes */}
              <div className="bg-canvas border b-hairline rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-rose-400 font-semibold">
                    {isEn ? "Priority 1 • Mistake Clinic" : "Prioritas 1 • Klinik Kesalahan"}
                  </p>
                  <p className="text-sm ink">
                    {programMistakes.length > 0
                      ? isEn
                        ? `${programMistakes.length} recorded mistake(s) in ${program}. Fix these patterns before adding new material.`
                        : `Terdapat ${programMistakes.length} kesalahan tercatat pada ${program}. Perbaiki pola ini sebelum menambah materi baru.`
                      : isEn
                      ? `No mistakes recorded for ${program} yet. Test yourself in Mock Test or Sentence Builder.`
                      : `Belum ada kesalahan tercatat pada ${program}. Lanjutkan evaluasi di Mock Test atau Susun Kalimat.`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    programMistakes.length > 0 ? setMode("clinic") : onNavigateTab("mocktest")
                  }
                  className="px-3.5 py-2 rounded-xl bg-surface hover-surface text-xs font-semibold flex items-center gap-1.5 shrink-0"
                >
                  {programMistakes.length > 0
                    ? isEn
                      ? "Open Clinic"
                      : "Buka Klinik"
                    : isEn
                    ? "Take Mock Test"
                    : "Uji Mock Test"}{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Diagnostic 2: SRS Due & Weakest Card */}
              <div className="bg-canvas border b-hairline rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-amber-400 font-semibold">
                    {isEn ? "Priority 2 • Memory Retention (SM-2)" : "Prioritas 2 • Retensi Memori (SM-2)"}
                  </p>
                  <p className="text-sm ink">
                    {isEn
                      ? `${dueCards.length} ${program} card(s) due today. `
                      : `${dueCards.length} kartu ${program} jatuh tempo hari ini. `}
                    {weakestCard
                      ? isEn
                        ? `Lowest Ease Factor card right now: 「${weakestCard.character}」 (${weakestCard.meaning}, EF ${weakestCard.easeFactor.toFixed(2)}).`
                        : `Kartu dengan Ease Factor terendah saat ini: 「${weakestCard.character}」 (${weakestCard.meaning}, EF ${weakestCard.easeFactor.toFixed(2)}).`
                      : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab("srs")}
                  className="px-3.5 py-2 rounded-xl bg-surface hover-surface text-xs font-semibold flex items-center gap-1.5 shrink-0"
                >
                  {isEn ? "Review SRS" : "Review SRS"} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Diagnostic 3: Next Daily Block */}
              <div className="bg-canvas border b-hairline rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-emerald-400 font-semibold">
                    {isEn ? "Priority 3 • Daily Schedule Target" : "Prioritas 3 • Target Jadwal Harian"}
                  </p>
                  <p className="text-sm ink">
                    {nextPendingBlock
                      ? isEn
                        ? `Next incomplete block: ${nextPendingBlock.titleEn} (${nextPendingBlock.time} • ${nextPendingBlock.durationHours}h).`
                        : `Blok jadwal berikutnya yang belum selesai: ${nextPendingBlock.title} (${nextPendingBlock.time} • ${nextPendingBlock.durationHours} jam).`
                      : isEn
                      ? "All 5 daily study blocks (10 hours) completed today!"
                      : "Seluruh 5 blok jadwal harian (10 jam) hari ini sudah selesai!"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab("modules")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 ${accentBg} text-[#0C0D10] hover:opacity-90`}
                >
                  {isEn ? "Open Practice Modules" : "Buka Modul Latihan"} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Adaptive Weakness Matrix (from real reviewLog + mistakes + mockHistory) */}
              <div className="bg-canvas border b-hairline rounded-md p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-mono font-semibold ink-2">
                    {isEn
                      ? "Adaptive Weakness Diagnosis (Real Logs)"
                      : "Diagnosis Kelemahan Adaptif (Data Nyata)"}
                  </p>
                  {lowestMockAttempt && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface border b-hairline ink-2">
                      {isEn ? "Lowest Exam:" : "Ujian Terendah:"} {lowestMockAttempt.level} (
                      {lowestMockAttempt.pct}%)
                    </span>
                  )}
                </div>
                {weaknessRows.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono tnum">
                    {weaknessRows.map((row) => (
                      <div
                        key={row.level}
                        className="p-2.5 rounded bg-panel border b-hairline flex items-center justify-between gap-2"
                      >
                        <div>
                          <span className="font-bold ink">{row.level}</span>
                          <span className="block text-[10px] ink-3">
                            {row.mistakes} {isEn ? "mistakes" : "salah"} · {row.lapses}/{row.totalReviews}{" "}
                            lapses ({row.lapsePct}%)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            row.mistakes > 0 ? setMode("clinic") : onNavigateTab("srs")
                          }
                          className="px-2 py-1 rounded bg-surface border b-hairline hover:b-strong ink text-[10px]"
                        >
                          {isEn ? "Drill" : "Latih"}
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs ink-3">
                    {isEn
                      ? "No lapses or mistakes logged yet. Complete an SRS review or 25-question Mock Test to generate targeted diagnostics."
                      : "Belum ada lapse atau kesalahan tercatat. Lakukan ulasan SRS atau Mock Test 25 soal untuk melihat diagnosis adaptif."}
                  </p>
                )}
                {weakExamSections.length > 0 && (
                  <div className="pt-2 border-t b-hairline flex flex-wrap gap-1.5 text-[11px] font-mono tnum">
                    <span className="ink-3 mr-1">
                      {isEn ? "Exam Sections:" : "Bagian Ujian:"}
                    </span>
                    {weakExamSections.map((ws) => (
                      <span
                        key={ws.sec}
                        className="px-2 py-0.5 rounded bg-panel border b-hairline ink-2"
                      >
                        {ws.sec}: <strong className={ws.pct < 75 ? "text-rose-400" : "text-emerald-400"}>{ws.pct}%</strong> ({ws.hit}/{ws.total})
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Summary Metrics */}
          <div className="bg-panel border b-hairline rounded-md p-6 space-y-4">
            <h3 className="font-bold text-base">
              {isEn ? "Diagnostic Summary" : "Ringkasan Diagnostik"}
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-3 rounded-xl bg-canvas border b-hairline">
                <span className="ink-2">{isEn ? `SRS Cards (${program})` : `Kartu SRS (${program})`}</span>
                <span className="font-mono font-bold ink">
                  {programCards.length} {isEn ? "cards" : "kartu"}
                </span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-canvas border b-hairline">
                <span className="ink-2">{isEn ? "Due Today" : "Jatuh Tempo Hari Ini"}</span>
                <span className="font-mono font-bold text-amber-400">
                  {dueCards.length} {isEn ? "cards" : "kartu"}
                </span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-canvas border b-hairline">
                <span className="ink-2">{isEn ? "Tutor Lessons Passed" : "Pelajaran Guru Lulus"}</span>
                <span className="font-mono font-bold text-emerald-400">
                  {lessons.filter((l) => completedModuleIds.includes(l.id)).length} / {lessons.length}
                </span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-canvas border b-hairline">
                <span className="ink-2">{isEn ? "Unresolved Mistakes" : "Kesalahan Belum Ditinjau"}</span>
                <span className="font-mono font-bold text-rose-400">{programMistakes.length}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMode("lessons")}
              className={`w-full py-3 rounded-xl font-bold text-xs ${accentBg} text-[#0C0D10] hover:opacity-90 transition`}
            >
              {isEn ? "Start Structured Lesson →" : "Mulai Sesi Mengajar Terstruktur →"}
            </button>
          </div>
        </div>
      )}

      {/* MODE 2: GUIDED STRUCTURED LESSONS */}
      {mode === "lessons" && activeLesson && activeStep && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lesson Sidebar */}
          <div className="bg-panel border b-hairline rounded-md p-4 space-y-2.5 h-fit">
            <h3 className="text-xs font-mono uppercase tracking-wider ink-2 px-1">
              {isEn ? `Core Lessons (${program})` : `Daftar Pelajaran Inti (${program})`}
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
                      ? `bg-canvas ${accentBorder}`
                      : "bg-canvas b-hairline hover:b-strong"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className={accentText}>{lesson.level}</span>
                    {done && (
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> {isEn ? "Passed" : "Lulus"}
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-sm ink mt-1">{lesson.title}</p>
                </button>
              );
            })}
          </div>

          {/* Active Step Walkthrough */}
          <div className="lg:col-span-2 bg-panel border b-hairline rounded-md p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b b-hairline pb-4">
              <div>
                <span className="text-xs font-mono ink-2">
                  {isEn
                    ? `Step ${safeStepIdx + 1} of ${activeLesson.steps.length} • ${activeLesson.level}`
                    : `Langkah ${safeStepIdx + 1} dari ${activeLesson.steps.length} • ${activeLesson.level}`}
                </span>
                <h3 className="text-lg font-bold mt-0.5">{activeStep.stepTitle}</h3>
                <p className="text-xs ink-2 mt-0.5">{activeLesson.objective}</p>
              </div>
            </div>

            {/* Explanation */}
            <div className="text-sm ink leading-relaxed whitespace-pre-line">
              {activeStep.explanation}
            </div>

            {/* Correct vs Common Mistake Contrast */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-emerald-950/30 border border-emerald-800/50 rounded-xl p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400">
                    {isEn ? "✓ Correct Example" : "✓ Contoh Benar"}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSpeak(activeStep.correctExample.text, program)}
                    className="p-1.5 rounded-lg bg-panel hover-surface ink"
                    title={isEn ? "Play audio" : "Putar audio"}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-base font-bold ink">{activeStep.correctExample.text}</p>
                <p className="text-xs font-mono text-amber-300">{activeStep.correctExample.reading}</p>
                <p className="text-xs ink-2">{activeStep.correctExample.meaning}</p>
              </div>

              {activeStep.commonMistake && (
                <div className="bg-rose-950/30 border border-rose-800/50 rounded-xl p-4 space-y-1.5">
                  <span className="text-xs font-bold text-rose-400 block">
                    {isEn ? "✗ Common Mistake" : "✗ Kesalahan Umum"}
                  </span>
                  <p className="text-base font-bold text-rose-200 line-through">
                    {activeStep.commonMistake.wrong}
                  </p>
                  <p className="text-xs ink-2 leading-relaxed">
                    {activeStep.commonMistake.whyWrong}
                  </p>
                </div>
              )}
            </div>

            {/* Diagnostic Check Question */}
            <div className="border-t b-hairline pt-4 space-y-3">
              <p className="text-sm font-semibold ink">{activeStep.checkQuestion}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeStep.options.map((opt, idx) => {
                  const selected = chosenOption === idx;
                  const isCorrect = idx === activeStep.correctIndex;
                  let cls = "bg-canvas b-hairline ink-2 hover:b-strong";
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
                  <strong>{isEn ? "Teacher Diagnosis:" : "Diagnosis Guru:"}</strong>{" "}
                  {activeStep.optionFeedbacks[chosenOption]}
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
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-surface hover-surface disabled:opacity-40"
                >
                  {isEn ? "← Previous" : "← Sebelumnya"}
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
                        ? `${accentBg} text-[#0C0D10]`
                        : "bg-surface ink-3 cursor-not-allowed"
                    }`}
                  >
                    {isEn ? "Next Step →" : "Langkah Berikutnya →"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: DETERMINISTIC LINGUISTICS LAB */}
      {mode === "lab" && (
        <div className="bg-panel border b-hairline rounded-md p-6 space-y-5">
          {program === "JLPT" ? (
            <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold">
                      {isEn ? "Japanese Verb Conjugation Lab" : "Laboratorium Konjugasi Kata Kerja Jepang"}
                    </h3>
                    <p className="text-xs ink-2">
                      {isEn
                        ? "Deterministic rule-based calculation for Godan, Ichidan, and Irregular verbs (including 行く & 帰る exceptions)."
                        : "Kalkulasi deterministik berbasis aturan Godan, Ichidan, dan Irregular (termasuk pengecualian 行く & 帰る)."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setVerbQuizOpen((prev) => !prev);
                      setVerbQuizFeedback(null);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      verbQuizOpen
                        ? `${accentBg} text-[#0C0D10] border-transparent`
                        : "bg-canvas b-strong ink hover:b-strong"
                    }`}
                  >
                    {verbQuizOpen
                      ? isEn
                        ? "Back to Table"
                        : "Kembali ke Tabel"
                      : isEn
                      ? "Conjugation Drill (+10 XP)"
                      : "Kuis Konjugasi (+10 XP)"}
                  </button>
                </div>

                {verbQuizOpen && (
                  <div className="bg-canvas border border-emerald-700/50 rounded-md p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-mono text-emerald-400 uppercase">
                          {verbQuizData.result.groupLabel}
                        </span>
                        <h4 className="text-lg font-bold">
                          {isEn ? "Conjugate" : "Ubah"} 「{verbQuizData.verb.dictionary}」 (
                          {verbQuizData.verb.reading}) →{" "}
                          <span className="text-amber-300">
                            {verbQuizTarget === "masu"
                              ? "ます"
                              : verbQuizTarget === "te"
                              ? "て"
                              : verbQuizTarget === "nai"
                              ? "ない"
                              : "た"}
                          </span>
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSpeak(verbQuizData.verb.dictionary, "JLPT")}
                        className="p-2 rounded-xl bg-surface hover-surface ink"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {verbQuizData.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            const ok = opt === verbQuizData.expected;
                            setVerbQuizFeedback({ correct: ok, expected: verbQuizData.expected });
                            if (ok) {
                              playPentatonicSuccess();
                              onAwardXp?.(10);
                            } else {
                              playSoftError();
                              // Immediately swap to a different verb/form on wrong answer
                              const targets: Array<"masu" | "te" | "nai" | "ta"> = [
                                "masu",
                                "te",
                                "nai",
                                "ta",
                              ];
                              const nextIdx = (verbQuizIdx + 1) % CURATED_JLPT_VERBS.length;
                              setVerbQuizIdx(nextIdx);
                              setVerbQuizTarget(targets[(nextIdx + verbQuizIdx) % targets.length]);
                            }
                          }}
                          className="text-left px-4 py-3 rounded-xl border b-hairline bg-panel hover:border-emerald-500/60 text-sm font-bold transition"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {verbQuizFeedback && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span
                          className={`text-xs font-semibold ${
                            verbQuizFeedback.correct ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {verbQuizFeedback.correct
                            ? isEn
                              ? `Correct! "${verbQuizFeedback.expected}" (+10 XP)`
                              : `Benar! "${verbQuizFeedback.expected}" (+10 XP)`
                            : isEn
                            ? `Expected form: "${verbQuizFeedback.expected}"`
                            : `Bentuk yang tepat: "${verbQuizFeedback.expected}"`}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const targets: Array<"masu" | "te" | "nai" | "ta"> = [
                              "masu",
                              "te",
                              "nai",
                              "ta",
                            ];
                            const nextIdx = (verbQuizIdx + 1) % CURATED_JLPT_VERBS.length;
                            setVerbQuizIdx(nextIdx);
                            setVerbQuizTarget(targets[(nextIdx + verbQuizIdx) % targets.length]);
                            setVerbQuizFeedback(null);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold ${accentBg} text-[#0C0D10]`}
                        >
                          {isEn ? "Next Verb" : "Kata Kerja Berikutnya"}
                        </button>
                      </div>
                    )}
                  </div>
                )}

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
                        ? `${accentBg} text-[#0C0D10] border-transparent`
                        : "bg-canvas b-hairline ink-2 hover:b-strong"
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
                      ? `${accentBg} text-[#0C0D10] border-transparent`
                      : "bg-canvas b-hairline text-emerald-300 hover:border-emerald-500/60"
                  }`}
                >
                  {isEn ? "+ Enter Custom Verb" : "+ Input Kata Kerja Sendiri"}
                </button>
              </div>

              {useCustomVerb && (
                <div className="bg-canvas border b-hairline rounded-md p-4 grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-[11px] font-mono ink-2 block mb-1">
                      {isEn ? "Dictionary Form (Japanese)" : "Bentuk Kamus (Jepang)"}
                    </label>
                    <input
                      type="text"
                      value={customVerbDict}
                      onChange={(e) => setCustomVerbDict(e.target.value)}
                      placeholder={isEn ? "e.g. 読む / 見る / 勉強する" : "mis. 読む / 見る / 勉強する"}
                      className="w-full bg-panel border b-strong rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono ink-2 block mb-1">
                      {isEn ? "Reading (Kana/Romaji)" : "Bacaan (Kana/Romaji)"}
                    </label>
                    <input
                      type="text"
                      value={customVerbReading}
                      onChange={(e) => setCustomVerbReading(e.target.value)}
                      placeholder={isEn ? "e.g. よむ" : "mis. よむ"}
                      className="w-full bg-panel border b-strong rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono ink-2 block mb-1">
                      {isEn ? "Meaning" : "Arti"}
                    </label>
                    <input
                      type="text"
                      value={customVerbMeaning}
                      onChange={(e) => setCustomVerbMeaning(e.target.value)}
                      placeholder={isEn ? "e.g. to read" : "mis. membaca"}
                      className="w-full bg-panel border b-strong rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-mono ink-2 block mb-1">
                      {isEn ? "Verb Group" : "Golongan Kata Kerja"}
                    </label>
                    <select
                      value={customVerbGroup}
                      onChange={(e) => setCustomVerbGroup(e.target.value as VerbGroup)}
                      className="w-full bg-panel border b-strong rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-emerald-500"
                    >
                      <option value="godan">{isEn ? "Godan (Group 1 / う)" : "Godan (Kelompok 1 / う)"}</option>
                      <option value="ichidan">{isEn ? "Ichidan (Group 2 / る)" : "Ichidan (Kelompok 2 / る)"}</option>
                      <option value="irregular">{isEn ? "Irregular (する / くる)" : "Irregular (する / くる)"}</option>
                    </select>
                  </div>
                </div>
              )}

              {verbError ? (
                <div className="bg-rose-950/30 border border-rose-500/40 rounded-md p-4 text-xs text-rose-300">
                  <strong>{isEn ? "Morphology Check:" : "Validasi Morfologi:"}</strong> {verbError}
                </div>
              ) : conjugatedVerb ? (
              <div className="bg-canvas border b-hairline rounded-md p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono text-emerald-400">
                      {conjugatedVerb.groupLabel}
                    </span>
                    <h4 className="text-2xl font-bold mt-0.5">
                      {conjugatedVerb.dictionary}{" "}
                      <span className="text-sm font-mono ink-2">
                        ({conjugatedVerb.reading}) — {conjugatedVerb.meaning}
                      </span>
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSpeak(conjugatedVerb.dictionary, "JLPT")}
                    className="px-3 py-1.5 rounded-xl bg-surface hover-surface text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> {isEn ? "Play Dictionary Form" : "Putar Bentuk Kamus"}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                  {[
                    { label: isEn ? "ます (Polite)" : "Bentuk ます", val: conjugatedVerb.masu },
                    { label: isEn ? "て (Connect)" : "Bentuk て", val: conjugatedVerb.te },
                    { label: isEn ? "ない (Neg)" : "Bentuk ない", val: conjugatedVerb.nai },
                    { label: isEn ? "た (Past)" : "Bentuk た", val: conjugatedVerb.ta },
                    { label: isEn ? "Potential" : "Potensial", val: conjugatedVerb.potential },
                    { label: isEn ? "たい (Want)" : "Bentuk たい", val: conjugatedVerb.tai },
                    ...(conjugatedVerb.volitional
                      ? [{ label: isEn ? "Volitional" : "Ajak (〜よう)", val: conjugatedVerb.volitional }]
                      : []),
                    ...(conjugatedVerb.conditional
                      ? [{ label: isEn ? "Conditional" : "Syarat (〜ば)", val: conjugatedVerb.conditional }]
                      : []),
                    ...(conjugatedVerb.passive
                      ? [{ label: isEn ? "Passive" : "Pasif (受身)", val: conjugatedVerb.passive }]
                      : []),
                    ...(conjugatedVerb.causative
                      ? [{ label: isEn ? "Causative" : "Kausatif (使役)", val: conjugatedVerb.causative }]
                      : []),
                  ].map((cell) => (
                    <button
                      key={cell.label}
                      type="button"
                      onClick={() => onSpeak(cell.val, "JLPT")}
                      className="bg-panel border b-hairline hover:border-emerald-500/60 rounded-xl p-3 text-left transition group"
                    >
                      <span className="text-[11px] font-mono ink-2 block">
                        {cell.label}
                      </span>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-base font-bold ink group-hover:text-emerald-300">
                          {cell.val}
                        </span>
                        <Volume2 className="w-3.5 h-3.5 ink-3 group-hover:text-emerald-300" />
                      </div>
                    </button>
                  ))}
                </div>

                <p className="text-xs ink-2 bg-panel border b-hairline rounded-xl px-4 py-3">
                  <strong>{isEn ? "Rule Note:" : "Catatan Aturan:"}</strong> {conjugatedVerb.ruleNote}
                </p>
              </div>
              ) : null}
            </>
          ) : (
            <>
              <div>
                <h3 className="text-lg font-bold">
                  {isEn ? "Mandarin Tone Sandhi Lab" : "Laboratorium Perubahan Nada Mandarin (Tone Sandhi)"}
                </h3>
                <p className="text-xs ink-2">
                  {isEn
                    ? "Real rule-based tone change analysis for 3+3 combinations, 不 (bù), and 一 (yī)."
                    : "Analisis aturan perubahan nada nyata untuk kombinasi 3+3, 不 (bù), dan 一 (yī)."}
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
                        ? `${accentBg} text-[#0C0D10] border-transparent`
                        : "bg-canvas b-hairline ink-2 hover:b-strong"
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
                    setSandhiInput(convertNumberedPinyinToToneMarks(e.target.value));
                    setSandhiHanzi("");
                  }}
                  placeholder={
                    isEn
                      ? "Enter toned Pinyin or numbers (e.g. ni3 hao3 / yi1 ge4)..."
                      : "Masukkan Pinyin bernada atau angka (mis: ni3 hao3 / yi1 ge4)..."
                  }
                  className="flex-1 min-w-[240px] bg-canvas border b-hairline rounded-xl px-3.5 py-2 text-sm font-mono focus:outline-none focus:b-strong"
                />
                {sandhiHanzi && (
                  <button
                    type="button"
                    onClick={() => onSpeak(sandhiHanzi, "HSK")}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 ${accentBg} text-[#0C0D10]`}
                  >
                    <Volume2 className="w-4 h-4" /> {isEn ? `Play 「${sandhiHanzi}」` : `Putar 「${sandhiHanzi}」`}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {sandhiAnalysis.syllables.map((syl, i) => (
                  <div
                    key={`${syl.syllable}-${i}`}
                    className="bg-canvas border b-hairline rounded-xl p-3.5 space-y-1"
                  >
                    <div className="text-lg font-mono font-bold text-amber-400">
                      {syl.syllable}
                    </div>
                    <div className="text-xs font-mono ink-2">
                      {isEn ? "Base Tone:" : "Nada Asli:"}{" "}
                      {syl.baseTone === 5
                        ? isEn
                          ? "Neutral"
                          : "Netral"
                        : isEn
                        ? `Tone ${syl.baseTone}`
                        : `Nada ${syl.baseTone}`}
                    </div>
                    <div
                      className={`text-xs font-mono font-bold ${
                        syl.sandhiApplied ? "text-emerald-400" : "ink"
                      }`}
                    >
                      {isEn ? "Spoken:" : "Dibaca:"}{" "}
                      {syl.spokenTone === 5
                        ? isEn
                          ? "Neutral"
                          : "Netral"
                        : isEn
                        ? `Tone ${syl.spokenTone}`
                        : `Nada ${syl.spokenTone}`}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-canvas border b-hairline rounded-xl p-4 space-y-1 text-xs ink-2">
                <strong className="ink block">
                  {isEn ? "Detected Sandhi Rules:" : "Aturan Sandhi Terdeteksi:"}
                </strong>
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
          <section className="bg-panel border b-hairline rounded-md p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-bold text-base">
                  {isEn ? `Mistake Clinic (${program})` : `Klinik Kesalahan (${program})`}
                </h3>
                <p className="text-xs ink-2">
                  {isEn
                    ? "Logs wrong answers from drills & mock tests so you can review or re-drill them."
                    : "Otomatis mencatat jawaban salah dari latihan & Mock Test agar bisa ditinjau atau diuji ulang."}
                </p>
              </div>
              {programMistakes.length > 0 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setClinicDrillOpen((v) => !v);
                      setClinicWrongPick(null);
                      setClinicResolvedToast(null);
                    }}
                    className={`text-xs px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition ${
                      clinicDrillOpen
                        ? `${accentBg} text-[#0C0D10]`
                        : "bg-surface hover-surface ink"
                    }`}
                  >
                    <Target className="w-3.5 h-3.5" />
                    {clinicDrillOpen
                      ? isEn
                        ? "List View"
                        : "Tampilan Daftar"
                      : isEn
                      ? "Re-Drill Clinic"
                      : "Uji Ulang Klinik"}
                  </button>
                  <button
                    type="button"
                    onClick={onClearAllMistakes}
                    className="text-xs px-2.5 py-1.5 rounded-lg bg-surface hover-surface ink-2 flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> {isEn ? "Clear" : "Bersihkan"}
                  </button>
                </div>
              )}
            </div>

            {clinicResolvedToast && (
              <div className="bg-emerald-950/40 border border-emerald-700/60 rounded-xl px-4 py-2.5 text-xs text-emerald-200 flex items-center gap-2 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {isEn
                    ? `Mastered! "${clinicResolvedToast.answer}" resolved (+15 XP).`
                    : `Dikuasai! "${clinicResolvedToast.answer}" selesai diperbaiki (+15 XP).`}
                </span>
              </div>
            )}

            {programMistakes.length === 0 ? (
              <div className="bg-canvas border b-hairline rounded-xl p-6 text-center text-xs ink-2">
                {isEn
                  ? `No mistakes logged for ${program}. Complete a Mock Test or Grammar drill to challenge yourself!`
                  : `Belum ada kesalahan yang tercatat untuk ${program}. Selesaikan Mock Test untuk menguji diri Anda!`}
              </div>
            ) : clinicDrillOpen && activeClinicMistake ? (
              <div className="bg-canvas border b-hairline rounded-md p-5 space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between text-xs font-mono ink-2">
                  <span>
                    {isEn ? "Remaining Queue:" : "Sisa Antrean:"}{" "}
                    <strong className={accentText}>{programMistakes.length}</strong>
                  </span>
                  <span>{activeClinicMistake.source}</span>
                </div>

                <p className="text-sm font-bold ink">{activeClinicMistake.prompt}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {clinicOptions.map((opt) => {
                    const isWrong = clinicWrongPick === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswerClinic(opt)}
                        className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition ${
                          isWrong
                            ? "bg-rose-950/50 border-rose-500 text-rose-200 animate-shake"
                            : "bg-panel b-hairline hover:b-strong ink"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {clinicWrongPick && (
                  <div className="bg-rose-950/30 border border-rose-700/50 rounded-xl p-3 text-xs text-rose-200 space-y-1">
                    <strong>{isEn ? "Hint / Explanation:" : "Petunjuk / Penjelasan:"}</strong>
                    <p className="ink-2">{activeClinicMistake.explanation}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {programMistakes.map((m) => (
                  <div
                    key={m.id}
                    className="bg-canvas border b-hairline rounded-xl p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono ink-3">
                      <span>
                        {m.source} • {m.recordedAt}
                      </span>
                      <button
                        type="button"
                        onClick={() => onResolveMistake(m.id)}
                        className="text-emerald-400 hover:underline"
                      >
                        {isEn ? "Mark Resolved ✓" : "Tandai Paham ✓"}
                      </button>
                    </div>
                    <p className="text-xs font-semibold ink">{m.prompt}</p>
                    <p className="text-xs text-rose-400">
                      {isEn ? "Your Answer:" : "Jawaban Anda:"} {m.userAnswer}
                    </p>
                    <p className="text-xs text-emerald-400">
                      {isEn ? "Correct Answer:" : "Jawaban Benar:"} {m.correctAnswer}
                    </p>
                    <p className="text-xs ink-2">{m.explanation}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Verified Knowledge Lookup */}
          <section className="bg-panel border b-hairline rounded-md p-5 space-y-4">
            <div>
              <h3 className="font-bold text-base">
                {isEn ? "Ask Verified Knowledge Base" : "Tanya Basis Pengetahuan Terverifikasi"}
              </h3>
              <p className="text-xs ink-2">
                {isEn
                  ? "Only answers from verified grammar rules — never fabricates unverified explanations."
                  : "Hanya menjawab dari aturan tata bahasa terverifikasi — tidak pernah mengarang jika topik belum tersedia."}
              </p>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 ink-3 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={kbQuery}
                onChange={(e) => setKbQuery(e.target.value)}
                placeholder={
                  isEn
                    ? "Search topics: wa vs ga, te-form, sandhi, 把, 不 vs 没..."
                    : "Cari topik: wa vs ga, te-form, sandhi, 把, 不 vs 没..."
                }
                className="w-full bg-canvas border b-hairline rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:b-strong"
              />
            </div>

            {kbMatches.length === 0 ? (
              <div className="bg-canvas border border-amber-500/30 rounded-xl p-4 text-xs text-amber-200 space-y-1">
                <strong>
                  {isEn
                    ? "Topic not yet in the verified knowledge base."
                    : "Topik belum tersedia di basis data terverifikasi."}
                </strong>
                <p className="ink-2">
                  {isEn
                    ? "To prevent hallucinations, the tutor will not invent explanations outside verified rules. Try keywords like "
                    : "Agar bebas halusinasi, guru tidak mengarang penjelasan di luar materi terverifikasi. Coba kata kunci seperti "}
                  <span className="font-mono ink">wa, ni, te, sandhi, bu, de, ba, passing</span>{" "}
                  {isEn
                    ? "or check the official benchmarks under Practice Modules → Reference."
                    : "atau periksa kamus resmi di tab Modul Latihan → Referensi Resmi."}
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {kbMatches.map((entry) => (
                  <div
                    key={entry.id}
                    className="bg-canvas border b-hairline rounded-xl p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className={`font-bold text-sm ${accentText}`}>{entry.title}</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface ink-2">
                        {entry.program}
                      </span>
                    </div>
                    <p className="text-xs ink">{entry.summary}</p>
                    <p className="text-xs ink-2">
                      <strong className="ink-2">{isEn ? "Rule:" : "Aturan:"}</strong> {entry.rule}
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
