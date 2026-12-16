<p align="center">
  <img src="public/app-icon.svg" alt="NihaoNihongo Logo" width="88" height="88" />
</p>

# NihaoNihongo

Local-first study tracker and curriculum suite for Japanese (**JLPT N5–N1**, 5-month plan) and Mandarin Chinese (**HSK 1–6**, 6-month plan). Built with React, TypeScript, Tailwind CSS, Tauri 2 (Rust + SQLite), and an optional Go audio microservice. Includes an **English (`en`)** and **Indonesian (`id`)** UI switcher and an offline-capable PWA service worker.

## Features

- **Daily Schedule & Mastery Progression**:
  - 5-block daily checklist (10h/day target), 7-day bar chart, 14-day study heatmap, streak tracker, focus timer with live tab countdown, and auto-saving study notes.
  - Strict progressive tier unlocking: **JLPT (`N5 → N4 → N3 → N2 → N1`)** requires passing 4 N5 milestones (core modules, textbooks/tutor, SM-2 card reviews, and ≥80% N5 mock exam) before `N4`, then ≥75% on each level exam for subsequent tiers. **HSK (`HSK1 → HSK2 → ... → HSK6`)** enforces HSK 1 mastery + ≥75% per tier exam.
- **Spaced Repetition (SM-2)**: Flashcard review (`Again` / `Hard` / `Good` / `Easy`) with SM-2 interval scheduling, deck search/filtering, Anki CSV import/export, JSON backup/restore, Tauri SQLite sync, TTS playback, and keyboard shortcuts (`Space`, `1–4`, `A`).
- **Virtual Teacher & Linguistics Engines**:
  - Priority study queue computed live from due flashcards, remaining daily checklist blocks, and recorded mistakes.
  - Guided lessons (`N5–N1` and `HSK 1–6`) with diagnostic feedback per option.
  - Rule-based Japanese verb conjugator (Godan, Ichidan, Irregular, `行く`/`帰る` exceptions) and Mandarin tone sandhi analyzer (consecutive 3rd tones, `不 bù`, `一 yī`).
  - Mistake Clinic plus an interactive **Review Mistakes** quiz mode inside Battle Drill RPG that clears items after 2 consecutive correct answers.
- **Structured Curriculum & Drills** (dynamically code-split by tier/module):
  - **Foundations & Searchable Vocabulary**: `104` Kana (46 Gojuon, 25 Dakuten/Handakuten, 33 Yoon), `159` Kanji (`N5–N3`), `661` JLPT vocabulary entries (`N5–N1`), Mandarin 4-Tone trainer, and `140` HSK vocabulary entries (`HSK 1–6`) with 1-click `+SRS`.
  - **13 Textbook Series (`28` units)**: *Irodori*, *Marugoto*, *Minna no Nihongo*, *Genki*, *Quartet*, *Tobira*, *TRY!*, *Nihongo Sō-Matome*, *Shin Kanzen Master*, *Basic Kanji Book Vol. 1 & 2* (JLPT), plus *HSK Standard Course*, *New Practical Chinese Reader (NPCR)*, and *Boya Chinese* (HSK).
  - **Grammar, Sentences, Reading & Writing**: `108` grammar patterns (`78` JLPT + `30` HSK), `13` token-order sentence scrambles (`N5–N1` & `HSK1–6`), `28` radical assembly puzzles (`16` Kanji + `12` Hanzi), `11` reading comprehension passages (`N5–N1` & `HSK1–6`), HTML5 stroke canvas with glyph overlap scoring, and `5` multi-step situational roleplays.
- **Audio Studio, Mock Exams & Fast Drills**:
  - Multi-tier TTS (`splitSpeechChunks` at ≤165 chars for Go `/api/tts`, Web Audio `decodeAudioData` fallback, OS `SpeechSynthesis`, `0.65x`–`1.25x` playback speed, and alternating 2-speaker dialog reading), voice shadowing recorder, dictation matcher, and pitch/tone minimal pair drills.
  - `198` bilingual mock exam questions (`124` JLPT across `Moji-Goi` / `Bunpou` / `Dokkai` / `Choukai` + `74` HSK across `HSK1–6`) with 10-minute timer, section filter, numbered question jump pills, and keyboard navigation (`1–4`, `↑/↓`, `P` for audio).
  - Battle Drill RPG with anti-repeat weakness-weighted question selection and Review Mistakes mode.

## Repository Structure

```text
.
├── .github/workflows/
│   ├── ci.yml                 # TypeScript/Node tests & build, Go vet/tests, and Windows Tauri check
│   └── release.yml            # Tag-triggered Windows desktop release build
├── audio_service/             # Optional Go HTTP shadowing & LRU-cached /api/tts service (:8080)
├── public/                    # PWA manifest, network-first offline service worker, SVG/PNG icons
├── src/
│   ├── components/            # Tab views, ErrorBoundary, AppIcon, MascotBuddy, RPG drill
│   │   └── modules/           # Foundation, Textbook, Grammar, Scramble/Radicals, Reading, Roleplay, Writing, Reference
│   ├── data/                  # Curriculum banks (core, extended kana/kanji/vocab, HSK 1-6, roleplay, exams)
│   ├── i18n/                  # Typed EN / ID dictionaries and React context
│   ├── utils/                 # SM-2, linguistics rules, multi-tier TTS, progression gates, WebAudio SFX, storage
│   ├── App.tsx                # Application shell with React.lazy code splitting
│   └── main.tsx               # Entry point with ErrorBoundary and PWA registration
├── src-tauri/                 # Tauri 2 desktop wrapper and SQLite persistence (Rust)
├── tests/                     # Node.js unit & Vite SSR component render smoke tests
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
npm test
npm run build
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
