@echo off
title Banking Management - Project Starter
echo ============================================
echo  Banking Management Project chal raha hai...
echo  Backend  : http://localhost:8081
echo  Frontend : http://localhost:5173
echo.
echo  Donon black window band mat karna.
echo  Kaam khatam ho jaye to dono window band kar dena.
echo ============================================
echo.

REM Backend wali window kholo (demo mode, MySQL setup ki tension nahi)
start "Banking Backend" cmd /k "cd /d ""%~dp0backend"" && set SPRING_PROFILES_ACTIVE=dev && mvn spring-boot:run"

REM Frontend wali window kholo
start "Banking Frontend" cmd /k "cd /d ""%~dp0frontend"" && npm run dev"

REM Browser khulne se pehle 5 second ruk jao taaki server start ho jaye
timeout /t 5 /nobreak >nul
start http://localhost:5173

echo Browser khul gaya hoga. Agar page na khule to 10 second ruk ke
echo browser me http://localhost:5173 likh ke Enter karo.
pause
