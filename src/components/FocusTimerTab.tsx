import { Bell, BellOff, Pause, Play, RotateCcw } from "lucide-react";
import { useI18n } from "../i18n/I18nContext";

interface FocusTimerTabProps {
  mins: string;
  secs: string;
  sessionsDone: number;
  timerPreset: number;
  timerRunning: boolean;
  timerSoundEnabled: boolean;
  accentBg: string;
  accentBorder: string;
  onToggleSound: () => void;
  onSelectPreset: (sec: number) => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
}

export default function FocusTimerTab({
  mins,
  secs,
  sessionsDone,
  timerPreset,
  timerRunning,
  timerSoundEnabled,
  accentBorder,
  onToggleSound,
  onSelectPreset,
  onToggleTimer,
  onResetTimer,
}: FocusTimerTabProps) {
  const { t, lang } = useI18n();
  const isEn = lang === "en";
  const remainingSecs = Number(mins) * 60 + Number(secs);
  const ratio =
    timerPreset > 0
      ? Math.max(0, Math.min(1, 1 - remainingSecs / timerPreset))
      : 0;
  const pct = Math.round(ratio * 100);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <div className="max-w-xl mx-auto bg-panel border b-hairline rounded p-6 sm:p-8 text-center space-y-6 animate-fadeIn">
      <div className="flex items-start justify-between gap-3 text-left pb-4 border-b b-hairline">
        <div>
          <h2 className="text-lg font-semibold tracking-tight ink">{t("timerHeading")}</h2>
          <p className="text-xs ink-2 mt-0.5">{t("timerDesc")}</p>
        </div>
        <button
          type="button"
          onClick={onToggleSound}
          className="px-2.5 py-1.5 rounded border b-hairline bg-canvas hover-surface text-xs font-mono flex items-center gap-1.5 ink-2 hover:ink shrink-0"
          title={t("bellOn")}
        >
          {timerSoundEnabled ? (
            <>
              <Bell className="w-3.5 h-3.5 c-zh" /> {t("bellOn")}
            </>
          ) : (
            <>
              <BellOff className="w-3.5 h-3.5 ink-3" /> {t("bellOff")}
            </>
          )}
        </button>
      </div>

      {/* Precision SVG Progress Dial */}
      <div className="py-6 bg-canvas rounded border b-hairline flex flex-col items-center justify-center">
        <div className="relative w-36 h-36 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128" aria-hidden="true">
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke="var(--border)"
              strokeWidth="4"
            />
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke={timerRunning ? "#F59E0B" : "var(--ink)"}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: "stroke-dashoffset 0.35s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center tnum">
            <span className="font-mono text-3xl font-bold ink tracking-tight">
              {mins}:{secs}
            </span>
            <span className="font-mono text-[10px] ink-3 uppercase mt-0.5">
              {pct}%
            </span>
          </div>
        </div>
        <p className="text-xs ink-3 mt-4 font-mono tnum">
          {t("sessionsTodayLabel")}: <strong className="ink">{sessionsDone}</strong> (+
          {sessionsDone * 100} XP)
        </p>
      </div>

      {/* Preset Durations including 15m Quick Sprint */}
      <div className="flex justify-center gap-2 flex-wrap">
        {[
          { label: isEn ? "15m Sprint" : "15m Kilat", sec: 15 * 60 },
          { label: t("preset25"), sec: 25 * 60 },
          { label: t("preset50"), sec: 50 * 60 },
          { label: t("preset60"), sec: 60 * 60 },
          { label: t("preset90"), sec: 90 * 60 },
        ].map((preset) => (
          <button
            key={preset.sec}
            type="button"
            onClick={() => onSelectPreset(preset.sec)}
            className={`px-3 py-1.5 rounded text-xs font-mono border transition ${
              timerPreset === preset.sec
                ? `${accentBorder} bg-surface ink font-semibold`
                : "b-hairline bg-canvas ink-3 hover:ink"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={onToggleTimer}
          className={`flex-1 py-3 rounded font-semibold text-xs flex items-center justify-center gap-2 transition ${
            timerRunning
              ? "border b-strong bg-surface ink hover-surface"
              : "btn-solid"
          }`}
        >
          {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {timerRunning ? t("pauseTimer") : t("startFocus")}
        </button>
        <button
          type="button"
          onClick={onResetTimer}
          className="px-4 py-3 rounded border b-hairline bg-canvas hover-surface ink-2 hover:ink font-semibold text-xs flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> {t("reset")}
        </button>
      </div>
    </div>
  );
}
