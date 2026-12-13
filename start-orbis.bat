@echo off
cd /d "%~dp0"

docker info >nul 2>&1
if %errorlevel% equ 0 (
    echo Starting Orbis PostgreSQL + Rust Axum backend ^(http://localhost:8080^)...
    docker compose up -d
) else (
    echo Docker Desktop is not running; skipping backend ^(:8080^) and starting frontend-only mode.
)

start "" cmd /c "timeout /t 3 /nobreak >nul & start http://localhost:3000"

cd /d "%~dp0frontend"
if not exist node_modules call npm install
call npm run dev
if errorlevel 1 pause
