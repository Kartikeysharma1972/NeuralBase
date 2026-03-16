@echo off
echo Starting NeuralBase Backend...
echo.

REM Check if .env exists
if not exist .env (
    echo ERROR: .env file not found!
    echo Please copy .env.example to .env and add your Groq API key
    pause
    exit /b 1
)

REM Check if dependencies are installed
python -c "import fastapi" 2>nul
if errorlevel 1 (
    echo Installing dependencies...
    pip install -r requirements.txt
)

echo.
echo Backend starting on http://localhost:8000
echo Press Ctrl+C to stop
echo.

uvicorn main:app --reload
