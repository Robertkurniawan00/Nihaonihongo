@echo off
title NihaoNihongo - Build Desktop ^& Web Production
color 0A
cd /d "%~dp0"

echo ========================================================
echo   BUILD APLIKASI DESKTOP ^& PRODUKSI WEB
echo ========================================================
echo.
echo [1/2] Membangun Frontend Web (Vite + React + TypeScript)...
call npm run build
if errorlevel 1 (
    echo [ERROR] Gagal build frontend!
    pause
    exit /b 1
)

echo.
echo [2/2] Memeriksa Rust / Tauri CLI untuk Native Windows App...
where cargo >nul 2>&1
if errorlevel 1 (
    echo [INFO] Rust/Cargo belum terinstal di sistem ini.
    echo [INFO] Frontend produksi siap di folder: dist\
    echo        Untuk build .exe/.msi native, instal Rustup dari https://rustup.rs/ lalu jalankan ulang.
    pause
    exit /b 0
)

echo [INFO] Rust ditemukan! Membangun Tauri Windows Native App...
call npx tauri build
if errorlevel 1 (
    echo [ERROR] Gagal membangun Tauri Desktop App.
    pause
    exit /b 1
)
echo.
echo ========================================================
echo [SUKSES] Tauri Native App berhasil dibuild di:
echo src-tauri\target\release\
echo ========================================================
pause
