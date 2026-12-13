# Zips the SBL's yearly OOTP dumps that haven't been sent yet and publishes them as a GitHub release,
# which runs .github/workflows/import.yml (imports each year oldest first, commits data/, redeploys).
# Needs the GitHub CLI (winget install GitHub.cli, then gh auth login once).
# Usage, in PowerShell from this folder:  .\upload-dump.ps1
#   -DumpDir <path>   the save's dump folder, if it isn't at the default path below
#   -From <year>      send every year from this one on, instead of the years after the last release
# Safe to run on a schedule (Task Scheduler, hourly): it sends nothing when there's no new year.
param(
  [string]$DumpDir = "$([Environment]::GetFolderPath('MyDocuments'))\Out of the Park Developments\OOTP Baseball 27\saved_games\Strawhat Baseball League.lg\dump",
  [int]$From = 0
)
$ErrorActionPreference = 'Stop'
$Repo = 'sonnyaguero22-afk/ootp-world-league'

if (-not (Test-Path $DumpDir)) { throw "No dump folder at $DumpDir; pass -DumpDir with the right path." }

# Releases are tagged dump-<last year in them>; start after the newest one.
if ($From -eq 0) {
  $tags = gh release list --repo $Repo --limit 100 --json tagName --jq '.[].tagName'
  # Offline or signed out: stop rather than resend every year from 1871.
  if ($LASTEXITCODE -ne 0) { throw "Couldn't list the releases on GitHub; nothing was sent." }
  $last = $tags | Where-Object { $_ -match '^dump-(\d{4})$' } | ForEach-Object { [int]$Matches[1] } |
    Sort-Object | Select-Object -Last 1
  $From = if ($last) { $last + 1 } else { 0 }
}

# Skips a dump OOTP may still be writing: its newest file must be 10 minutes old.
function Settled($dir) {
  $newest = Get-ChildItem $dir -Recurse -File | Sort-Object LastWriteTime | Select-Object -Last 1
  $newest -and $newest.LastWriteTime -lt (Get-Date).AddMinutes(-10)
}
$folders = Get-ChildItem $DumpDir -Directory | Where-Object { $_.Name -match '^dump_(\d{4})_yearly$' } |
  Where-Object { [int]($_.Name -replace '\D', '') -ge $From } | Where-Object { Settled $_.FullName } |
  Sort-Object Name
if (-not $folders) { Write-Host "Nothing new to send (looking for years from $From on)."; exit }

$first = $folders[0].Name -replace '\D', ''
$lastYear = $folders[-1].Name -replace '\D', ''
Write-Host "Sending $($folders.Name -join ', ')"

# Only the CSVs, each under its own dump_<year>_yearly folder so the import can tell the years apart.
$stage = Join-Path $env:TEMP "sbl-dump-$lastYear"
Remove-Item $stage -Recurse -Force -ErrorAction SilentlyContinue
foreach ($f in $folders) {
  $dest = Join-Path $stage "$($f.Name)\csv"
  New-Item $dest -ItemType Directory -Force | Out-Null
  Copy-Item (Join-Path $f.FullName 'csv\*.csv') $dest
}
$zip = Join-Path $env:TEMP "sbl-dump-$first-$lastYear.zip"
Remove-Item $zip -Force -ErrorAction SilentlyContinue
Compress-Archive -Path (Join-Path $stage '*') -DestinationPath $zip

$title = if ($first -eq $lastYear) { "SBL dump $lastYear" } else { "SBL dumps $first-$lastYear" }
gh release create "dump-$lastYear" $zip --repo $Repo --title $title --notes "OOTP yearly dumps $first to $lastYear."
if ($LASTEXITCODE -ne 0) { throw "GitHub refused the release (above). The zip is at $zip; nothing was published." }
Remove-Item $stage -Recurse -Force
Write-Host "Published. The import runs on GitHub now: https://github.com/$Repo/actions"
