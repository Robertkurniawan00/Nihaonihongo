import { convertNumberedPinyinToToneMarks } from "./linguistics.ts";

export type DictLang = "JP" | "ZH";
export type DictPackSource = "builtin" | "cedict" | "jmdict" | "custom";

export interface DictEntry {
  id: string;
  lang: DictLang;
  term: string;
  altTerm?: string;
  reading: string;
  readingNorm: string;
  romaji?: string;
  meaningId?: string;
  meaningEn: string;
  level?: string;
  pos?: string;
  strokes?: number;
  radical?: string;
  source: DictPackSource;
}

export interface DictSearchOptions {
  lang?: "ALL" | DictLang;
  level?: string;
  source?: "ALL" | DictPackSource;
  strokes?: number | null;
  radical?: string;
  limit?: number;
}

export interface DictPackStats {
  totalImported: number;
  bySource: Record<Exclude<DictPackSource, "builtin">, number>;
  idbAvailable: boolean;
}

const DB_NAME = "nihaonihongo_dict_v1";
const DB_VERSION = 1;
const STORE_NAME = "entries";

export function normalizeReadingForSearch(raw: string): string {
  return raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\s'’·/-]+/g, "");
}

function stripToneNumbers(raw: string): string {
  return raw.toLowerCase().replace(/[1-5]/g, "").replace(/\s+/g, "");
}

/**
 * Parses CC-CEDICT plain-text format:
 *   傳統 传统 [chuan2 tong3] /tradition/traditional/convention/
 */
export function parseCedictText(
  rawText: string,
  maxEntries: number = 150000
): DictEntry[] {
  const entries: DictEntry[] = [];
  const lines = rawText.split(/\r?\n/);
  const lineRe = /^(\S+)\s+(\S+)\s+\[([^\]]+)\]\s+\/(.+)\/\s*$/;

  for (let i = 0; i < lines.length && entries.length < maxEntries; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith("#")) continue;
    const match = lineRe.exec(line);
    if (!match) continue;
    const [, trad, simp, rawPinyin, rawDefs] = match;
    const reading = convertNumberedPinyinToToneMarks(rawPinyin.replace(/u:/gi, "ü"));
    const meaningEn = rawDefs
      .split("/")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 5)
      .join("; ");
    if (!meaningEn) continue;

    entries.push({
      id: `cedict:${simp}:${i}`,
      lang: "ZH",
      term: simp,
      altTerm: trad !== simp ? trad : undefined,
      reading,
      readingNorm: normalizeReadingForSearch(reading),
      meaningEn,
      source: "cedict",
    });
  }
  return entries;
}

/**
 * Parses jmdict-simplified JSON format:
 *   { words: [{ id, kanji: [{ text }], kana: [{ text }], sense: [{ partOfSpeech, gloss: [{ text }] }] }] }
 */
export function parseJmdictJson(
  parsed: unknown,
  maxEntries: number = 150000
): DictEntry[] {
  const entries: DictEntry[] = [];
  const words =
    parsed &&
    typeof parsed === "object" &&
    Array.isArray((parsed as { words?: unknown[] }).words)
      ? (parsed as { words: Record<string, unknown>[] }).words
      : null;

  if (!words) return entries;

  for (let i = 0; i < words.length && entries.length < maxEntries; i++) {
    const w = words[i];
    const kanjiArr = Array.isArray(w.kanji) ? (w.kanji as { text?: string }[]) : [];
    const kanaArr = Array.isArray(w.kana) ? (w.kana as { text?: string }[]) : [];
    const senseArr = Array.isArray(w.sense)
      ? (w.sense as { partOfSpeech?: string[]; gloss?: { text?: string; lang?: string }[] }[])
      : [];

    const reading = kanaArr[0]?.text?.trim() ?? "";
    const term = kanjiArr[0]?.text?.trim() || reading;
    if (!term || !reading) continue;

    const altKanji = kanjiArr[1]?.text?.trim();
    const pos = senseArr[0]?.partOfSpeech?.[0];
    const glosses: string[] = [];
    for (const s of senseArr) {
      if (!Array.isArray(s.gloss)) continue;
      for (const g of s.gloss) {
        if (g?.text && (!g.lang || g.lang === "eng")) {
          glosses.push(g.text.trim());
        }
        if (glosses.length >= 5) break;
      }
      if (glosses.length >= 5) break;
    }
    const meaningEn = glosses.join("; ");
    if (!meaningEn) continue;

    entries.push({
      id: `jmdict:${String(w.id ?? i)}`,
      lang: "JP",
      term,
      altTerm: altKanji && altKanji !== term ? altKanji : undefined,
      reading,
      readingNorm: normalizeReadingForSearch(reading),
      meaningEn,
      pos,
      source: "jmdict",
    });
  }
  return entries;
}

function parseGenericJsonArray(parsed: unknown[], defaultLang: DictLang): DictEntry[] {
  const entries: DictEntry[] = [];
  parsed.forEach((raw, idx) => {
    if (!raw || typeof raw !== "object") return;
    const item = raw as Record<string, unknown>;
    const term = String(item.term ?? item.word ?? item.character ?? item.hanzi ?? item.kanji ?? "").trim();
    const reading = String(item.reading ?? item.pinyin ?? item.kana ?? "").trim();
    const meaningEn = String(item.meaningEn ?? item.meaning ?? item.definition ?? item.meaningId ?? "").trim();
    if (!term || !meaningEn) return;
    const rawLang = String(item.lang ?? item.program ?? defaultLang).toUpperCase();
    const lang: DictLang = rawLang === "ZH" || rawLang === "HSK" ? "ZH" : "JP";
    const normReading = lang === "ZH" && /[1-5]/.test(reading)
      ? convertNumberedPinyinToToneMarks(reading)
      : reading;

    entries.push({
      id: `custom:${lang}:${term}:${idx}`,
      lang,
      term,
      altTerm: typeof item.altTerm === "string" ? item.altTerm : undefined,
      reading: normReading,
      readingNorm: normalizeReadingForSearch(normReading),
      romaji: typeof item.romaji === "string" ? item.romaji : undefined,
      meaningId: typeof item.meaningId === "string" ? item.meaningId : undefined,
      meaningEn,
      level: typeof item.level === "string" ? item.level : typeof item.jlpt === "string" ? item.jlpt : undefined,
      pos: typeof item.pos === "string" ? item.pos : typeof item.category === "string" ? item.category : undefined,
      strokes: typeof item.strokes === "number" ? item.strokes : undefined,
      radical: typeof item.radical === "string" ? item.radical : undefined,
      source: "custom",
    });
  });
  return entries;
}

function parseDelimitedDictText(rawText: string, defaultLang: DictLang): DictEntry[] {
  const entries: DictEntry[] = [];
  const lines = rawText.split(/\r?\n/);
  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) return;
    const sep = line.includes("\t") ? "\t" : ",";
    const cols = line.split(sep).map((c) => c.trim().replace(/^"|"$/g, ""));
    if (cols.length < 3) return;
    if (idx === 0 && /^(term|word|character|kanji|hanzi)$/i.test(cols[0])) return;
    const [term, reading, meaningEn, level, pos, rawLang] = cols;
    if (!term || !meaningEn) return;
    const lang: DictLang =
      rawLang && /^(zh|hsk)/i.test(rawLang)
        ? "ZH"
        : rawLang && /^(jp|ja|jlpt)/i.test(rawLang)
        ? "JP"
        : defaultLang;
    const cleanReading =
      lang === "ZH" && /[1-5]/.test(reading) ? convertNumberedPinyinToToneMarks(reading) : reading;

    entries.push({
      id: `custom:${lang}:${term}:${idx}`,
      lang,
      term,
      reading: cleanReading,
      readingNorm: normalizeReadingForSearch(cleanReading),
      meaningEn,
      level: level || undefined,
      pos: pos || undefined,
      source: "custom",
    });
  });
  return entries;
}

/**
 * Auto-detects format (JMdict Simplified JSON, generic JSON array, CC-CEDICT .txt/.u8, or TSV/CSV).
 */
export function parseCustomDictFile(
  rawText: string,
  fileName: string,
  defaultLang: DictLang = "JP"
): { source: Exclude<DictPackSource, "builtin">; entries: DictEntry[] } {
  const lower = fileName.toLowerCase();
  const trimmed = rawText.trim();

  if (lower.endsWith(".json") || trimmed.startsWith("{") || trimmed.startsWith("[")) {
    const parsed = JSON.parse(trimmed) as unknown;
    if (Array.isArray(parsed)) {
      return { source: "custom", entries: parseGenericJsonArray(parsed, defaultLang) };
    }
    const jmdict = parseJmdictJson(parsed);
    if (jmdict.length > 0) {
      return { source: "jmdict", entries: jmdict };
    }
    return { source: "custom", entries: [] };
  }

  // Detect CC-CEDICT lines: "trad simp [pin1 yin1] /gloss/"
  const sample = trimmed.split(/\r?\n/).slice(0, 40);
  const looksCedict = sample.some((line) => /^\S+\s+\S+\s+\[[^\]]+\]\s+\/.+\/\s*$/.test(line.trim()));
  if (looksCedict || lower.endsWith(".u8")) {
    return { source: "cedict", entries: parseCedictText(rawText) };
  }

  return { source: "custom", entries: parseDelimitedDictText(rawText, defaultLang) };
}

function matchEntry(entry: DictEntry, qRaw: string, qNorm: string, qNoTone: string, opts: DictSearchOptions): boolean {
  if (opts.lang && opts.lang !== "ALL" && entry.lang !== opts.lang) return false;
  if (opts.source && opts.source !== "ALL" && entry.source !== opts.source) return false;
  if (opts.level && opts.level !== "ALL" && (entry.level ?? "").toUpperCase() !== opts.level.toUpperCase()) {
    return false;
  }
  if (typeof opts.strokes === "number" && opts.strokes > 0 && entry.strokes !== opts.strokes) {
    return false;
  }
  if (opts.radical && opts.radical.trim()) {
    const rad = opts.radical.trim();
    if (!entry.term.includes(rad) && entry.radical !== rad) return false;
  }
  if (!qRaw) return true;

  const termLower = entry.term.toLowerCase();
  const altLower = (entry.altTerm ?? "").toLowerCase();
  const meaningEnLower = entry.meaningEn.toLowerCase();
  const meaningIdLower = (entry.meaningId ?? "").toLowerCase();
  const romajiLower = (entry.romaji ?? "").toLowerCase();

  if (termLower.includes(qRaw) || altLower.includes(qRaw)) return true;
  if (entry.readingNorm.includes(qNorm) || (qNoTone && entry.readingNorm.includes(qNoTone))) return true;
  if (romajiLower.includes(qRaw) || (qNoTone && romajiLower.includes(qNoTone))) return true;
  if (meaningEnLower.includes(qRaw) || meaningIdLower.includes(qRaw)) return true;
  return false;
}

function scoreEntry(entry: DictEntry, qRaw: string, qNorm: string): number {
  if (!qRaw) return entry.source === "builtin" ? 10 : 50;
  const termLower = entry.term.toLowerCase();
  if (termLower === qRaw) return 0;
  if (entry.altTerm?.toLowerCase() === qRaw) return 1;
  if (entry.readingNorm === qNorm) return 2;
  if (termLower.startsWith(qRaw)) return 3;
  if (entry.readingNorm.startsWith(qNorm)) return 4;
  if (entry.romaji?.toLowerCase().startsWith(qRaw)) return 5;
  if (entry.meaningEn.toLowerCase().startsWith(qRaw) || entry.meaningId?.toLowerCase().startsWith(qRaw)) return 6;
  return entry.source === "builtin" ? 8 : 12;
}

export function searchDictionaryEntries(
  entries: DictEntry[],
  query: string,
  opts: DictSearchOptions = {}
): DictEntry[] {
  const limit = opts.limit ?? 80;
  const qRaw = query.trim().toLowerCase();
  const qNorm = normalizeReadingForSearch(qRaw);
  const qNoTone = stripToneNumbers(qRaw);

  const matched: { entry: DictEntry; score: number }[] = [];
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    if (!matchEntry(entry, qRaw, qNorm, qNoTone, opts)) continue;
    matched.push({ entry, score: scoreEntry(entry, qRaw, qNorm) });
  }
  matched.sort((a, b) => a.score - b.score || a.entry.term.length - b.entry.term.length);
  return matched.slice(0, limit).map((m) => m.entry);
}

// =====================================================================
// INDEXEDDB PERSISTENCE LAYER (browser-only, graceful SSR fallback)
// =====================================================================

function isIndexedDbAvailable(): boolean {
  return typeof indexedDB !== "undefined" && indexedDB !== null;
}

function openDictDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!isIndexedDbAvailable()) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("lang", "lang", { unique: false });
        store.createIndex("source", "source", { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Failed to open dictionary DB"));
  });
}

export async function importDictEntriesToIdb(
  entries: DictEntry[],
  onProgress?: (written: number, total: number) => void
): Promise<number> {
  if (!isIndexedDbAvailable() || entries.length === 0) return 0;
  const db = await openDictDb();
  const CHUNK_SIZE = 1000;
  let written = 0;

  try {
    for (let offset = 0; offset < entries.length; offset += CHUNK_SIZE) {
      const slice = entries.slice(offset, offset + CHUNK_SIZE);
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        for (const item of slice) {
          store.put(item);
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error ?? new Error("Chunk write failed"));
      });
      written += slice.length;
      onProgress?.(written, entries.length);
    }
  } finally {
    db.close();
  }
  return written;
}

export async function getDictPackStats(): Promise<DictPackStats> {
  const empty: DictPackStats = {
    totalImported: 0,
    bySource: { cedict: 0, jmdict: 0, custom: 0 },
    idbAvailable: isIndexedDbAvailable(),
  };
  if (!empty.idbAvailable) return empty;
  const db = await openDictDb();
  try {
    const sourceIdx = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).index("source");
    const countSource = (src: Exclude<DictPackSource, "builtin">) =>
      new Promise<number>((resolve) => {
        const req = sourceIdx.count(IDBKeyRange.only(src));
        req.onsuccess = () => resolve(req.result ?? 0);
        req.onerror = () => resolve(0);
      });
    const [cedict, jmdict, custom] = await Promise.all([
      countSource("cedict"),
      countSource("jmdict"),
      countSource("custom"),
    ]);
    return {
      totalImported: cedict + jmdict + custom,
      bySource: { cedict, jmdict, custom },
      idbAvailable: true,
    };
  } finally {
    db.close();
  }
}

export async function clearImportedDictPacks(
  source?: Exclude<DictPackSource, "builtin">
): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  const db = await openDictDb();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      if (!source) {
        store.clear();
      } else {
        const idx = store.index("source");
        const req = idx.openKeyCursor(IDBKeyRange.only(source));
        req.onsuccess = () => {
          const cursor = req.result;
          if (!cursor) return;
          store.delete(cursor.primaryKey);
          cursor.continue();
        };
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("Failed to clear dictionary store"));
    });
  } finally {
    db.close();
  }
}

export async function searchImportedDictInIdb(
  query: string,
  opts: DictSearchOptions = {}
): Promise<DictEntry[]> {
  if (!isIndexedDbAvailable()) return [];
  const limit = opts.limit ?? 60;
  const qRaw = query.trim().toLowerCase();
  const qNorm = normalizeReadingForSearch(qRaw);
  const qNoTone = stripToneNumbers(qRaw);

  const db = await openDictDb();
  try {
    return await new Promise<DictEntry[]>((resolve) => {
      const results: { entry: DictEntry; score: number }[] = [];
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req =
        opts.lang && opts.lang !== "ALL"
          ? store.index("lang").openCursor(IDBKeyRange.only(opts.lang))
          : store.openCursor();

      let scanned = 0;
      const MAX_SCAN = 120000;
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor || scanned >= MAX_SCAN || results.length >= limit * 4) {
          results.sort((a, b) => a.score - b.score || a.entry.term.length - b.entry.term.length);
          resolve(results.slice(0, limit).map((r) => r.entry));
          return;
        }
        scanned += 1;
        const entry = cursor.value as DictEntry;
        if (matchEntry(entry, qRaw, qNorm, qNoTone, opts)) {
          results.push({ entry, score: scoreEntry(entry, qRaw, qNorm) });
        }
        cursor.continue();
      };
      req.onerror = () => resolve([]);
    });
  } finally {
    db.close();
  }
}
