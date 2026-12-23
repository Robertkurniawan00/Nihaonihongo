import { loadReviewLog, saveReviewLog } from "./reviewLog.ts";
import { addDaysISO, getLocalDateISO } from "./sm2.ts";

export interface StorageBreakdownItem {
  key: string;
  label: string;
  bytes: number;
}

export interface StorageQuotaReport {
  usedBytes: number;
  quotaBytes: number;
  usedPct: number;
  keyCount: number;
  nearLimit: boolean;
  breakdown: StorageBreakdownItem[];
}

/** Standard conservative browser localStorage quota (~5 MiB in UTF-16 bytes). */
const ESTIMATED_LOCAL_QUOTA_BYTES = 5 * 1024 * 1024;

function labelForKey(key: string): string {
  if (key.includes("cards")) return "Flashcards";
  if (key.includes("review_log")) return "Review Log";
  if (key.includes("mock_history")) return "Mock History";
  if (key.includes("history")) return "Daily History";
  if (key.includes("mock_excluded")) return "Excluded Questions";
  if (key.includes("mistakes")) return "Mistake Log";
  if (key.includes("card_notes")) return "Card Notes";
  if (key.includes("study_notes")) return "Study Notes";
  if (key.includes("completed_modules")) return "Completed Modules";
  if (key.includes("prefs")) return "Preferences";
  return "Other";
}

export function measureStorageQuota(
  storage: Pick<Storage, "length" | "key" | "getItem"> | undefined = typeof localStorage !== "undefined"
    ? localStorage
    : undefined,
  quotaBytes: number = ESTIMATED_LOCAL_QUOTA_BYTES
): StorageQuotaReport {
  if (!storage) {
    return {
      usedBytes: 0,
      quotaBytes,
      usedPct: 0,
      keyCount: 0,
      nearLimit: false,
      breakdown: [],
    };
  }

  let usedBytes = 0;
  const buckets = new Map<string, number>();

  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (!key) continue;
    const val = storage.getItem(key) ?? "";
    // UTF-16 code units occupy ~2 bytes each in browser storage engines
    const entryBytes = (key.length + val.length) * 2;
    usedBytes += entryBytes;
    const label = labelForKey(key);
    buckets.set(label, (buckets.get(label) ?? 0) + entryBytes);
  }

  const breakdown: StorageBreakdownItem[] = Array.from(buckets.entries())
    .map(([label, bytes]) => ({ key: label.toLowerCase().replace(/\s+/g, "_"), label, bytes }))
    .sort((a, b) => b.bytes - a.bytes);

  const usedPct = quotaBytes > 0 ? Math.min(100, Number(((usedBytes / quotaBytes) * 100).toFixed(1))) : 0;

  return {
    usedBytes,
    quotaBytes,
    usedPct,
    keyCount: storage.length,
    nearLimit: usedPct >= 75,
    breakdown,
  };
}

export function formatBytesCompact(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

/** Safely prunes review log entries older than retentionDays and returns number removed. */
export function pruneOldReviewLogs(
  retentionDays: number = 180,
  todayStr: string = getLocalDateISO()
): number {
  const cutoff = addDaysISO(todayStr, -Math.max(7, Math.floor(retentionDays)));
  const current = loadReviewLog();
  const kept = current.filter((entry) => entry.date >= cutoff);
  const removed = current.length - kept.length;
  if (removed > 0) {
    saveReviewLog(kept);
  }
  return removed;
}
