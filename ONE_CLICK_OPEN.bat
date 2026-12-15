@echo off
title NihaoNihongo - One-Click Open
color 0A
cd /d "%~dp0"

echo ========================================================
echo   NIHAONIHONGO - ONE CLICK OPEN
echo ========================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js belum terinstal di sistem ini.
    echo Silakan pasang Node.js LTS dari https://nodejs.org/ lalu jalankan ulang.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo [1/3] Menginstall dependensi pertama kali ^(npm install^)...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Gagal menjalankan npm install.
        pause
        exit /b 1
    )
)

powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri 'http://localhost:1420' -UseBasicParsing -TimeoutSec 1; exit 0 } catch { exit 1 }" >nul 2>&1
if %errorlevel%==0 (
    echo [INFO] Server sudah aktif di http://localhost:1420
    start "" "http://localhost:1420"
    exit /b 0
)

echo [2/3] Menyalakan server NihaoNihongo ^(http://localhost:1420^)...
start "NihaoNihongo Web Server" /min cmd /k "cd /d "%~dp0" && npm run dev"

echo [3/3] Menunggu server siap lalu membuka browser...
powershell -NoProfile -Command "$ready = $false; for ($i = 0; $i -lt 30; $i++) { try { $r = Invoke-WebRequest -Uri 'http://localhost:1420' -UseBasicParsing -TimeoutSec 1; if ($r.StatusCode -eq 200) { $ready = $true; break } } catch {}; Start-Sleep -Milliseconds 500 }; if ($ready) { exit 0 } else { exit 1 }"

start "" "http://localhost:1420"
echo.
echo [SIAP] Aplikasi terbuka di browser: http://localhost:1420
echo        Tutup jendela "NihaoNihongo Web Server" di taskbar saat selesai.
timeout /t 3 >nul
exit /b 0
