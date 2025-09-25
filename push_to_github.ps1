# push_to_github.ps1
# Usage: run this script from PowerShell in the project root (or double-click in Explorer)
# It will initialize git if needed, commit staged changes, add the remote, and push to origin/main.

$repo = 'https://github.com/AayushiTripathi2006/E-commerce.git'

Write-Host "Running push script against $repo`n"

# ensure git exists
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Error "Git is not installed or not available in PATH. Install Git for Windows and re-run this script."
    exit 1
}

# change to script directory (project root)
$scriptDir = Split-Path -Path $MyInvocation.MyCommand.Definition -Parent
Set-Location $scriptDir
Write-Host "Working directory: $scriptDir`n"

# init repo if not present
if (-not (Test-Path .git)) {
    Write-Host "No git repository found. Initializing..."
    git init
} else {
    Write-Host "Git repository already initialized."
}

# stage and commit
Write-Host "Staging all files..."
git add .

Write-Host "Committing..."
# allow empty commit so script never fails if nothing changed
git commit -m "Initial frontend scaffold" --allow-empty

# set branch
Write-Host "Setting branch to main..."
git branch -M main

# add/replace remote
Write-Host "Configuring remote origin -> $repo"
# remove existing origin if present
try { git remote remove origin } catch { }

git remote add origin $repo

Write-Host "Pushing to origin/main (you may be prompted for GitHub credentials or a PAT)..."

git push -u origin main

Write-Host "Done. If the push failed due to authentication, create a GitHub Personal Access Token and use it as the password when prompted, or configure SSH keys."
