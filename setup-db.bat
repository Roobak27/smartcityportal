@echo off
echo ============================================
echo  Smart City Portal - Database Setup
echo ============================================
echo.

set PGPASSWORD=admin123

echo Creating database...
"C:\Program Files\PostgreSQL\16\bin\psql.exe" -U postgres -c "CREATE DATABASE smartcity_db;" 2>nul
if %errorlevel% neq 0 (
    echo Database may already exist, continuing...
)

echo Running schema...
"C:\Program Files\PostgreSQL\16\bin\psql.exe" -U postgres -d smartcity_db -f "%~dp0database\schema.sql"

echo.
echo ============================================
echo  Database setup complete!
echo  Now run: start-app.bat
echo ============================================
pause
