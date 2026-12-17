import { useState, useMemo, useEffect } from "react";
import {
  BookMarked,
  BookOpenText,
  Compass,
  FileText,
  GraduationCap,
  Library,
  MessagesSquare,
  PenTool,
  Shuffle,
} from "lucide-react";
import { Flashcard, ProgramType } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";
import type { MistakeEntry } from "../utils/storage";
import { type HskTier, type JlptTier } from "../utils/progression";
import { GRAMMAR_MODULES, READING_PASSAGES, type GrammarModuleItem } from "../data/authenticModules";
import { ROLEPLAY_SCENARIOS } from "../data/roleplayAndRadicals";
import { TEXTBOOK_UNITS } from "../data/textbookModules";
import { SENTENCE_SCRAMBLE_ITEMS } from "../data/sentenceScrambleData";
import FoundationModule from "./modules/FoundationModule";
import GrammarModule from "./modules/GrammarModule";
import ReadingModule from "./modules/ReadingModule";
import ReferenceModule from "./modules/ReferenceModule";
import RoleplayModule from "./modules/RoleplayModule";
import SentenceBuilderModule from "./modules/SentenceBuilderModule";
import TextbookModule from "./modules/TextbookModule";
import WritingPracticeModule from "./modules/WritingPracticeModule";

type SubModuleType =
  | "foundation"
  | "textbooks"
  | "grammar"
  | "scramble"
  | "reading"
  | "roleplay"
  | "writing"
  | "reference";

const VALID_SUBTABS = new Set<SubModuleType>([
  "foundation",
  "textbooks",
  "grammar",
  "scramble",
  "reading",
  "roleplay",
  "writing",
  "reference",
]);
const SUBTAB_STORAGE_KEY = "nihaonihongo_practice_subtab";

function loadSavedSubTab(): SubModuleType {
  if (typeof window === "undefined") return "foundation";
  try {
    const raw = window.localStorage.getItem(SUBTAB_STORAGE_KEY) as SubModuleType | null;
    if (raw && VALID_SUBTABS.has(raw)) return raw;
  } catch {
    // ignore
  }
  return "foundation";
}

interface PracticeModulesTabProps {
  program: ProgramType;
  recommendedLevel?: string;
  n5Graduated: boolean;
  unlockedJlptTiers?: JlptTier[];
  unlockedHskTiers?: HskTier[];
  cards: Flashcard[];
  completedModuleIds: string[];
  accentBg: string;
  accentBorder: string;
  accentText: string;
  onCompleteModule: (moduleId: string, xpReward: number) => void;
  onImportToSrs: (item: {
    program: ProgramType;
    level: string;
    character: string;
    reading: string;
    meaning: string;
    example: string;
  }) => void;
  onRecordMistakes?: (mistakes: Omit<MistakeEntry, "id" | "recordedAt">[]) => void;
  onSpeak: (text: string, prog: ProgramType) => void;
  onAwardXp: (amount: number) => void;
}

export default function PracticeModulesTab({
  program,
  recommendedLevel,
  n5Graduated,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  unlockedHskTiers,
  cards,
  completedModuleIds,
  accentBg,
  accentBorder,
  accentText,
  onCompleteModule,
  onImportToSrs,
  onRecordMistakes,
  onSpeak,
  onAwardXp,
}: PracticeModulesTabProps) {
  const { t, lang } = useI18n();
  const [subTab, setSubTab] = useState<SubModuleType>(() => loadSavedSubTab());
  const [extraGrammar, setExtraGrammar] = useState<GrammarModuleItem[]>([]);
  const [writingTargetChar, setWritingTargetChar] = useState<string | undefined>(undefined);

  const openInCalligraphy = (char: string) => {
    const firstCjk = Array.from(char.trim()).find((ch) =>
      /[\u3040-\u30ff\u4e00-\u9fff]/.test(ch)
    );
    if (firstCjk) {
      setWritingTargetChar(firstCjk);
      setSubTab("writing");
    }
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(SUBTAB_STORAGE_KEY, subTab);
    } catch {
      // ignore
    }
  }, [subTab]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      import("../data/expandedExamBank"),
      import("../data/hskExtendedData"),
    ])
      .then(([jlptMod, hskMod]) => {
        if (!cancelled) {
          setExtraGrammar([
            ...jlptMod.EXPANDED_GRAMMAR_MODULES,
            ...hskMod.HSK_GRAMMAR_MODULES,
          ]);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const allGrammar = useMemo(
    () => [...GRAMMAR_MODULES, ...extraGrammar],
    [extraGrammar]
  );

  const completedSet = useMemo(() => new Set(completedModuleIds), [completedModuleIds]);

  const existingChars = useMemo(
    () => new Set(cards.filter((c) => c.program === program).map((c) => c.character)),
    [cards, program]
  );

  const totalTrackable = useMemo(() => {
    const g = allGrammar.filter((x) => x.program === program).length;
    const r = READING_PASSAGES.filter((x) => x.program === program).length;
    const tb = TEXTBOOK_UNITS.filter((x) => x.program === program).length;
    const s = SENTENCE_SCRAMBLE_ITEMS.filter((x) => x.program === program).length;
    const rp = ROLEPLAY_SCENARIOS.filter((x) => x.program === program).length;
    return g + r + tb + s + rp;
  }, [allGrammar, program]);

  const completedProgramCount = useMemo(() => {
    const validIds = new Set([
      ...allGrammar.filter((x) => x.program === program).map((x) => x.id),
      ...READING_PASSAGES.filter((x) => x.program === program).map((x) => x.id),
      ...TEXTBOOK_UNITS.filter((x) => x.program === program).map((x) => x.id),
      ...SENTENCE_SCRAMBLE_ITEMS.filter((x) => x.program === program).map((x) => x.id),
      ...ROLEPLAY_SCENARIOS.filter((x) => x.program === program).map((x) => x.id),
    ]);
    return completedModuleIds.filter((id) => validIds.has(id)).length;
  }, [allGrammar, completedModuleIds, program]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header & Sub-Module Navigation */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <GraduationCap className={`w-6 h-6 ${accentText}`} />
            {t("modulesTitle")} ({program})
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">{t("modulesSubtitle")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {program === "JLPT" && !n5Graduated && (
            <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-300">
              🔒 {lang === "en" ? "N4+ locked until N5 passed" : "N4+ terkunci sampai lulus N5"}
            </span>
          )}
          {recommendedLevel && (
            <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-300">
              {t("modulesActiveTarget")}: <strong className={accentText}>{recommendedLevel}</strong>
            </span>
          )}
          <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-300">
            {t("modulesCompleted")}: <strong className={accentText}>{completedProgramCount}</strong> / {totalTrackable}
          </span>
        </div>
      </div>

      <div
        role="tablist"
        aria-label={lang === "en" ? "Practice modules" : "Modul latihan"}
        className="flex flex-wrap gap-2"
      >
        {[
          { id: "foundation", label: lang === "en" ? "1. Basics & Vocab" : "1. Dasar & Kosakata", icon: BookMarked },
          { id: "textbooks", label: lang === "en" ? "2. Textbooks" : "2. Buku Teks", icon: BookOpenText },
          { id: "grammar", label: lang === "en" ? "3. Grammar" : "3. Tata Bahasa", icon: Library },
          { id: "scramble", label: lang === "en" ? "4. Sentences & Kanji" : "4. Susun Kalimat", icon: Shuffle },
          { id: "reading", label: lang === "en" ? "5. Reading" : "5. Bacaan", icon: FileText },
          { id: "roleplay", label: lang === "en" ? "6. Conversation" : "6. Percakapan", icon: MessagesSquare },
          { id: "writing", label: lang === "en" ? "7. Writing" : "7. Latihan Tulis", icon: PenTool },
          { id: "reference", label: lang === "en" ? "8. Reference" : "8. Referensi", icon: Compass },
        ].map((item) => {
          const Icon = item.icon;
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(item.id as SubModuleType)}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 ${
                active
                  ? `${accentBg} text-zinc-950 border-transparent shadow scale-[1.02]`
                  : "bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-600"
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {subTab === "foundation" && (
        <FoundationModule
          program={program}
          unlockedJlptTiers={unlockedJlptTiers}
          unlockedHskTiers={unlockedHskTiers}
          accentBg={accentBg}
          accentBorder={accentBorder}
          accentText={accentText}
          existingCharacters={existingChars}
          onSpeak={onSpeak}
          onImportToSrs={onImportToSrs}
          onAwardXp={onAwardXp}
          onPracticeCalligraphy={openInCalligraphy}
        />
      )}

      {subTab === "textbooks" && (
        <TextbookModule
          key={`tb-${program}`}
          program={program}
          unlockedJlptTiers={unlockedJlptTiers}
          unlockedHskTiers={unlockedHskTiers}
          accentBg={accentBg}
          accentBorder={accentBorder}
          accentText={accentText}
          existingCharacters={existingChars}
          completedIds={completedSet}
          onCompleteModule={onCompleteModule}
          onImportToSrs={onImportToSrs}
          onRecordMistakes={onRecordMistakes}
          onSpeak={onSpeak}
        />
      )}

      {subTab === "grammar" && (
        <GrammarModule
          program={program}
          unlockedJlptTiers={unlockedJlptTiers}
          unlockedHskTiers={unlockedHskTiers}
          accentBg={accentBg}
          accentText={accentText}
          completedIds={completedSet}
          onCompleteModule={onCompleteModule}
          onRecordMistakes={onRecordMistakes}
          onSpeak={onSpeak}
        />
      )}

      {subTab === "scramble" && (
        <SentenceBuilderModule
          key={`sb-${program}`}
          program={program}
          unlockedJlptTiers={unlockedJlptTiers}
          unlockedHskTiers={unlockedHskTiers}
          accentBg={accentBg}
          accentBorder={accentBorder}
          accentText={accentText}
          completedIds={completedSet}
          onCompleteModule={onCompleteModule}
          onRecordMistakes={onRecordMistakes}
          onSpeak={onSpeak}
          onAwardXp={onAwardXp}
        />
      )}

      {subTab === "reading" && (
        <ReadingModule
          program={program}
          unlockedJlptTiers={unlockedJlptTiers}
          unlockedHskTiers={unlockedHskTiers}
          cards={cards}
          existingCharacters={existingChars}
          accentBg={accentBg}
          accentBorder={accentBorder}
          accentText={accentText}
          completedIds={completedSet}
          onCompleteModule={onCompleteModule}
          onImportToSrs={onImportToSrs}
          onPracticeCalligraphy={openInCalligraphy}
          onRecordMistakes={onRecordMistakes}
          onSpeak={onSpeak}
        />
      )}

      {subTab === "roleplay" && (
        <RoleplayModule
          key={`rp-${program}`}
          program={program}
          unlockedJlptTiers={unlockedJlptTiers}
          unlockedHskTiers={unlockedHskTiers}
          accentBg={accentBg}
          accentBorder={accentBorder}
          accentText={accentText}
          completedIds={completedSet}
          onCompleteModule={onCompleteModule}
          onSpeak={onSpeak}
        />
      )}

      {subTab === "writing" && (
        <WritingPracticeModule
          key={`write-${program}`}
          program={program}
          initialChar={writingTargetChar}
          accentBg={accentBg}
          accentBorder={accentBorder}
          accentText={accentText}
          onSpeak={onSpeak}
          onAwardXp={onAwardXp}
        />
      )}

      {subTab === "reference" && (
        <ReferenceModule program={program} accentText={accentText} />
      )}
    </div>
  );
}
