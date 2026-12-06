<#
.SYNOPSIS
    Safely stops ONLY the local backend/frontend processes started by start-dev.ps1.
#>
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$pidFile = Join-Path $root ".dev-pids.json"

if (-not (Test-Path $pidFile)) {
    Write-Host "No .dev-pids.json found. Nothing to stop." -ForegroundColor Yellow
    exit 0
}

$pids = Get-Content $pidFile -Raw | ConvertFrom-Json
foreach ($prop in $pids.PSObject.Properties) {
    $procId = [int]$prop.Value
    $proc = Get-Process -Id $procId -ErrorAction SilentlyContinue
    if ($proc) {
        Write-Host "Stopping $($prop.Name) process tree (PID $procId)..." -ForegroundColor Cyan
        taskkill /PID $procId /T /F | Out-Null
    }
}

Remove-Item -Path $pidFile -Force -ErrorAction SilentlyContinue
Write-Host "ENERGY FIGHT dev processes stopped cleanly." -ForegroundColor Green
