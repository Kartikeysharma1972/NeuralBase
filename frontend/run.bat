@echo off
echo Starting NeuralBase Frontend...
echo.

REM Check if node_modules exists
if not exist node_modules (
    echo Installing dependencies...
    npm install
)

echo.
echo Frontend starting on http://localhost:3000
echo Press Ctrl+C to stop
echo.

npm run dev
