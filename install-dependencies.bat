@echo off
REM Install all dependencies for development

echo ========================================
echo Installing Dependencies
echo ========================================
echo.

echo [1/3] Installing Node.js dependencies...
call npm install

echo.
echo [2/3] Creating Python virtual environment...
if not exist "python-backend\venv" (
    python -m venv python-backend\venv
)

echo.
echo [3/3] Installing Python dependencies...
call python-backend\venv\Scripts\activate.bat
pip install -r python-backend\requirements.txt
call deactivate

echo.
echo ========================================
echo Installation complete!
echo ========================================
echo.
echo To start development:
echo   npm run dev
echo.

pause
