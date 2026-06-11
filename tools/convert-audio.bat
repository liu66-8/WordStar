@echo off
setlocal

set "SCRIPT_DIR=%~dp0"
powershell -ExecutionPolicy Bypass -File "%SCRIPT_DIR%convert-audio.ps1" %*
if errorlevel 1 (
  echo.
  echo 转换失败，请检查 ffmpeg 是否已安装并加入 PATH。
  exit /b 1
)

endlocal