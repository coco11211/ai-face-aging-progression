@echo off
REM Start development environment

echo ========================================
echo Starting AI Face Aging Development
echo ========================================
echo.

echo Starting Python backend...
start "Python Backend" cmd /k "cd python-backend && venv\Scripts\activate.bat && python main.py"

timeout /t 3 /nobreak >nul

echo.
echo Starting Electron app...
call npm run dev

pause
