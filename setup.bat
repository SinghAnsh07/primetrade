@echo off
echo ========================================
echo PrimeTrade - Environment Setup
echo ========================================
echo.

REM Create frontend .env.local if it doesn't exist
if not exist "frontend\.env.local" (
    echo Creating frontend/.env.local...
    echo NEXT_PUBLIC_API_URL=http://localhost:5000/api > frontend\.env.local
    echo ✓ Created frontend/.env.local
) else (
    echo ✓ frontend/.env.local already exists
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Start MongoDB: mongod
echo 2. Start Backend: cd backend ^&^& npm run dev
echo 3. Start Frontend: cd frontend ^&^& npm run dev
echo 4. Open browser: http://localhost:3000
echo.
echo For detailed instructions, see QUICKSTART.md
echo.
pause
