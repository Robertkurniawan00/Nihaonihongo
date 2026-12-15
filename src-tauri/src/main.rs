#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use rusqlite::{params, Connection};
use serde::Serialize;
use std::path::PathBuf;
use tauri::Manager;

#[derive(Serialize)]
struct DailyTarget {
    phase: String,
    quota: String,
    focus: String,
}

#[derive(Serialize)]
struct DailyLogEntry {
    log_date: String,
    program: String,
    total_minutes: i32,
}

#[derive(Serialize)]
struct SqliteFlashcard {
    id: i64,
    program: String,
    level: String,
    character: String,
    reading: String,
    meaning: String,
    example: String,
    ease_factor: f64,
    interval_days: i32,
    repetitions: i32,
    next_review: String,
}

fn db_path(app: &tauri::AppHandle) -> PathBuf {
    if let Ok(mut dir) = app.path().app_data_dir() {
        if std::fs::create_dir_all(&dir).is_ok() {
            dir.push("nihaonihongo.db");
            return dir;
        }
    }
    PathBuf::from("nihaonihongo.db")
}

fn open_db(app: &tauri::AppHandle) -> Result<Connection, String> {
    let conn = Connection::open(db_path(app)).map_err(|e| e.to_string())?;
    conn.execute_batch(
        "CREATE TABLE IF NOT EXISTS daily_logs (
            log_date DATE PRIMARY KEY,
            program TEXT NOT NULL,
            total_minutes INTEGER DEFAULT 0
        );
        CREATE TABLE IF NOT EXISTS flashcards (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            program TEXT NOT NULL,
            level TEXT NOT NULL,
            character TEXT NOT NULL,
            reading TEXT NOT NULL,
            meaning TEXT NOT NULL,
            example TEXT DEFAULT '',
            ease_factor REAL DEFAULT 2.5,
            interval_days INTEGER DEFAULT 0,
            repetitions INTEGER DEFAULT 0,
            next_review DATE DEFAULT CURRENT_DATE
        );",
    )
    .map_err(|e| e.to_string())?;
    Ok(conn)
}

#[tauri::command]
fn get_phase_target(program: &str, month: u8) -> DailyTarget {
    match (program, month) {
        ("JLPT", 1) => DailyTarget {
            phase: "Bulan 1 (JLPT N5)".into(),
            quota: "4 Kanji | 30 Kosakata | 3 Bunpou / hari".into(),
            focus: "Hari 1-3: Hiragana & Katakana. Hari 4-30: Genki I / Minna no Nihongo I + Anki.".into(),
        },
        ("JLPT", 2) => DailyTarget {
            phase: "Bulan 2 (JLPT N4)".into(),
            quota: "7 Kanji | 35 Kosakata | 4 Bunpou / hari".into(),
            focus: "Genki II / Minna no Nihongo II + Podcast Nihongo con Teppei 1 jam/hari.".into(),
        },
        ("JLPT", 3) => DailyTarget {
            phase: "Bulan 3 (JLPT N3)".into(),
            quota: "12 Kanji | 70 Kosakata | 5 Bunpou / hari".into(),
            focus: "Shin Kanzen Master N3 + baca NHK News Web Easy & anime tanpa sub Indo.".into(),
        },
        ("JLPT", 4) => DailyTarget {
            phase: "Bulan 4 (JLPT N2)".into(),
            quota: "15 Kanji | 100 Kosakata | 6 Bunpou / hari".into(),
            focus: "Shin Kanzen Master N2 + baca artikel berita asli & Choukai kecepatan normal.".into(),
        },
        ("JLPT", 5) => DailyTarget {
            phase: "Bulan 5 (JLPT N1)".into(),
            quota: "35 Kanji | 130+ Kosakata | 8 Bunpou / hari".into(),
            focus: "Shin Kanzen Master N1 + baca esai/koran & Try Out (Mogi Shiken) tiap 3 hari.".into(),
        },
        ("HSK", 1) => DailyTarget {
            phase: "Bulan 1 (HSK 1 & 2)".into(),
            quota: "10 Kosakata + Pinyin & 4 Nada / hari".into(),
            focus: "Minggu 1: Kuasai Pinyin & 4 Nada. Minggu 2-4: HSK Standard Course 1 & 2.".into(),
        },
        ("HSK", 2) => DailyTarget {
            phase: "Bulan 2 (HSK 3)".into(),
            quota: "15 Kosakata baru (Total 600) / hari".into(),
            focus: "HSK Standard Course 3. Stop baca Pinyin, paksa baca langsung Hanzi.".into(),
        },
        ("HSK", 3) => DailyTarget {
            phase: "Bulan 3 (HSK 4)".into(),
            quota: "20 Kosakata baru (Total 1.200) / hari".into(),
            focus: "HSK Standard Course 4. Latihan tulis kalimat & tonton drama sub Hanzi.".into(),
        },
        ("HSK", 4) => DailyTarget {
            phase: "Bulan 4 (HSK 5)".into(),
            quota: "45 Kosakata baru (Total 2.500) / hari".into(),
            focus: "HSK Standard Course 5. Hafal Chengyu (idiom), baca artikel & tulis esai.".into(),
        },
        ("HSK", 5) => DailyTarget {
            phase: "Bulan 5 (HSK 6 - Part 1)".into(),
            quota: "85 Kosakata formal/sastra / hari".into(),
            focus: "Materi HSK 6. Fokus Reading cepat & cari kesalahan gramatikal.".into(),
        },
        ("HSK", 6) => DailyTarget {
            phase: "Bulan 6 (HSK 6 - Part 2)".into(),
            quota: "Review Total 5.000 Kosakata / hari".into(),
            focus: "Latihan merangkum teks 1.000 karakter dalam 10 menit + drilling soal asli.".into(),
        },
        _ => DailyTarget {
            phase: format!("{} - Bulan {}", program, month),
            quota: "Ikuti kuota intensif harian".into(),
            focus: "Drilling buku teks, membaca teks asli, dan shadowing audio.".into(),
        },
    }
}

#[tauri::command]
fn save_daily_progress(
    app: tauri::AppHandle,
    date: String,
    program: String,
    minutes: i32,
) -> Result<String, String> {
    let conn = open_db(&app)?;
    conn.execute(
        "INSERT OR REPLACE INTO daily_logs (log_date, program, total_minutes) VALUES (?1, ?2, ?3)",
        params![date, program, minutes],
    )
    .map_err(|e| e.to_string())?;
    Ok("Progres tersimpan ke SQLite".into())
}

#[tauri::command]
fn get_weekly_logs(app: tauri::AppHandle) -> Result<Vec<DailyLogEntry>, String> {
    let conn = open_db(&app)?;
    let mut stmt = conn
        .prepare(
            "SELECT log_date, program, total_minutes
             FROM daily_logs
             ORDER BY log_date DESC
             LIMIT 14",
        )
        .map_err(|e| e.to_string())?;

    let rows = stmt
        .query_map([], |row| {
            Ok(DailyLogEntry {
                log_date: row.get(0)?,
                program: row.get(1)?,
                total_minutes: row.get(2)?,
            })
        })
        .map_err(|e| e.to_string())?;

    let mut entries = Vec::new();
    for entry in rows {
        entries.push(entry.map_err(|e| e.to_string())?);
    }
    Ok(entries)
}

#[tauri::command]
fn save_flashcard(
    app: tauri::AppHandle,
    program: String,
    level: String,
    character: String,
    reading: String,
    meaning: String,
    example: String,
) -> Result<String, String> {
    let conn = open_db(&app)?;
    let existing: Option<i64> = conn
        .query_row(
            "SELECT id FROM flashcards WHERE program = ?1 AND character = ?2 LIMIT 1",
            params![&program, &character],
            |row| row.get(0),
        )
        .ok();
    if existing.is_none() {
        conn.execute(
            "INSERT INTO flashcards (program, level, character, reading, meaning, example)
             VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
            params![program, level, character, reading, meaning, example],
        )
        .map_err(|e| e.to_string())?;
    }
    Ok("Kartu SRS tersimpan ke SQLite".into())
}

#[tauri::command]
fn update_flashcard_sm2(
    app: tauri::AppHandle,
    program: String,
    character: String,
    ease_factor: f64,
    interval_days: i32,
    repetitions: i32,
    next_review: String,
) -> Result<String, String> {
    let conn = open_db(&app)?;
    conn.execute(
        "UPDATE flashcards
         SET ease_factor = ?1, interval_days = ?2, repetitions = ?3, next_review = ?4
         WHERE program = ?5 AND character = ?6",
        params![ease_factor, interval_days, repetitions, next_review, program, character],
    )
    .map_err(|e| e.to_string())?;
    Ok("Interval SM-2 diperbarui di SQLite".into())
}

#[tauri::command]
fn delete_flashcard(
    app: tauri::AppHandle,
    program: String,
    character: String,
) -> Result<String, String> {
    let conn = open_db(&app)?;
    conn.execute(
        "DELETE FROM flashcards WHERE program = ?1 AND character = ?2",
        params![program, character],
    )
    .map_err(|e| e.to_string())?;
    Ok("Kartu SRS dihapus dari SQLite".into())
}

#[tauri::command]
fn get_flashcards(app: tauri::AppHandle) -> Result<Vec<SqliteFlashcard>, String> {
    let conn = open_db(&app)?;
    let mut stmt = conn
        .prepare(
            "SELECT id, program, level, character, reading, meaning, COALESCE(example, ''),
                    ease_factor, interval_days, repetitions, COALESCE(CAST(next_review AS TEXT), '')
             FROM flashcards
             ORDER BY id ASC",
        )
        .map_err(|e| e.to_string())?;

    let rows = stmt
        .query_map([], |row| {
            Ok(SqliteFlashcard {
                id: row.get(0)?,
                program: row.get(1)?,
                level: row.get(2)?,
                character: row.get(3)?,
                reading: row.get(4)?,
                meaning: row.get(5)?,
                example: row.get(6)?,
                ease_factor: row.get(7)?,
                interval_days: row.get(8)?,
                repetitions: row.get(9)?,
                next_review: row.get(10)?,
            })
        })
        .map_err(|e| e.to_string())?;

    let mut cards = Vec::new();
    for c in rows {
        cards.push(c.map_err(|e| e.to_string())?);
    }
    Ok(cards)
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            get_phase_target,
            save_daily_progress,
            get_weekly_logs,
            save_flashcard,
            update_flashcard_sm2,
            delete_flashcard,
            get_flashcards
        ])
        .run(tauri::generate_context!())
        .expect("Gagal menjalankan aplikasi Tauri");
}
