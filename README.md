<p align="center">
  <img src="public/app-icon.svg" alt="NihaoNihongo Logo" width="96" height="96" />
</p>

# NihaoNihongo

**NihaoNihongo** adalah aplikasi belajar bahasa Jepang (**JLPT N5–N1**, jalur 5 bulan) dan Mandarin (**HSK 1–6**, jalur 6 bulan) berbasis React, TypeScript, Tauri (Rust + SQLite), serta microservice audio Go. Tersedia dalam antarmuka **Bahasa Indonesia (`id`)** dan **English (`en`)**.

## Fitur Utama

- **Dashboard Harian & Fokus 10 Jam**: Blok jadwal harian 5 sesi, target fase per bulan dengan rekomendasi level otomatis (`N5`–`N1` / `HSK1`–`HSK6`), grafik konsistensi 7 hari, heatmap 14 hari, streak tracker, dan catatan belajar auto-save.
- **Virtual Sensei (先生) & Virtual Lǎoshī (老师)**:
  - Diagnosis belajar real-time berbasis data SRS, blok harian, dan kesalahan tercatat.
  - Sesi mengajar terpandu (`N5`–`N1` dan `HSK 1`–`HSK 6`) dengan umpan balik diagnostik pada setiap opsi jawaban.
  - **Lab Konjugasi Kata Kerja Jepang** deterministik (Godan, Ichidan, Irregular, pengecualian `行く`/`帰る`, plus input kata kerja kustom).
  - **Lab Tone Sandhi Mandarin** deterministik (aturan nada ke-3 berurutan, `不 bù`, `一 yī`).
  - **Klinik Kesalahan** terhubung ke semua modul kuis, latihan, dan Battle Drill.
- **Kurikulum & Buku Teks Otentik**:
  - **JLPT (9 Seri)**: *Irodori*, *Marugoto*, *Minna no Nihongo*, *Genki*, *Quartet*, *Tobira*, *TRY!*, *Nihongo Sō-Matome*, *Shin Kanzen Master*.
  - **HSK (3 Seri)**: *HSK Standard Course*, *New Practical Chinese Reader (NPCR)*, *Boya Chinese*.
  - Modul Pondasi (Kana & 4 Nada), Tata Bahasa, Susun Kalimat, Bacaan, Kanvas Menulis interaktif, dan Referensi Resmi.
- **SRS Flashcards (SM-2)**: Spaced repetition dengan kalkulasi `easeFactor`, `intervalDays`, ekspor/impor CSV/JSON (kompatibel Anki), dan pintasan keyboard (`Space`, `1–4`, `A`).
- **Audio Shadowing & Go Service**: Web Speech TTS + perekam mikrofon shadowing + dikte kilat, serta sinkronisasi klip opsional dari `audio_service` (`:8080`).
- **Mock Test, Battle Drill RPG & Toko Maskot**: Mock test berfilter level, kuis Kanji/Hanzi bergaya RPG dengan rekor tersimpan, serta sistem Poin, Misi Harian, Gacha Omikuji, dan Buddy Maskot (Pochi & BaoBao).
- **Backup & Sinkronisasi Lokal**: Ekspor/impor JSON penuh serta sinkronisasi dua arah SQLite saat berjalan di Tauri Desktop.

## Struktur Proyek

```text
.
├── .github/workflows/ci.yml   # GitHub Actions (Node tests, Vite build, Go tests)
├── audio_service/             # Microservice audio shadowing (Go net/http, port 8080)
├── public/                    # Ikon web & SVG emblem NihaoNihongo
├── src/
│   ├── components/            # Tab UI, AppIcon, ErrorBoundary, MascotBuddy, dan modul latihan
│   │   └── modules/           # Foundation, Textbook, Grammar, Scramble, Reading, Writing, Reference
│   ├── data/                  # Kurikulum, buku teks, pelajaran guru virtual, audio, dan hadiah
│   ├── i18n/                  # Kamus & context multi-bahasa (ID / EN)
│   ├── utils/                 # Mesin SM-2, linguistik deterministik, storage, dan suara
│   ├── App.tsx                # Shell aplikasi dengan code splitting (React.lazy)
│   └── main.tsx               # Entry point React + ErrorBoundary
├── src-tauri/                 # Aplikasi desktop Tauri 2.0 (Rust + SQLite + ikon .ico/.png)
├── tests/                     # Unit test Node.js (node --test)
├── ONE_CLICK_OPEN.bat         # Launcher 1-klik Windows (mode Web)
├── OPEN_PROJECT.bat           # Menu launcher interaktif Windows
└── BUILD_WINDOWS_APP.bat      # Script build produksi frontend & Tauri desktop
```

## Prasyarat & Cara Menjalankan

- **Frontend / Web**: Node.js `>= 22.18` (disarankan Node 24 LTS) & npm.
- **Audio Microservice (Opsional)**: Go `>= 1.22`.
- **Desktop Native (Opsional)**: Rust & Cargo (`rustup`).

```bash
# 1. Install dependensi
npm install

# 2. Jalankan mode pengembangan web (http://localhost:1420)
npm run dev

# 3. Jalankan seluruh unit test & verifikasi build produksi
npm test
npm run build
```

Menjalankan **Audio Microservice (Go)** dan pengujiannya:

```bash
cd audio_service
go test -v ./...
go run main.go
```

Menjalankan **Desktop App (Tauri)** jika Rust & Cargo tersedia:

```bash
npm run tauri dev
```

Pengguna Windows juga dapat mengklik ganda **`ONE_CLICK_OPEN.bat`** untuk langsung menyalakan aplikasi web di browser.

## Lisensi

Proyek ini dirilis di bawah lisensi [MIT](LICENSE).
