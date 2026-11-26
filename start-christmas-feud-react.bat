@echo off
title CHRISTMAS FEUD — React Production Server
cd /d "%~dp0"
set "NODE_BIN=node"
if exist "%LOCALAPPDATA%\Programs\node-portable\node.exe" (
  set "NODE_BIN=%LOCALAPPDATA%\Programs\node-portable\node.exe"
)
echo Starting CHRISTMAS FEUD (React Production Build) on http://localhost:3000 ...
set "USE_REACT_BUILD=true"
"%NODE_BIN%" server\server.js
pause
