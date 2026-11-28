<#
.SYNOPSIS
  Encodes a single continuous camera-flight render OR stitches a folder of
  chapter clips (e.g. from Kling, Runway, Veo, Pexels, or Blender) into
  scroll-scrub-optimized desktop and mobile MP4 files for KartagoTech's homepage.

.EXAMPLE
  # Single continuous render:
  .\scripts\encode-scroll-video.ps1 -InputFile "C:\renders\kartagotech-flight.mp4"

.EXAMPLE
  # Folder of sorted chapter clips (e.g. 01-office.mp4 ... 05-city.mp4):
  .\scripts\encode-scroll-video.ps1 -ClipsDir "C:\renders\clips"
#>
param(
  [string]$InputFile,
  [string]$ClipsDir,
  [double]$CrossfadeSeconds = 0.5
)

$ErrorActionPreference = "Stop"

if (-not $InputFile -and -not $ClipsDir) {
  throw "Provide either -InputFile <path-to-video> or -ClipsDir <path-to-folder-of-clips>."
}

$OutDir = Join-Path $PSScriptRoot "..\public\videos"
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$DesktopOut = Join-Path $OutDir "world-flight.mp4"
$MobileOut = Join-Path $OutDir "world-flight-mobile.mp4"
$TempMaster = $null

try {
  if ($ClipsDir) {
    $Clips = Get-ChildItem -Path $ClipsDir -File |
      Where-Object { $_.Extension -match '^\.(mp4|mov|webm|mkv)$' } |
      Sort-Object Name

    if ($Clips.Count -lt 2) {
      throw "Found $($Clips.Count) clip(s) in '$ClipsDir'. Provide at least 2 clips or use -InputFile for a single file."
    }

    Write-Host "Stitching $($Clips.Count) clips with $($CrossfadeSeconds)s crossfades..."
    $TempMaster = Join-Path ([System.IO.Path]::GetTempPath()) "kartago-stitched-master.mp4"

    $ffmpegArgs = @("-y")
    $durations = @()
    foreach ($clip in $Clips) {
      $ffmpegArgs += @("-i", $clip.FullName)
      $durRaw = ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $clip.FullName
      $durations += [double]::Parse($durRaw.Trim(), [System.Globalization.CultureInfo]::InvariantCulture)
    }

    # Normalize every input to 1280x720 (or 1920x1080 if any input is 1080p+) cover-crop, 25fps, yuv420p
    $maxW = 1280
    $maxH = 720
    foreach ($clip in $Clips) {
      $wRaw = ffprobe -v error -select_streams v:0 -show_entries stream=width -of default=noprint_wrappers=1:nokey=1 $clip.FullName
      if ([int]$wRaw.Trim() -ge 1920) { $maxW = 1920; $maxH = 1080 }
    }
    $filterParts = @()
    for ($i = 0; $i -lt $Clips.Count; $i++) {
      $filterParts += "[${i}:v]scale=${maxW}:${maxH}:force_original_aspect_ratio=increase,crop=${maxW}:${maxH},fps=25,setsar=1,format=yuv420p[v$i]"
    }

    # Chain xfade transitions between normalized streams.
    # Use fadeblack between distinct scenes, and a short 0.25s dissolve into 06-return
    # since 06-return continues directly from the last frame of 05-city.
    $prevLabel = "v0"
    $offset = $durations[0] - $CrossfadeSeconds
    for ($i = 1; $i -lt $Clips.Count; $i++) {
      $isLastClip = ($i -eq ($Clips.Count - 1))
      $nextLabel = if ($isLastClip) { "vout" } else { "xf$i" }
      $isReturnClip = $Clips[$i].BaseName -match 'return'
      $transType = if ($isReturnClip) { "fade" } else { "fadeblack" }
      $durSec = if ($isReturnClip) { [Math]::Min(0.25, $CrossfadeSeconds) } else { $CrossfadeSeconds }
      if ($isReturnClip) { $offset += ($CrossfadeSeconds - $durSec) }
      $offsetStr = $offset.ToString("0.###", [System.Globalization.CultureInfo]::InvariantCulture)
      $fadeStr = $durSec.ToString("0.###", [System.Globalization.CultureInfo]::InvariantCulture)
      $filterParts += "[$prevLabel][v$i]xfade=transition=$($transType):duration=$($fadeStr):offset=$($offsetStr)[$nextLabel]"
      $prevLabel = $nextLabel
      $offset += $durations[$i] - $CrossfadeSeconds
    }

    $filterComplex = $filterParts -join "; "
    $ffmpegArgs += @(
      "-filter_complex", $filterComplex,
      "-map", "[vout]",
      # Near-lossless intermediate: crf 0 so the final desktop/mobile encode
      # works from perfect quality source (no visible generation loss).
      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "0", "-preset", "ultrafast", "-an",
      $TempMaster
    )

    & ffmpeg @ffmpegArgs
    if ($LASTEXITCODE -ne 0) { throw "Clip stitching failed." }
    $SourceVideo = $TempMaster
  } else {
    $SourceVideo = $InputFile
  }

  Write-Host "Encoding desktop master (native up to 1080p, CRF 18 constant-quality, +faststart)..."
  # CRF 18: constant perceptual quality — each scene gets exactly the bits it needs.
  # This matches the quality level of the original source clips (fly-through ~2200kbps,
  # city aerial ~5000kbps) without averaging-down complex scenes to meet a fixed target.
  ffmpeg -y -i $SourceVideo `
    -vf "scale='min(1920,iw)':'min(1080,ih)':force_original_aspect_ratio=decrease:flags=lanczos,fps=25" `
    -c:v libx264 -pix_fmt yuv420p -crf 18 -maxrate 8000k -bufsize 12000k `
    -g 8 -bf 2 -preset slow `
    -movflags +faststart -an $DesktopOut

  if ($LASTEXITCODE -ne 0) { throw "Desktop encode failed." }

  Write-Host "Encoding mobile variant (720x720 center-crop, 2-pass VBR ~2000kbps, +faststart)..."
  # Pass 1
  ffmpeg -y -i $SourceVideo `
    -vf "scale=-2:720:flags=lanczos,crop=720:720,fps=25" `
    -c:v libx264 -pix_fmt yuv420p -b:v 2000k -maxrate 2800k -bufsize 4000k `
    -g 6 -bf 2 -preset slow -pass 1 -an -f null NUL
  if ($LASTEXITCODE -ne 0) { throw "Mobile pass 1 failed." }
  # Pass 2
  ffmpeg -y -i $SourceVideo `
    -vf "scale=-2:720:flags=lanczos,crop=720:720,fps=25" `
    -c:v libx264 -pix_fmt yuv420p -b:v 2000k -maxrate 2800k -bufsize 4000k `
    -g 6 -bf 2 -preset slow -pass 2 `
    -movflags +faststart -an $MobileOut

  if ($LASTEXITCODE -ne 0) { throw "Mobile encode failed." }

  Write-Host "Done:"
  Write-Host "  Desktop: $DesktopOut"
  Write-Host "  Mobile:  $MobileOut"
} finally {
  if ($TempMaster -and (Test-Path $TempMaster)) {
    Remove-Item $TempMaster -Force -ErrorAction SilentlyContinue
  }
}
