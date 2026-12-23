import { useRef } from "react";
import { X } from "lucide-react";
import { useFocusTrap } from "../hooks/useFocusTrap";

interface ShortcutsModalProps {
  open: boolean;
  lang: "id" | "en";
  onClose: () => void;
}

export default function ShortcutsModal({ open, lang, onClose }: ShortcutsModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(open, dialogRef);

  if (!open) return null;
  const isEn = lang === "en";

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? "Keyboard Shortcuts" : "Pintasan Keyboard"}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md border b-strong rounded bg-panel overflow-hidden"
      >
        <div className="px-4 py-3 border-b b-hairline flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider ink">
            {isEn ? "Keyboard Shortcuts" : "Pintasan Keyboard"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="ink-3 hover:ink inline-flex items-center gap-1 text-xs font-mono"
            aria-label={isEn ? "Close shortcuts dialog" : "Tutup dialog pintasan"}
          >
            <span>ESC</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-4 space-y-4 text-xs">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider ink-3 mb-2">
              {isEn ? "Global Navigation" : "Navigasi Global"}
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="ink-2">{isEn ? "Command Palette" : "Palet Perintah"}</span>
                <span>
                  <span className="kbd">Ctrl/⌘+K</span> / <span className="kbd">/</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="ink-2">{isEn ? "Offline Dictionary" : "Kamus Offline"}</span>
                <span className="kbd">Alt+L</span>
              </div>
              <div className="flex justify-between">
                <span className="ink-2">{isEn ? "Switch Workspace Tab" : "Pindah Tab Ruang Kerja"}</span>
                <span className="kbd">Alt+1–9</span>
              </div>
              <div className="flex justify-between">
                <span className="ink-2">
                  {isEn ? "Toggle Theme (Dark / Paper)" : "Ganti Tema (Gelap / Kertas)"}
                </span>
                <span className="kbd">T</span>
              </div>
              <div className="flex justify-between">
                <span className="ink-2">
                  {isEn ? "Toggle Compact Density" : "Mode Kerapatan Kompak"}
                </span>
                <span className="kbd">Alt+D</span>
              </div>
              <div className="flex justify-between">
                <span className="ink-2">{isEn ? "Open Shortcuts Help" : "Bantuan Pintasan"}</span>
                <span className="kbd">?</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t b-hairline">
            <div className="font-mono text-[10px] uppercase tracking-wider ink-3 mb-2">
              {isEn ? "SRS Flashcards (FSRS-4.5 / SM-2)" : "Ulasan Kartu SRS (FSRS-4.5 / SM-2)"}
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="ink-2">{isEn ? "Flip Card" : "Balik Kartu"}</span>
                <span className="kbd">Space</span>
              </div>
              <div className="flex justify-between">
                <span className="ink-2">{isEn ? "Rate (Again / Hard / Good / Easy)" : "Nilai (Ulang / Sulit / Baik / Mudah)"}</span>
                <span>
                  <span className="kbd">1</span> <span className="kbd">2</span> <span className="kbd">3</span>{" "}
                  <span className="kbd">4</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="ink-2">{isEn ? "Mobile Swipe" : "Geser Ponsel"}</span>
                <span className="font-mono text-[10px] ink-3">← Again · → Good · ↑ Easy</span>
              </div>
              <div className="flex justify-between">
                <span className="ink-2">{isEn ? "Audio (Normal / Slow 0.75x)" : "Audio (Normal / Lambat 0.75x)"}</span>
                <span>
                  <span className="kbd">A</span> / <span className="kbd">S</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="ink-2">{isEn ? "Undo Last Rating" : "Urungkan Penilaian Terakhir"}</span>
                <span className="kbd">Z</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t b-hairline">
            <div className="font-mono text-[10px] uppercase tracking-wider ink-3 mb-2">
              {isEn ? "Mock Exam & Listening" : "Ujian Simulasi & Audio"}
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="ink-2">{isEn ? "Move Question" : "Pindah Soal"}</span>
                <span>
                  <span className="kbd">↑/↓</span> {isEn ? "or" : "atau"} <span className="kbd">J/K</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="ink-2">{isEn ? "Play Question Audio" : "Putar Audio Soal"}</span>
                <span className="kbd">P</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
