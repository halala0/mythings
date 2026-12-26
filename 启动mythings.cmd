@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
cd /d "%~dp0"

set "URL=http://127.0.0.1:47831/"
set "HEALTH=http://127.0.0.1:47831/health"

powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -Uri '%HEALTH%' -TimeoutSec 1; if ($r.StatusCode -eq 200) { exit 0 } } catch {}; exit 1" >nul 2>&1
if %errorlevel%==0 (
  echo mythings 本地服务已在运行，正在打开页面...
  start "" "%URL%"
  exit /b 0
)

set "PYEXE="
for %%P in (
  "D:\miniconda\pythonw.exe"
  "%CONDA_PREFIX%\pythonw.exe"
  "%USERPROFILE%\miniconda3\pythonw.exe"
  "%USERPROFILE%\anaconda3\pythonw.exe"
) do (
  if not defined PYEXE if exist %%~P set "PYEXE=%%~P"
)

if not defined PYEXE (
  for /f "delims=" %%P in ('where pythonw.exe 2^>nul') do if not defined PYEXE set "PYEXE=%%P"
)
if not defined PYEXE (
  for /f "delims=" %%P in ('where python.exe 2^>nul') do if not defined PYEXE set "PYEXE=%%P"
)

if not defined PYEXE (
  echo [错误] 未找到可用的 Python 环境，无法启动本地服务。
  echo 请安装 Python 3.11+（或 Miniconda）并将其加入 PATH 后重试。
  pause
  exit /b 1
)

echo 正在启动 mythings 本地服务（%PYEXE%）...
start "" "%PYEXE%" "%~dp0local3d\server.py"

set "READY=0"
for /l %%i in (1,1,12) do (
  powershell -NoProfile -Command "Start-Sleep -Milliseconds 400; try { $r = Invoke-WebRequest -UseBasicParsing -Uri '%HEALTH%' -TimeoutSec 1; if ($r.StatusCode -eq 200) { exit 0 } } catch {}; exit 1" >nul 2>&1
  if !errorlevel!==0 (
    set "READY=1"
    goto :opened
  )
)

:opened
if "!READY!"=="1" (
  start "" "%URL%"
  exit /b 0
)

echo [警告] 本地服务未能及时响应，请检查 local3d\engine.log 或端口 47831 占用情况。
echo 如仅使用基础收藏功能，可直接打开 index.html。
pause
exit /b 1
