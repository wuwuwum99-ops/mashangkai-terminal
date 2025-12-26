@echo off
echo ========================================================
echo   Ma Shangkai Portfolio - Cloudflare Deployment Script
echo ========================================================
echo.
echo [1/3] Building static site...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed! Please check errors.
    pause
    exit /b %errorlevel%
)
echo.
echo [2/3] Deploying to Cloudflare Pages...
echo.
echo *** IMPORTANT: If browser opens, please login to Cloudflare ***
echo.
call npx wrangler pages deploy out --project-name mashangkai-terminal
echo.
echo ========================================================
echo [3/3] FINAL STEP REQUIRED!
echo.
echo Please go to Cloudflare Dashboard:
echo https://dash.cloudflare.com/
echo.
echo 1. Go to "Pages" -> "mashangkai-terminal" -> "Settings"
echo 2. Click "Environment variables"
echo 3. Add variable:
echo    Key:   DEEPSEEK_API_KEY
echo    Value: sk-12a8bc6ee76b475fab6905cb2ff0b8d8
echo.
echo Then go to "Deployments" tab and "Retry deployment" or push again 
echo to make sure the key takes effect (usually immediate for new requests).
echo.
echo ========================================================
pause
