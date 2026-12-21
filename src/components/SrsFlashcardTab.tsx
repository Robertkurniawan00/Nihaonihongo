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
import { calculateFsrs, estimateDailyReviews } from "../utils/fsrs";
import type { RetentionStats } from "../utils/reviewLog";
import { convertNumberedPinyinToToneMarks } from "../utils/linguistics";
import { isDictationMatch } from "../utils/pronunciation";
import { hasCloze, maskCloze, parseClozeSegments } from "../utils/cloze";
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
  scheduler?: "fsrs" | "sm2";
  onChangeScheduler?: (s: "fsrs" | "sm2") => void;
  desiredRetention?: number;
  onChangeDesiredRetention?: (r: number) => void;
  leechKeys?: Set<string>;
  retention30d?: RetentionStats;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  canUndo?: boolean;
  onUndoRate?: () => void;
  onRateCard: (cardId: number, quality: ReviewQuality, elapsedMs?: number) => void;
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
  onToggleSuspendCard?: (cardId: number) => void;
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
  scheduler = "fsrs",
  onChangeScheduler,
  desiredRetention = 0.9,
  onChangeDesiredRetention,
  leechKeys,
  retention30d,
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
  onToggleSuspendCard,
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
  const [typingMode, setTypingMode] = useState<boolean>(false);
  const [typedAnswer, setTypedAnswer] = useState<string>("");
  const [typedCheck, setTypedCheck] = useState<"idle" | "ok" | "miss">("idle");
  const cardShownAtRef = useRef<number>(Date.now());
  const [sessionStats, setSessionStats] = useState<{ reviewed: number; passed: number }>({
    reviewed: 0,
    passed: 0,
  });
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const [loadingPack, setLoadingPack] = useState<boolean>(false);
  const [showBulkTable, setShowBulkTable] = useState<boolean>(false);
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
      if (c.suspended) return false;
      const levelOk = levelFilter === "ALL" || c.level === levelFilter;
      const dueOk = !dueOnly || c.nextReview <= todayStr;
      const diffOk =
        difficultyFilter === "all" ||
        (difficultyFilter === "hard" &&
          (c.easeFactor < 2.2 || Boolean(leechKeys?.has(`${c.program}:${c.character}`)))) ||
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
  }, [programCards, levelFilter, dueOnly, difficultyFilter, searchQuery, todayStr, newCardCap, leechKeys]);

  const dueCount = useMemo(
    () => programCards.filter((c) => !c.suspended && c.nextReview <= todayStr).length,
    [programCards, todayStr]
  );

  const estimatedDailyLoad = useMemo(
    () => estimateDailyReviews(programCards, desiredRetention),
    [programCards, desiredRetention]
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

  useEffect(() => {
    cardShownAtRef.current = Date.now();
    setTypedAnswer("");
    setTypedCheck("idle");
  }, [currentCard?.id]);

  const handleRate = useCallback(
    (quality: ReviewQuality) => {
      if (!currentCard) return;
      const elapsedMs = Math.min(120000, Math.max(0, Date.now() - cardShownAtRef.current));
      onRateCard(currentCard.id, quality, elapsedMs);
      setSessionStats((prev) => ({
        reviewed: prev.reviewed + 1,
        passed: prev.passed + (quality === "again" ? 0 : 1),
      }));
      setIsFlipped(false);
      setTypedAnswer("");
      setTypedCheck("idle");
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

  const handleExportAnkiTsv = () => {
    const sanitize = (v: string) => v.replace(/[\t\r\n]+/g, " ").trim();
    const header = "#separator:tab\n#html:false\n#columns:Character\tMeaning\tReading\tLevel\tExample";
    const rows = programCards.map((c) =>
      [
        sanitize(c.character),
        sanitize(c.meaning),
        sanitize(c.reading),
        sanitize(c.level),
        sanitize(c.example),
      ].join("\t")
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/tab-separated-values;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nihaonihongo_${program.toLowerCase()}_anki.tsv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleLoadLevelPack = async () => {
    setLoadingPack(true);
    try {
      const mod = await import("../data/generatedQuestionBank");
      const targetLevel = levelFilter === "ALL" ? "ALL" : levelFilter;
      const existingKeys = new Set(allProgramCards.map((c) => c.character));
      const candidates = mod
        .buildFlashcardPackForLevel(program, targetLevel, 0)
        .filter((item) => !existingKeys.has(item.character))
        .slice(0, 50);
      if (candidates.length === 0) {
        setImportFeedback(
          lang === "en"
            ? `All curated ${program} ${targetLevel} cards are already in your deck.`
            : `Seluruh kartu kurasi ${program} ${targetLevel} sudah ada di dek Anda.`
        );
        return;
      }
      const added = onImportCards(candidates);
      setImportFeedback(
        lang === "en"
          ? `Loaded ${added} verified ${program} (${targetLevel}) flashcard(s) from the 928-card bank.`
          : `Berhasil memuat ${added} flashcard ${program} (${targetLevel}) terverifikasi dari bank 928 kartu.`
      );
    } catch {
      setImportFeedback(
        lang === "en" ? "Failed to load level card pack." : "Gagal memuat paket kartu level."
      );
    } finally {
      setLoadingPack(false);
    }
  };

  const handleLoadGrammarCloze = async () => {
    setLoadingPack(true);
    try {
      const mod = await import("../data/generatedQuestionBank");
      const targetLevel = levelFilter === "ALL" ? "ALL" : levelFilter;
      const existingKeys = new Set(allProgramCards.map((c) => c.character));
      const candidates = mod
        .buildGrammarClozePack(program, targetLevel, 40)
        .filter((item) => !existingKeys.has(item.character));
      if (candidates.length === 0) {
        setImportFeedback(
          lang === "en"
            ? `All ${program} grammar cloze cards for ${targetLevel} are already loaded.`
            : `Semua kartu Cloze grammar ${program} (${targetLevel}) sudah ada di dek.`
        );
        return;
      }
      const added = onImportCards(candidates);
      setImportFeedback(
        lang === "en"
          ? `Added ${added} grammar Cloze card(s).`
          : `Berhasil menambahkan ${added} kartu Cloze grammar.`
      );
    } catch {
      setImportFeedback(
        lang === "en" ? "Failed to load grammar Cloze pack." : "Gagal memuat paket Cloze grammar."
      );
    } finally {
      setLoadingPack(false);
    }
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

      const lowerName = file.name.toLowerCase();
      if (lowerName.endsWith(".json")) {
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
      } else if (lowerName.endsWith(".tsv") || text.includes("\t")) {
        const lines = text
          .split(/\r?\n/)
          .filter((l) => l.trim().length > 0 && !l.trim().startsWith("#"));
        lines.forEach((line, idx) => {
          const cols = line.split("\t").map((c) => c.trim());
          if (idx === 0 && (cols[0]?.toLowerCase() === "character" || cols[0]?.toLowerCase() === "front")) {
            return;
          }
          if (cols.length >= 5) {
            parsedItems.push({
              program,
              level: cols[3] || (program === "JLPT" ? "N5" : "HSK1"),
              character: cols[0],
              meaning: cols[1],
              reading: cols[2] || "-",
              example: cols[4] || "-",
              isCustom: true,
            });
          } else if (cols.length >= 2 && cols[0] && cols[1]) {
            parsedItems.push({
              program,
              level: cols[3] || (program === "JLPT" ? "N5" : "HSK1"),
              character: cols[0],
              meaning: cols[1],
              reading: cols[2] || "-",
              example: "-",
              isCustom: true,
            });
          }
        });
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
          ? "Failed to read file. Ensure valid JSON, CSV, or Anki TSV format."
          : "Gagal membaca file. Pastikan format JSON, CSV, atau Anki TSV valid."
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
          <p className="text-xs ink-2">
            {t("srsSubtitle")}: {dueCount} {t("srsCardsWord")}
            {recommendedLevel ? ` · ${t("srsPhaseTarget")}: ${recommendedLevel}` : ""}
            {retention30d && retention30d.retentionPct !== null
              ? ` · 30d Ret: ${retention30d.retentionPct}% (${retention30d.total})`
              : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setNewLevel(program === "JLPT" ? "N5" : "HSK1");
              setShowAddForm((s) => !s);
            }}
            className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 ${accentBg} text-[#0C0D10] hover:opacity-90 transition`}
          >
            <Plus className="w-3.5 h-3.5" /> {t("srsAddBtn")}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 rounded text-xs font-semibold bg-panel border b-hairline hover:b-strong ink-2 hover:ink flex items-center gap-1.5 transition"
            title={t("srsImportBtn")}
          >
            <Upload className="w-3.5 h-3.5" /> {t("srsImportBtn")}
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3 py-1.5 rounded text-xs font-semibold bg-panel border b-hairline hover:b-strong ink-2 hover:ink flex items-center gap-1.5 transition"
            title={t("srsExportBtn")}
          >
            <Download className="w-3.5 h-3.5" /> CSV
          </button>
          <button
            type="button"
            disabled={loadingPack}
            onClick={() => void handleLoadLevelPack()}
            className="px-3 py-1.5 rounded text-xs font-semibold bg-panel border b-hairline hover:b-strong ink-2 hover:ink disabled:opacity-50 flex items-center gap-1.5 transition"
            title={
              lang === "en"
                ? "Load up to 50 authentic cards from the 928-card bank"
                : "Muat hingga 50 kartu autentik dari bank 928 kartu"
            }
          >
            <Plus className="w-3.5 h-3.5" />
            {loadingPack
              ? "..."
              : lang === "en"
              ? "Load +50 Pack"
              : "Muat +50 Kartu"}
          </button>
          <button
            type="button"
            disabled={loadingPack}
            onClick={() => void handleLoadGrammarCloze()}
            className="px-2.5 py-1.5 rounded text-xs font-semibold bg-panel border b-hairline hover:b-strong ink-2 hover:ink disabled:opacity-50 transition"
            title={
              lang === "en"
                ? "Generate Cloze cards from curated grammar examples"
                : "Buat kartu Cloze dari contoh grammar"
            }
          >
            +Cloze
          </button>
          <button
            type="button"
            onClick={() => setShowBulkTable((v) => !v)}
            className={`px-2.5 py-1.5 rounded text-xs font-semibold border transition ${
              showBulkTable
                ? "btn-solid border-transparent"
                : "bg-panel b-hairline hover:b-strong ink-2 hover:ink"
            }`}
          >
            {lang === "en" ? "Manage Deck" : "Kelola Dek"}
          </button>
          <button
            type="button"
            onClick={handleExportAnkiTsv}
            className="px-3 py-1.5 rounded text-xs font-semibold bg-panel border b-hairline hover:b-strong ink-2 hover:ink flex items-center gap-1.5 transition"
            title={lang === "en" ? "Export Anki-compatible TSV" : "Ekspor TSV kompatibel Anki"}
          >
            <Download className="w-3.5 h-3.5" /> TSV
          </button>
          <button
            type="button"
            onClick={onResetDeck}
            className="px-2.5 py-1.5 rounded text-xs font-semibold bg-panel border b-hairline hover:b-strong ink-2 hover:ink flex items-center gap-1 transition"
            title={t("srsResetTooltip")}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.tsv,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </div>

      {importFeedback && (
        <div className="bg-panel border border-emerald-500/40 rounded-xl px-4 py-2.5 text-xs text-emerald-300 flex items-center justify-between animate-fadeIn">
          <span>{importFeedback}</span>
          <button
            type="button"
            onClick={() => setImportFeedback(null)}
            className="ink-2 hover:ink ml-3"
          >
            {lang === "en" ? "Close" : "Tutup"}
          </button>
        </div>
      )}

      {/* Search & Filters */}
      <div className="space-y-2.5 bg-panel border b-hairline rounded-md px-4 py-3">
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
                  ? `${accentBg} text-[#0C0D10] font-bold`
                  : "ink-2 hover:ink"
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
                      ? "ink-3 cursor-not-allowed"
                      : levelFilter === lvl
                      ? `${accentBg} text-[#0C0D10] font-bold`
                      : lvl === recommendedLevel
                      ? `border border-amber-500/40 ${accentText}`
                      : "ink-2 hover:ink"
                  }`}
                >
                  {locked ? `[${lang === "en" ? "Locked" : "Kunci"}] ` : ""}
                  {lvl}
                  {!locked && lvl === recommendedLevel ? " ·" : ""}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs ink-2 cursor-pointer select-none">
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
                className="rounded b-strong bg-canvas"
              />
              {t("srsDueOnly")}
            </label>
            <button
              type="button"
              onClick={() => {
                setReverseMode((r) => !r);
                setIsFlipped(false);
              }}
              className={`px-2.5 py-1 rounded border text-xs font-mono flex items-center gap-1 transition ${
                reverseMode
                  ? `${accentBg} text-[#0C0D10] border-transparent font-bold`
                  : "bg-canvas b-hairline ink-2 hover:b-strong"
              }`}
              title={
                lang === "en"
                  ? "Toggle front/back recall direction (Meaning -> Target)"
                  : "Balik arah hafalan (Arti -> Target Kanji/Hanzi)"
              }
            >
              <ArrowLeftRight className="w-3 h-3" />
              {reverseMode ? (lang === "en" ? "Reverse" : "Terbalik") : "Normal"}
            </button>
            <button
              type="button"
              onClick={() => {
                setTypingMode((v) => !v);
                setTypedAnswer("");
                setTypedCheck("idle");
                setIsFlipped(false);
              }}
              className={`px-2.5 py-1 rounded border text-xs font-mono transition ${
                typingMode
                  ? `${accentBg} text-[#0C0D10] border-transparent font-bold`
                  : "bg-canvas b-hairline ink-2 hover:b-strong"
              }`}
              title={lang === "en" ? "Active Recall Typing Mode" : "Mode Ketik Aktif"}
            >
              {lang === "en" ? "Type Recall" : "Ketik"}
            </button>
            {onChangeScheduler && (
              <div className="flex bg-canvas border b-hairline rounded p-0.5 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => onChangeScheduler("fsrs")}
                  className={`px-2 py-0.5 rounded transition ${
                    scheduler === "fsrs" ? "bg-surface ink border b-strong font-semibold" : "ink-3"
                  }`}
                >
                  FSRS
                </button>
                <button
                  type="button"
                  onClick={() => onChangeScheduler("sm2")}
                  className={`px-2 py-0.5 rounded transition ${
                    scheduler === "sm2" ? "bg-surface ink border b-strong font-semibold" : "ink-3"
                  }`}
                >
                  SM-2
                </button>
              </div>
            )}
            {scheduler === "fsrs" && onChangeDesiredRetention && (
              <label
                className="flex items-center gap-1.5 text-[11px] font-mono ink-2 tnum"
                title={
                  lang === "en"
                    ? "Target FSRS retention (higher = shorter intervals & more reviews)"
                    : "Target retensi FSRS (lebih tinggi = interval lebih rapat)"
                }
              >
                <span>R:{Math.round(desiredRetention * 100)}%</span>
                <input
                  type="range"
                  min={0.8}
                  max={0.95}
                  step={0.01}
                  value={desiredRetention}
                  onChange={(e) => onChangeDesiredRetention(Number(e.target.value))}
                  className="w-16 accent-[var(--ink)]"
                />
                <span className="ink-3">~{estimatedDailyLoad}/d</span>
              </label>
            )}
            <select
              value={difficultyFilter}
              onChange={(e) => {
                setDifficultyFilter(e.target.value as "all" | "hard" | "custom");
                setCardIndex(0);
                setIsFlipped(false);
              }}
              aria-label={lang === "en" ? "Difficulty filter" : "Filter kesulitan"}
              className="bg-canvas border b-hairline rounded-lg px-2 py-1 text-xs ink-2 font-mono focus:outline-none focus:b-strong"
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
              className="bg-canvas border b-hairline rounded-lg px-2 py-1 text-xs ink-2 font-mono focus:outline-none focus:b-strong"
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
          <Search className="w-3.5 h-3.5 ink-3 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCardIndex(0);
              setIsFlipped(false);
            }}
            placeholder={t("srsSearchPlaceholder")}
            className="w-full bg-canvas border b-hairline rounded-xl pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:b-strong"
          />
        </div>
      </div>

      {/* Bulk Deck Manager Table */}
      {showBulkTable && (
        <div className="bg-panel border b-hairline rounded-md p-4 space-y-2 max-h-80 overflow-y-auto">
          <div className="flex items-center justify-between text-xs font-mono ink-2">
            <span>
              {lang === "en"
                ? `Deck Table (${programCards.length} total · ${programCards.filter((c) => c.suspended).length} suspended)`
                : `Tabel Dek (${programCards.length} total · ${programCards.filter((c) => c.suspended).length} ditangguhkan)`}
            </span>
            <button
              type="button"
              onClick={() => setShowBulkTable(false)}
              className="ink-3 hover:ink underline"
            >
              {lang === "en" ? "Close" : "Tutup"}
            </button>
          </div>
          <div className="divide-y divide-[var(--border)] text-xs">
            {programCards
              .filter((c) => {
                const q = searchQuery.trim().toLowerCase();
                if (!q) return true;
                return (
                  c.character.toLowerCase().includes(q) ||
                  c.reading.toLowerCase().includes(q) ||
                  c.meaning.toLowerCase().includes(q)
                );
              })
              .slice(0, 120)
              .map((c) => (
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
      )}

      {/* Add Card Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateCard}
          className="bg-panel border b-strong rounded-md p-5 space-y-3 animate-slideUp"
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
              className="bg-canvas border b-hairline rounded-xl px-3 py-2 text-sm focus:outline-none focus:b-strong"
            />
            <input
              type="text"
              value={newChar}
              onChange={(e) => setNewChar(e.target.value)}
              placeholder={lang === "en" ? "Kanji / Hanzi Character *" : "Karakter Kanji / Hanzi *"}
              className="bg-canvas border b-hairline rounded-xl px-3 py-2 text-sm focus:outline-none focus:b-strong"
            />
            <input
              type="text"
              value={newReading}
              onChange={(e) => setNewReading(e.target.value)}
              placeholder={lang === "en" ? "Reading (Furigana / Pinyin)" : "Cara Baca (Furigana / Pinyin)"}
              className="bg-canvas border b-hairline rounded-xl px-3 py-2 text-sm focus:outline-none focus:b-strong"
            />
            <input
              type="text"
              value={newMeaning}
              onChange={(e) => setNewMeaning(e.target.value)}
              placeholder={lang === "en" ? "Meaning *" : "Arti (Bahasa Indonesia) *"}
              className="bg-canvas border b-hairline rounded-xl px-3 py-2 text-sm focus:outline-none focus:b-strong"
            />
          </div>
          <input
            type="text"
            value={newExample}
            onChange={(e) => setNewExample(e.target.value)}
            placeholder={lang === "en" ? "Example sentence (optional)" : "Contoh kalimat (opsional)"}
            className="w-full bg-canvas border b-hairline rounded-xl px-3 py-2 text-sm focus:outline-none focus:b-strong"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-surface hover-surface ink-2"
            >
              {lang === "en" ? "Cancel" : "Batal"}
            </button>
            <button
              type="submit"
              className={`px-4 py-2 rounded-xl text-xs font-semibold ${accentBg} text-[#0C0D10] hover:opacity-90`}
            >
              {lang === "en" ? "Save Card" : "Simpan Kartu"}
            </button>
          </div>
        </form>
      )}

      {/* 3D Flip Flashcard Stage */}
      {!currentCard ? (
        <div className="bg-panel border b-hairline rounded-md p-10 text-center space-y-3 animate-fadeIn">
          <CheckCircle2 className={`w-10 h-10 mx-auto ${accentText}`} />
          <h3 className="text-lg font-bold">
            {lang === "en" ? "All Filtered Cards Reviewed!" : "Semua Kartu Selesai Direview!"}
          </h3>
          <p className="text-xs ink-2">{t("srsEmptyDeck")}</p>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono ink-2">
            <span>
              {lang === "en" ? "Card" : "Kartu"} {safeIdx + 1} / {filteredCards.length} • EF{" "}
              {currentCard.easeFactor.toFixed(2)}
            </span>
            <span className="text-[11px] ink-3">{t("srsKeyboardHint")}</span>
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
                className={`absolute inset-0 backface-hidden bg-panel border ${accentBorder} rounded-md p-8 flex flex-col items-center justify-center text-center shadow-xl hover-surface transition overflow-y-auto`}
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
                      className="p-2 rounded-xl bg-surface hover-surface ink transition"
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
                          className="text-[11px] ink-2 hover:text-white px-1"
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
                    <div className="text-sm font-bold ink text-center">
                      {lang === "en" ? "Edit Card:" : "Edit Kartu:"} {currentCard.character}
                    </div>
                    <input
                      type="text"
                      value={editReading}
                      onChange={(e) => setEditReading(e.target.value)}
                      placeholder={lang === "en" ? "Reading / Pinyin" : "Cara Baca / Pinyin"}
                      className="w-full bg-canvas border b-strong rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:b-strong"
                    />
                    <input
                      type="text"
                      value={editMeaning}
                      onChange={(e) => setEditMeaning(e.target.value)}
                      placeholder={lang === "en" ? "Meaning" : "Arti"}
                      className="w-full bg-canvas border b-strong rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:b-strong"
                    />
                    <input
                      type="text"
                      value={editExample}
                      onChange={(e) => setEditExample(e.target.value)}
                      placeholder={lang === "en" ? "Example sentence" : "Contoh kalimat"}
                      className="w-full bg-canvas border b-strong rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:b-strong"
                    />
                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setEditingCardId(null)}
                        className="px-3 py-1.5 rounded-lg bg-surface hover-surface text-xs ink-2 flex items-center gap-1"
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
                        className={`px-3 py-1.5 rounded-lg ${accentBg} text-[#0C0D10] text-xs font-bold flex items-center gap-1`}
                      >
                        <Check className="w-3.5 h-3.5" /> {lang === "en" ? "Save" : "Simpan"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-5 flex-wrap justify-center">
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-surface border b-hairline ink-2 tnum">
                        {currentCard.level} · {scheduler.toUpperCase()} · {currentCard.intervalDays}
                        {lang === "en" ? "d" : "hr"} · Rep {currentCard.repetitions}
                        {scheduler === "fsrs" && typeof currentCard.stability === "number"
                          ? ` · S=${currentCard.stability.toFixed(1)}`
                          : ""}
                      </span>
                      {(currentCard.easeFactor < 2.1 ||
                        leechKeys?.has(`${currentCard.program}:${currentCard.character}`)) && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950/70 border border-rose-700/60 text-rose-300">
                          Leech · EF {currentCard.easeFactor.toFixed(1)}
                        </span>
                      )}
                    </div>

                    <div className="text-3xl sm:text-4xl font-bold tracking-wide mb-4 max-w-md break-words leading-snug">
                      {reverseMode
                        ? lang === "en" && currentCard.meaningEn
                          ? currentCard.meaningEn
                          : currentCard.meaning
                        : hasCloze(currentCard.character)
                        ? maskCloze(currentCard.character)
                        : currentCard.character}
                    </div>
                    {typingMode && (
                      <form
                        onClick={(e) => e.stopPropagation()}
                        onSubmit={(e) => {
                          e.preventDefault();
                          const raw =
                            currentCard.program === "HSK"
                              ? convertNumberedPinyinToToneMarks(typedAnswer)
                              : typedAnswer;
                          const matched = isDictationMatch(
                            raw,
                            currentCard.reading,
                            currentCard.character
                          );
                          setTypedCheck(matched ? "ok" : "miss");
                          setIsFlipped(true);
                        }}
                        className="w-full max-w-sm mt-2 flex gap-2"
                      >
                        <input
                          type="text"
                          value={typedAnswer}
                          onChange={(e) =>
                            setTypedAnswer(
                              currentCard.program === "HSK"
                                ? convertNumberedPinyinToToneMarks(e.target.value)
                                : e.target.value
                            )
                          }
                          placeholder={
                            currentCard.program === "HSK"
                              ? "Pinyin (ni3 hao3) / Hanzi..."
                              : "Kana / Kanji..."
                          }
                          className="flex-1 px-3 py-1.5 rounded bg-canvas border b-hairline text-xs ink focus:outline-none focus:b-strong"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded bg-surface border b-strong text-xs font-medium ink hover-surface"
                        >
                          {lang === "en" ? "Check" : "Cek"}
                        </button>
                      </form>
                    )}
                    <p className="text-sm ink-3 mt-4">{t("srsShowFrontHint")}</p>
                  </>
                )}
              </div>

              {/* Back Side */}
              <div
                className={`absolute inset-0 backface-hidden rotate-y-180 bg-panel border ${accentBorder} rounded-md p-8 flex flex-col items-center justify-center text-center shadow-xl overflow-y-auto`}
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

                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-surface border b-hairline ink-2 mb-3">
                  {hasCloze(currentCard.character)
                    ? parseClozeSegments(currentCard.character).map((seg, i) =>
                        seg.isCloze ? (
                          <strong key={i} className="c-jp underline decoration-dotted px-0.5">
                            {seg.text}
                          </strong>
                        ) : (
                          <span key={i}>{seg.text}</span>
                        )
                      )
                    : currentCard.character}{" "}
                  ({currentCard.level})
                </span>
                {typedCheck !== "idle" && (
                  <div
                    className={`mb-2 px-2.5 py-0.5 rounded border font-mono text-[11px] ${
                      typedCheck === "ok"
                        ? "bg-emerald-950/40 border-emerald-700/50 text-emerald-300"
                        : "bg-rose-950/40 border-rose-700/50 text-rose-300"
                    }`}
                  >
                    {typedCheck === "ok"
                      ? lang === "en"
                        ? "Typing match"
                        : "Ketikan tepat"
                      : lang === "en"
                      ? `Typed "${typedAnswer}" — expected "${currentCard.reading}"`
                      : `Ketikan "${typedAnswer}" — seharusnya "${currentCard.reading}"`}
                  </div>
                )}
                <div className="mb-3 flex justify-center">
                  <ProsodyDisplay
                    program={currentCard.program}
                    character={currentCard.character}
                    reading={currentCard.reading}
                  />
                </div>
                <div className="text-2xl sm:text-3xl font-bold ink mb-3">
                  {reverseMode
                    ? currentCard.character
                    : lang === "en" && currentCard.meaningEn
                    ? currentCard.meaningEn
                    : currentCard.meaning}
                </div>
                {currentCard.example && currentCard.example !== "-" && (
                  <div className="flex items-center gap-2 bg-canvas px-3.5 py-2 rounded-xl border b-hairline max-w-md mb-2">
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
                    className="w-full max-w-md bg-canvas border b-hairline rounded-xl px-3 py-1.5 text-xs ink focus:outline-none focus:b-strong mt-1"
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
                const preview =
                  scheduler === "fsrs"
                    ? calculateFsrs(btn.q, currentCard, todayStr, desiredRetention)
                    : calculateSm2(btn.q, currentCard, todayStr);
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
