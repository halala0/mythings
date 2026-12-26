@echo off
cd /d "%~dp0"
start "" "D:\miniconda\pythonw.exe" "%~dp0local3d\server.py"
start "" "%~dp0index.html"
