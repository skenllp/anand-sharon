# Music Player Fix Verification Script
Write-Host "`n🎵 Anand & Sharon - Music Player Verification`n" -ForegroundColor Cyan

$allGood = $true

# Check source files
Write-Host "Checking source files..." -ForegroundColor Yellow
if (Test-Path "audio\music.webm") {
    $webmSize = (Get-Item "audio\music.webm").Length
    $webmMB = [math]::Round($webmSize/1MB, 2)
    Write-Host "  ✓ audio/music.webm exists ($webmMB MB)" -ForegroundColor Green
} else {
    Write-Host "  ✗ audio/music.webm missing!" -ForegroundColor Red
    $allGood = $false
}

if (Test-Path "audio\music.mp3") {
    $mp3Size = (Get-Item "audio\music.mp3").Length
    $mp3MB = [math]::Round($mp3Size/1MB, 2)
    Write-Host "  ✓ audio/music.mp3 exists ($mp3MB MB)" -ForegroundColor Green
} else {
    Write-Host "  ✗ audio/music.mp3 missing!" -ForegroundColor Red
    $allGood = $false
}

# Check dist files
Write-Host "`nChecking production build..." -ForegroundColor Yellow
if (Test-Path "dist\audio\music.webm") {
    Write-Host "  ✓ dist/audio/music.webm exists" -ForegroundColor Green
} else {
    Write-Host "  ✗ dist/audio/music.webm missing!" -ForegroundColor Red
    $allGood = $false
}

if (Test-Path "dist\audio\music.mp3") {
    Write-Host "  ✓ dist/audio/music.mp3 exists" -ForegroundColor Green
} else {
    Write-Host "  ✗ dist/audio/music.mp3 missing!" -ForegroundColor Red
    $allGood = $false
}

# Check JavaScript fixes
Write-Host "`nChecking JavaScript fixes..." -ForegroundColor Yellow
$jsContent = Get-Content "js\main.js" -Raw
if ($jsContent -match "playsinline") {
    Write-Host "  ✓ iOS playsinline attribute found" -ForegroundColor Green
} else {
    Write-Host "  ✗ iOS playsinline attribute missing!" -ForegroundColor Red
    $allGood = $false
}

if ($jsContent -match "mp3Src") {
    Write-Host "  ✓ MP3 fallback logic found" -ForegroundColor Green
} else {
    Write-Host "  ✗ MP3 fallback logic missing!" -ForegroundColor Red
    $allGood = $false
}

if ($jsContent -match "audio/mpeg") {
    Write-Host "  ✓ MP3 MIME type configured" -ForegroundColor Green
} else {
    Write-Host "  ✗ MP3 MIME type not configured!" -ForegroundColor Red
    $allGood = $false
}

# Check HTML fixes
Write-Host "`nChecking HTML fixes..." -ForegroundColor Yellow
$htmlContent = Get-Content "index.html" -Raw
if ($htmlContent -match 'playsinline') {
    Write-Host "  ✓ HTML audio element has playsinline" -ForegroundColor Green
} else {
    Write-Host "  ✗ HTML audio element missing playsinline!" -ForegroundColor Red
    $allGood = $false
}

# Check config
Write-Host "`nChecking configuration..." -ForegroundColor Yellow
$configContent = Get-Content "js\config.js" -Raw
if ($configContent -match "music\.webm") {
    Write-Host "  ✓ Music configured in config.js" -ForegroundColor Green
} else {
    Write-Host "  ✗ Music not configured in config.js!" -ForegroundColor Red
    $allGood = $false
}

# Final result
$separator = "=" * 60
Write-Host "`n$separator" -ForegroundColor Cyan
if ($allGood) {
    Write-Host "✅ ALL CHECKS PASSED!" -ForegroundColor Green
    Write-Host "`nThe music player is ready for mobile deployment!`n" -ForegroundColor Green
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "  1. Test locally: npm run start" -ForegroundColor White
    Write-Host "  2. Open test-audio.html on mobile device" -ForegroundColor White
    Write-Host "  3. Deploy dist/ folder to your server" -ForegroundColor White
    Write-Host "  4. Test on actual mobile devices (iOS and Android)`n" -ForegroundColor White
} else {
    Write-Host "❌ SOME CHECKS FAILED!" -ForegroundColor Red
    Write-Host "`nPlease fix the issues above before deploying.`n" -ForegroundColor Yellow
}
Write-Host "$separator" -ForegroundColor Cyan
