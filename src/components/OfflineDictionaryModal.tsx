import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Check,
  Database,
  Plus,
  Search,
  Trash2,
  Upload,
  Volume2,
  X,
} from "lucide-react";
import type { ProgramType } from "../data/curriculumData";
import { useFocusTrap } from "../hooks/useFocusTrap";
import {
  clearImportedDictPacks,
  getDictPackStats,
  importDictEntriesToIdb,
  parseCustomDictFile,
  searchDictionaryEntries,
  searchImportedDictInIdb,
  type DictEntry,
  type DictLang,
  type DictPackSource,
  type DictPackStats,
} from "../utils/offlineDictionary";

interface OfflineDictionaryModalProps {
  open: boolean;
  lang: "id" | "en";
  program: ProgramType;
  existingCharacters: Set<string>;
  onClose: () => void;
  onSpeak: (text: string, prog: ProgramType, rateOverride?: number) => void;
  onImportToSrs: (item: {
    program: ProgramType;
    level: string;
    character: string;
    reading: string;
    meaning: string;
    example: string;
  }) => void;
  onNotify?: (msg: string, tone?: "neutral" | "success" | "warn" | "error") => void;
}

export default function OfflineDictionaryModal({
  open,
  lang,
  program,
  existingCharacters,
  onClose,
  onSpeak,
  onImportToSrs,
  onNotify,
}: OfflineDictionaryModalProps) {
  const isEn = lang === "en";
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  useFocusTrap(open, dialogRef);

  const [query, setQuery] = useState("");
  const [dictLang, setDictLang] = useState<"ALL" | DictLang>("ALL");
  const [sourceFilter, setSourceFilter] = useState<"ALL" | DictPackSource>("ALL");
  const [levelFilter, setLevelFilter] = useState<string>("ALL");
  const [strokesFilter, setStrokesFilter] = useState<string>("");
  const [radicalFilter, setRadicalFilter] = useState<string>("");

  const [builtinEntries, setBuiltinEntries] = useState<DictEntry[]>([]);
  const [idbResults, setIdbResults] = useState<DictEntry[]>([]);
  const [stats, setStats] = useState<DictPackStats>({
    totalImported: 0,
    bySource: { cedict: 0, jmdict: 0, custom: 0 },
    idbAvailable: false,
  });

  const [showPackPanel, setShowPackPanel] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState<{ written: number; total: number } | null>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    window.setTimeout(() => inputRef.current?.focus(), 20);
    let cancelled = false;

    import("../data/builtinDictionaryIndex")
      .then((m) => {
        if (!cancelled) setBuiltinEntries(m.buildBuiltinDictionaryIndex());
      })
      .catch(() => {});

    getDictPackStats()
      .then((s) => {
        if (!cancelled) setStats(s);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [open]);

  const parsedStrokes = useMemo(() => {
    const n = Number(strokesFilter);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : null;
  }, [strokesFilter]);

  const builtinMatches = useMemo(() => {
    if (builtinEntries.length === 0) return [];
    if (sourceFilter !== "ALL" && sourceFilter !== "builtin") return [];
    return searchDictionaryEntries(builtinEntries, query, {
      lang: dictLang,
      level: levelFilter,
      source: "builtin",
      strokes: parsedStrokes,
      radical: radicalFilter,
      limit: 60,
    });
  }, [builtinEntries, query, dictLang, levelFilter, sourceFilter, parsedStrokes, radicalFilter]);

  useEffect(() => {
    if (!open || stats.totalImported === 0 || sourceFilter === "builtin") {
      setIdbResults([]);
      return;
    }
    let cancelled = false;
    const handle = window.setTimeout(() => {
      searchImportedDictInIdb(query, {
        lang: dictLang,
        level: levelFilter,
        source: sourceFilter === "ALL" ? "ALL" : sourceFilter,
        strokes: parsedStrokes,
        radical: radicalFilter,
        limit: 60,
      })
        .then((res) => {
          if (!cancelled) setIdbResults(res);
        })
        .catch(() => {});
    }, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(handle);
    };
  }, [open, stats.totalImported, query, dictLang, levelFilter, sourceFilter, parsedStrokes, radicalFilter]);

  const combinedResults = useMemo(() => {
    const seen = new Set<string>();
    const merged: DictEntry[] = [];
    for (const item of [...builtinMatches, ...idbResults]) {
      const k = `${item.lang}:${item.term}:${item.reading}`;
      if (seen.has(k)) continue;
      seen.add(k);
      merged.push(item);
      if (merged.length >= 80) break;
    }
    return merged;
  }, [builtinMatches, idbResults]);

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setImporting(true);
    setImportStatus(null);
    setImportProgress(null);

    try {
      const rawText = await file.text();
      const defaultLang: DictLang = program === "HSK" ? "ZH" : "JP";
      const parsed = parseCustomDictFile(rawText, file.name, defaultLang);
      if (parsed.entries.length === 0) {
        setImportStatus(
          isEn
            ? "No valid dictionary entries found. Supported: CC-CEDICT (.txt/.u8), JMdict Simplified (.json), or TSV/CSV."
            : "Tidak ada entri kamus valid. Format didukung: CC-CEDICT (.txt/.u8), JMdict Simplified (.json), atau TSV/CSV."
        );
        return;
      }
      const written = await importDictEntriesToIdb(parsed.entries, (done, total) => {
        setImportProgress({ written: done, total });
      });
      const nextStats = await getDictPackStats();
      setStats(nextStats);
      const okMsg = isEn
        ? `Imported ${written.toLocaleString()} ${parsed.source.toUpperCase()} entries into IndexedDB.`
        : `Berhasil mengimpor ${written.toLocaleString()} entri ${parsed.source.toUpperCase()} ke IndexedDB.`;
      setImportStatus(okMsg);
      onNotify?.(okMsg, "success");
    } catch {
      const errMsg = isEn
        ? "Failed to parse or store dictionary file."
        : "Gagal membaca atau menyimpan file kamus.";
      setImportStatus(errMsg);
      onNotify?.(errMsg, "error");
    } finally {
      setImporting(false);
    }
  };

  const handleClearImported = async () => {
    await clearImportedDictPacks();
    const nextStats = await getDictPackStats();
    setStats(nextStats);
    setIdbResults([]);
    const msg = isEn
      ? "Cleared imported dictionary packs (built-in index kept)."
      : "Paket kamus impor dibersihkan (indeks bawaan tetap aman).";
    setImportStatus(msg);
    onNotify?.(msg, "neutral");
  };

  if (!open) return null;

  const totalIndexed = builtinEntries.length + stats.totalImported;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 flex items-start justify-center pt-[6vh] px-3 sm:px-4 pb-6 no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? "Offline Dictionary" : "Kamus Offline"}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-3xl max-h-[88dvh] flex flex-col border b-strong rounded-md bg-panel overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 py-3 border-b b-hairline flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <BookOpen className="w-4 h-4 ink shrink-0" />
            <h2 className="text-sm font-semibold ink truncate">
              {isEn ? "Offline Dictionary" : "Kamus Offline"}
            </h2>
            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface border b-hairline ink-2 tnum shrink-0">
              {totalIndexed.toLocaleString()} {isEn ? "entries" : "entri"}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowPackPanel((v) => !v)}
              aria-pressed={showPackPanel}
              className={`px-2.5 py-1 rounded border text-[11px] font-mono inline-flex items-center gap-1.5 transition ${
                showPackPanel
                  ? "border-[var(--ink)] bg-surface ink font-semibold"
                  : "b-hairline bg-canvas ink-2 hover:ink"
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              {isEn ? "Packs" : "Paket"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded hover-surface ink-3 hover:ink"
              aria-label={isEn ? "Close dictionary" : "Tutup kamus"}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Collapsible IndexedDB Pack Importer */}
        {showPackPanel && (
          <div className="px-4 py-3 border-b b-hairline bg-canvas/70 space-y-2.5 text-xs shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-[11px] ink-2 tnum">
                {isEn ? "IndexedDB Packs" : "Paket IndexedDB"}: JMdict{" "}
                <strong className="ink">{stats.bySource.jmdict.toLocaleString()}</strong> · CC-CEDICT{" "}
                <strong className="ink">{stats.bySource.cedict.toLocaleString()}</strong> · Custom{" "}
                <strong className="ink">{stats.bySource.custom.toLocaleString()}</strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={importing || !stats.idbAvailable}
                  onClick={() => fileRef.current?.click()}
                  className="btn-solid px-2.5 py-1 text-[11px] font-medium inline-flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Upload className="w-3 h-3" />
                  {importing
                    ? isEn ? "Importing..." : "Mengimpor..."
                    : isEn ? "Import Pack" : "Impor Paket"}
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept=".json,.txt,.u8,.tsv,.csv"
                  onChange={handleImportFile}
                  className="hidden"
                />
                {stats.totalImported > 0 && (
                  <button
                    type="button"
                    disabled={importing}
                    onClick={handleClearImported}
                    className="px-2.5 py-1 rounded border b-hairline bg-panel hover-surface text-[11px] ink-2 inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    {isEn ? "Clear" : "Hapus"}
                  </button>
                )}
              </div>
            </div>
            <p className="text-[11px] ink-3 leading-relaxed">
              {isEn
                ? "Supports full offline CC-CEDICT (.txt/.u8), jmdict-simplified (.json), or TSV/CSV packs (term, reading, meaning, level, pos, lang). Stored locally in IndexedDB with zero localStorage quota impact."
                : "Mendukung paket offline penuh CC-CEDICT (.txt/.u8), jmdict-simplified (.json), atau TSV/CSV (term, reading, meaning, level, pos, lang). Disimpan di IndexedDB tanpa memakan kuota localStorage."}
            </p>
            {importProgress && (
              <div className="space-y-1 font-mono text-[10px] ink-2 tnum">
                <div className="flex justify-between">
                  <span>{isEn ? "Indexing entries..." : "Mengindeks entri..."}</span>
                  <span>
                    {importProgress.written.toLocaleString()} / {importProgress.total.toLocaleString()}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded bg-surface overflow-hidden">
                  <div
                    className="h-full bg-[var(--zh)] transition-all"
                    style={{
                      width: `${Math.round((importProgress.written / Math.max(1, importProgress.total)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}
            {importStatus && <div className="text-[11px] ink-2 font-mono">{importStatus}</div>}
          </div>
        )}

        {/* Search & Filters */}
        <div className="p-3.5 border-b b-hairline space-y-2.5 shrink-0 bg-panel">
          <div className="flex items-center gap-2 px-3 py-2 rounded border b-hairline bg-canvas">
            <Search className="w-4 h-4 ink-3 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isEn
                  ? "Search Kanji, Hanzi, Kana, Pinyin (ni3), romaji, or meaning..."
                  : "Cari Kanji, Hanzi, Kana, Pinyin (ni3), romaji, atau arti..."
              }
              aria-label={isEn ? "Search dictionary" : "Cari kamus"}
              className="flex-1 bg-transparent text-sm ink placeholder:text-[var(--ink-3)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-[11px] font-mono ink-3 hover:ink"
              >
                {isEn ? "Clear" : "Hapus"}
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <div className="flex items-center border b-hairline rounded overflow-hidden bg-canvas">
              {(["ALL", "JP", "ZH"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={dictLang === code}
                  onClick={() => setDictLang(code)}
                  className={`px-2.5 py-1 transition ${
                    dictLang === code ? "bg-surface ink font-semibold" : "ink-3 hover:ink"
                  }`}
                >
                  {code === "ALL" ? (isEn ? "All" : "Semua") : code}
                </button>
              ))}
            </div>

            <select
              value={levelFilter}
              aria-label={isEn ? "Filter by level" : "Filter berdasarkan level"}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="px-2 py-1 rounded border b-hairline bg-canvas ink focus:outline-none"
            >
              <option value="ALL">{isEn ? "All Levels" : "Semua Level"}</option>
              {["N5", "N4", "N3", "N2", "N1", "HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"].map(
                (lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                )
              )}
            </select>

            <select
              value={sourceFilter}
              aria-label={isEn ? "Filter by source" : "Filter berdasarkan sumber"}
              onChange={(e) => setSourceFilter(e.target.value as "ALL" | DictPackSource)}
              className="px-2 py-1 rounded border b-hairline bg-canvas ink focus:outline-none"
            >
              <option value="ALL">{isEn ? "All Sources" : "Semua Sumber"}</option>
              <option value="builtin">{isEn ? "Built-in" : "Bawaan"}</option>
              <option value="jmdict">JMdict</option>
              <option value="cedict">CC-CEDICT</option>
              <option value="custom">Custom</option>
            </select>

            <input
              type="text"
              value={radicalFilter}
              onChange={(e) => setRadicalFilter(e.target.value)}
              placeholder={isEn ? "Contains / Radical" : "Memuat / Radikal"}
              aria-label={isEn ? "Filter by radical or character" : "Filter radikal atau karakter"}
              className="w-32 px-2 py-1 rounded border b-hairline bg-canvas ink placeholder:text-[var(--ink-3)] focus:outline-none"
            />
            <input
              type="number"
              min={1}
              max={40}
              value={strokesFilter}
              onChange={(e) => setStrokesFilter(e.target.value)}
              placeholder={isEn ? "Strokes" : "Goresan"}
              aria-label={isEn ? "Filter by stroke count" : "Filter jumlah goresan"}
              className="w-20 px-2 py-1 rounded border b-hairline bg-canvas ink placeholder:text-[var(--ink-3)] focus:outline-none"
            />
          </div>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[var(--border)] bg-panel">
          {combinedResults.length === 0 ? (
            <div className="p-10 text-center text-xs ink-3 space-y-2">
              <p>
                {isEn
                  ? "No matching entries found in the offline index."
                  : "Tidak ada entri yang cocok di indeks offline."}
              </p>
              {stats.totalImported === 0 && (
                <button
                  type="button"
                  onClick={() => setShowPackPanel(true)}
                  className="underline ink-2 hover:ink"
                >
                  {isEn
                    ? "Import a JMdict / CC-CEDICT pack for 100k+ entries"
                    : "Impor paket JMdict / CC-CEDICT untuk 100.000+ entri"}
                </button>
              )}
            </div>
          ) : (
            combinedResults.map((entry) => {
              const prog: ProgramType = entry.lang === "ZH" ? "HSK" : "JLPT";
              const inSrs = existingCharacters.has(entry.term);
              const meaning = isEn ? entry.meaningEn : entry.meaningId ?? entry.meaningEn;
              return (
                <div
                  key={entry.id}
                  className="px-4 py-3 flex items-start justify-between gap-3 hover-surface transition-colors"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-lg font-medium ink font-serif">{entry.term}</span>
                      {entry.altTerm && (
                        <span className="text-xs ink-3 font-serif">({entry.altTerm})</span>
                      )}
                      <span className="text-xs font-mono ink-2">{entry.reading}</span>
                      {entry.level && (
                        <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface border b-hairline ink-2">
                          {entry.level}
                        </span>
                      )}
                      {entry.strokes && (
                        <span className="font-mono text-[10px] ink-3">
                          {entry.strokes} {isEn ? "strokes" : "goresan"}
                        </span>
                      )}
                      <span className="font-mono text-[10px] uppercase ink-3">{entry.source}</span>
                    </div>
                    <p className="text-xs ink-2 leading-relaxed">{meaning}</p>
                    {entry.pos && (
                      <div className="text-[10px] font-mono ink-3">{entry.pos}</div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                    <button
                      type="button"
                      onClick={() => onSpeak(entry.term, prog, 1.0)}
                      className="p-1.5 rounded border b-hairline bg-canvas hover-surface ink-2 hover:ink"
                      aria-label={isEn ? `Speak ${entry.term}` : `Dengarkan ${entry.term}`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={inSrs}
                      onClick={() => {
                        onImportToSrs({
                          program: prog,
                          level: entry.level ?? (prog === "JLPT" ? "N5" : "HSK1"),
                          character: entry.term,
                          reading: entry.reading,
                          meaning,
                          example: "-",
                        });
                        onNotify?.(
                          isEn ? `Added "${entry.term}" to SRS.` : `"${entry.term}" ditambahkan ke SRS.`,
                          "success"
                        );
                      }}
                      className={`px-2 py-1 rounded border font-mono text-[11px] inline-flex items-center gap-1 transition ${
                        inSrs
                          ? "b-hairline bg-surface ink-3 cursor-default"
                          : "b-strong bg-canvas hover-surface ink"
                      }`}
                    >
                      {inSrs ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      SRS
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t b-hairline bg-surface flex items-center justify-between font-mono text-[10px] ink-3 shrink-0">
          <span>
            {combinedResults.length} {isEn ? "shown" : "ditampilkan"} ·{" "}
            {stats.totalImported > 0
              ? isEn
                ? "Built-in + IndexedDB"
                : "Bawaan + IndexedDB"
              : isEn
              ? "Built-in offline index"
              : "Indeks offline bawaan"}
          </span>
          <span>Alt+L · ESC</span>
        </div>
      </div>
    </div>
  );
}
