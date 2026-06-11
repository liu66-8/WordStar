param(
  [string]$SourceDir = (Join-Path $PSScriptRoot '..\assets\audio'),
  [string]$TargetDir = (Join-Path $PSScriptRoot '..\assets\audio-mp3'),
  [string]$Ffmpeg = 'ffmpeg',
  [int]$Bitrate = 96
)

$ErrorActionPreference = 'Stop'

function Get-ReadableLabel {
  param([string]$FileName)
  $name = [System.IO.Path]::GetFileNameWithoutExtension($FileName)
  return ($name -replace '_', ' ')
}

if (-not (Get-Command $Ffmpeg -ErrorAction SilentlyContinue)) {
  throw "未找到 ffmpeg。请先安装 ffmpeg 并确保它已加入 PATH。"
}

if (-not (Test-Path $SourceDir)) {
  throw "源目录不存在：$SourceDir"
}

New-Item -ItemType Directory -Force -Path $TargetDir | Out-Null

$wavFiles = Get-ChildItem -Path $SourceDir -Filter '*.wav' -File | Sort-Object Name
if (-not $wavFiles) {
  Write-Host "未找到任何 wav 文件：$SourceDir"
  exit 0
}

$converted = 0
foreach ($file in $wavFiles) {
  $targetFile = Join-Path $TargetDir ($file.BaseName + '.mp3')
  $label = Get-ReadableLabel $file.Name

  Write-Host "转换：$($file.Name) -> $([System.IO.Path]::GetFileName($targetFile))"
  & $Ffmpeg -y -hide_banner -loglevel error -i $file.FullName -codec:a libmp3lame -b:a "${Bitrate}k" $targetFile

  if ($LASTEXITCODE -ne 0) {
    throw "转换失败：$($file.Name)"
  }

  $converted++
}

Write-Host "完成。共转换 $converted 个音频文件。"
Write-Host "输出目录：$TargetDir"