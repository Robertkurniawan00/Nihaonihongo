@echo off
title NihaoNihongo - Launcher Menu
color 0A
cd /d "%~dp0"

:menu
cls
echo ========================================================
echo   NIHAONIHONGO (JLPT N5-N1 ^& HSK 1-6)
echo ========================================================
echo.
echo   [1] One-Click Open Web App (Vite + Browser)
echo   [2] Jalankan Versi Produksi Lokal (npm run preview)
echo   [3] Jalankan Versi Desktop Tauri (npm run tauri dev)
echo   [4] Jalankan Audio Shadowing Service (Go)
echo   [5] Install Dependensi Frontend (npm install)
echo   [6] Jalankan Unit Test ^(npm test^)
echo   [7] Buka Proyek di VS Code
echo   [0] Keluar
echo.
set /p choice="Pilih menu [1-7 / 0]: "

if "%choice%"=="1" goto run_web
if "%choice%"=="2" goto run_preview
if "%choice%"=="3" goto run_tauri
if "%choice%"=="4" goto run_go
if "%choice%"=="5" goto npm_install
if "%choice%"=="6" goto run_tests
if "%choice%"=="7" goto open_vscode
if "%choice%"=="0" exit /b
goto menu

:run_web
call ONE_CLICK_OPEN.bat
exit /b

:run_preview
echo.
echo Membangun dan menjalankan preview produksi lokal...
call npm run build
if errorlevel 1 (
    pause
    goto menu
)
start "" "http://localhost:4173"
call npm run preview
goto menu

:run_tauri
echo.
echo Menjalankan Tauri Desktop App...
if not exist "node_modules" (
    echo node_modules belum ada. Menjalankan npm install terlebih dahulu...
    call npm install
)
call npm run tauri dev
goto menu

:run_go
echo.
echo Menjalankan Audio Shadowing Microservice (Go)...
cd audio_service
start "Audio Shadowing Service" cmd /k "go run main.go"
cd ..
goto menu

:npm_install
echo.
echo Menginstall dependensi Node.js...
call npm install
echo.
echo ========================================================
echo [SUKSES] Semua dependensi Node.js berhasil diinstall!
echo ========================================================
echo.
set /p "dummy=Tekan Enter untuk kembali ke menu utama..."
goto menu

:run_tests
echo.
call npm test
echo.
set /p "dummy=Tekan Enter untuk kembali ke menu utama..."
goto menu

:open_vscode
echo.
echo Membuka folder proyek di VS Code...
code .
exit /b
