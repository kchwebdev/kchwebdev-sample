@echo off
title KchWebDev site preview
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js is not installed, so the preview cannot start.
  echo You can still open index.html directly by double-clicking it.
  echo.
  pause
  exit /b
)
node server.mjs
pause
