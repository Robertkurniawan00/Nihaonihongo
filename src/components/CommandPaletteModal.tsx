import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import type { Flashcard, ProgramType } from "../data/curriculumData";
import { GRAMMAR_MODULES, READING_PASSAGES } from "../data/authenticModules";
import { useFocusTrap } from "../hooks/useFocusTrap";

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
  onToggleDensity?: () => void;
  onExportStudyGuide?: () => void;
  onOpenOnboarding?: () => void;
  onOpenDictionary?: () => void;
  onPrintPage?: () => void;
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
  onToggleDensity,
  onExportStudyGuide,
  onOpenOnboarding,
  onOpenDictionary,
  onPrintPage,
  onSpeak,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(open, dialogRef);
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
        subtitle: "Alt+1",
        action: () => onSelectTab("dashboard"),
      },
      {
        id: "nav-teacher",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Virtual Tutor & Conjugation/Sandhi Lab" : "Tutor Virtual & Lab Konjugasi/Nada",
        subtitle: "Alt+2",
        action: () => onSelectTab("teacher"),
      },
      {
        id: "nav-modules",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Practice Modules (Textbooks, Reading, Writing)" : "Materi & Latihan (Buku Teks, Bacaan, Tulis)",
        subtitle: "Alt+3",
        action: () => onSelectTab("modules"),
      },
      {
        id: "nav-srs",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "FSRS-4.5 / SM-2 Spaced Repetition Flashcards" : "Kartu Kata SRS (FSRS-4.5 / SM-2)",
        subtitle: "Alt+4",
        action: () => onSelectTab("srs"),
      },
      {
        id: "nav-listening",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Listening, Shadowing & Dictation" : "Studio Dengar, Shadowing & Dikte",
        subtitle: "Alt+5",
        action: () => onSelectTab("listening"),
      },
      {
        id: "nav-mocktest",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Mock Certification Exams (25Q / section)" : "Ujian Simulasi Sertifikasi (25 soal/sesi)",
        subtitle: "Alt+6",
        action: () => onSelectTab("mocktest"),
      },
      {
        id: "nav-battle",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Speed Recall Drill" : "Latihan Recall Cepat",
        subtitle: "Alt+7",
        action: () => onSelectTab("battle"),
      },
      {
        id: "nav-timer",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Focus Timer & Guided 25m Block" : "Timer Fokus & Sesi Terpandu 25m",
        subtitle: "Alt+8",
        action: () => onSelectTab("timer"),
      },
      {
        id: "nav-analytics",
        category: isEn ? "View" : "Tampilan",
        title: isEn ? "Statistics, Storage Quota & Backup" : "Statistik, Kuota Penyimpanan & Backup",
        subtitle: "Alt+9",
        action: () => onSelectTab("analytics"),
      },
      {
        id: "sys-theme",
        category: isEn ? "Action" : "Aksi",
        title: isEn ? "Toggle Theme (Dark / Paper)" : "Ganti Tema (Gelap / Kertas)",
        subtitle: "T",
        action: () => onToggleTheme(),
      },
    ];

    if (onOpenDictionary) {
      navItems.unshift({
        id: "sys-dict",
        category: isEn ? "Action" : "Aksi",
        title: isEn ? "Offline Dictionary (Built-in + JMdict / CC-CEDICT)" : "Kamus Offline (Bawaan + JMdict / CC-CEDICT)",
        subtitle: "Alt+L",
        action: () => onOpenDictionary(),
      });
    }
    if (onToggleDensity) {
      navItems.push({
        id: "sys-density",
        category: isEn ? "Action" : "Aksi",
        title: isEn ? "Toggle Compact / Comfortable Density" : "Ganti Kerapatan UI (Kompak / Nyaman)",
        subtitle: "Alt+D",
        action: () => onToggleDensity(),
      });
    }
    if (onExportStudyGuide) {
      navItems.push({
        id: "sys-export-md",
        category: isEn ? "Action" : "Aksi",
        title: isEn ? "Export Weak Cards & Notes (.md)" : "Ekspor Kartu Lemah & Catatan (.md)",
        subtitle: "Markdown",
        action: () => onExportStudyGuide(),
      });
    }
    if (onPrintPage) {
      navItems.push({
        id: "sys-print",
        category: isEn ? "Action" : "Aksi",
        title: isEn ? "Print Current Sheet / Save PDF" : "Cetak Halaman / Simpan PDF",
        subtitle: "Print",
        action: () => onPrintPage(),
      });
    }
    if (onOpenOnboarding) {
      navItems.push({
        id: "sys-onboarding",
        category: isEn ? "Action" : "Aksi",
        title: isEn ? "Setup Goal & Level Placement Test" : "Atur Target & Tes Penempatan Level",
        subtitle: isEn ? "Wizard" : "Panduan",
        action: () => onOpenOnboarding(),
      });
    }

    const grammarItems: CommandItem[] = GRAMMAR_MODULES.filter((g) => g.program === program).map(
      (g) => ({
        id: `gram-${g.id}`,
        category: isEn ? `Grammar ${g.level}` : `Tata Bahasa ${g.level}`,
        title: g.pattern,
        subtitle: g.meaning,
        action: () => {
          onSelectTab("modules");
        },
      })
    );

    const readingItems: CommandItem[] = READING_PASSAGES.filter((r) => r.program === program).map(
      (r) => ({
        id: `read-${r.id}`,
        category: isEn ? `Reading ${r.level}` : `Bacaan ${r.level}`,
        title: r.title,
        subtitle: r.level,
        action: () => {
          onSelectTab("modules");
        },
      })
    );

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

    const combined = [...navItems, ...grammarItems, ...readingItems, ...cardItems];
    if (!q) return combined.slice(0, 14);
    return combined
      .filter(
        (it) =>
          it.title.toLowerCase().includes(q) ||
          it.subtitle.toLowerCase().includes(q) ||
          it.category.toLowerCase().includes(q)
      )
      .slice(0, 18);
  }, [
    query,
    isEn,
    cards,
    program,
    onSelectTab,
    onToggleTheme,
    onToggleDensity,
    onExportStudyGuide,
    onOpenOnboarding,
    onOpenDictionary,
    onPrintPage,
    onSpeak,
  ]);

  if (!open) return null;

  const safeIdx = Math.min(selectedIdx, Math.max(0, items.length - 1));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center pt-[12vh] px-4 no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl border b-strong rounded bg-panel overflow-hidden"
      >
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
                ? "Search actions, grammar, reading, or flashcards..."
                : "Cari aksi, tata bahasa, bacaan, atau kartu kata..."
            }
            className="flex-1 bg-transparent text-sm ink placeholder:text-[var(--ink-3)] focus:outline-none"
          />
          <span className="kbd">ESC</span>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-[var(--border)]">
          {items.length === 0 ? (
            <div className="p-5 text-xs ink-3 text-center">
              {isEn ? "No matching commands or content found." : "Tidak ada hasil yang cocok."}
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
                <div className="min-w-0 pr-3 truncate">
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
