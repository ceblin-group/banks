@echo off
rem Puts this folder on GitHub as ceblin-group/banks (public, so jsDelivr can serve the logos) and
rem tags v1.0.0. Needs the GitHub CLI signed in with access to ceblin-group: gh auth login.
rem Run once; after that, commit, then: git push, git tag v1.x.y, git push --tags.
cd /d "%~dp0"
where gh >nul 2>&1 || (echo The GitHub CLI is not installed: https://cli.github.com & pause & exit /b 1)
gh repo view ceblin-group/banks >nul 2>&1 && (git push -u origin main) || (gh repo create ceblin-group/banks --public --description "Banks and mobile money networks by country, with logos, for Ceblin apps" --source . --remote origin --push)
if errorlevel 1 (echo Could not publish. & pause & exit /b 1)
git tag v1.0.0 2>nul
git push origin v1.0.0
echo Published. Logos: https://cdn.jsdelivr.net/gh/ceblin-group/banks@1/logos/gh/banks/040100.webp
pause
