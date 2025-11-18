param(
  [string]$SourceDir = "H:\git\studioHome\home\bag\cap\dynamic",
  [string]$OutDir,
  [switch]$InPlace,
  [int]$Width = 180,
  [int]$Quality = 85,
  [switch]$Recurse
)

Write-Host "Resize images to ${Width}px wide and save as JPEG" -ForegroundColor Cyan
Write-Host "SourceDir: $SourceDir" -ForegroundColor Yellow
if ($InPlace) { Write-Host "Mode: In-place overwrite to .jpg" -ForegroundColor Yellow }

if (-not (Test-Path $SourceDir)) {
  Write-Error "Source directory not found: $SourceDir"; exit 1
}

# Load System.Drawing
Add-Type -AssemblyName System.Drawing

if (-not $InPlace) {
  if (-not $OutDir) { $OutDir = Join-Path $SourceDir "jpg-240" }
  if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Path $OutDir | Out-Null }
  Write-Host "OutputDir: $OutDir" -ForegroundColor Yellow
}

$extensions = @('.jpg','.jpeg','.png','.bmp')
$files = Get-ChildItem -Path $SourceDir -File -Recurse:$Recurse | Where-Object { $extensions -contains $_.Extension.ToLower() }

if ($files.Count -eq 0) { Write-Warning "No images found in $SourceDir" }

$success = 0; $failed = 0

foreach ($file in $files) {
  try {
    $img = [System.Drawing.Image]::FromFile($file.FullName)

    # Fix EXIF orientation if present
    $orientationId = 274
    if ($img.PropertyIdList -contains $orientationId) {
      $prop = $img.GetPropertyItem($orientationId)
      $orient = [int]$prop.Value[0]
      switch ($orient) {
        2 { $img.RotateFlip([System.Drawing.RotateFlipType]::RotateNoneFlipX) }
        3 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
        4 { $img.RotateFlip([System.Drawing.RotateFlipType]::RotateNoneFlipY) }
        5 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipX) }
        6 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
        7 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipX) }
        8 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
        default {}
      }
    }

    $newHeight = [int]([double]$img.Height * $Width / [double]$img.Width)
    $bmp = New-Object System.Drawing.Bitmap($Width, $newHeight)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.Clear([System.Drawing.Color]::White) # Ensure transparent PNGs become white background
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.DrawImage($img, 0, 0, $Width, $newHeight)

    $destDir = if ($InPlace) { $file.DirectoryName } else { $OutDir }
    $dest = Join-Path $destDir ($file.BaseName + ".jpg")

    $jpegEncoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $qualityEncoder = [System.Drawing.Imaging.Encoder]::Quality
    $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter($qualityEncoder, [long]$Quality)

    $bmp.Save($dest, $jpegEncoder, $ep)

    $g.Dispose(); $bmp.Dispose(); $img.Dispose()
    $success++
    Write-Host "Saved: $dest" -ForegroundColor Green
  }
  catch {
    Write-Warning ("Failed: " + $file.FullName + " -> " + $_.Exception.Message)
    $failed++
  }
}

Write-Host "Done. Converted: $success, Failed: $failed." -ForegroundColor Cyan