import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, Download, RotateCcw } from "lucide-react";
import { TRANSLATIONS, type AppLang } from "../i18n/translations";
import { exportAllBackupJson } from "../utils/storage";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

function detectStoredLang(): AppLang {
  try {
    const raw = localStorage.getItem("nihaonihongo_prefs_v1");
    if (raw) {
      const parsed = JSON.parse(raw) as { lang?: string };
      if (parsed.lang === "en") return "en";
    }
  } catch {
    // ignore storage errors
  }
  return "id";
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: "" };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || "Unexpected render error" };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("NihaoNihongo ErrorBoundary caught:", error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const t = TRANSLATIONS[detectStoredLang()];
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-zinc-900 border border-rose-500/40 rounded-2xl p-6 space-y-4 text-center shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6 text-rose-400" />
          </div>
          <h1 className="text-lg font-bold">{t.errTitle}</h1>
          <p className="text-xs text-zinc-400 leading-relaxed">{t.errDesc}</p>
          {this.state.message && (
            <pre className="text-[11px] font-mono bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-rose-300 overflow-x-auto text-left">
              {this.state.message}
            </pre>
          )}
          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 text-zinc-950 font-semibold text-xs flex items-center justify-center gap-1.5 hover:opacity-90 transition"
            >
              <RotateCcw className="w-4 h-4" /> {t.errReload}
            </button>
            <button
              type="button"
              onClick={() => {
                try {
                  const json = exportAllBackupJson();
                  const blob = new Blob([json], { type: "application/json;charset=utf-8;" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = "nihaonihongo_emergency_backup.json";
                  a.click();
                  URL.revokeObjectURL(url);
                } catch {
                  // ignore if storage corrupted
                }
              }}
              className="py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <Download className="w-4 h-4" /> Backup JSON
            </button>
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem("nihaonihongo_prefs_v1");
                window.location.reload();
              }}
              className="py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-xs transition"
            >
              {t.errClearReset}
            </button>
          </div>
        </div>
      </div>
    );
  }
}
