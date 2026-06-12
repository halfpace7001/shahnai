@echo off
echo ================================
echo  Shahnai Pvt Ltd Website Setup
echo ================================
echo.

echo [1/3] Installing dependencies...
call npm install
if %ERRORLEVEL% neq 0 (
    echo ERROR: npm install failed. Please check your Node.js installation.
    pause
    exit /b 1
)

echo.
echo [2/3] Dependencies installed successfully!
echo.
echo [3/3] Starting development server...
echo.
echo Website will open at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.
call npm run dev
