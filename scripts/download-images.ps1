Param(
    [Parameter(Mandatory = $true)]
    [string]$Prefix,
    [string]$InputFile = "home/images.txt",
    [string]$OutDir = "home/cloud-images"
)

# Ensure prefix ends with '/'
if (-not $Prefix.EndsWith("/")) { $Prefix = "$Prefix/" }

if (-not (Test-Path -Path $InputFile)) {
    Write-Error "Input file not found: $InputFile"
    exit 1
}

# Read and parse JSON
$jsonText = Get-Content -Path $InputFile -Raw
try {
    $items = $jsonText | ConvertFrom-Json
} catch {
    Write-Error ("Failed to parse JSON from {0}: {1}" -f $InputFile, $_)
    exit 1
}

# Prepare output directory
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$downloaded = 0
$skipped = 0
$failed = 0
$stopwatch = [System.Diagnostics.Stopwatch]::StartNew()

foreach ($item in $items) {
    if ($null -eq $item) { continue }
    if ($null -eq $item.path) { continue }
    if ($item.status -ne 0) { continue }

    $relativePath = $item.path.TrimStart("/")
    $url = "$Prefix$relativePath"

    # Build local target path mirroring remote structure
    $targetPath = Join-Path -Path $OutDir -ChildPath $relativePath.Replace("/", [System.IO.Path]::DirectorySeparatorChar)
    $targetDir = Split-Path -Path $targetPath -Parent
    if (-not (Test-Path -Path $targetDir)) {
        New-Item -ItemType Directory -Force -Path $targetDir | Out-Null
    }

    if (Test-Path -Path $targetPath) {
        Write-Host "Skip existing: $relativePath"
        $skipped++
        continue
    }

    try {
        Invoke-WebRequest -Uri $url -OutFile $targetPath -UseBasicParsing -TimeoutSec 60
        Write-Host "Downloaded: $relativePath"
        $downloaded++
    } catch {
        Write-Warning "Failed: $relativePath -> $_"
        $failed++
    }
}

$stopwatch.Stop()
Write-Host ("Done. Downloaded={0} Skipped={1} Failed={2} Duration={3}" -f $downloaded, $skipped, $failed, $stopwatch.Elapsed)
