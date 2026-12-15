<p align="center">
  <img src="public/app-icon.svg" alt="NihaoNihongo Logo" width="88" height="88" />
</p>

# NihaoNihongo

Local-first study tracker and practice suite for Japanese (**JLPT N5–N1**, 5-month plan) and Mandarin Chinese (**HSK 1–6**, 6-month plan). Built with React, TypeScript, Tailwind CSS, Tauri (Rust + SQLite), and an optional Go audio microservice. Includes an **English (`en`)** and **Indonesian (`id`)** UI switcher.

## What It Includes

- **Daily Schedule & Phase Tracker**: 5-block daily checklist (10h total), month-by-month target level recommendations (`N5`–`N1` / `HSK1`–`HSK6`), 7-day bar chart, 14-day heatmap, streak counter, Deep Work timer with live tab countdown, and study notes.
- **Spaced Repetition (SM-2)**: Flashcard drill (`Again` / `Hard` / `Good` / `Easy`) with `easeFactor` and `intervalDays` scheduling, Anki-compatible CSV/JSON import and export, Web Speech TTS playback, and keyboard shortcuts (`Space`, `1–4`, `A`).
- **Virtual Teacher & Rule Engines**:
  - Live priority diagnostics computed from due SRS cards, remaining daily blocks, and recorded mistakes.
  - Step-by-step guided lessons (`N5`–`N1` and `HSK 1–6`) with feedback per wrong option.
  - Rule-based Japanese verb conjugator (Godan, Ichidan, Irregular, `行く`/`帰る` exceptions, plus custom verb input) and Mandarin tone sandhi analyzer (consecutive 3rd tones, `不 bù`, `一 yī`).
  - Mistake Clinic aggregating wrong answers from textbook drills, grammar, sentence scramble, reading, mock tests, and Battle Drill RPG.
- **Curriculum Modules**:
  - **JLPT (9 textbook series)**: *Irodori*, *Marugoto*, *Minna no Nihongo*, *Genki*, *Quartet*, *Tobira*, *TRY!*, *Nihongo Sō-Matome*, *Shin Kanzen Master*.
  - **HSK (3 textbook series)**: *HSK Standard Course*, *New Practical Chinese Reader (NPCR)*, *Boya Chinese*.
  - Kana & 4-Tone foundation tables, grammar drills, token-scramble sentence builder, reading comprehension passages, HTML5 character writing canvas, and official exam links.
- **Audio Shadowing & Quizzes**: Microphone shadowing recorder, quick dictation check, optional Go audio clip service, level-filtered Mock Test, Battle Drill RPG with saved high scores, and full JSON backup/restore.

## Repository Structure

```text
.
├── .github/workflows/ci.yml   # GitHub Actions CI (Node tests, Vite build, Go tests)
├── audio_service/             # Optional Go HTTP shadowing clip service (port 8080)
├── public/                    # Web favicons and app SVG icon
├── src/
│   ├── components/            # Tab views, ErrorBoundary, AppIcon, MascotBuddy, drill modules
│   │   └── modules/           # Foundation, Textbook, Grammar, Scramble, Reading, Writing, Reference
│   ├── data/                  # Curriculum, textbooks, guided lessons, audio tracks, rewards
│   ├── i18n/                  # Typed EN / ID dictionaries and React context
│   ├── utils/                 # SM-2 engine, Japanese/Mandarin rule engines, localStorage & backup
│   ├── App.tsx                # Application shell with React.lazy code splitting
│   └── main.tsx               # React entry point wrapped in ErrorBoundary
├── src-tauri/                 # Tauri 2 desktop wrapper and SQLite persistence (Rust)
├── tests/                     # Node.js unit test suite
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

Open `http://localhost:1420`. User preferences, flashcards, daily progress, mistakes, and notes persist in `localStorage`, and can be exported/restored as JSON from the Analytics tab.

### Tests & Production Build

```bash
npm test
npm run build
```

### Audio Service (Optional)

Runs on `http://localhost:8080` and exposes `/health` and `/api/shadowing/{lang}/{level}`:

```bash
cd audio_service
go test -v ./...
go run main.go
```

If the Go service is not running, audio playback falls back to the browser's Web Speech API.

### Desktop App (Optional)

Requires Rust and Cargo installed via `rustup`:

```bash
npm run tauri dev
npm run tauri build
```

## License

[MIT](LICENSE)
