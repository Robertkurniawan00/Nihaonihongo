import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  GraduationCap,
  Lock,
  Pause,
  Play,
  RotateCcw,
  StickyNote,
  Swords,
  Unlock,
  UserCheck,
  Download,
  ArrowRight,
} from "lucide-react";
import {
  DAILY_BLOCKS,
  DailyTarget,
  Flashcard,
  ProgramType,
  getLocalizedTarget,
} from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";
import {
  isHskMonthLocked,
  isJlptMonthLocked,
  isProgramLevelLocked,
  type HskTier,
  type JlptN5GraduationStatus,
  type JlptTier,
} from "../utils/progression";
import {
  build16WeekHeatmap,
  buildSrs7DayForecast,
  computeProficiencyMatrix,
  type DailyHistoryEntry,
} from "../utils/storage";
import { getLocalDateISO } from "../utils/sm2";
import MascotBuddy, { MascotMood } from "./MascotBuddy";

interface DashboardTabProps {
  program: ProgramType;
  month: number;
  recommendedLevel: string;
  target: DailyTarget;
  checked: boolean[];
  completedHours: number;
  dailyIntensityHours?: 2 | 5 | 10;
  onChangeDailyIntensity?: (hours: 2 | 5 | 10) => void;
  progress: number;
  xp: number;
  rankInfo: {
    rank: string;
    nextRank: string | null;
    nextThreshold: number;
    progressPct: number;
  };
  n5Status: JlptN5GraduationStatus;
  hsk1Status?: JlptN5GraduationStatus;
  unlockedJlptTiers?: JlptTier[];
  unlockedHskTiers?: HskTier[];
  mascotMood: MascotMood;
  equippedItems: string[];
  points: number;
  sessionsDone: number;
  timerRunning: boolean;
  mins: string;
  secs: string;
  studyNotes: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  cards?: Flashcard[];
  history?: Record<string, DailyHistoryEntry>;
  todayLoggedHours?: number;
  streak?: number;
  passedExams?: Record<string, number>;
  todayStr?: string;
  onNavigateSrsLevel?: (level: string) => void;
  onChangeMonth: (m: number) => void;
  onToggleBlock: (idx: number) => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onChangeNotes: (notes: string) => void;
  onNavigateTab: (tab: "teacher" | "modules" | "battle" | "srs" | "mocktest") => void;
  onSpeak: (text: string, prog: ProgramType) => void;
}

export default function DashboardTab({
  program,
  month,
  recommendedLevel,
  target,
  checked,
  completedHours,
  dailyIntensityHours = 10,
  onChangeDailyIntensity,
  progress,
  xp,
  rankInfo,
  n5Status,
  hsk1Status,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  unlockedHskTiers,
  mascotMood,
  equippedItems,
  points,
  sessionsDone,
  timerRunning,
  mins,
  secs,
  studyNotes,
  accentBg,
  accentBorder,
  accentText,
  cards = [],
  history = {},
  todayLoggedHours = 0,
  streak = 0,
  passedExams = {},
  todayStr = getLocalDateISO(),
  onNavigateSrsLevel,
  onChangeMonth,
  onToggleBlock,
  onToggleTimer,
  onResetTimer,
  onChangeNotes,
  onNavigateTab,
  onSpeak,
}: DashboardTabProps) {
  const { t, lang } = useI18n();
  const localizedTarget = getLocalizedTarget(target, lang, program, month);
  const isEn = lang === "en";
  const [hoverHeatInfo, setHoverHeatInfo] = useState<string>("");

  const kpis = useMemo(() => {
    const scoped = cards.filter((c) => c.program === program);
    const dueCount = scoped.filter((c) => c.nextReview <= todayStr).length;
    const matureCount = scoped.filter((c) => c.intervalDays >= 6).length;
    const masteredPct = scoped.length > 0 ? Math.round((matureCount / scoped.length) * 100) : 0;
    const examsPassedCount = Object.keys(passedExams).filter((k) =>
      k.startsWith(`${program}:`)
    ).length;
    return {
      totalCards: scoped.length,
      dueCount,
      matureCount,
      masteredPct,
      examsPassedCount,
    };
  }, [cards, program, todayStr, passedExams]);

  const proficiencyRows = useMemo(() => computeProficiencyMatrix(cards, program), [cards, program]);
  const forecast7 = useMemo(
    () => buildSrs7DayForecast(cards, program, todayStr, lang),
    [cards, program, todayStr, lang]
  );
  const maxForecast = Math.max(1, ...forecast7.map((d) => d.count));
  const heatmap112 = useMemo(
    () => build16WeekHeatmap(history, todayLoggedHours, todayStr),
    [history, todayLoggedHours, todayStr]
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Executive Header & 4-Column Flat Hairline KPI Strip */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b b-hairline">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider ink-3">
              {todayStr} · {program} ({recommendedLevel})
            </div>
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight ink">
              {isEn ? "Executive Study Overview" : "Ikhtisar Pembelajaran"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("srs")}
            className="btn-solid px-3.5 py-2 rounded text-xs font-medium inline-flex items-center gap-2 self-start sm:self-auto"
          >
            <span>{isEn ? "Start SRS Session" : "Mulai Sesi Ulasan"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border b-hairline rounded bg-panel divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)] tnum">
          <div className="p-4">
            <div className="text-[10px] font-mono uppercase tracking-wider ink-3 mb-1">
              {isEn ? "Due Queue" : "Antrean Jatuh Tempo"}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-medium ink">{kpis.dueCount}</span>
              <span className="text-xs ink-3">{isEn ? "cards" : "kartu"}</span>
            </div>
          </div>
          <div className="p-4">
            <div className="text-[10px] font-mono uppercase tracking-wider ink-3 mb-1">
              {isEn ? "Deck Retention" : "Penguasaan Dek"}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-medium ink">{kpis.masteredPct}%</span>
              <span className="text-xs ink-3">
                {kpis.examsPassedCount} {isEn ? "exams passed" : "ujian lulus"}
              </span>
            </div>
          </div>
          <div className="p-4">
            <div className="text-[10px] font-mono uppercase tracking-wider ink-3 mb-1">
              {isEn ? "Mature Cards (≥6d)" : "Kartu Matang (≥6h)"}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-medium ink">{kpis.matureCount}</span>
              <span className="font-mono text-xs ink-3">/ {kpis.totalCards}</span>
            </div>
          </div>
          <div className="p-4">
            <div className="text-[10px] font-mono uppercase tracking-wider ink-3 mb-1">
              {isEn ? "Daily Streak" : "Rentetan Harian"}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-medium ink">{streak}</span>
              <span className="text-xs ink-3">
                {isEn ? "days" : "hari"} · {todayLoggedHours.toFixed(1)}h
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Target, Gate, Matrix, Forecast & Checklist */}
        <div className="lg:col-span-2 space-y-6">
        <section className={`bg-zinc-900/80 border ${accentBorder} rounded-2xl p-5 shadow-lg`}>
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                  {t("activePhaseTarget")}
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-200">
                  {t("targetLevelLabel")}: {recommendedLevel}
                </span>
              </div>
              <h2 className={`text-xl font-bold mt-0.5 ${accentText}`}>{localizedTarget.phase}</h2>
            </div>
            <select
              value={month}
              onChange={(e) => onChangeMonth(Number(e.target.value))}
              className="bg-zinc-800 text-sm rounded-xl px-3.5 py-2 border border-zinc-700 focus:outline-none focus:border-zinc-500"
            >
              {Array.from({ length: program === "JLPT" ? 5 : 6 }, (_, i) => i + 1).map((m) => {
                const locked =
                  isJlptMonthLocked(m, program, unlockedJlptTiers ?? n5Status.graduated) ||
                  isHskMonthLocked(m, program, unlockedHskTiers ?? ["HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"]);
                return (
                  <option key={m} value={m} disabled={locked}>
                    {locked ? `🔒 ` : ""}
                    {t("monthWord")} {m}
                    {locked ? (isEn ? " (Pass prev tier)" : " (Lulus level sblm)") : ""}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="mt-4 p-3.5 rounded-xl bg-zinc-950/70 border border-zinc-800/80">
            <p className="font-mono text-sm text-zinc-100">
              <span className="text-zinc-400">{t("quotaLabel")}:</span> {localizedTarget.quota}
            </p>
            <p className="mt-1.5 text-sm text-zinc-300 leading-relaxed">
              <span className="text-zinc-400">{t("focusLabel")}:</span> {localizedTarget.focus}
            </p>
          </div>
        </section>

        {/* Progressive Mastery Gate Card (JLPT N5->N4 or HSK1->HSK2) */}
        {(program === "JLPT" || hsk1Status) && (() => {
          const isJlpt = program === "JLPT";
          const gate = isJlpt ? n5Status : hsk1Status!;
          const tierTrail = isJlpt
            ? (unlockedJlptTiers ?? ["N5"]).join(" → ")
            : (unlockedHskTiers ?? ["HSK1"]).join(" → ");
          return (
            <section
              className={`rounded-2xl p-5 border space-y-4 ${
                gate.graduated
                  ? "bg-emerald-950/20 border-emerald-700/50"
                  : "bg-zinc-900 border-amber-500/40"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {gate.graduated ? (
                    <Unlock className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Lock className="w-5 h-5 text-amber-400" />
                  )}
                  <div>
                    <h3 className="text-sm font-bold">
                      {isJlpt
                        ? gate.graduated
                          ? isEn
                            ? "JLPT N5 Graduated — N4+ Progression Open!"
                            : "Lulus JLPT N5 — Tangga N4–N1 Terbuka!"
                          : isEn
                          ? "N5 Mastery Gate (Required to Unlock N4)"
                          : "Syarat Lulus N5 (Untuk Membuka Level N4)"
                        : gate.graduated
                        ? isEn
                          ? "HSK 1 Graduated — HSK 2+ Progression Open!"
                          : "Lulus HSK 1 — Tangga HSK 2–6 Terbuka!"
                        : isEn
                        ? "HSK 1 Mastery Gate (Required to Unlock HSK 2)"
                        : "Syarat Lulus HSK 1 (Untuk Membuka HSK 2)"}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {gate.graduated
                        ? isEn
                          ? `Active unlocked tiers: ${tierTrail}. Score ≥ 75% on level exams to unlock higher tiers.`
                          : `Tier aktif terbuka: ${tierTrail}. Raih ≥ 75% di ujian per-level untuk naik tier.`
                        : isJlpt
                        ? isEn
                          ? "Complete all 4 N5 milestones below before advancing to N4."
                          : "Selesaikan semua 4 syarat di bawah agar benar-benar siap lanjut ke N4."
                        : isEn
                        ? "Complete all 3 HSK 1 milestones below before advancing to HSK 2."
                        : "Selesaikan 3 syarat dasar di bawah sebelum membuka HSK 2–6."}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-300">
                    {tierTrail}
                  </span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-200">
                    {gate.doneCount} / {gate.totalCount} ({gate.progressPct}%)
                  </span>
                </div>
              </div>

              <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${gate.progressPct}%` }}
                />
              </div>

              {!gate.graduated && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {gate.checks.map((chk) => (
                    <div
                      key={chk.id}
                      className={`rounded-xl p-3 border flex items-center justify-between gap-2 text-xs ${
                        chk.passed
                          ? "bg-emerald-950/30 border-emerald-700/50 text-emerald-200"
                          : "bg-zinc-950 border-zinc-800 text-zinc-300"
                      }`}
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        {chk.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-medium leading-snug">
                            {isEn ? chk.labelEn : chk.labelId}
                          </p>
                          <span className="text-[11px] font-mono text-zinc-400">
                            {chk.id === "exam"
                              ? `${chk.current}% / ${chk.target}%`
                              : `${chk.current} / ${chk.target}`}
                          </span>
                        </div>
                      </div>
                      {!chk.passed && (
                        <button
                          type="button"
                          onClick={() => onNavigateTab(chk.targetTab)}
                          className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-[11px] font-semibold shrink-0"
                        >
                          {isEn ? "Go →" : "Kerjakan →"}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {gate.graduated && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                  <span className="text-zinc-300">
                    {isEn
                      ? `Next target: Score ≥ 75% on ${recommendedLevel} Mock Exam to advance tier.`
                      : `Target berikutnya: Raih ≥ 75% di Ujian Simulasi ${recommendedLevel} untuk naik level.`}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigateTab("mocktest")}
                    className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold"
                  >
                    {isEn ? "Open Exam →" : "Buka Ujian →"}
                  </button>
                </div>
              )}
            </section>
          );
        })()}

        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              {t("dailyBlocksHeading")}
            </h3>
            <div className="flex items-center gap-2">
              {onChangeDailyIntensity && (
                <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-[11px] font-mono">
                  {([2, 5, 10] as const).map((hrs) => (
                    <button
                      key={hrs}
                      type="button"
                      onClick={() => onChangeDailyIntensity(hrs)}
                      className={`px-2 py-0.5 rounded transition ${
                        dailyIntensityHours === hrs
                          ? `${accentBg} text-zinc-950 font-bold`
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {hrs}h
                    </button>
                  ))}
                </div>
              )}
              <span className="text-xs font-mono text-zinc-400">
                {completedHours} / {dailyIntensityHours} {t("hoursDoneLabel")}
              </span>
            </div>
          </div>

          {DAILY_BLOCKS.map((block, i) => {
            const isDone = checked[i];
            return (
              <div
                key={block.id}
                onClick={() => onToggleBlock(i)}
                className={`group flex items-center justify-between gap-4 p-4 rounded-xl border cursor-pointer transition ${
                  isDone
                    ? "bg-zinc-900/40 border-zinc-800/60 opacity-75"
                    : "bg-zinc-900 border-zinc-800 hover:border-zinc-600"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  {isDone ? (
                    <CheckCircle2 className={`w-6 h-6 shrink-0 ${accentText}`} />
                  ) : (
                    <Circle className="w-6 h-6 shrink-0 text-zinc-600 group-hover:text-zinc-400" />
                  )}
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                        {block.time}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-zinc-800/70 text-zinc-400">
                        {block.category}
                      </span>
                    </div>
                    <p
                      className={`mt-1 font-medium ${
                        isDone ? "line-through text-zinc-500" : "text-zinc-100"
                      }`}
                    >
                      {lang === "en" ? block.titleEn : block.title}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-mono text-zinc-400 block">
                    {block.durationHours} {t("hourUnit")}
                  </span>
                  <span className="text-xs font-mono text-yellow-500/90">+{block.xp} XP</span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Proficiency Matrix + 16-Week Activity Heatmap & 7-Day Forecast */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Proficiency Matrix */}
          <div className="md:col-span-5 border b-hairline rounded bg-panel p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${program === "JLPT" ? "bg-jp" : "bg-zh"}`} />
                <h3 className="text-[11px] font-mono font-semibold uppercase tracking-wider ink">
                  {isEn ? `${program} Proficiency Matrix` : `Matriks Kemahiran ${program}`}
                </h3>
              </div>
              <span className="font-mono text-[10px] ink-3">
                {isEn ? "Click to review" : "Klik utk ulas"}
              </span>
            </div>
            <div className="space-y-2 tnum">
              {proficiencyRows.map((row) => {
                const locked = isProgramLevelLocked(
                  program,
                  row.level,
                  unlockedJlptTiers,
                  unlockedHskTiers
                );
                const matPct = row.total > 0 ? Math.round((row.mature / row.total) * 100) : 0;
                const lrnPct = row.total > 0 ? Math.round((row.learning / row.total) * 100) : 0;
                return (
                  <button
                    key={row.level}
                    type="button"
                    disabled={locked}
                    onClick={() => {
                      if (onNavigateSrsLevel) onNavigateSrsLevel(row.level);
                      else onNavigateTab("srs");
                    }}
                    className={`w-full text-left p-2 rounded border b-hairline transition ${
                      locked
                        ? "opacity-45 cursor-not-allowed bg-surface/40"
                        : "bg-canvas/50 hover-surface"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                      <span className="font-semibold ink">
                        {locked ? "🔒 " : ""}
                        {row.level}
                      </span>
                      <span className="ink-2">
                        {row.mature + row.learning} / {row.total}{" "}
                        <span className="ink-3">({matPct}%)</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded overflow-hidden flex">
                      <div
                        className={program === "JLPT" ? "bg-jp" : "bg-zh"}
                        style={{ width: `${matPct}%` }}
                      />
                      <div className="bg-amber-500" style={{ width: `${lrnPct}%` }} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 7-Day SRS Forecast + 16-Week Heatmap */}
          <div className="md:col-span-7 space-y-4">
            <div className="border b-hairline rounded bg-panel p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[11px] font-mono font-semibold uppercase tracking-wider ink">
                  {isEn ? "7-Day SRS Load Forecast" : "Prakiraan Beban SRS 7 Hari"}
                </h3>
                <span className="font-mono text-[10px] ink-3">
                  {isEn ? "Cards / Day" : "Kartu / Hari"}
                </span>
              </div>
              <svg
                viewBox="0 0 280 88"
                className="w-full h-24 overflow-visible"
                role="img"
                aria-label="7-Day SRS Forecast"
              >
                {forecast7.map((pt, idx) => {
                  const colW = 40;
                  const barW = 20;
                  const x = idx * colW + (colW - barW) / 2;
                  const barH = Math.max(pt.count > 0 ? 5 : 2, Math.round((pt.count / maxForecast) * 50));
                  const y = 66 - barH;
                  return (
                    <g key={pt.isoDate}>
                      <rect
                        x={x}
                        y={y}
                        width={barW}
                        height={barH}
                        rx="1.5"
                        fill={
                          idx === 0
                            ? program === "JLPT"
                              ? "var(--jp)"
                              : "var(--zh)"
                            : "var(--border-strong)"
                        }
                      />
                      <text
                        x={x + barW / 2}
                        y={y - 4}
                        textAnchor="middle"
                        fontSize="8.5"
                        fontFamily="JetBrains Mono, monospace"
                        fill="var(--ink-2)"
                      >
                        {pt.count}
                      </text>
                      <text
                        x={x + barW / 2}
                        y={81}
                        textAnchor="middle"
                        fontSize="8"
                        fontFamily="JetBrains Mono, monospace"
                        fill="var(--ink-3)"
                      >
                        {pt.dayLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="border b-hairline rounded bg-panel p-4">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <h3 className="text-[11px] font-mono font-semibold uppercase tracking-wider ink">
                  {isEn ? "16-Week Activity Heatmap" : "Aktivitas 16 Minggu"}
                </h3>
                <span className="font-mono text-[10px] ink-3 tnum">
                  {hoverHeatInfo || (isEn ? "Hover cell for hours" : "Arahkan kursor ke kotak")}
                </span>
              </div>
              <div className="overflow-x-auto pb-1">
                <div className="grid grid-flow-col grid-rows-7 gap-1 w-max">
                  {heatmap112.map((cell) => (
                    <div
                      key={cell.isoDate}
                      onMouseEnter={() =>
                        setHoverHeatInfo(`${cell.isoDate} · ${cell.hours}h`)
                      }
                      title={`${cell.isoDate}: ${cell.hours}h`}
                      className="w-3 h-3 rounded-[2px] border border-transparent hover:border-[var(--ink)] transition-colors"
                      style={{ backgroundColor: `var(--hm-${cell.intensity})` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Right Column: Mascot Buddy, Progress, Quick Timer & Shortcuts */}
      <div className="space-y-6">
        <MascotBuddy
          program={program}
          mood={mascotMood}
          equippedItems={equippedItems}
          points={points}
          accentBorder={accentBorder}
          accentText={accentText}
          onSpeakCheer={onSpeak}
        />

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-zinc-300">{t("dailyProgress")}</span>
            <span className={`text-lg font-bold font-mono ${accentText}`}>{progress}%</span>
          </div>
          <div className="w-full bg-zinc-800 h-3 rounded-full overflow-hidden">
            <div
              className={`${accentBg} h-full transition-all duration-500`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-xs text-zinc-400">
            {progress >= 100
              ? t("targetReachedMsg")
              : `${t("remainingHoursPrefix") ? `${t("remainingHoursPrefix")} ` : ""}${Math.max(0, dailyIntensityHours - completedHours).toFixed(1).replace(/\.0$/, "")} ${t("remainingHoursSuffix")}`}
          </p>

          <div className="mt-4 pt-4 border-t border-zinc-800/80 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-yellow-400">{rankInfo.rank}</span>
              <span className="font-mono text-zinc-400">
                {rankInfo.nextRank ? `${xp} / ${rankInfo.nextThreshold} XP` : `${xp} XP (MAX)`}
              </span>
            </div>
            <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-yellow-400 h-full transition-all duration-500"
                style={{ width: `${rankInfo.progressPct}%` }}
              />
            </div>
            {rankInfo.nextRank && (
              <p className="text-[11px] text-zinc-500">
                {t("nextRankLabel")}: {rankInfo.nextRank}
              </p>
            )}
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-zinc-300 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" /> {t("quickFocus")}
            </span>
            <span className="text-xs font-mono text-zinc-400">
              {t("sessionsLabel")}: {sessionsDone}
            </span>
          </div>
          <div className="text-center py-4 bg-zinc-950 rounded-xl border border-zinc-800/80">
            <div className="font-mono text-4xl font-bold tracking-wider text-amber-400">
              {mins}:{secs}
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={onToggleTimer}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition ${
                timerRunning
                  ? "bg-zinc-700 hover:bg-zinc-600 text-white"
                  : `${accentBg} text-zinc-950 hover:opacity-90`
              }`}
            >
              {timerRunning ? (
                <>
                  <Pause className="w-4 h-4" /> {t("pause")}
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" /> {t("start")}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onResetTimer}
              className="px-3 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-zinc-300"
              title={t("resetTimerTooltip")}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          onClick={() => onNavigateTab("teacher")}
          className={`bg-zinc-900 border ${accentBorder} hover:border-zinc-500 rounded-2xl p-5 cursor-pointer transition group`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-zinc-800 text-zinc-200">
                <UserCheck className={`w-5 h-5 ${accentText}`} />
              </div>
              <div>
                <h4 className="font-semibold text-sm">
                  {program === "JLPT"
                    ? isEn
                      ? "Japanese Tutor (Sensei)"
                      : "Tutor Jepang (Sensei)"
                    : isEn
                    ? "Mandarin Tutor (Laoshi)"
                    : "Tutor Mandarin (Laoshi)"}
                </h4>
                <p className="text-xs text-zinc-400">{t("quickTeacherDesc")}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-zinc-500 group-hover:translate-x-1 transition" />
          </div>
        </div>

        <div
          onClick={() => onNavigateTab("modules")}
          className="bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-2xl p-5 cursor-pointer transition group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-zinc-800 text-zinc-200">
                <GraduationCap className={`w-5 h-5 ${accentText}`} />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{t("quickModulesTitle")}</h4>
                <p className="text-xs text-zinc-400">{t("quickModulesDesc")}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-zinc-500 group-hover:translate-x-1 transition" />
          </div>
        </div>

        <div
          onClick={() => onNavigateTab("battle")}
          className="bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-2xl p-5 cursor-pointer transition group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-zinc-800 text-zinc-200">
                <Swords className={`w-5 h-5 ${accentText}`} />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{t("quickBattleTitle")}</h4>
                <p className="text-xs text-zinc-400">{t("quickBattleDesc")}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-zinc-500 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Quick Study Notes */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-300 flex items-center gap-2">
              <StickyNote className={`w-4 h-4 ${accentText}`} /> {t("studyNotesTitle")}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!studyNotes.trim()}
                onClick={() => {
                  const blob = new Blob(
                    [`# NihaoNihongo Notes (${program})\n\n${studyNotes}`],
                    { type: "text/markdown;charset=utf-8;" }
                  );
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `nihaonihongo_notes_${program.toLowerCase()}.md`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-zinc-300 inline-flex items-center gap-1"
                title={isEn ? "Export notes as Markdown (.md)" : "Ekspor catatan sebagai Markdown (.md)"}
              >
                <Download className="w-3 h-3" /> .md
              </button>
              <span className="text-[11px] font-mono text-zinc-500">{t("autoSave")}</span>
            </div>
          </div>
          <textarea
            rows={4}
            value={studyNotes}
            onChange={(e) => onChangeNotes(e.target.value)}
            placeholder={t("studyNotesPlaceholder")}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs text-zinc-200 leading-relaxed focus:outline-none focus:border-zinc-600 resize-y"
          />
        </div>
      </div>
    </div>
    </div>
  );
}
