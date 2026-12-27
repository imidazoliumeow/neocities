@echo off
where py >nul 2>nul
if errorlevel 1 (python "%~dp0sync.py" %*) else (py "%~dp0sync.py" %*)
pause
