import { Trash2 } from "lucide-react";
import type { Flashcard } from "../data/curriculumData";

interface SrsBulkDeckTableProps {
  cards: Flashcard[];
  searchQuery: string;
  lang: "id" | "en";
  onClose: () => void;
  onToggleSuspendCard?: (cardId: number) => void;
  onDeleteCard: (cardId: number) => void;
}

export default function SrsBulkDeckTable({
  cards,
  searchQuery,
  lang,
  onClose,
  onToggleSuspendCard,
  onDeleteCard,
}: SrsBulkDeckTableProps) {
  const q = searchQuery.trim().toLowerCase();
  const suspendedCount = cards.filter((c) => c.suspended).length;
  const visible = cards
    .filter((c) => {
      if (!q) return true;
      return (
        c.character.toLowerCase().includes(q) ||
        c.reading.toLowerCase().includes(q) ||
        c.meaning.toLowerCase().includes(q)
      );
    })
    .slice(0, 120);

  return (
    <div className="bg-panel border b-hairline rounded-md p-4 space-y-2 max-h-80 overflow-y-auto">
      <div className="flex items-center justify-between text-xs font-mono ink-2">
        <span>
          {lang === "en"
            ? `Deck Table (${cards.length} total · ${suspendedCount} suspended)`
            : `Tabel Dek (${cards.length} total · ${suspendedCount} ditangguhkan)`}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="ink-3 hover:ink underline"
        >
          {lang === "en" ? "Close" : "Tutup"}
        </button>
      </div>
      <div className="divide-y divide-[var(--border)] text-xs">
        {visible.map((c) => (
          <div key={c.id} className="py-1.5 flex items-center justify-between gap-2">
            <div className={`min-w-0 truncate ${c.suspended ? "opacity-50 line-through" : ""}`}>
              <span className="font-mono text-[10px] ink-3 mr-1.5">[{c.level}]</span>
              <strong className="ink mr-1.5">{c.character}</strong>
              <span className="ink-2">{c.meaning}</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px]">
              {onToggleSuspendCard && (
                <button
                  type="button"
                  onClick={() => onToggleSuspendCard(c.id)}
                  className="px-2 py-0.5 rounded border b-hairline bg-canvas hover:b-strong ink-2"
                >
                  {c.suspended
                    ? lang === "en"
                      ? "Resume"
                      : "Aktifkan"
                    : lang === "en"
                    ? "Suspend"
                    : "Tangguhkan"}
                </button>
              )}
              {c.isCustom && (
                <button
                  type="button"
                  onClick={() => onDeleteCard(c.id)}
                  className="px-1.5 py-0.5 rounded border border-rose-700/50 text-rose-400 hover:bg-rose-950/40"
                  title={lang === "en" ? "Delete custom card" : "Hapus kartu kustom"}
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
