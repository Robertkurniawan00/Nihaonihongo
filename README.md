<p align="center">
  <img src="public/app-icon.svg" alt="NihaoNihongo Logo" width="88" height="88" />
</p>

# NihaoNihongo

Local-first study workspace and curriculum suite for Japanese (**JLPT N5–N1**, 5-month plan) and Mandarin Chinese (**HSK 1–6**, 6-month plan). Built with React, TypeScript, Tailwind CSS with **Dark Slate** and **Paper** themes, Tauri 2 (Rust + SQLite), and an optional Go audio microservice. Includes **English (`en`)** and **Indonesian (`id`)** UI localization, global Command Palette (`Ctrl/Cmd+K` or `/`), and an offline-capable PWA service worker.

## Features

- **Focused Study Shell & Executive Dashboard**:
  - Two high-contrast themes: **Dark Slate** and **Paper** (`T` shortcut or top-bar toggle) using semantic CSS tokens (`--bg-canvas`, `--bg-panel`, `--bg-surface`, `--border`, `--ink`) with zero legacy dark-mode utility overrides.
  - `44px` Top Utility Bar (`JLPT/HSK` track switcher, `⌘K`/`/` Command Palette searching actions, grammar, reading & flashcards, active session clock, streak, **Due N**, and **True 30d Retention %** — displays `—` when zero reviews are logged — plus `?` Shortcuts modal and `ID/EN` switcher) paired with a responsive `228px` Left Navigation Rail (`Alt+1–9` tab navigation, `Alt+D` compact density toggle, `@media print` clean study-sheet printing, focus-trapped modals, and unified Toast/Undo snackbar).
  - **Dashboard KPIs & Charts**: 4-column KPI strip (Due Queue, True Retention 30d, Mature Cards, Daily Streak), optional **Level Check / Onboarding Wizard** (track, daily target, 6-question placement check), **Guided 25m Study Block** (`5m SRS → 10m Input → 10m Drill`), clickable `JLPT N5–N1` / `HSK 1–6` Proficiency Matrix, 7-day SVG SRS due-load forecast computed directly from card schedules, and a clickable 16-week (`112`-day) study activity heatmap showing per-day hours and blocks alongside daily schedule blocks (`2h`/`5h`/`10h`), Quick Focus timer, and Markdown study guide export (`.md`).
  - Strict progressive tier unlocking: **JLPT (`N5 → N4 → N3 → N2 → N1`)** requires passing 4 N5 milestones (core modules, textbooks/tutor, SRS card reviews, and ≥80% N5 mock exam) before `N4`, then ≥75% on each level exam for subsequent tiers. **HSK (`HSK1 → HSK2 → ... → HSK6`)** enforces HSK 1 mastery + ≥75% per tier exam.
- **Dual Spaced Repetition (FSRS-4.5 / SM-2), Cloze Deletion, Review Log, Typing Recall & Anki TSV**:
  - Selectable **FSRS-4.5** (default, deterministic power-law forgetting curve with adjustable **target retention slider `R:80%–95%`**) or **SM-2** scheduler per workspace, with stability/difficulty/lapse tracking and honest **True Retention % (7d / 30d)**, average response time (`elapsedMs`), and **Leech Detection** (`≥4` `'again'` lapses within 14 days).
  - Supports **Cloze deletion cards** (`{{answer}}` / `{{c1::answer::hint}}`) including 8 starter cards covering Japanese particles (`で`/`に`/`〜ておく`) and Mandarin structures (`了`/`把`/`着`/`被`).
  - Flashcard review (`Again` / `Hard` / `Good` / `Easy`) with **1-click / `Z` Undo rating** restoring intervals, XP, and reverting the corresponding review-log entry; **Active Recall Typing Mode** (auto-converts numbered Pinyin `ni3 hao3` → `nǐ hǎo` and validates via deterministic dictation matching); **live FSRS daily workload estimate (`~N/d`)** next to the `R:80%–95%` slider; **Bulk Deck Manager** (search, suspend/resume, delete custom cards); dual **`1.0x (A)` & `0.75x (S)`** slow TTS playback; live Japanese Pitch-Accent SVG contour (69 curated entries) & color-coded Mandarin 4-tone Pinyin; Reverse Recall toggle (`Meaning → Target`); Hard/Leech & Custom filters; per-card auto-saved mnemonic notes; daily new-card cap (`All | 15 | 20 | 30`); inline card editing synced to SQLite; 2-step delete confirmation; **1-click `Load +50 Pack`** (`1,017` verified JLPT/HSK vocab & kanji cards including **N2/N1 kanji**), **`+Cloze` grammar pack** (`124` grammar Cloze cards), + `20` starter cards = **`1,161` total**; **CSV & Anki-compatible `.tsv` import/export**; JSON backup/restore (persisting `excludedWrongIds`, `reviewLog`, optional **AES-256-GCM encrypted backup** & **WebDAV** push/pull); and keyboard shortcuts (`Space`, `1–4`, `A`, `S`, `Z`).
- **Adaptive Tutor & Linguistics Engines**:
  - **Adaptive Weakness Diagnosis** aggregating real `reviewLog` lapses per level, unresolved mistakes, lowest recent mock exam attempts, and **per-section exam accuracy breakdowns** with 1-click drill links.
  - Guided lessons (`N5–N1` and `HSK 1–6`) plus `14` verified KB reference entries, with instant question replacement on wrong answers across **Mistake Clinic** and **Verb Quiz** so failed prompts are not repeated back-to-back.
  - Rule-based 10-form Japanese verb conjugator (`ます`, `て`, `ない`, `た`, potential, `たい`, volitional `〜よう`, conditional `〜ば`, passive, causative, `行く`/`帰る`/`入る`/`走る`/`知る` exceptions + interactive conjugation drill) and Mandarin tone sandhi analyzer (consecutive 3rd tones including `3+3+3`, `不 bù`, `一 yī`, reduplication neutral tone, and numbered-to-toned Pinyin auto-conversion `ni3 hao3` → `nǐ hǎo`).
  - Mistake Clinic plus an interactive **Review Mistakes** quiz mode inside **Speed Recall Drill** that clears items after 2 consecutive correct answers.
- **Structured Curriculum, Split Lexicon Inspector & HiDPI Calligraphy** (dynamically code-split by tier/module):
  - **IndexedDB Offline Dictionary (`Alt+L` / Top Bar / Command Palette)**: Unified cross-language (`ALL | JP | ZH`) offline lookup across **all** built-in curriculum entries (including supplemental `N4–N1` vocab, `N2/N1` kanji, `HSK 1–6` vocab, Kana, and `100` grammar patterns — `1,000+` deduplicated entries) plus **chunked IndexedDB pack importer** supporting full external **CC-CEDICT (`.txt`/`.u8`)**, **jmdict-simplified (`.json`)**, and custom **TSV/CSV/JSON** dictionaries (`100k+` entries without consuming `localStorage` quota), with level, source, radical/contains, and stroke-count filters, 1-click TTS, and **`+SRS` mining**.
  - **Foundations & Master-Detail Lexicon**: `104` Kana (46 Gojuon, 25 Dakuten/Handakuten, 33 Yoon), `189` Kanji entries (`N5–N1`, including supplemental N2/N1 kanji), `736` JLPT vocabulary entries (`N5–N1`), Mandarin 4-Tone trainer, and `200` HSK vocabulary entries (`HSK 1–6`, searchable by Hanzi, toned Pinyin, or numbered Pinyin) presented in a split Master-Detail table with live prosody inspector, 1-click `+SRS`, and direct **Calligraphy Studio** launch.
  - **13 Textbook Series (`28` units)** with cross-book pattern/level search: *Irodori*, *Marugoto*, *Minna no Nihongo*, *Genki*, *Quartet*, *Tobira*, *TRY!*, *Nihongo Sō-Matome*, *Shin Kanzen Master*, *Basic Kanji Book Vol. 1 & 2* (JLPT), plus *HSK Standard Course*, *New Practical Chinese Reader (NPCR)*, and *Boya Chinese* (HSK).
  - **Grammar, Sentences, Interactive Reading Studio & Calligraphy**: `124` grammar patterns (`86` JLPT + `38` HSK), `19` token-order sentence scrambles (`N5–N1` & `HSK1–6`), `28` radical assembly puzzles (`16` Kanji + `12` Hanzi), `15` reading comprehension passages (persisting last opened passage, adjustable `42%–78%` Furigana/Pinyin scale, and subtle due/leech word highlighting) using a greedy longest-match **lexicon tokenizer with Japanese suffix de-conjugation** (`src/utils/tokenizer.ts`) lazily augmented with the full JLPT/HSK vocabulary banks, right-hand Lexical & Grammar Inspector with 1-click **`+SRS` & `+Cloze` sentence mining**, HiDPI (`devicePixelRatio`) velocity-sensitive **Ink Brush vs Monoline** calligraphy canvas (`3–20px` width slider, `0–45%` guide opacity, vermilion Compare Outline overlay, **offline numbered SVG stroke-order subset** for `24` core foundational characters in `src/data/strokeOrderData.ts`, `田`/`米`/`+`/`Off` grids, `Ctrl+Z`/`C` shortcuts, blended normalized F1 overlap scoring, and CJK **directional stroke-flow heuristics**), plus `8` multi-step 2-speaker situational roleplays (including *Clinic & Pharmacy*, *Job Interview*, and *Airport Immigration*).
- **Audio Studio, Mock Exams, Offline Cache & Speed Recall Drill**:
  - Multi-tier TTS (`splitSpeechChunks` at ≤165 chars for Go `127.0.0.1:8080` `/api/tts` with optional local **VOICEVOX** adapter via `VOICEVOX_URL`/`VOICEVOX_SPEAKER` and local **Mandarin `zh-CN` TTS** adapter via `LOCAL_ZH_TTS_URL`, cache hit/miss counters in `/health`, true LRU memory cache + bounded disk cache eviction `maxDiskFiles=512`, Web Audio `decodeAudioData` fallback, OS `SpeechSynthesis` with user-selectable voice URI, `0.65x`–`1.25x` playback speed, and alternating 2-speaker dialog reading for both JLPT & HSK), `20` listening/dictation tracks, `14` pitch/tone minimal pair drills, timed voice shadowing recorder with `.webm` download, and dictation matcher.
  - **`2,047` unique bilingual mock exam questions** (handcrafted banks split per program into `expandedExamBankJlpt.ts` & `expandedExamBankHsk.ts` for lighter lazy loading, plus `1,819` deterministically generated from verified vocab/kanji/verb/tone datasets via `src/data/generatedQuestionBank.ts`, `supplementalJlptData.ts`, and `supplementalHskData.ts`: JLPT `moji_goi` `972`, `bunpo/bunpou` `160`, `dokkai` `163`, `choukai` `157`; HSK `reading` `202`, `listening` `193`, `grammar` `152` + supplemental sets). Defaults to **25 questions per exam section** (`20m` timer, section filters for both JLPT & HSK, **optional `Audio: 1x Strict` replay-once mode**), saves **per-section score breakdowns** into `mockHistory`, persists retired wrong-question IDs (`excludedWrongIds`) in backups/localStorage with per-filter reset so failed questions are **always replaced by completely new questions**.
  - Analytics tab displays real 7-day & 30-day True Retention %, average response time, active Leech count, **Local Storage Quota Meter** (UTF-16 MB used, breakdown by category, `>180d` log pruning), **Study Profile Switcher** (`Primary` / `JLPT Track` / `HSK Track` isolated `localStorage` namespaces), **Study Guide `.md` export** (leech cards, mnemonic notes & recent mistakes), inline 2-step reset confirmation (cleaning both `localStorage` & Tauri SQLite), recorded tier scores, dated mock history, JSON backup tracking, collapsible **AES-256-GCM Encrypted Backup & WebDAV Sync** panel (passphrases/credentials are never stored), and 1-click **Prepare Offline** cache warming for PWA use (separate persistent `SHELL_CACHE` + bounded `RUNTIME_CACHE`).
  - **Mobile SRS Touch Gestures**: swipe left = *Again*, swipe right = *Good*, swipe up = *Easy* when a card is flipped, alongside `aria-live="polite"` feedback announcements and extracted `SrsBulkDeckTable.tsx`.
  - **Speed Recall Drill**: MCQ or **Typing Mode** (Kana/Romaji/numbered Pinyin/meaning), 10-item sets or 60-second timed sprint measuring real recall accuracy (`%`) and average response time (`s`), immediately retiring missed items so they are replaced by fresh questions.

## Persistence Boundary (Web vs. Tauri SQLite)

- **Web / PWA mode**: All state persists in browser `localStorage` (`nihaonihongo_*` keys) with manual plain or AES-256-GCM encrypted JSON backup/restore and optional WebDAV sync.
- **Desktop (Tauri 2)**: `src-tauri/src/main.rs` stores `daily_logs`, `flashcards` (SM-2 columns `ease_factor`, `interval_days`, `repetitions`, `next_review` plus idempotent migrated FSRS columns `stability`, `difficulty`, `lapses`), and a generic `app_state` KV table (`save_kv_state` / `load_kv_state`) used to sync the JSON `review_log` across restarts. Preferences (`desiredRetention`, `scheduler`, theme) remain in `localStorage` and full JSON backups.

## Repository Structure

```text
.
├── .github/workflows/
│   ├── ci.yml                 # TypeScript, ESLint, audit, unit tests, build, Playwright E2E/axe-core, Go & Tauri checks
│   └── release.yml            # Tag-triggered Windows desktop release build
├── audio_service/             # Optional Go HTTP shadowing & LRU-cached /api/tts service (:8080)
├── e2e/                       # Playwright E2E & @axe-core/playwright accessibility specs
├── public/                    # PWA manifest, network-first offline service worker, SVG/PNG icons
├── scripts/
│   └── audit.mjs              # Automated dead-export, legacy-zinc, and banned-token CI check
├── src/
│   ├── components/            # Tab views, ErrorBoundary, AppIcon, SpeedRecallDrill, ProsodyDisplay, EncryptedSyncPanel
│   │   └── modules/           # Foundation, Textbook, Grammar, Scramble/Radicals, Reading, Roleplay, Writing, Reference
│   ├── data/                  # Curriculum banks (core, extended kana/kanji/vocab, HSK 1-6, roleplay, exams, enrichedQuestionBank)
│   ├── hooks/                 # useFocusTimer, useAudioEngine, useKeyboardShortcuts, useFocusTrap, useToast
│   ├── i18n/                  # Typed EN / ID dictionaries and React context
│   ├── utils/                 # FSRS-4.5, SM-2, cloze, cryptoBackup, reviewLog, tokenizer, linguistics, TTS, progression, writingEval, storage, storageQuota, markdownExport, profile
│   ├── App.tsx                # Application shell with React.lazy code splitting
│   └── main.tsx               # Entry point with ErrorBoundary and PWA registration
├── src-tauri/                 # Tauri 2 desktop wrapper and SQLite persistence (Rust)
├── tests/                     # Split suites: sm2_fsrs, linguistics, data, storage_progression, ssr, workspace_utils
└── package.json
```

## Prerequisites

- **Node.js `>= 22.18.0`** (Node 24 LTS recommended; `npm test` uses Node's built-in TypeScript stripping)
- **Go `>= 1.22`** (optional, only for `audio_service`)
- **Rust & Cargo** (optional, only for building or running the Tauri desktop app)

## Usage

### Web App

```bash
npm install
npm run dev
```

Open `http://localhost:1420`. Preferences, flashcards, daily progress, exam passes, mistakes, and study notes persist in `localStorage` and can be exported/restored as JSON from the Analytics tab.

### Tests & Production Build

```bash
npx tsc --noEmit --noUnusedLocals --noUnusedParameters
npm run lint
npm run audit
npm test
npm run build
npm run test:e2e
```

### Audio Service (Optional)

Runs on `http://localhost:8080` and exposes `/health`, `/api/shadowing/{lang}/{level}`, and `/api/tts?tl=ja|zh-CN&q=...`:

```bash
cd audio_service
go vet ./...
go test -count=1 -v ./...
go run main.go
```

If the Go service is offline, audio playback falls back to Web Audio / browser Web Speech Synthesis.

### Desktop App (Optional)

Requires Rust and Cargo via `rustup`:

```bash
npm run tauri dev
npm run tauri build
```

## License

[MIT](LICENSE)
