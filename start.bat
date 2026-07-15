@echo off
echo Starting TalentIQ AI...

echo Starting Backend Server...
start cmd /k "cd server && npm run dev"

echo Starting Mobile App...
start cmd /k "cd mobile && npx expo start"

echo Both environments are starting up in new windows!
