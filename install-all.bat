@echo off
echo ============================================
echo  Smart City Portal - Auto Installer
echo ============================================
echo.

echo [1/4] Installing Node.js LTS...
winget install OpenJS.NodeJS.LTS --silent --accept-package-agreements --accept-source-agreements
echo Node.js done.
echo.

echo [2/4] Installing Java 17 (Eclipse Temurin)...
winget install EclipseAdoptium.Temurin.17.JDK --silent --accept-package-agreements --accept-source-agreements
echo Java done.
echo.

echo [3/4] Installing PostgreSQL 16...
winget install PostgreSQL.PostgreSQL.16 --silent --accept-package-agreements --accept-source-agreements
echo PostgreSQL done.
echo.

echo [4/4] Installing Maven...
winget install Apache.Maven --silent --accept-package-agreements --accept-source-agreements
echo Maven done.
echo.

echo ============================================
echo  All installations complete!
echo  Please RESTART your computer, then run:
echo  setup-db.bat
echo ============================================
pause
