import { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  Cpu,
  Database,
  Download,
  FileText,
  Gamepad2,
  HardDriveDownload,
  Trash2,
  Upload,
  Users,
  Volume2,
} from "lucide-react";
import type { ProgramType } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";
import type { WeeklyBarPoint, MockAttemptEntry, FullBackupPayload } from "../utils/storage";
import type { RetentionStats } from "../utils/reviewLog";
import {
  formatBytesCompact,
  measureStorageQuota,
  pruneOldReviewLogs,
} from "../utils/storageQuota";
import {
  loadActiveProfileId,
  loadProfiles,
  saveActiveProfileId,
} from "../utils/profile";
import EncryptedSyncPanel from "./EncryptedSyncPanel";

interface AnalyticsTabProps {
  program: ProgramType;
  todayStr: string;
  weeklyChart: WeeklyBarPoint[];
  weeklyTotalHours: number;
  heatmap14: { date: string; hours: number }[];
  passedExams?: Record<string, number>;
  mockHistory?: MockAttemptEntry[];
  retention7d?: RetentionStats;
  retention30d?: RetentionStats;
  leechCount?: number;
  lastBackupAt?: string | null;
  isTauri: boolean;
  goServiceStatus: "unknown" | "online" | "offline";
  backupMessage: string | null;
  accentBg: string;
  accentText: string;
  onExportBackup: () => void;
  onExportStudyGuide?: () => void;
  onImportBackupFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onApplyBackupPayload?: (rawPlainJson: string) => FullBackupPayload;
  onNotify?: (msg: string, tone?: "neutral" | "success" | "warn" | "error") => void;
  onResetAll: () => void;
}

export default function AnalyticsTab({
  program,
  todayStr,
  weeklyChart,
  weeklyTotalHours,
  heatmap14,
  passedExams = {},
  mockHistory = [],
  retention7d,
  retention30d,
  leechCount = 0,
  lastBackupAt = null,
  isTauri,
  goServiceStatus,
  backupMessage,
  accentBg,
  accentText,
  onExportBackup,
  onExportStudyGuide,
  onImportBackupFile,
  onApplyBackupPayload,
  onNotify,
  onResetAll,
}: AnalyticsTabProps) {
  const { t, lang } = useI18n();
  const backupInputRef = useRef<HTMLInputElement | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [offlineStatus, setOfflineStatus] = useState<string | null>(null);
  const [warmingCache, setWarmingCache] = useState(false);
  const profiles = useMemo(() => loadProfiles(), []);
  const [activeProfile, setActiveProfile] = useState<string>(() => loadActiveProfileId());
  const [quota, setQuota] = useState(() => measureStorageQuota());

  useEffect(() => {
    setQuota(measureStorageQuota());
  }, [backupMessage, todayStr]);

  const handlePruneLogs = () => {
    const removed = pruneOldReviewLogs(180, todayStr);
    setQuota(measureStorageQuota());
    const msg =
      removed > 0
        ? lang === "en"
          ? `Pruned ${removed} review log entries older than 180 days.`
          : `Menghapus ${removed} log ulasan lebih lama dari 180 hari.`
        : lang === "en"
        ? "No review logs older than 180 days."
        : "Tidak ada log ulasan lebih lama dari 180 hari.";
    onNotify?.(msg, removed > 0 ? "success" : "neutral");
  };

  const handleSwitchProfile = (profileId: string) => {
    if (profileId === activeProfile) return;
    saveActiveProfileId(profileId);
    setActiveProfile(profileId);
    window.location.reload();
  };

  const examEntries = Object.entries(passedExams).sort((a, b) => a[0].localeCompare(b[0]));

  const handlePrepareOfflineCache = async () => {
    setWarmingCache(true);
    try {
      // Pre-load all lazy chunks & authentic curriculum data so sw.js caches them
      await Promise.all([
        import("./VirtualTeacherTab"),
        import("./PracticeModulesTab"),
        import("./SrsFlashcardTab"),
        import("./ListeningTab"),
        import("./MockTestTab"),
        import("./SpeedRecallDrill"),
        import("./FocusTimerTab"),
        import("../data/authenticModules"),
        import("../data/extendedKanaData"),
        import("../data/hskExtendedData"),
      ]);
      if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
        await navigator.serviceWorker.ready;
      }
      let cachedCount = 0;
      if (typeof caches !== "undefined") {
        const keys = await caches.keys();
        for (const key of keys) {
          const cache = await caches.open(key);
          const entries = await cache.keys();
          cachedCount += entries.length;
        }
      }
      setOfflineStatus(
        lang === "en"
          ? `Offline modules warmed (${cachedCount} cached files ready).`
          : `Modul offline siap digunakan (${cachedCount} aset tersimpan di cache).`
      );
    } catch {
      setOfflineStatus(
        lang === "en"
          ? "Modules pre-loaded into browser memory."
          : "Modul sudah dimuat ke memori browser."
      );
    } finally {
      setWarmingCache(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Live Weekly Hours Chart */}
      <section className="bg-panel border b-hairline rounded-md p-6">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
          <div>
            <h2 className="text-lg font-bold">{t("weeklyConsistencyTitle")}</h2>
            <p className="text-xs ink-2">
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
              className="text-xs px-3 py-1.5 rounded-xl bg-surface hover-surface ink flex items-center gap-1.5 transition"
            >
              <Download className="w-3.5 h-3.5" /> {t("backupJson")}
            </button>
            {onExportStudyGuide && (
              <button
                type="button"
                onClick={onExportStudyGuide}
                className="text-xs px-3 py-1.5 rounded-xl bg-surface hover-surface ink flex items-center gap-1.5 transition"
              >
                <FileText className="w-3.5 h-3.5" /> {lang === "en" ? "Guide .md" : "Panduan .md"}
              </button>
            )}
            <button
              type="button"
              onClick={() => backupInputRef.current?.click()}
              className="text-xs px-3 py-1.5 rounded-xl bg-surface hover-surface ink flex items-center gap-1.5 transition"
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
              onClick={handlePrepareOfflineCache}
              disabled={warmingCache}
              className="text-xs px-3 py-1.5 rounded-xl bg-surface hover-surface disabled:opacity-50 ink flex items-center gap-1.5 transition"
            >
              <HardDriveDownload className="w-3.5 h-3.5" />
              {warmingCache
                ? lang === "en"
                  ? "Caching..."
                  : "Menyimpan..."
                : lang === "en"
                ? "Prepare Offline"
                : "Siapkan Offline"}
            </button>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs px-3 py-1.5 rounded-xl bg-rose-950/60 border border-rose-800/50 text-rose-300 hover:bg-rose-900/60 flex items-center gap-1.5 transition"
              >
                <Trash2 className="w-3.5 h-3.5" /> {t("resetLocalData")}
              </button>
            ) : (
              <div className="flex items-center gap-1.5 bg-rose-950/70 border border-rose-700/70 px-2.5 py-1 rounded-xl">
                <span className="text-[11px] text-rose-200 font-semibold">
                  {lang === "en" ? "Wipe all?" : "Hapus semua?"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                  }}
                  className="text-[11px] px-2 py-0.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold transition"
                >
                  {lang === "en" ? "Yes" : "Ya"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-[11px] px-2 py-0.5 rounded-lg bg-surface hover-surface ink transition"
                >
                  {lang === "en" ? "Cancel" : "Batal"}
                </button>
              </div>
            )}
          </div>
        </div>

        {(backupMessage || lastBackupAt || offlineStatus) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs mb-3">
            {backupMessage && (
              <span className="text-emerald-400 animate-fadeIn">{backupMessage}</span>
            )}
            {offlineStatus && (
              <span className="text-sky-400 flex items-center gap-1 animate-fadeIn">
                <CheckCircle2 className="w-3.5 h-3.5" /> {offlineStatus}
              </span>
            )}
            {lastBackupAt && (
              <span className="ink-2 font-mono">
                {lang === "en" ? "Last JSON backup:" : "Backup terakhir:"}{" "}
                {lastBackupAt.slice(0, 16).replace("T", " ")} UTC
              </span>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 border b-hairline rounded bg-panel divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)] mb-4 tnum font-mono">
          <div className="p-3">
            <div className="text-[10px] uppercase tracking-wider ink-3">
              {lang === "en" ? "Retention 7d" : "Retensi 7h"}
            </div>
            <div className="text-lg font-medium ink">
              {retention7d && retention7d.retentionPct !== null ? `${retention7d.retentionPct}%` : "—"}
            </div>
            <div className="text-[10px] ink-3">
              {retention7d ? `${retention7d.total} ${lang === "en" ? "reviews" : "ulasan"}` : "0"}
            </div>
          </div>
          <div className="p-3">
            <div className="text-[10px] uppercase tracking-wider ink-3">
              {lang === "en" ? "Retention 30d" : "Retensi 30h"}
            </div>
            <div className="text-lg font-medium ink">
              {retention30d && retention30d.retentionPct !== null ? `${retention30d.retentionPct}%` : "—"}
            </div>
            <div className="text-[10px] ink-3">
              {retention30d ? `${retention30d.total} ${lang === "en" ? "reviews" : "ulasan"}` : "0"}
            </div>
          </div>
          <div className="p-3">
            <div className="text-[10px] uppercase tracking-wider ink-3">
              {lang === "en" ? "Avg Response" : "Rata Respons"}
            </div>
            <div className="text-lg font-medium ink">
              {retention30d && retention30d.avgElapsedSec !== null
                ? `${retention30d.avgElapsedSec}s`
                : "—"}
            </div>
            <div className="text-[10px] ink-3">30d window</div>
          </div>
          <div className="p-3">
            <div className="text-[10px] uppercase tracking-wider ink-3">
              {lang === "en" ? "Active Leeches" : "Kartu Leech"}
            </div>
            <div className="text-lg font-medium ink">{leechCount}</div>
            <div className="text-[10px] ink-3">≥4 lapses / 14d</div>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4">
          {weeklyChart.map((d) => {
            const heightPct = Math.min(100, Math.round((d.hours / d.target) * 100));
            return (
              <div
                key={d.date}
                className="flex flex-col items-center gap-2 h-full justify-end"
                title={`${d.date}: ${d.hours} ${t("hoursUnitShort")}`}
              >
                <span className="text-xs font-mono ink-2">
                  {d.hours}
                  {t("hourLetter")}
                </span>
                <div className="w-full max-w-[40px] bg-surface rounded-t-lg h-full flex items-end overflow-hidden">
                  <div
                    className={`w-full ${accentBg} rounded-t-lg transition-all duration-300`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span className="text-xs font-medium ink-2">{d.label}</span>
              </div>
            );
          })}
        </div>

        {/* 14-Day Heatmap */}
        <div className="mt-6 pt-5 border-t b-hairline flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold ink-2">{t("heatmapTitle")}</span>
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
                  : "bg-surface";
              return (
                <div
                  key={cell.date}
                  title={`${cell.date}: ${cell.hours} ${t("hoursUnitShort")}`}
                  className={`w-6 h-6 rounded-md border b-strong transition hover:scale-110 ${intensity}`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Exam Records & Tier Certification */}
      <section className="bg-panel border b-hairline rounded-md p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className={`w-5 h-5 ${accentText}`} />
            <h3 className="font-semibold">
              {lang === "en" ? "Recorded Exam Mastery" : "Rekor Kelulusan Ujian"}
            </h3>
          </div>
          <span className="text-xs font-mono ink-2">
            {examEntries.length} {lang === "en" ? "tiers passed" : "level lulus"}
          </span>
        </div>

        {examEntries.length === 0 ? (
          <p className="text-xs ink-2">
            {lang === "en"
              ? "No tier certification exam recorded yet. Pass N5 (80%+) or HSK 1 (75%+) in Mock Test to unlock higher tiers."
              : "Belum ada rekor kelulusan tryout resmi. Luluskan simulasi N5 (>=80%) atau HSK 1 (>=75%) di menu Simulasi Ujian."}
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {examEntries.map(([key, bestPct]) => {
              const [prog, tier] = key.split(":");
              return (
                <div
                  key={key}
                  className="bg-canvas border b-hairline rounded-xl px-3 py-2.5 flex items-center justify-between"
                >
                  <div>
                    <div className="text-[10px] font-mono uppercase ink-3">{prog}</div>
                    <div className="text-sm font-bold ink">{tier}</div>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400">{bestPct}%</span>
                </div>
              );
            })}
          </div>
        )}

        {mockHistory.length > 0 && (
          <div className="pt-3 border-t b-hairline space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-wider ink-2">
              {lang === "en" ? "Recent Practice Attempts" : "Riwayat Tryout Terbaru"}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {mockHistory.slice(0, 6).map((m) => (
                <div
                  key={m.id}
                  className="bg-canvas border b-hairline rounded-xl px-3 py-2 flex items-center justify-between text-xs font-mono"
                >
                  <span className="ink-2">
                    {m.date} · {m.program} {m.level}
                    {m.timed ? " ⏱" : ""}
                  </span>
                  <span
                    className={`font-bold ${
                      m.pct >= 75 ? "text-emerald-400" : "text-amber-400"
                    }`}
                  >
                    {m.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Storage Quota Meter & Profile Switcher */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-panel border b-hairline rounded-md p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold ink">
                {lang === "en" ? "Local Storage Quota" : "Kuota Penyimpanan Lokal"}
              </h3>
              <p className="text-[11px] ink-3 font-mono tnum">
                {formatBytesCompact(quota.usedBytes)} / {formatBytesCompact(quota.quotaBytes)} ({quota.usedPct}%)
              </p>
            </div>
            <button
              type="button"
              onClick={handlePruneLogs}
              className="px-2.5 py-1 rounded border b-hairline bg-canvas hover-surface text-[11px] font-mono ink-2 hover:ink"
            >
              {lang === "en" ? "Prune >180d" : "Pangkas >180h"}
            </button>
          </div>
          <div className="w-full h-2 rounded bg-surface overflow-hidden">
            <div
              className={`h-full transition-all ${
                quota.nearLimit ? "bg-amber-500" : accentBg
              }`}
              style={{ width: `${Math.max(2, quota.usedPct)}%` }}
            />
          </div>
          {quota.nearLimit && (
            <p className="text-[11px] text-amber-400">
              {lang === "en"
                ? "Storage is above 75%. Export a JSON backup and prune old logs."
                : "Penyimpanan melebihi 75%. Ekspor backup JSON dan pangkas log lama."}
            </p>
          )}
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] font-mono ink-2 tnum pt-1">
            {quota.breakdown.slice(0, 6).map((b) => (
              <div key={b.key} className="flex justify-between">
                <span className="truncate pr-2">{b.label}</span>
                <span className="ink-3">{formatBytesCompact(b.bytes)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-panel border b-hairline rounded-md p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Users className={`w-4 h-4 ${accentText}`} />
            <h3 className="text-sm font-semibold ink">
              {lang === "en" ? "Study Profile" : "Profil Belajar"}
            </h3>
          </div>
          <p className="text-xs ink-2">
            {lang === "en"
              ? "Switch isolated localStorage namespaces without mixing decks or exam history."
              : "Ganti ruang penyimpanan terpisah agar dek dan riwayat ujian tidak tercampur."}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {profiles.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={activeProfile === p.id}
                onClick={() => handleSwitchProfile(p.id)}
                className={`px-2.5 py-2 rounded border text-xs font-mono transition ${
                  activeProfile === p.id
                    ? "border-[var(--ink)] bg-surface ink font-semibold"
                    : "b-hairline bg-canvas ink-2 hover-surface"
                }`}
              >
                <div>{p.name}</div>
                <div className="text-[10px] ink-3">{p.focus}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Stack */}
      {onApplyBackupPayload && (
        <EncryptedSyncPanel
          todayStr={todayStr}
          lang={lang}
          onApplyBackupPayload={onApplyBackupPayload}
        />
      )}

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
            name: "Tutor & Quick Quiz",
            desc: t("stackTeacherDesc"),
            status: t("stackActive"),
            icon: Gamepad2,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.name}
              className="bg-panel border b-hairline rounded-md p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <Icon className={`w-5 h-5 ${accentText}`} />
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface ink-2">
                  {item.status}
                </span>
              </div>
              <h4 className="font-semibold text-sm">{item.name}</h4>
              <p className="text-xs ink-2">{item.desc}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}
