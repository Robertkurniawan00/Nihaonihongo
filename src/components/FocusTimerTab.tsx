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
  accentBg,
  accentBorder,
  onToggleSound,
  onSelectPreset,
  onToggleTimer,
  onResetTimer,
}: FocusTimerTabProps) {
  const { t } = useI18n();
  return (
    <div className="max-w-xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center space-y-6 animate-fadeIn">
      <div className="flex items-start justify-between gap-3 text-left">
        <div>
          <h2 className="text-xl font-bold">{t("timerHeading")}</h2>
          <p className="text-sm text-zinc-400 mt-1">{t("timerDesc")}</p>
        </div>
        <button
          type="button"
          onClick={onToggleSound}
          className="px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-600 text-xs font-semibold flex items-center gap-1.5 text-zinc-300 shrink-0"
          title={t("bellOn")}
        >
          {timerSoundEnabled ? (
            <>
              <Bell className="w-3.5 h-3.5 text-amber-400" /> {t("bellOn")}
            </>
          ) : (
            <>
              <BellOff className="w-3.5 h-3.5 text-zinc-500" /> {t("bellOff")}
            </>
          )}
        </button>
      </div>

      <div className="py-10 bg-zinc-950 rounded-2xl border border-zinc-800">
        <div className="font-mono text-6xl sm:text-7xl font-bold text-amber-400 tracking-wider">
          {mins}:{secs}
        </div>
        <p className="text-xs text-zinc-500 mt-3 font-mono">
          {t("sessionsTodayLabel")}: {sessionsDone} (+{sessionsDone * 100} XP)
        </p>
      </div>

      <div className="flex justify-center gap-2 flex-wrap">
        {[
          { label: t("preset25"), sec: 25 * 60 },
          { label: t("preset50"), sec: 50 * 60 },
          { label: t("preset60"), sec: 60 * 60 },
          { label: t("preset90"), sec: 90 * 60 },
        ].map((preset) => (
          <button
            key={preset.sec}
            type="button"
            onClick={() => onSelectPreset(preset.sec)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
              timerPreset === preset.sec
                ? `${accentBorder} bg-zinc-800 text-white`
                : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onToggleTimer}
          className={`flex-1 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition ${
            timerRunning
              ? "bg-zinc-700 hover:bg-zinc-600 text-white"
              : `${accentBg} text-zinc-950 hover:opacity-90`
          }`}
        >
          {timerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          {timerRunning ? t("pauseTimer") : t("startFocus")}
        </button>
        <button
          type="button"
          onClick={onResetTimer}
          className="px-5 py-3.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-sm flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" /> {t("reset")}
        </button>
      </div>
    </div>
  );
}
