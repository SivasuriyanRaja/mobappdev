@echo off
echo ==============================================
echo TalentIQ AI - Complete Fix and Run Script
echo ==============================================
echo.
echo [1/3] Cleaning up corrupted NPM caches and locks...
echo.

cd mobile
if exist "node_modules" rmdir /s /q "node_modules"
if exist "package-lock.json" del /q "package-lock.json"
call npm cache clean --force

cd ../server
if exist "node_modules" rmdir /s /q "node_modules"
if exist "package-lock.json" del /q "package-lock.json"
call npm cache clean --force

echo.
echo [2/3] Installing Server Dependencies cleanly...
echo.
call npm install --legacy-peer-deps
call npx prisma generate
call npx prisma db push

echo.
echo [3/3] Installing Mobile Dependencies cleanly...
echo.
cd ../mobile
call npm install --legacy-peer-deps

echo.
echo ==============================================
echo FIX COMPLETE! Starting Servers in new windows...
echo ==============================================

cd ../server
start cmd /k "npm run dev"

cd ../mobile
start cmd /k "npx expo start -c"

echo Done! You can close this window now.
