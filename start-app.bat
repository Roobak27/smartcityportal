@echo off
echo ============================================
echo  Smart City Portal - Start Application
echo ============================================
echo.

echo [1/2] Starting Backend (Spring Boot)...
start "Smart City Backend" cmd /k "cd /d %~dp0backend && mvn spring-boot:run"

echo Waiting 30 seconds for backend to start...
timeout /t 30 /nobreak

echo [2/2] Installing frontend dependencies and starting...
start "Smart City Frontend" cmd /k "cd /d %~dp0frontend && npm install && npm start"

echo.
echo ============================================
echo  Both servers are starting!
echo  Backend:  http://localhost:8080
echo  Frontend: http://localhost:3000
echo  
echo  Wait ~60 seconds then open:
echo  http://localhost:3000
echo ============================================
pause
