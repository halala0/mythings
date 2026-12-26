@echo off
chcp 65001 >nul
cd /d "%~dp0"

if not exist "%~dp0local3d\session.js" (
  echo 未检测到运行中的 mythings 本地服务（缺少 local3d\session.js）。
  pause
  exit /b 0
)

powershell -NoProfile -Command ^
  "$s = Get-Content -Raw 'local3d\session.js'; " ^
  "if ($s -match '\"([0-9a-f]+)\"') { " ^
  "  try { " ^
  "    Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:47831/shutdown' -Headers @{'X-Mythings'=$Matches[1]} -TimeoutSec 3 | Out-Null; " ^
  "    Write-Host 'mythings 本地服务已安全关闭。' " ^
  "  } catch { Write-Host '本地服务似乎未在运行或已关闭。' } " ^
  "} else { Write-Host '无法读取会话密钥。' }"
pause
