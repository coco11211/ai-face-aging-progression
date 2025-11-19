@echo off
REM Windows Build Script for AI Face Aging Progression

echo ========================================
echo AI Face Aging - Windows Build Script
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    exit /b 1
)

REM Check if Python is installed
where python >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Python is not installed!
    echo Please install Python from https://www.python.org/
    exit /b 1
)

echo [1/6] Installing Node.js dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Node.js dependencies
    exit /b 1
)

echo.
echo [2/6] Setting up Python virtual environment...
if not exist "python-backend\venv" (
    python -m venv python-backend\venv
)

echo.
echo [3/6] Installing Python dependencies...
call python-backend\venv\Scripts\activate.bat
pip install -r python-backend\requirements.txt
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Python dependencies
    exit /b 1
)
call deactivate

echo.
echo [4/6] Building application...
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Build failed
    exit /b 1
)

echo.
echo [5/6] Packaging Windows application...
call npm run package
if %errorlevel% neq 0 (
    echo ERROR: Packaging failed
    exit /b 1
)

echo.
echo [6/6] Build complete!
echo ========================================
echo.
echo Your Windows application is ready!
echo Location: build\
echo.
echo Installer: build\AI Face Aging-1.0.0-x64.exe
echo Portable: build\AI Face Aging-1.0.0-portable.exe
echo.
echo ========================================

pause
