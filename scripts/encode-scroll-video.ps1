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
    # transition=fadeblack gives a cinematic dip-to-black between scenes.
    $prevLabel = "v0"
    $offset = $durations[0] - $CrossfadeSeconds
    for ($i = 1; $i -lt $Clips.Count; $i++) {
      $isLastClip = ($i -eq ($Clips.Count - 1))
      $nextLabel = if ($isLastClip -and -not (Test-Path (Join-Path $OutDir "world-poster.jpg"))) { "vout" } else { "xf$i" }
      $offsetStr = $offset.ToString("0.###", [System.Globalization.CultureInfo]::InvariantCulture)
      $fadeStr = $CrossfadeSeconds.ToString("0.###", [System.Globalization.CultureInfo]::InvariantCulture)
      $filterParts += "[$prevLabel][v$i]xfade=transition=fadeblack:duration=$($fadeStr):offset=$($offsetStr)[$nextLabel]"
      $prevLabel = $nextLabel
      $offset += $durations[$i] - $CrossfadeSeconds
    }

    # Approach B: Smooth optical push-in zoom from the last clip into the center building,
    # dissolving seamlessly back onto world-poster.jpg (frame 0 of clip 01) for a full-circle loop.
    $PosterPath = Join-Path $OutDir "world-poster.jpg"
    $CityLastFrame = Join-Path $ClipsDir "05-city-last-frame.jpg"
    if ((Test-Path $PosterPath) -and (Test-Path $CityLastFrame)) {
      $zIdx = $Clips.Count
      $pIdx = $Clips.Count + 1
      $ffmpegArgs += @("-i", $CityLastFrame, "-i", $PosterPath)

      # Smooth 2.0s cubic push-in zoom toward the foreground-center 5-story glass building (x=0.485, y=0.72)
      $filterParts += "[${zIdx}:v]scale=3840:2160:flags=lanczos,zoompan=z='1+2.4*pow(on/50,2)':x='iw*0.485-(iw/zoom/2)':y='ih*0.72-(ih/zoom/2)':d=50:s=${maxW}x${maxH}:fps=25,setsar=1,format=yuv420p[zoomtail]"
      # Gentle 1.52s settle onto the exact opening office frame
      $filterParts += "[${pIdx}:v]scale=3840:2160:flags=lanczos,zoompan=z='1.08-0.08*(on/38)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=38:s=${maxW}x${maxH}:fps=25,setsar=1,format=yuv420p[postersettle]"

      # Blend smoothly from the end of the last clip into the push-in zoom, then dissolve into the office
      $tailOffset = ($offset + $CrossfadeSeconds - 0.25).ToString("0.###", [System.Globalization.CultureInfo]::InvariantCulture)
      $filterParts += "[$prevLabel][zoomtail]xfade=transition=fade:duration=0.25:offset=$($tailOffset)[withtail]"
      $settleOffset = ($offset + $CrossfadeSeconds - 0.25 + 2.0 - 0.7).ToString("0.###", [System.Globalization.CultureInfo]::InvariantCulture)
      $filterParts += "[withtail][postersettle]xfade=transition=fade:duration=0.7:offset=$($settleOffset)[vout]"
    }

    $filterComplex = $filterParts -join "; "
    $ffmpegArgs += @(
      "-filter_complex", $filterComplex,
      "-map", "[vout]",
      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", "-preset", "medium", "-an",
      $TempMaster
    )

    & ffmpeg @ffmpegArgs
    if ($LASTEXITCODE -ne 0) { throw "Clip stitching failed." }
    $SourceVideo = $TempMaster
  } else {
    $SourceVideo = $InputFile
  }

  Write-Host "Encoding desktop master (native up to 1080p, yuv420p, -g 8, +faststart)..."
  ffmpeg -y -i $SourceVideo `
    -vf "scale='min(1920,iw)':'min(1080,ih)':force_original_aspect_ratio=decrease:flags=lanczos,fps=25" `
    -c:v libx264 -pix_fmt yuv420p -crf 21 -g 8 -bf 0 `
    -movflags +faststart -an $DesktopOut

  if ($LASTEXITCODE -ne 0) { throw "Desktop encode failed." }

  Write-Host "Encoding mobile variant (720x720 center-crop for portrait/tablet, yuv420p, -g 6, +faststart)..."
  ffmpeg -y -i $SourceVideo `
    -vf "scale=-2:720:flags=lanczos,crop=720:720,fps=25" `
    -c:v libx264 -pix_fmt yuv420p -crf 24 -g 6 -bf 0 `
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
