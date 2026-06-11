param(
  [string]$SourceDir = (Join-Path $PSScriptRoot 'WordStar5\static\audio'),
  [string]$TargetDir = (Join-Path $PSScriptRoot 'WordStar5\static\audio'),
  [string]$Ffmpeg = 'ffmpeg',
  [int]$Bitrate = 96,
  [switch]$Overwrite
)

$ErrorActionPreference = 'Stop'

if (-not (Get-Command $Ffmpeg -ErrorAction SilentlyContinue)) {
  throw 'ffmpeg not found. Please install ffmpeg and add it to PATH.'
}

if (-not (Test-Path $SourceDir)) {
  throw "Source directory does not exist: $SourceDir"
}

New-Item -ItemType Directory -Force -Path $TargetDir | Out-Null

$wavFiles = Get-ChildItem -Path $SourceDir -Filter '*.wav' -File -Recurse | Sort-Object FullName
if (-not $wavFiles) {
  Write-Host "No wav files found: $SourceDir"
  exit 0
}

$converted = 0
$skipped = 0

foreach ($file in $wavFiles) {
  $relative = $file.FullName.Substring($SourceDir.Length).TrimStart('\\')
  $targetRelative = [System.IO.Path]::ChangeExtension($relative, '.mp3')
  $targetFile = Join-Path $TargetDir $targetRelative
  $targetFolder = Split-Path -Parent $targetFile
  New-Item -ItemType Directory -Force -Path $targetFolder | Out-Null

  if ((Test-Path $targetFile) -and (-not $Overwrite)) {
    Write-Host "Skip: $relative (mp3 already exists)"
    $skipped++
    continue
  }

  Write-Host "Convert: $relative -> $targetRelative"
  & $Ffmpeg -y -hide_banner -loglevel error -i $file.FullName -codec:a libmp3lame -b:a "${Bitrate}k" $targetFile

  if ($LASTEXITCODE -ne 0) {
    throw "Conversion failed: $relative"
  }

  $converted++
}

Write-Host "Done. Converted: $converted, skipped: $skipped"
Write-Host "Output dir: $TargetDir"