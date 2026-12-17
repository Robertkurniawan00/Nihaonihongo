import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import type { Flashcard, ProgramType } from "../data/curriculumData";

export interface CommandItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  action: () => void;
}

interface CommandPaletteModalProps {
  open: boolean;
  lang: "id" | "en";
  program: ProgramType;
  cards: Flashcard[];
  onClose: () => void;
  onSelectTab: (tab: string) => void;
  onToggleTheme: () => void;
  onSpeak: (text: string, prog: ProgramType) => void;
}

export default function CommandPaletteModal({
  open,
  lang,
  program,
  cards,
  onClose,
  onSelectTab,
  onToggleTheme,
  onSpeak,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isEn = lang === "en";

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const q = query.trim().toLowerCase();
    const navItems: CommandItem[] = [
      {
        id: "nav-dashboard",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Home & Mastery Overview" : "Beranda & Ikhtisar Progres",
        subtitle: "Ctrl/Cmd+K · 1",
        action: () => onSelectTab("dashboard"),
      },
      {
        id: "nav-teacher",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Virtual Tutor & Conjugation/Sandhi Lab" : "Tutor Virtual & Lab Konjugasi/Nada",
        subtitle: "2",
        action: () => onSelectTab("teacher"),
      },
      {
        id: "nav-modules",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Practice Modules (Textbooks, Reading, Writing)" : "Materi & Latihan (Buku Teks, Bacaan, Tulis)",
        subtitle: "3",
        action: () => onSelectTab("modules"),
      },
      {
        id: "nav-srs",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "SM-2 Spaced Repetition Flashcards" : "Kartu Kata SM-2 SRS",
        subtitle: "4",
        action: () => onSelectTab("srs"),
      },
      {
        id: "nav-listening",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Listening, Shadowing & Dictation" : "Studio Dengar, Shadowing & Dikte",
        subtitle: "5",
        action: () => onSelectTab("listening"),
      },
      {
        id: "nav-mocktest",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Mock Certification Exams" : "Ujian Simulasi Sertifikasi",
        subtitle: "6",
        action: () => onSelectTab("mocktest"),
      },
      {
        id: "nav-battle",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Quick Quiz & Mistake Blitz" : "Kuis Cepat RPG",
        subtitle: "7",
        action: () => onSelectTab("battle"),
      },
      {
        id: "nav-analytics",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Statistics, Backup JSON & Offline Cache" : "Statistik, Backup JSON & Cache Offline",
        subtitle: "0",
        action: () => onSelectTab("analytics"),
      },
      {
        id: "sys-theme",
        category: isEn ? "Theme" : "Tema",
        title: isEn
          ? "Cycle Studio Theme (Doraemon Sky / Midnight / Washi)"
          : "Ganti Tema Studio (Doraemon Sky / Malam / Washi)",
        subtitle: "T",
        action: () => onToggleTheme(),
      },
    ];

    const cardItems: CommandItem[] = cards
      .filter((c) => c.program === program)
      .map((c) => ({
        id: `card-${c.id}`,
        category: `${c.program} ${c.level}`,
        title: `${c.character} (${c.reading})`,
        subtitle: isEn && c.meaningEn ? c.meaningEn : c.meaning,
        action: () => {
          onSpeak(c.character, c.program);
          onSelectTab("srs");
        },
      }));

    const combined = [...navItems, ...cardItems];
    if (!q) return combined.slice(0, 12);
    return combined
      .filter(
        (it) =>
          it.title.toLowerCase().includes(q) ||
          it.subtitle.toLowerCase().includes(q) ||
          it.category.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, isEn, cards, program, onSelectTab, onToggleTheme, onSpeak]);

  if (!open) return null;

  const safeIdx = Math.min(selectedIdx, Math.max(0, items.length - 1));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center pt-[12vh] px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div className="w-full max-w-xl border b-strong rounded bg-panel overflow-hidden">
        <div className="flex items-center px-3.5 py-2.5 border-b b-hairline gap-2.5">
          <Search className="w-4 h-4 ink-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIdx((prev) => (prev + 1) % Math.max(1, items.length));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIdx((prev) => (prev - 1 + Math.max(1, items.length)) % Math.max(1, items.length));
              } else if (e.key === "Enter" && items[safeIdx]) {
                e.preventDefault();
                items[safeIdx].action();
                onClose();
              } else if (e.key === "Escape") {
                e.preventDefault();
                onClose();
              }
            }}
            placeholder={
              isEn
                ? "Type a command, vocabulary, or view name..."
                : "Ketik perintah, kosakata, atau nama modul..."
            }
            className="flex-1 bg-transparent text-sm ink placeholder:text-[var(--ink-3)] focus:outline-none"
          />
          <span className="kbd">ESC</span>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-[var(--border)]">
          {items.length === 0 ? (
            <div className="p-5 text-xs ink-3 text-center">
              {isEn ? "No matching commands or vocabulary found." : "Tidak ada hasil yang cocok."}
            </div>
          ) : (
            items.map((it, idx) => (
              <button
                key={it.id}
                type="button"
                onClick={() => {
                  it.action();
                  onClose();
                }}
                className={`w-full px-3.5 py-2.5 flex items-center justify-between text-left text-xs transition-colors ${
                  idx === safeIdx ? "bg-surface ink" : "ink-2 hover-surface"
                }`}
              >
                <div className="min-w-0 pr-3">
                  <span className="font-medium ink">{it.title}</span>
                  <span className="ink-3 ml-2">{it.subtitle}</span>
                </div>
                <span className="font-mono text-[10px] ink-3 shrink-0">{it.category}</span>
              </button>
            ))
          )}
        </div>

        <div className="px-3.5 py-2 border-t b-hairline bg-surface flex items-center justify-between font-mono text-[10px] ink-3">
          <span>{isEn ? "↑↓ Navigate · ↵ Select" : "↑↓ Navigasi · ↵ Pilih"}</span>
          <span>NihaoNihongo Command Palette</span>
        </div>
      </div>
    </div>
  );
}
