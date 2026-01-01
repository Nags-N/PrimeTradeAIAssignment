@echo off
echo Starting PrimeTradeAI...

:: Start Backend
echo Starting Server (Port 5000)...
start "PrimeTradeAI Server" cmd /k "cd server && npm run dev"

:: Wait a moment for server to initialize
timeout /t 5

:: Start Frontend
echo Starting Client (Port 5173)...
start "PrimeTradeAI Client" cmd /k "cd client && npm run dev"

echo Done! Two terminal windows should have opened.
echo Access the app at http://localhost:5173
pause
