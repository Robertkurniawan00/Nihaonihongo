import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { createInitialFlashcards } from "../src/data/curriculumData.ts";
import { addDaysISO } from "../src/utils/sm2.ts";
import {
  evaluateHsk1GraduationStatus,
  evaluateJlptN5Graduation,
  getUnlockedHskTiers,
  getUnlockedJlptTiers,
  HSK1_TEXTBOOK_UNIT_IDS,
  isHskLevelLocked,
  isHskMonthLocked,
  isJlptLevelLocked,
  isJlptMonthLocked,
  isProgramLevelLocked,
  N5_TEXTBOOK_UNIT_IDS,
  REQUIRED_HSK1_CORE_MODULES,
  REQUIRED_N5_CORE_MODULES,
} from "../src/utils/progression.ts";
import {
  build16WeekHeatmap,
  buildLast7DaysChart,
  buildLast14DaysHeatmap,
  buildSrs7DayForecast,
  computeProficiencyMatrix,
  computeStreak,
  exportAllBackupJson,
  getRecommendedLevelForMonth,
  getXpRankProgress,
  importAllBackupJson,
  loadBattleStats,
  loadBattleStatsForProgram,
  loadLastBackupAt,
  loadPassedExams,
  loadPreferences,
  resetAllLocalProgress,
  saveBattleStats,
  saveBattleStatsForProgram,
  savePassedExams,
  savePreferences,
} from "../src/utils/storage.ts";
import {
  decryptBackupJson,
  encryptBackupJson,
  webdavDownload,
  webdavUpload,
} from "../src/utils/cryptoBackup.ts";

function withMockLocalStorage(fn: (store: Map<string, string>) => void) {
  const store = new Map<string, string>();
  const originalStorage = globalThis.localStorage;
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
      clear: () => {
        store.clear();
      },
    },
  });
  try {
    fn(store);
  } finally {
    if (originalStorage === undefined) {
      delete (globalThis as { localStorage?: Storage }).localStorage;
    } else {
      Object.defineProperty(globalThis, "localStorage", {
        configurable: true,
        value: originalStorage,
      });
    }
  }
}

test("Storage analytics helpers compute streaks, XP tiers, charts, and month recommendations", () => {
  assert.equal(getRecommendedLevelForMonth("JLPT", 1), "N5");
  assert.equal(getRecommendedLevelForMonth("JLPT", 3), "N3");
  assert.equal(getRecommendedLevelForMonth("JLPT", 5), "N1");
  assert.equal(getRecommendedLevelForMonth("HSK", 1), "HSK1");
  assert.equal(getRecommendedLevelForMonth("HSK", 4), "HSK5");
  assert.equal(getRecommendedLevelForMonth("HSK", 6), "HSK6");

  const history = {
    "2026-12-13": { hours: 6, program: "JLPT" as const, blocksDone: 3 },
    "2026-12-14": { hours: 10, program: "JLPT" as const, blocksDone: 5 },
  };
  assert.equal(computeStreak(history, 0, "2026-12-15"), 2);
  assert.equal(computeStreak(history, 2.5, "2026-12-15"), 3);

  const chart7 = buildLast7DaysChart(history, 4.5, "2026-12-15");
  assert.equal(chart7.length, 7);
  assert.equal(chart7[6].hours, 4.5);
  assert.ok(chart7[6].label.endsWith("*"));

  const enChart = buildLast7DaysChart({}, 3, "2026-12-15", "en");
  assert.equal(enChart[6].label, "Tue*");

  const heat14 = buildLast14DaysHeatmap(history, 4.5, "2026-12-15");
  assert.equal(heat14.length, 14);
  assert.equal(heat14[13].hours, 4.5);

  const foundations = getXpRankProgress(150);
  assert.equal(foundations.rank, "Foundations");
  assert.equal(foundations.nextRank, "Elementary");
  assert.equal(foundations.progressPct, 50);

  const advanced = getXpRankProgress(6500);
  assert.equal(advanced.rank, "Advanced");
  assert.equal(advanced.nextRank, null);
  assert.equal(advanced.progressPct, 100);
});

test("Backup export/import round-trips state including reviewLog and rejects invalid JSON", () => {
  withMockLocalStorage(() => {
    resetAllLocalProgress("2026-12-15");
    assert.equal(loadLastBackupAt(), null);
    const exported = exportAllBackupJson("2026-12-15");
    assert.ok(loadLastBackupAt() !== null);
    const parsed = JSON.parse(exported);
    assert.equal(parsed.version, 2);
    assert.ok(Array.isArray(parsed.cards) && parsed.cards.length > 0);

    parsed.xp = 1234;
    parsed.studyNotes = "Fokus Keigo N2";
    parsed.reviewLog = [
      { id: "r1", cardKey: "JLPT:水", program: "JLPT", level: "N5", quality: "good", elapsedMs: 1200, date: "2026-12-15" },
    ];
    const restored = importAllBackupJson(JSON.stringify(parsed));
    assert.equal(restored.xp, 1234);
    assert.equal(restored.studyNotes, "Fokus Keigo N2");
    assert.equal(restored.reviewLog?.length, 1);

    assert.throws(() => importAllBackupJson('{"invalid":true}'), /Format backup tidak valid/);
  });
});

test("UserPreferences (including scheduler & legacy theme coercion) and BattleStats persist cleanly", () => {
  withMockLocalStorage((store) => {
    savePreferences({
      program: "HSK",
      month: 5,
      speechRate: 1.25,
      timerSoundEnabled: false,
      lang: "en",
      scheduler: "sm2",
    });
    const loadedPrefs = loadPreferences();
    assert.deepEqual(loadedPrefs, {
      program: "HSK",
      month: 5,
      speechRate: 1.25,
      timerSoundEnabled: false,
      lang: "en",
      theme: "dark",
      srsDueOnly: false,
      srsNewCap: 0,
      scheduler: "sm2",
      desiredRetention: 0.9,
      dailyIntensityHours: 10,
      preferredVoiceJa: "",
      preferredVoiceZh: "",
    });

    store.set("nihaonihongo_prefs_v1", JSON.stringify({ program: "JLPT", month: 1, theme: "doraemon" }));
    assert.equal(loadPreferences().theme, "dark");

    store.set("nihaonihongo_prefs_v1", JSON.stringify({ program: "JLPT", month: 99, speechRate: 9, lang: "xx" }));
    const sanitized = loadPreferences();
    assert.equal(sanitized.program, "JLPT");
    assert.equal(sanitized.month, 1);
    assert.equal(sanitized.speechRate, 1.0);
    assert.equal(sanitized.lang, "id");
    assert.equal(sanitized.scheduler, "fsrs");

    saveBattleStats({ bestScore: 1400, bestWave: 4 });
    assert.deepEqual(loadBattleStats(), { bestScore: 1400, bestWave: 4 });

    saveBattleStatsForProgram("HSK", { bestScore: 420, bestWave: 3 });
    saveBattleStatsForProgram("JLPT", { bestScore: 900, bestWave: 5 });
    assert.equal(loadBattleStatsForProgram("HSK").bestScore, 420);
    assert.equal(loadBattleStatsForProgram("JLPT").bestScore, 900);
  });
});

test("JLPT N5->N1 and HSK 1->6 progression gates enforce mastery strictly", () => {
  assert.ok(N5_TEXTBOOK_UNIT_IDS.includes("bkb-1"));
  assert.ok(HSK1_TEXTBOOK_UNIT_IDS.includes("hsc-1-2"));

  const starterCards = createInitialFlashcards("2026-12-16");
  const initialStatus = evaluateJlptN5Graduation({
    completedModuleIds: [],
    cards: starterCards,
    passedExams: {},
  });
  assert.equal(initialStatus.graduated, false);
  assert.equal(isJlptLevelLocked("N5", false), false);
  assert.equal(isJlptLevelLocked("N4", false), true);
  assert.equal(isJlptMonthLocked(2, "JLPT", false), true);
  assert.equal(isJlptMonthLocked(2, "HSK", false), false);

  const almostCards = starterCards.map((c) =>
    c.program === "JLPT" && c.level === "N5" ? { ...c, intervalDays: 6 } : c
  );
  const score70 = evaluateJlptN5Graduation({
    completedModuleIds: [...REQUIRED_N5_CORE_MODULES, "mrg-a1-1", "mnn-1-10", "vt-jlpt-wa-ga"],
    cards: almostCards,
    passedExams: { "JLPT:N5": 70 },
  });
  assert.equal(score70.graduated, false);

  const graduated = evaluateJlptN5Graduation({
    completedModuleIds: [...REQUIRED_N5_CORE_MODULES, "mrg-a1-1", "mnn-1-10", "vt-jlpt-wa-ga"],
    cards: almostCards,
    passedExams: { "JLPT:N5": 83 },
  });
  assert.equal(graduated.graduated, true);
  assert.equal(isJlptLevelLocked("N4", true), false);
  assert.equal(isJlptMonthLocked(2, "JLPT", true), false);

  assert.deepEqual(getUnlockedJlptTiers(false, {}), ["N5"]);
  assert.deepEqual(getUnlockedJlptTiers(true, { "JLPT:N5": 85, "JLPT:N4": 80 }), ["N5", "N4", "N3"]);
  assert.deepEqual(getUnlockedHskTiers(false, { "HSK:HSK1": 75 }), ["HSK1"]);
  assert.deepEqual(getUnlockedHskTiers(true, { "HSK:HSK1": 75 }), ["HSK1", "HSK2"]);
  assert.equal(isHskLevelLocked("HSK3", ["HSK1", "HSK2"]), true);
  assert.equal(isHskMonthLocked(2, "HSK", ["HSK1", "HSK2"]), false);
  assert.equal(isProgramLevelLocked("HSK", "HSK4", ["N5"], ["HSK1", "HSK2"]), true);

  const matureHskCards = starterCards.map((c) =>
    c.program === "HSK" && c.level === "HSK1" ? { ...c, intervalDays: 6 } : c
  );
  assert.equal(
    evaluateHsk1GraduationStatus({
      completedModuleIds: [...REQUIRED_HSK1_CORE_MODULES],
      cards: matureHskCards,
      passedExams: { "HSK:HSK1": 80 },
    }).graduated,
    true
  );

  withMockLocalStorage(() => {
    savePassedExams({ "JLPT:N5": 83 });
    assert.deepEqual(loadPassedExams(), { "JLPT:N5": 83 });
  });
});

test("Executive forecast, 16-week heatmap, and proficiency matrix compute accurate aggregates", () => {
  const today = "2026-12-17";
  const cards = createInitialFlashcards(today).map((c, idx) =>
    idx === 0
      ? { ...c, nextReview: today, intervalDays: 10, repetitions: 3 }
      : idx === 1
      ? { ...c, nextReview: addDaysISO(today, 2), intervalDays: 2, repetitions: 1 }
      : c
  );

  const forecast = buildSrs7DayForecast(cards, "JLPT", today, "en");
  assert.equal(forecast.length, 7);
  assert.equal(forecast[0].dayLabel, "Today");
  assert.ok(forecast[0].count >= 1 && forecast[2].count >= 1);

  const heatmap = build16WeekHeatmap(
    { [today]: { hours: 6.5, program: "JLPT", blocksDone: 3 } },
    6.5,
    today
  );
  assert.equal(heatmap.length, 112);
  assert.equal(heatmap[111].isoDate, today);
  assert.equal(heatmap[111].intensity, 3);

  const matrix = computeProficiencyMatrix(cards, "JLPT");
  assert.equal(matrix[0].level, "N5");
  assert.ok(matrix[0].total > 0 && matrix[0].mature >= 1);
});

test("Icon assets, PWA manifest, brand metadata, and Tauri SQLite commands are consistent", () => {
  const root = path.resolve(import.meta.dirname, "..");
  for (const relPath of [
    "public/app-icon.svg",
    "public/favicon-32x32.png",
    "public/apple-touch-icon.png",
    "src-tauri/icons/32x32.png",
    "src-tauri/icons/128x128.png",
    "src-tauri/icons/128x128@2x.png",
    "src-tauri/icons/icon.ico",
    "src-tauri/icons/icon.png",
  ]) {
    const full = path.join(root, relPath);
    assert.ok(fs.existsSync(full), `Missing icon file: ${relPath}`);
    assert.ok(fs.statSync(full).size > 100, `Icon file empty: ${relPath}`);
  }

  for (const bat of ["ONE_CLICK_OPEN.bat", "OPEN_PROJECT.bat", "BUILD_WINDOWS_APP.bat"]) {
    assert.ok(!fs.existsSync(path.join(root, bat)), `Unexpected .bat file: ${bat}`);
  }

  for (const rel of [
    "package.json",
    "index.html",
    "README.md",
    "LICENSE",
    "src-tauri/Cargo.toml",
    "src-tauri/tauri.conf.json",
    "audio_service/go.mod",
  ]) {
    const text = fs.readFileSync(path.join(root, rel), "utf8");
    assert.ok(/nihaonihongo/i.test(text), `Missing brand in ${rel}`);
    assert.ok(!/speedrun|polyglot/i.test(text), `Old brand in ${rel}`);
  }

  const manifest = JSON.parse(fs.readFileSync(path.join(root, "public/manifest.json"), "utf8"));
  assert.equal(manifest.short_name, "NihaoNihongo");
  assert.ok(fs.existsSync(path.join(root, "public/sw.js")));

  const rustSrc = fs.readFileSync(path.join(root, "src-tauri/src/main.rs"), "utf8");
  for (const symbol of [
    "update_flashcard_sm2",
    "delete_flashcard",
    "save_kv_state",
    "load_kv_state",
    "stability REAL",
    "difficulty REAL",
    "lapses INTEGER",
    "nihaonihongo.db",
  ]) {
    assert.ok(rustSrc.includes(symbol), `Missing Tauri SQLite symbol: ${symbol}`);
  }

  const swSrc = fs.readFileSync(path.join(root, "public/sw.js"), "utf8");
  assert.ok(swSrc.includes("SHELL_CACHE") && swSrc.includes("RUNTIME_CACHE"));

  const cap = JSON.parse(fs.readFileSync(path.join(root, "src-tauri/capabilities/default.json"), "utf8"));
  assert.ok(Array.isArray(cap.windows) && cap.windows.includes("main"));
  assert.ok(Array.isArray(cap.permissions) && cap.permissions.includes("core:default"));
});

test("AES-256-GCM encrypted backup round-trips and WebDAV helpers send Basic auth", async () => {
  const sample = JSON.stringify({ version: 2, xp: 420, note: "テスト" });
  const encrypted = await encryptBackupJson(sample, "secret-pass");
  assert.ok(encrypted.includes("nihaonihongo-encrypted-backup"));
  assert.ok(!encrypted.includes("テスト"));

  const decrypted = await decryptBackupJson(encrypted, "secret-pass");
  assert.equal(decrypted, sample);
  await assert.rejects(() => decryptBackupJson(encrypted, "wrong-pass"));

  let lastMethod = "";
  let lastAuth = "";
  let stored = "";
  const mockFetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    lastMethod = init?.method ?? "GET";
    lastAuth = new Headers(init?.headers).get("Authorization") ?? "";
    if (lastMethod === "PUT") {
      stored = String(init?.body ?? "");
      return new Response(null, { status: 201 });
    }
    return new Response(stored, { status: 200 });
  }) as typeof fetch;

  await webdavUpload("https://example.test/dav/backup.json", encrypted, "user", "pw", mockFetch);
  assert.equal(lastMethod, "PUT");
  assert.ok(lastAuth.startsWith("Basic "));
  const pulled = await webdavDownload("https://example.test/dav/backup.json", "user", "pw", mockFetch);
  assert.equal(pulled, encrypted);
});
