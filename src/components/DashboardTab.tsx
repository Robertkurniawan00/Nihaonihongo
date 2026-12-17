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
} from "lucide-react";
import { DAILY_BLOCKS, DailyTarget, ProgramType, getLocalizedTarget } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";
import {
  isHskMonthLocked,
  isJlptMonthLocked,
  type HskTier,
  type JlptN5GraduationStatus,
  type JlptTier,
} from "../utils/progression";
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
  unlockedJlptTiers,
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
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
      {/* Left Column: Target & Checklist */}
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
  );
}
