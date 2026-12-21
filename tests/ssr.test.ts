import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import { createInitialFlashcards } from "../src/data/curriculumData.ts";

test("Vite SSR render smoke test renders App and all core views cleanly", async () => {
  const srv = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "silent",
  });
  try {
    const { default: App } = await srv.ssrLoadModule("/src/App.tsx");
    const { I18nProvider } = await srv.ssrLoadModule("/src/i18n/I18nContext.tsx");
    const { default: MockTestTab } = await srv.ssrLoadModule("/src/components/MockTestTab.tsx");
    const { default: PracticeModulesTab } = await srv.ssrLoadModule("/src/components/PracticeModulesTab.tsx");
    const { default: AnalyticsTab } = await srv.ssrLoadModule("/src/components/AnalyticsTab.tsx");
    const { default: SrsFlashcardTab } = await srv.ssrLoadModule("/src/components/SrsFlashcardTab.tsx");
    const { default: ProsodyDisplay } = await srv.ssrLoadModule("/src/components/ProsodyDisplay.tsx");
    const { default: CommandPaletteModal } = await srv.ssrLoadModule("/src/components/CommandPaletteModal.tsx");
    const { default: ShortcutsModal } = await srv.ssrLoadModule("/src/components/ShortcutsModal.tsx");
    const { default: ReadingModule } = await srv.ssrLoadModule("/src/components/modules/ReadingModule.tsx");
    const { default: WritingPracticeModule } = await srv.ssrLoadModule("/src/components/modules/WritingPracticeModule.tsx");
    const { default: FocusTimerTab } = await srv.ssrLoadModule("/src/components/FocusTimerTab.tsx");
    const { default: SpeedRecallDrill } = await srv.ssrLoadModule("/src/components/SpeedRecallDrill.tsx");

    const appHtml = renderToString(React.createElement(App)).replace(/<!--.*?-->/g, "");
    assert.ok(appHtml.includes("NIHAONIHONGO"), "App title did not render");
    assert.ok(appHtml.includes("JLPT") && appHtml.includes("HSK"), "Program toggle did not render");
    assert.ok(!appHtml.includes("Doraemon") && !appHtml.includes("Pochi"), "Removed cartoon refs leaked");
    assert.ok(appHtml.includes("Ret"), "Objective retention metric missing from top bar");

    const mockHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(MockTestTab, {
          program: "HSK",
          n5Graduated: true,
          unlockedJlptTiers: ["N5"],
          unlockedHskTiers: ["HSK1"],
          accentBg: "bg-amber-500",
          accentBorder: "border-amber-500/40",
          onAwardXp: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(
      mockHtml.includes("HSK1") && mockHtml.includes("New 25Q Set") && mockHtml.includes("Audio: Free")
    );

    const modulesHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "id", onChangeLang: () => {} },
        React.createElement(PracticeModulesTab, {
          program: "JLPT",
          n5Graduated: false,
          unlockedJlptTiers: ["N5"],
          unlockedHskTiers: ["HSK1"],
          cards: createInitialFlashcards("2026-12-16"),
          completedModuleIds: [],
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          accentText: "text-emerald-400",
          onCompleteModule: () => {},
          onImportToSrs: () => {},
          onSpeak: () => {},
          onAwardXp: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(modulesHtml.includes("Percakapan"));

    const analyticsHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(AnalyticsTab, {
          program: "JLPT",
          todayStr: "2026-12-16",
          weeklyChart: [],
          weeklyTotalHours: 0,
          heatmap14: [],
          passedExams: { "JLPT:N5": 85 },
          retention7d: { total: 10, passed: 9, lapses: 1, retentionPct: 90, avgElapsedSec: 2.1 },
          retention30d: { total: 20, passed: 18, lapses: 2, retentionPct: 90, avgElapsedSec: 2.4 },
          leechCount: 1,
          lastBackupAt: "2026-12-16T10:00:00.000Z",
          isTauri: false,
          goServiceStatus: "offline",
          backupMessage: null,
          accentBg: "bg-emerald-500",
          accentText: "text-emerald-400",
          onExportBackup: () => {},
          onImportBackupFile: () => {},
          onResetAll: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(analyticsHtml.includes("85%") && analyticsHtml.includes("Retention 30d") && analyticsHtml.includes("90%"));

    const srsHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(SrsFlashcardTab, {
          program: "JLPT",
          cards: createInitialFlashcards("2026-12-16"),
          scheduler: "fsrs",
          onChangeScheduler: () => {},
          desiredRetention: 0.9,
          onChangeDesiredRetention: () => {},
          retention30d: { total: 5, passed: 4, lapses: 1, retentionPct: 80, avgElapsedSec: 1.9 },
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          accentText: "text-emerald-400",
          canUndo: true,
          onUndoRate: () => {},
          onRateCard: () => {},
          onAddCard: () => {},
          onImportCards: () => 0,
          onUpdateCard: () => {},
          onDeleteCard: () => {},
          onResetDeck: () => {},
          onSpeak: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(
      srsHtml.includes("FSRS") &&
        srsHtml.includes("SM-2") &&
        srsHtml.includes("R:90%") &&
        srsHtml.includes("TSV") &&
        srsHtml.includes("Type Recall") &&
        srsHtml.includes("Load +50 Pack") &&
        srsHtml.includes("+Cloze") &&
        srsHtml.includes("Manage Deck") &&
        srsHtml.includes("0.75x") &&
        srsHtml.includes("Undo"),
      "SRS FSRS/retention/TSV/typing controls missing"
    );

    const prosodyHtml = renderToString(
      React.createElement(ProsodyDisplay, { program: "JLPT", character: "約束", reading: "やくそく" })
    );
    assert.ok(prosodyHtml.includes("Heiban (0)"));

    const cmdHtml = renderToString(
      React.createElement(CommandPaletteModal, {
        open: true,
        lang: "en",
        program: "JLPT",
        cards: createInitialFlashcards("2026-12-16"),
        onClose: () => {},
        onSelectTab: () => {},
        onToggleTheme: () => {},
        onSpeak: () => {},
      })
    );
    assert.ok(cmdHtml.includes("Command Palette"));

    const shortcutsHtml = renderToString(
      React.createElement(ShortcutsModal, { open: true, lang: "en", onClose: () => {} })
    );
    assert.ok(shortcutsHtml.includes("Keyboard Shortcuts"));

    const readingHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(ReadingModule, {
          program: "JLPT",
          cards: createInitialFlashcards("2026-12-16"),
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          accentText: "text-emerald-400",
          completedIds: new Set(),
          onCompleteModule: () => {},
          onSpeak: () => {},
        })
      )
    );
    assert.ok(readingHtml.includes("Lexical Inspector"));

    const writingHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(WritingPracticeModule, {
          program: "JLPT",
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          accentText: "text-emerald-400",
          onSpeak: () => {},
          onAwardXp: () => {},
        })
      )
    );
    assert.ok(writingHtml.includes("Ink Brush") && writingHtml.includes("Compare Outline"));

    const timerHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(FocusTimerTab, {
          mins: "25",
          secs: "00",
          sessionsDone: 2,
          timerPreset: 25 * 60,
          timerRunning: false,
          timerSoundEnabled: true,
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          onToggleSound: () => {},
          onSelectPreset: () => {},
          onToggleTimer: () => {},
          onResetTimer: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(timerHtml.includes("15m Sprint") && timerHtml.includes("25:00"));

    const drillHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(SpeedRecallDrill, {
          program: "JLPT",
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          accentText: "text-emerald-400",
          onAwardXp: () => {},
          onSpeak: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(
      drillHtml.includes("Speed Recall Drill") &&
        drillHtml.includes("Type") &&
        drillHtml.includes("Accuracy") &&
        !drillHtml.includes("Boss HP")
    );

    const { default: VirtualTeacherTab } = await srv.ssrLoadModule("/src/components/VirtualTeacherTab.tsx");
    const tutorHtml = renderToString(
      React.createElement(
        I18nProvider,
        { lang: "en", onChangeLang: () => {} },
        React.createElement(VirtualTeacherTab, {
          program: "JLPT",
          month: 1,
          cards: createInitialFlashcards("2026-12-21"),
          checkedBlocks: [false, false, false, false, false],
          completedModuleIds: [],
          mistakes: [],
          reviewLog: [
            { id: "r1", cardKey: "JLPT:食べる", program: "JLPT", level: "N5", quality: "again", elapsedMs: 1800, date: "2026-12-21" },
          ],
          mockHistory: [
            {
              id: "m1",
              date: "2026-12-21",
              program: "JLPT",
              level: "N5",
              pct: 64,
              timed: true,
              sectionBreakdown: { bunpo: { hit: 3, total: 5, pct: 60 } },
            },
          ],
          accentBg: "bg-emerald-500",
          accentBorder: "border-emerald-500/40",
          accentText: "text-emerald-400",
          onCompleteModule: () => {},
          onResolveMistake: () => {},
          onClearAllMistakes: () => {},
          onNavigateTab: () => {},
          onSpeak: () => {},
        })
      )
    ).replace(/<!--.*?-->/g, "");
    assert.ok(
      tutorHtml.includes("Adaptive Weakness Diagnosis") &&
        tutorHtml.includes("64%") &&
        tutorHtml.includes("Exam Sections:"),
      "VirtualTeacherTab adaptive weakness matrix failed to render"
    );
  } finally {
    await srv.close();
  }
});
