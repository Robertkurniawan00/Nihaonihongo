import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import {
  Volume2,
  Plus,
  Trash2,
  RotateCcw,
  CheckCircle2,
  Download,
  Upload,
  Search,
  Pencil,
  Check,
  X,
  ArrowLeftRight,
} from "lucide-react";
import { Flashcard, ProgramType } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";
import {
  isProgramLevelLocked,
  type HskTier,
  type JlptTier,
} from "../utils/progression";
import { calculateSm2, getLocalDateISO, ReviewQuality } from "../utils/sm2";
import ProsodyDisplay from "./ProsodyDisplay";

interface SrsFlashcardTabProps {
  program: ProgramType;
  recommendedLevel?: string;
  initialLevelFilter?: string;
  unlockedJlptTiers?: JlptTier[];
  unlockedHskTiers?: HskTier[];
  cards: Flashcard[];
  cardNotes?: Record<string, string>;
  onSaveCardNote?: (cardKey: string, note: string) => void;
  initialDueOnly?: boolean;
  initialNewCap?: number;
  onChangeDueOnlyPref?: (val: boolean) => void;
  onChangeNewCapPref?: (val: number) => void;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  canUndo?: boolean;
  onUndoRate?: () => void;
  onRateCard: (cardId: number, quality: ReviewQuality) => void;
  onAddCard: (
    card: Omit<Flashcard, "id" | "easeFactor" | "intervalDays" | "repetitions" | "nextReview">
  ) => void;
  onImportCards: (
    imported: Omit<Flashcard, "id" | "easeFactor" | "intervalDays" | "repetitions" | "nextReview">[]
  ) => number;
  onUpdateCard?: (
    cardId: number,
    updates: { reading: string; meaning: string; example: string }
  ) => void;
  onDeleteCard: (cardId: number) => void;
  onResetDeck: () => void;
  onSpeak: (text: string, prog: ProgramType, rateOverride?: number) => void;
}

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if ((ch === "," || ch === ";") && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

export default function SrsFlashcardTab({
  program,
  recommendedLevel,
  initialLevelFilter,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  unlockedHskTiers,
  cards,
  cardNotes = {},
  onSaveCardNote,
  initialDueOnly = false,
  initialNewCap = 0,
  onChangeDueOnlyPref,
  onChangeNewCapPref,
  accentBg,
  accentBorder,
  accentText,
  canUndo = false,
  onUndoRate,
  onRateCard,
  onAddCard,
  onImportCards,
  onUpdateCard,
  onDeleteCard,
  onResetDeck,
  onSpeak,
}: SrsFlashcardTabProps) {
  const { t, lang } = useI18n();
  const todayStr = getLocalDateISO();
  const [levelFilter, setLevelFilter] = useState<string>(initialLevelFilter || "ALL");

  useEffect(() => {
    if (initialLevelFilter) {
      setLevelFilter(initialLevelFilter);
      setCardIndex(0);
      setIsFlipped(false);
    }
  }, [initialLevelFilter]);
  const [difficultyFilter, setDifficultyFilter] = useState<"all" | "hard" | "custom">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [dueOnly, setDueOnly] = useState<boolean>(initialDueOnly);
  const [newCardCap, setNewCardCap] = useState<number>(initialNewCap);
  const [reverseMode, setReverseMode] = useState<boolean>(false);
  const [sessionStats, setSessionStats] = useState<{ reviewed: number; passed: number }>({
    reviewed: 0,
    passed: 0,
  });
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [editingCardId, setEditingCardId] = useState<number | null>(null);
  const [editReading, setEditReading] = useState<string>("");
  const [editMeaning, setEditMeaning] = useState<string>("");
  const [editExample, setEditExample] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Clear pending inline edit/delete states whenever filters change
  useEffect(() => {
    setEditingCardId(null);
    setConfirmDeleteId(null);
  }, [levelFilter, searchQuery, difficultyFilter, dueOnly, program]);

  const [newLevel, setNewLevel] = useState<string>(program === "JLPT" ? "N5" : "HSK1");
  const [newChar, setNewChar] = useState<string>("");
  const [newReading, setNewReading] = useState<string>("");
  const [newMeaning, setNewMeaning] = useState<string>("");
  const [newExample, setNewExample] = useState<string>("");
  const [formError, setFormError] = useState<string>("");

  const allProgramCards = useMemo(
    () => cards.filter((c) => c.program === program),
    [cards, program]
  );

  const programCards = useMemo(
    () =>
      allProgramCards.filter(
        (c) => !isProgramLevelLocked(program, c.level, unlockedJlptTiers, unlockedHskTiers)
      ),
    [allProgramCards, program, unlockedJlptTiers, unlockedHskTiers]
  );

  const availableLevels = useMemo(
    () => Array.from(new Set(allProgramCards.map((c) => c.level))),
    [allProgramCards]
  );

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = programCards.filter((c) => {
      const levelOk = levelFilter === "ALL" || c.level === levelFilter;
      const dueOk = !dueOnly || c.nextReview <= todayStr;
      const diffOk =
        difficultyFilter === "all" ||
        (difficultyFilter === "hard" && c.easeFactor < 2.2) ||
        (difficultyFilter === "custom" && Boolean(c.isCustom));
      const queryOk =
        !q ||
        c.character.toLowerCase().includes(q) ||
        c.reading.toLowerCase().includes(q) ||
        c.meaning.toLowerCase().includes(q) ||
        (c.meaningEn ?? "").toLowerCase().includes(q);
      return levelOk && dueOk && diffOk && queryOk;
    });
    if (newCardCap <= 0) return matched;
    let newSeen = 0;
    return matched.filter((c) => {
      if (c.repetitions > 0) return true;
      newSeen += 1;
      return newSeen <= newCardCap;
    });
  }, [programCards, levelFilter, dueOnly, difficultyFilter, searchQuery, todayStr, newCardCap]);

  const dueCount = useMemo(
    () => programCards.filter((c) => c.nextReview <= todayStr).length,
    [programCards, todayStr]
  );

  const queueCounts = useMemo(() => {
    const newCards = filteredCards.filter((c) => c.repetitions === 0).length;
    const learningCards = filteredCards.filter(
      (c) => c.repetitions > 0 && c.intervalDays < 6
    ).length;
    const dueCards = filteredCards.filter(
      (c) => c.intervalDays >= 6 || c.nextReview <= todayStr
    ).length;
    return { newCards, learningCards, dueCards };
  }, [filteredCards, todayStr]);

  const handleUndoLast = useCallback(() => {
    if (!canUndo || !onUndoRate) return;
    onUndoRate();
    setIsFlipped(false);
    setCardIndex((prev) =>
      filteredCards.length > 0 ? (prev - 1 + filteredCards.length) % filteredCards.length : 0
    );
  }, [canUndo, onUndoRate, filteredCards.length]);

  const safeIdx = filteredCards.length > 0 ? cardIndex % filteredCards.length : 0;
  const currentCard = filteredCards[safeIdx];

  const handleRate = useCallback(
    (quality: ReviewQuality) => {
      if (!currentCard) return;
      onRateCard(currentCard.id, quality);
      setSessionStats((prev) => ({
        reviewed: prev.reviewed + 1,
        passed: prev.passed + (quality === "again" ? 0 : 1),
      }));
      setIsFlipped(false);
      setCardIndex((prev) => (filteredCards.length > 1 ? (prev + 1) % filteredCards.length : 0));
    },
    [currentCard, filteredCards.length, onRateCard]
  );

  // Keyboard shortcuts: Space (Flip), 1-4 (Rate), A (Normal 1.0x), S (Slow 0.75x), Z (Undo)
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const tag = (ev.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (ev.key.toLowerCase() === "z" && !ev.ctrlKey && !ev.metaKey && canUndo) {
        ev.preventDefault();
        handleUndoLast();
        return;
      }
      if (!currentCard) return;

      if (ev.code === "Space") {
        ev.preventDefault();
        setIsFlipped((f) => !f);
      } else if (ev.key.toLowerCase() === "a") {
        onSpeak(currentCard.character, currentCard.program, 1.0);
      } else if (ev.key.toLowerCase() === "s") {
        onSpeak(currentCard.character, currentCard.program, 0.75);
      } else if (isFlipped) {
        if (ev.key === "1") handleRate("again");
        else if (ev.key === "2") handleRate("hard");
        else if (ev.key === "3") handleRate("good");
        else if (ev.key === "4") handleRate("easy");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentCard, isFlipped, handleRate, onSpeak, canUndo, handleUndoLast]);

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedChar = newChar.trim();
    if (!trimmedChar || !newMeaning.trim()) {
      setFormError(
        lang === "en"
          ? "Character and Meaning are required."
          : "Karakter dan Arti wajib diisi."
      );
      return;
    }
    const exists = allProgramCards.some((c) => c.character === trimmedChar);
    if (exists) {
      setFormError(
        lang === "en"
          ? `"${trimmedChar}" already exists in your ${program} deck.`
          : `"${trimmedChar}" sudah ada di dek ${program} Anda.`
      );
      return;
    }
    onAddCard({
      program,
      level: newLevel.trim() || (program === "JLPT" ? "N5" : "HSK1"),
      character: newChar.trim(),
      reading: newReading.trim() || "-",
      meaning: newMeaning.trim(),
      example: newExample.trim() || "-",
      isCustom: true,
    });
    setNewChar("");
    setNewReading("");
    setNewMeaning("");
    setNewExample("");
    setFormError("");
    setShowAddForm(false);
  };

  const handleExportCsv = () => {
    const header = "program,level,character,reading,meaning,example";
    const rows = programCards.map((c) =>
      [
        escapeCsvCell(c.program),
        escapeCsvCell(c.level),
        escapeCsvCell(c.character),
        escapeCsvCell(c.reading),
        escapeCsvCell(c.meaning),
        escapeCsvCell(c.example),
      ].join(",")
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nihaonihongo_${program.toLowerCase()}_deck.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsedItems: Omit<
        Flashcard,
        "id" | "easeFactor" | "intervalDays" | "repetitions" | "nextReview"
      >[] = [];

      if (file.name.toLowerCase().endsWith(".json")) {
        const json = JSON.parse(text);
        if (Array.isArray(json)) {
          json.forEach((row) => {
            if (row && row.character && row.meaning) {
              parsedItems.push({
                program: row.program === "HSK" ? "HSK" : row.program === "JLPT" ? "JLPT" : program,
                level: String(row.level || (program === "JLPT" ? "N5" : "HSK1")),
                character: String(row.character),
                reading: String(row.reading || "-"),
                meaning: String(row.meaning),
                example: String(row.example || "-"),
                isCustom: true,
              });
            }
          });
        }
      } else {
        const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
        lines.forEach((line, idx) => {
          const cols = parseCsvLine(line);
          if (idx === 0 && cols[0]?.toLowerCase() === "program") return;
          if (cols.length >= 3) {
            const hasProgCol = cols[0] === "JLPT" || cols[0] === "HSK";
            if (hasProgCol && cols.length >= 5) {
              parsedItems.push({
                program: cols[0] as ProgramType,
                level: cols[1] || "Custom",
                character: cols[2],
                reading: cols[3] || "-",
                meaning: cols[4],
                example: cols[5] || "-",
                isCustom: true,
              });
            } else {
              parsedItems.push({
                program,
                level: program === "JLPT" ? "N5" : "HSK1",
                character: cols[0],
                reading: cols[1] || "-",
                meaning: cols[2],
                example: cols[3] || "-",
                isCustom: true,
              });
            }
          }
        });
      }

      const added = onImportCards(parsedItems);
      setImportFeedback(
        lang === "en"
          ? `Successfully imported ${added} new card(s) into deck.`
          : `Berhasil mengimpor ${added} kartu baru ke deck.`
      );
    } catch {
      setImportFeedback(
        lang === "en"
          ? "Failed to read file. Ensure valid JSON or CSV format."
          : "Gagal membaca file. Pastikan format JSON atau CSV valid."
      );
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">
            {t("srsTitle")} ({program})
          </h2>
          <p className="text-xs text-zinc-400">
            {t("srsSubtitle")}: {dueCount} {t("srsCardsWord")}
            {recommendedLevel ? ` • ${t("srsPhaseTarget")}: ${recommendedLevel}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setNewLevel(program === "JLPT" ? "N5" : "HSK1");
              setShowAddForm((s) => !s);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${accentBg} text-zinc-950 hover:opacity-90 transition`}
          >
            <Plus className="w-3.5 h-3.5" /> {t("srsAddBtn")}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-900 border border-zinc-800 hover:border-zinc-600 text-zinc-300 flex items-center gap-1.5 transition"
            title={t("srsImportBtn")}
          >
            <Upload className="w-3.5 h-3.5" /> {t("srsImportBtn")}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-900 border border-zinc-800 hover:border-zinc-600 text-zinc-300 flex items-center gap-1.5 transition"
            title={t("srsExportBtn")}
          >
            <Download className="w-3.5 h-3.5" /> {t("srsExportBtn")}
          </button>
          <button
            type="button"
            onClick={onResetDeck}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-zinc-900 border border-zinc-800 hover:border-zinc-600 text-zinc-300 flex items-center gap-1 transition"
            title={t("srsResetTooltip")}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </div>

      {importFeedback && (
        <div className="bg-zinc-900 border border-emerald-500/40 rounded-xl px-4 py-2.5 text-xs text-emerald-300 flex items-center justify-between animate-fadeIn">
          <span>{importFeedback}</span>
          <button
            type="button"
            onClick={() => setImportFeedback(null)}
            className="text-zinc-400 hover:text-zinc-200 ml-3"
          >
            {lang === "en" ? "Close" : "Tutup"}
          </button>
        </div>
      )}

      {/* Search & Filters */}
      <div className="space-y-2.5 bg-zinc-900/70 border border-zinc-800 rounded-2xl px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => {
                setLevelFilter("ALL");
                setCardIndex(0);
                setIsFlipped(false);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition ${
                levelFilter === "ALL"
                  ? `${accentBg} text-zinc-950 font-bold`
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {t("srsAllBtn")} ({programCards.length})
            </button>
            {availableLevels.map((lvl) => {
              const locked = isProgramLevelLocked(
                program,
                lvl,
                unlockedJlptTiers,
                unlockedHskTiers
              );
              return (
                <button
                  key={lvl}
                  type="button"
                  disabled={locked}
                  onClick={() => {
                    setLevelFilter(lvl);
                    setCardIndex(0);
                    setIsFlipped(false);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono transition ${
                    locked
                      ? "text-zinc-600 cursor-not-allowed"
                      : levelFilter === lvl
                      ? `${accentBg} text-zinc-950 font-bold`
                      : lvl === recommendedLevel
                      ? `border border-amber-500/40 ${accentText}`
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {locked ? "🔒 " : ""}
                  {lvl}
                  {!locked && lvl === recommendedLevel ? " ★" : ""}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={dueOnly}
                onChange={(e) => {
                  const val = e.target.checked;
                  setDueOnly(val);
                  onChangeDueOnlyPref?.(val);
                  setCardIndex(0);
                  setIsFlipped(false);
                }}
                className="rounded border-zinc-700 bg-zinc-950"
              />
              {t("srsDueOnly")}
            </label>
            <button
              type="button"
              onClick={() => {
                setReverseMode((r) => !r);
                setIsFlipped(false);
              }}
              className={`px-2.5 py-1 rounded-lg border text-xs font-mono flex items-center gap-1 transition ${
                reverseMode
                  ? `${accentBg} text-zinc-950 border-transparent font-bold`
                  : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600"
              }`}
              title={
                lang === "en"
                  ? "Toggle front/back recall direction (Meaning -> Target)"
                  : "Balik arah hafalan (Arti -> Target Kanji/Hanzi)"
              }
            >
              <ArrowLeftRight className="w-3 h-3" />
              {reverseMode ? (lang === "en" ? "Reverse" : "Terbalik") : lang === "en" ? "Normal" : "Normal"}
            </button>
            <select
              value={difficultyFilter}
              onChange={(e) => {
                setDifficultyFilter(e.target.value as "all" | "hard" | "custom");
                setCardIndex(0);
                setIsFlipped(false);
              }}
              aria-label={lang === "en" ? "Difficulty filter" : "Filter kesulitan"}
              className="bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1 text-xs text-zinc-300 font-mono focus:outline-none focus:border-zinc-500"
            >
              <option value="all">{lang === "en" ? "Filter: All" : "Filter: Semua"}</option>
              <option value="hard">{lang === "en" ? "Leeches / Hard (<2.2 EF)" : "Kartu Sulit (<2.2 EF)"}</option>
              <option value="custom">{lang === "en" ? "Custom Only" : "Kartu Kustom"}</option>
            </select>
            <select
              value={newCardCap}
              onChange={(e) => {
                const cap = Number(e.target.value);
                setNewCardCap(cap);
                onChangeNewCapPref?.(cap);
                setCardIndex(0);
                setIsFlipped(false);
              }}
              aria-label={lang === "en" ? "New cards limit" : "Batas kartu baru"}
              className="bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1 text-xs text-zinc-300 font-mono focus:outline-none focus:border-zinc-500"
            >
              <option value={0}>{lang === "en" ? "New: All" : "Kartu Baru: Semua"}</option>
              <option value={15}>{lang === "en" ? "New: Max 15" : "Kartu Baru: Maks 15"}</option>
              <option value={20}>{lang === "en" ? "New: Max 20" : "Kartu Baru: Maks 20"}</option>
              <option value={30}>{lang === "en" ? "New: Max 30" : "Kartu Baru: Maks 30"}</option>
            </select>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono ink-2 pt-2 border-t b-hairline tnum">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[#2563EB]">
              {lang === "en" ? "New:" : "Baru:"} <strong>{queueCounts.newCards}</strong>
            </span>
            <span className="text-[#D97706]">
              {lang === "en" ? "Learning:" : "Belajar:"} <strong>{queueCounts.learningCards}</strong>
            </span>
            <span className="text-[#16A34A]">
              {lang === "en" ? "Due/Mature:" : "Jatuh Tempo:"} <strong>{queueCounts.dueCards}</strong>
            </span>
            {sessionStats.reviewed > 0 && (
              <>
                <span className="ink-3">|</span>
                <span>
                  {lang === "en" ? "Reviewed:" : "Diulas:"}{" "}
                  <strong className="ink">{sessionStats.reviewed}</strong> (
                  <strong className="text-emerald-400">
                    {Math.round((sessionStats.passed / sessionStats.reviewed) * 100)}%
                  </strong>
                  )
                </span>
              </>
            )}
          </div>
          {onUndoRate && (
            <button
              type="button"
              onClick={handleUndoLast}
              disabled={!canUndo}
              className="px-2 py-0.5 rounded border b-hairline hover-surface ink-2 hover:ink disabled:opacity-40 inline-flex items-center gap-1"
              title={lang === "en" ? "Undo last card rating (Z)" : "Urungkan penilaian terakhir (Z)"}
            >
              <span>{lang === "en" ? "Undo" : "Urungkan"}</span>
              <span className="kbd">Z</span>
            </button>
          )}
        </div>
        <div className="h-[2px] w-full bg-surface rounded overflow-hidden">
          <div
            className={`h-full transition-all duration-150 ${
              program === "JLPT" ? "bg-jp" : "bg-zh"
            }`}
            style={{
              width: `${
                filteredCards.length > 0
                  ? Math.round(((safeIdx + 1) / filteredCards.length) * 100)
                  : 0
              }%`,
            }}
          />
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCardIndex(0);
              setIsFlipped(false);
            }}
            placeholder={t("srsSearchPlaceholder")}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-zinc-500"
          />
        </div>
      </div>

      {/* Add Card Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateCard}
          className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 space-y-3 animate-slideUp"
        >
          <h3 className="text-sm font-bold">
            {lang === "en" ? `Add New Card (${program})` : `Tambah Kartu Baru (${program})`}
          </h3>
          {formError && <p className="text-xs text-rose-400">{formError}</p>}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={newLevel}
              onChange={(e) => setNewLevel(e.target.value)}
              placeholder={
                program === "JLPT"
                  ? lang === "en"
                    ? "Level (e.g. N5)"
                    : "Level (mis. N5)"
                  : lang === "en"
                  ? "Level (e.g. HSK1)"
                  : "Level (mis. HSK1)"
              }
              className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-zinc-500"
            />
            <input
              type="text"
              value={newChar}
              onChange={(e) => setNewChar(e.target.value)}
              placeholder={lang === "en" ? "Kanji / Hanzi Character *" : "Karakter Kanji / Hanzi *"}
              className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-zinc-500"
            />
            <input
              type="text"
              value={newReading}
              onChange={(e) => setNewReading(e.target.value)}
              placeholder={lang === "en" ? "Reading (Furigana / Pinyin)" : "Cara Baca (Furigana / Pinyin)"}
              className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-zinc-500"
            />
            <input
              type="text"
              value={newMeaning}
              onChange={(e) => setNewMeaning(e.target.value)}
              placeholder={lang === "en" ? "Meaning *" : "Arti (Bahasa Indonesia) *"}
              className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-zinc-500"
            />
          </div>
          <input
            type="text"
            value={newExample}
            onChange={(e) => setNewExample(e.target.value)}
            placeholder={lang === "en" ? "Example sentence (optional)" : "Contoh kalimat (opsional)"}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-zinc-500"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
            >
              {lang === "en" ? "Cancel" : "Batal"}
            </button>
            <button
              type="submit"
              className={`px-4 py-2 rounded-xl text-xs font-semibold ${accentBg} text-zinc-950 hover:opacity-90`}
            >
              {lang === "en" ? "Save Card" : "Simpan Kartu"}
            </button>
          </div>
        </form>
      )}

      {/* 3D Flip Flashcard Stage */}
      {!currentCard ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center space-y-3 animate-fadeIn">
          <CheckCircle2 className={`w-10 h-10 mx-auto ${accentText}`} />
          <h3 className="text-lg font-bold">
            {lang === "en" ? "All Filtered Cards Reviewed!" : "Semua Kartu Selesai Direview!"}
          </h3>
          <p className="text-xs text-zinc-400">{t("srsEmptyDeck")}</p>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
            <span>
              {lang === "en" ? "Card" : "Kartu"} {safeIdx + 1} / {filteredCards.length} • EF{" "}
              {currentCard.easeFactor.toFixed(2)}
            </span>
            <span className="text-[11px] text-zinc-500">{t("srsKeyboardHint")}</span>
            <span>
              {lang === "en" ? "Next review" : "Review berikutnya"}: {currentCard.nextReview}
            </span>
          </div>

          <div
            onClick={() => setIsFlipped((f) => !f)}
            className="perspective-1000 cursor-pointer select-none"
          >
            <div
              className={`relative min-h-[345px] w-full transition-transform duration-500 transform-style-3d ${
                isFlipped ? "rotate-y-180" : ""
              }`}
            >
              {/* Front Side */}
              <div
                className={`absolute inset-0 backface-hidden bg-zinc-900 border ${accentBorder} rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-xl hover:bg-zinc-900/90 transition overflow-y-auto`}
              >
                <div className="absolute top-4 right-4 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeak(currentCard.character, currentCard.program, 1.0);
                    }}
                    className="px-2 py-1 rounded border b-hairline bg-surface hover-surface ink-2 hover:ink text-[11px] font-mono inline-flex items-center gap-1 transition"
                    title={lang === "en" ? "Play Pronunciation 1.0x (A)" : "Putar Pelafalan 1.0x (A)"}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>1.0x</span>
                    <span className="kbd">A</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeak(currentCard.character, currentCard.program, 0.75);
                    }}
                    className="px-2 py-1 rounded border b-hairline bg-surface hover-surface ink-2 hover:ink text-[11px] font-mono inline-flex items-center gap-1 transition"
                    title={lang === "en" ? "Play Slow 0.75x (S)" : "Putar Lambat 0.75x (S)"}
                  >
                    <span>0.75x</span>
                    <span className="kbd">S</span>
                  </button>
                  {onUpdateCard && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setConfirmDeleteId(null);
                        if (editingCardId === currentCard.id) {
                          setEditingCardId(null);
                        } else {
                          setEditingCardId(currentCard.id);
                          setEditReading(currentCard.reading);
                          setEditMeaning(currentCard.meaning);
                          setEditExample(currentCard.example);
                        }
                      }}
                      className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition"
                      title={lang === "en" ? "Edit card details" : "Edit detail kartu"}
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  )}
                  {currentCard.isCustom &&
                    (confirmDeleteId === currentCard.id ? (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1 bg-rose-950/90 border border-rose-700/70 px-2 py-1 rounded-xl"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteCard(currentCard.id);
                            setConfirmDeleteId(null);
                            setEditingCardId(null);
                            setIsFlipped(false);
                          }}
                          className="text-[11px] font-bold text-rose-200 hover:text-white px-1.5"
                        >
                          {lang === "en" ? "Delete" : "Hapus"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-[11px] text-zinc-300 hover:text-white px-1"
                        >
                          {lang === "en" ? "No" : "Batal"}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setConfirmDeleteId(currentCard.id);
                        }}
                        className="p-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/70 text-rose-300 transition"
                        title={lang === "en" ? "Delete custom card" : "Hapus kartu kustom"}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    ))}
                </div>

                {editingCardId === currentCard.id && onUpdateCard ? (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-md space-y-2.5 text-left pt-8"
                  >
                    <div className="text-sm font-bold text-zinc-200 text-center">
                      {lang === "en" ? "Edit Card:" : "Edit Kartu:"} {currentCard.character}
                    </div>
                    <input
                      type="text"
                      value={editReading}
                      onChange={(e) => setEditReading(e.target.value)}
                      placeholder={lang === "en" ? "Reading / Pinyin" : "Cara Baca / Pinyin"}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-zinc-500"
                    />
                    <input
                      type="text"
                      value={editMeaning}
                      onChange={(e) => setEditMeaning(e.target.value)}
                      placeholder={lang === "en" ? "Meaning" : "Arti"}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-zinc-500"
                    />
                    <input
                      type="text"
                      value={editExample}
                      onChange={(e) => setEditExample(e.target.value)}
                      placeholder={lang === "en" ? "Example sentence" : "Contoh kalimat"}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-zinc-500"
                    />
                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setEditingCardId(null)}
                        className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-300 flex items-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" /> {lang === "en" ? "Cancel" : "Batal"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!editMeaning.trim()) return;
                          onUpdateCard(currentCard.id, {
                            reading: editReading.trim() || "-",
                            meaning: editMeaning.trim(),
                            example: editExample.trim() || "-",
                          });
                          setEditingCardId(null);
                        }}
                        className={`px-3 py-1.5 rounded-lg ${accentBg} text-zinc-950 text-xs font-bold flex items-center gap-1`}
                      >
                        <Check className="w-3.5 h-3.5" /> {lang === "en" ? "Save" : "Simpan"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-5 flex-wrap justify-center">
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-zinc-800 text-zinc-300">
                        {currentCard.level} • Interval: {currentCard.intervalDays}{" "}
                        {lang === "en" ? "days" : "hari"} • Rep: {currentCard.repetitions}
                      </span>
                      {currentCard.easeFactor < 2.1 && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-950/70 border border-rose-700/60 text-rose-300">
                          Leech · EF {currentCard.easeFactor.toFixed(1)}
                        </span>
                      )}
                    </div>

                    <div className="text-4xl sm:text-5xl font-bold tracking-wide mb-4 max-w-md break-words">
                      {reverseMode
                        ? lang === "en" && currentCard.meaningEn
                          ? currentCard.meaningEn
                          : currentCard.meaning
                        : currentCard.character}
                    </div>
                    <p className="text-sm text-zinc-500 mt-4">{t("srsShowFrontHint")}</p>
                  </>
                )}
              </div>

              {/* Back Side */}
              <div
                className={`absolute inset-0 backface-hidden rotate-y-180 bg-zinc-900 border ${accentBorder} rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-xl overflow-y-auto`}
              >
                <div className="absolute top-4 right-4 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeak(currentCard.character, currentCard.program, 1.0);
                    }}
                    className="px-2 py-1 rounded border b-hairline bg-surface hover-surface ink-2 hover:ink text-[11px] font-mono inline-flex items-center gap-1 transition"
                    title={lang === "en" ? "Play Pronunciation 1.0x (A)" : "Putar Pelafalan 1.0x (A)"}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>1.0x</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSpeak(currentCard.character, currentCard.program, 0.75);
                    }}
                    className="px-2 py-1 rounded border b-hairline bg-surface hover-surface ink-2 hover:ink text-[11px] font-mono inline-flex items-center gap-1 transition"
                    title={lang === "en" ? "Play Slow 0.75x (S)" : "Putar Lambat 0.75x (S)"}
                  >
                    <span>0.75x</span>
                  </button>
                </div>

                <span className="text-xs font-mono px-3 py-1 rounded-full bg-zinc-800 text-zinc-300 mb-3">
                  {currentCard.character} ({currentCard.level})
                </span>
                <div className="mb-3 flex justify-center">
                  <ProsodyDisplay
                    program={currentCard.program}
                    character={currentCard.character}
                    reading={currentCard.reading}
                  />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-zinc-100 mb-3">
                  {reverseMode
                    ? currentCard.character
                    : lang === "en" && currentCard.meaningEn
                    ? currentCard.meaningEn
                    : currentCard.meaning}
                </div>
                {currentCard.example && currentCard.example !== "-" && (
                  <div className="flex items-center gap-2 bg-zinc-950 px-3.5 py-2 rounded-xl border border-zinc-800 max-w-md mb-2">
                    <p className="text-sm ink-2 break-words text-left flex-1">
                      {currentCard.example}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSpeak(currentCard.example, currentCard.program, 1.0);
                      }}
                      className="p-1.5 rounded border b-hairline bg-surface hover-surface ink-2 hover:ink shrink-0"
                      title={lang === "en" ? "Play example sentence" : "Putar contoh kalimat"}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
                {onSaveCardNote && (
                  <input
                    type="text"
                    onClick={(e) => e.stopPropagation()}
                    value={cardNotes[`${currentCard.program}:${currentCard.character}`] ?? ""}
                    onChange={(e) =>
                      onSaveCardNote(
                        `${currentCard.program}:${currentCard.character}`,
                        e.target.value
                      )
                    }
                    placeholder={
                      lang === "en"
                        ? "Personal mnemonic note (auto-saved)..."
                        : "Catatan mnemonik pribadi (tersimpan otomatis)..."
                    }
                    className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-zinc-500 mt-1"
                  />
                )}
              </div>
            </div>
          </div>

          {isFlipped && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-slideUp">
              {(
                [
                  {
                    q: "again",
                    keyHint: "1",
                    label: t("srsAgain"),
                    cls: "bg-rose-950/60 border-rose-800/60 hover:bg-rose-900/60 text-rose-300",
                  },
                  {
                    q: "hard",
                    keyHint: "2",
                    label: t("srsHard"),
                    cls: "bg-amber-950/60 border-amber-800/60 hover:bg-amber-900/60 text-amber-300",
                  },
                  {
                    q: "good",
                    keyHint: "3",
                    label: t("srsGood"),
                    cls: "bg-emerald-950/60 border-emerald-800/60 hover:bg-emerald-900/60 text-emerald-300",
                  },
                  {
                    q: "easy",
                    keyHint: "4",
                    label: t("srsEasy"),
                    cls: "bg-sky-950/60 border-sky-800/60 hover:bg-sky-900/60 text-sky-300",
                  },
                ] as const
              ).map((btn) => {
                const preview = calculateSm2(btn.q, currentCard, todayStr);
                return (
                  <button
                    key={btn.q}
                    type="button"
                    onClick={() => handleRate(btn.q)}
                    className={`py-2.5 px-3 rounded border font-semibold text-sm transition flex flex-col items-start tnum ${btn.cls}`}
                  >
                    <div className="w-full flex items-center justify-between">
                      <span>{btn.label}</span>
                      <span className="kbd">{btn.keyHint}</span>
                    </div>
                    <span className="text-[11px] font-mono opacity-80 mt-0.5">
                      {preview.intervalDays} {lang === "en" ? "d" : "hr"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
