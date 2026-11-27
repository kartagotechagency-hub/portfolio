<#
.SYNOPSIS
  Encodes a raw Blender camera-flight render into scroll-world optimized
  desktop and mobile MP4 files for KartagoTech's homepage.

.EXAMPLE
  .\scripts\encode-scroll-video.ps1 -InputFile "C:\renders\kartagotech-flight.mp4"
#>
param(
  [Parameter(Mandatory = $true)]
  [string]$InputFile
)

$ErrorActionPreference = "Stop"
$OutDir = Join-Path $PSScriptRoot "..\public\videos"
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$DesktopOut = Join-Path $OutDir "world-flight.mp4"
$MobileOut = Join-Path $OutDir "world-flight-mobile.mp4"

Write-Host "Encoding desktop master (1080p, yuv420p, -g 8, +faststart)..."
ffmpeg -y -i $InputFile `
  -vf "scale=1920:-2:flags=lanczos" `
  -c:v libx264 -pix_fmt yuv420p -crf 20 -g 8 -bf 0 `
  -movflags +faststart -an $DesktopOut

if ($LASTEXITCODE -ne 0) { throw "Desktop encode failed." }

Write-Host "Encoding mobile variant (720p, yuv420p, -g 4, +faststart)..."
ffmpeg -y -i $InputFile `
  -vf "scale=1280:-2:flags=lanczos" `
  -c:v libx264 -pix_fmt yuv420p -crf 22 -g 4 -bf 0 `
  -movflags +faststart -an $MobileOut

if ($LASTEXITCODE -ne 0) { throw "Mobile encode failed." }

Write-Host "Done:"
Write-Host "  Desktop: $DesktopOut"
Write-Host "  Mobile:  $MobileOut"
