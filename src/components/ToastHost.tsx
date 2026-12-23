import { X } from "lucide-react";
import type { ToastMessage } from "../hooks/useToast";

interface ToastHostProps {
  toasts: ToastMessage[];
  onDismiss: (id: number) => void;
}

export default function ToastHost({ toasts, onDismiss }: ToastHostProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none no-print"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => {
        const dotColor =
          toast.tone === "success"
            ? "bg-emerald-500"
            : toast.tone === "warn"
            ? "bg-amber-500"
            : toast.tone === "error"
            ? "bg-rose-500"
            : "bg-[var(--ink-2)]";
        return (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-md border b-strong bg-panel ink text-xs animate-fadeIn"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`} />
              <span className="leading-snug break-words">{toast.message}</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {toast.actionLabel && toast.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    toast.onAction?.();
                    onDismiss(toast.id);
                  }}
                  className="px-2 py-1 rounded border b-strong bg-surface hover-surface font-mono text-[11px] font-medium ink"
                >
                  {toast.actionLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                className="p-0.5 rounded hover-surface ink-3 hover:ink"
                aria-label="Close notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
