<#
.SYNOPSIS
    Starts ENERGY FIGHT local full-stack development environment safely (Backend :8080 + Frontend :4200).
.DESCRIPTION
    - Loads optional .env variables without requiring Docker.
    - Checks port availability before starting services (never terminates unrelated processes).
    - Uses PostgreSQL by default (profile `dev`). Pass `-UseLocalH2` if PostgreSQL credentials are not yet configured.
#>
param(
    [switch]$UseLocalH2
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$pidFile = Join-Path $root ".dev-pids.json"

function Test-PortInUse([int]$Port) {
    $conn = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
    return $null -ne $conn
}

# Load .env if present
$envPath = Join-Path $root ".env"
if (Test-Path $envPath) {
    Get-Content $envPath | ForEach-Object {
        $line = $_.Trim()
        if ($line -and -not $line.StartsWith("#") -and $line.Contains("=")) {
            $idx = $line.IndexOf("=")
            $key = $line.Substring(0, $idx).Trim()
            $val = $line.Substring($idx + 1).Trim()
            [Environment]::SetEnvironmentVariable($key, $val, "Process")
        }
    }
}

$pids = @{}

if (Test-PortInUse 8080) {
    Write-Warning "Port 8080 is already in use. Skipping Spring Boot startup to avoid interrupting another service."
} else {
    $profiles = if ($UseLocalH2) { "dev,h2" } else { if ($env:SPRING_PROFILES_ACTIVE) { $env:SPRING_PROFILES_ACTIVE } else { "dev" } }
    Write-Host "Starting Spring Boot backend on http://localhost:8080 (profiles: $profiles)..." -ForegroundColor Cyan
    $backendDir = Join-Path $root "backend"
    $backendProc = Start-Process -FilePath (Join-Path $backendDir "mvnw.cmd") `
        -ArgumentList "spring-boot:run", "-Dspring-boot.run.profiles=$profiles" `
        -WorkingDirectory $backendDir `
        -PassThru `
        -WindowStyle Minimized
    $pids["backend"] = $backendProc.Id
}

if (Test-PortInUse 4200) {
    Write-Warning "Port 4200 is already in use. Skipping Angular dev server startup."
} else {
    Write-Host "Starting Angular frontend on http://localhost:4200 (with /api proxy -> :8080)..." -ForegroundColor Cyan
    $frontendProc = Start-Process -FilePath "npm.cmd" `
        -ArgumentList "start" `
        -WorkingDirectory $root `
        -PassThru `
        -WindowStyle Minimized
    $pids["frontend"] = $frontendProc.Id
}

if ($pids.Count -gt 0) {
    $pids | ConvertTo-Json | Set-Content -Path $pidFile -Encoding UTF8
}

Write-Host ""
Write-Host "ENERGY FIGHT Local URLs:" -ForegroundColor Green
Write-Host "  Public Site : http://localhost:4200/"
Write-Host "  Admin Panel : http://localhost:4200/admin/login"
Write-Host "  Backend API : http://localhost:8080/api/public/settings"
Write-Host "  Swagger UI  : http://localhost:8080/swagger-ui.html"
Write-Host ""
Write-Host "Run .\stop-dev.ps1 to stop processes started by this script." -ForegroundColor Yellow
