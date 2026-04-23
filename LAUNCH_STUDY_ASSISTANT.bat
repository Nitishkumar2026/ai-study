@echo off
TITLE LUMINESCENT STUDY ASSISTANT - LAUNCHER
color 0A
echo.
echo ===================================================
echo   LUMINESCENT STUDY ASSISTANT - ONE CLICK LAUNCHER
echo ===================================================
echo.

SET PROJECT_DIR=E:\Agents is Everything\AI Study Assistant

:: Step 1: Kill old processes
echo [1/4] Cleaning up old sessions...
powershell -Command "Get-NetTCPConnection -LocalPort 5200 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }" 2>nul
powershell -Command "Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }" 2>nul
timeout /t 2 >nul
echo    Done!

:: Step 2: Start Backend Engine
echo [2/4] Starting AI Engine (Port 3000)...
start "STUDY_ENGINE" cmd /k "cd /d "%PROJECT_DIR%\server" && node index.js"
timeout /t 3 >nul
echo    Engine started!

:: Step 3: Start Frontend App
echo [3/4] Starting Study App (Port 5200)...
start "STUDY_APP" cmd /k "cd /d "%PROJECT_DIR%\client" && npx serve -s dist -l 5200"
timeout /t 5 >nul
echo    App started!

:: Step 4: Open browser
echo [4/4] Opening browser...
start http://localhost:5200
timeout /t 2 >nul

echo.
echo ===================================================
echo   SUCCESS! Your app is live at:
echo   http://localhost:5200
echo.
echo   Two windows are open:
echo     - STUDY_ENGINE  (Backend on port 3000)
echo     - STUDY_APP     (Frontend on port 5200)
echo.
echo   Close those windows to stop the app.
echo ===================================================
echo.
echo Press any key to close this launcher window...
pause >nul
