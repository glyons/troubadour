@echo off
REM Start Jim's Guitar Songbook with Backend Server
REM This script starts both the backend server and the frontend app

setlocal enabledelayedexpansion

echo.
echo ========================================
echo Jim's Guitar Songbook - Full Start
echo ========================================
echo.
echo Starting backend server and frontend app...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Start backend server in a new window
echo Starting backend server on http://localhost:3001...
start "Guitar Songbook Backend" cmd /k "cd server && npm install > nul 2>&1 & npm start"

REM Wait a bit for server to start
timeout /t 2 /nobreak

REM Start frontend app in a new window
echo Starting frontend app on http://localhost:5173...
start "Guitar Songbook Frontend" cmd /k "cd app && npm install > nul 2>&1 & npm run dev"

echo.
echo ========================================
echo Waiting for servers to start...
echo ========================================
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:3001
echo.
echo Close the command windows to stop the servers
echo Press any key to continue...
pause

