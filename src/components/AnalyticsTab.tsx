import { useRef } from "react";
import {
  Cpu,
  Database,
  Download,
  Gamepad2,
  Trash2,
  Upload,
  Volume2,
} from "lucide-react";
import type { ProgramType } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";
import type { WeeklyBarPoint } from "../utils/storage";

interface AnalyticsTabProps {
  program: ProgramType;
  todayStr: string;
  weeklyChart: WeeklyBarPoint[];
  weeklyTotalHours: number;
  heatmap14: { date: string; hours: number }[];
  isTauri: boolean;
  goServiceStatus: "unknown" | "online" | "offline";
  backupMessage: string | null;
  accentBg: string;
  accentText: string;
  onExportBackup: () => void;
  onImportBackupFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onResetAll: () => void;
}

export default function AnalyticsTab({
  program,
  todayStr,
  weeklyChart,
  weeklyTotalHours,
  heatmap14,
  isTauri,
  goServiceStatus,
  backupMessage,
  accentBg,
  accentText,
  onExportBackup,
  onImportBackupFile,
  onResetAll,
}: AnalyticsTabProps) {
  const { t } = useI18n();
  const backupInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Live Weekly Hours Chart */}
      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
          <div>
            <h2 className="text-lg font-bold">{t("weeklyConsistencyTitle")}</h2>
            <p className="text-xs text-zinc-400">
              {t("weeklyConsistencyDesc")} ({todayStr})
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-sm font-mono font-bold mr-2 ${accentText}`}>
              {weeklyTotalHours.toFixed(1)} / 70 {t("hoursUnitShort")}
            </span>
            <button
              type="button"
              onClick={onExportBackup}
              className="text-xs px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center gap-1.5 transition"
            >
              <Download className="w-3.5 h-3.5" /> {t("backupJson")}
            </button>
            <button
              type="button"
              onClick={() => backupInputRef.current?.click()}
              className="text-xs px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center gap-1.5 transition"
            >
              <Upload className="w-3.5 h-3.5" /> {t("restoreJson")}
            </button>
            <input
              ref={backupInputRef}
              type="file"
              accept=".json"
              onChange={onImportBackupFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={onResetAll}
              className="text-xs px-3 py-1.5 rounded-xl bg-rose-950/60 border border-rose-800/50 text-rose-300 hover:bg-rose-900/60 flex items-center gap-1.5 transition"
            >
              <Trash2 className="w-3.5 h-3.5" /> {t("resetLocalData")}
            </button>
          </div>
        </div>

        {backupMessage && (
          <p className="text-xs text-emerald-400 mb-3 animate-fadeIn">{backupMessage}</p>
        )}

        <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4">
          {weeklyChart.map((d) => {
            const heightPct = Math.min(100, Math.round((d.hours / d.target) * 100));
            return (
              <div
                key={d.date}
                className="flex flex-col items-center gap-2 h-full justify-end"
                title={`${d.date}: ${d.hours} ${t("hoursUnitShort")}`}
              >
                <span className="text-xs font-mono text-zinc-400">
                  {d.hours}
                  {t("hourLetter")}
                </span>
                <div className="w-full max-w-[40px] bg-zinc-800 rounded-t-lg h-full flex items-end overflow-hidden">
                  <div
                    className={`w-full ${accentBg} rounded-t-lg transition-all duration-300`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-zinc-300">{d.label}</span>
              </div>
            );
          })}
        </div>

        {/* 14-Day Heatmap */}
        <div className="mt-6 pt-5 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-zinc-400">{t("heatmapTitle")}</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {heatmap14.map((cell) => {
              const intensity =
                cell.hours >= 8
                  ? accentBg
                  : cell.hours >= 4
                  ? program === "JLPT"
                    ? "bg-emerald-700/80"
                    : "bg-amber-700/80"
                  : cell.hours > 0
                  ? program === "JLPT"
                    ? "bg-emerald-900/70"
                    : "bg-amber-900/70"
                  : "bg-zinc-800";
              return (
                <div
                  key={cell.date}
                  title={`${cell.date}: ${cell.hours} ${t("hoursUnitShort")}`}
                  className={`w-6 h-6 rounded-md border border-zinc-700/50 transition hover:scale-110 ${intensity}`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture Stack */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            name: "Tauri + Rust SQLite",
            desc: t("stackTauriDesc"),
            status: isTauri ? t("stackTauriConnected") : t("stackTauriStandby"),
            icon: Database,
          },
          {
            name: "SM-2 SRS Engine",
            desc: t("stackSm2Desc"),
            status: t("stackSm2Active"),
            icon: Cpu,
          },
          {
            name: "Go Audio Service",
            desc: t("stackGoDesc"),
            status: goServiceStatus === "online" ? t("stackGoOnline") : t("stackGoFallback"),
            icon: Volume2,
          },
          {
            name: "Virtual Teacher & RPG",
            desc: t("stackTeacherDesc"),
            status: t("stackActive"),
            icon: Gamepad2,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.name}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <Icon className={`w-5 h-5 ${accentText}`} />
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                  {item.status}
                </span>
              </div>
              <h4 className="font-semibold text-sm">{item.name}</h4>
              <p className="text-xs text-zinc-400">{item.desc}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}
