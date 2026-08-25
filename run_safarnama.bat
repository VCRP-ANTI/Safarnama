@echo off
setlocal
cd /d "%~dp0"

echo Starting SAFARNAMA - Journey That Heals...
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js was not found. Please install Node.js and try again.
  pause
  exit /b 1
)

start "" "http://localhost:3000"
node server.js

pause
endlocal
