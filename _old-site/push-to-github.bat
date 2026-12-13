@echo off
echo ========================================
echo Portfolio GitHub Push Script
echo ========================================
echo.

cd /d "C:\Users\ALI WARRIACH\Desktop\Portfolio"

echo Checking Git installation...
git --version
if errorlevel 1 (
    echo ERROR: Git is not installed or not in PATH
    echo Please install Git from https://git-scm.com/download/win
    pause
    exit /b 1
)

echo.
echo Initializing Git repository...
git init

echo.
echo Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/AliWarraich33621013/personal_portfolio.git

echo.
echo Adding all files...
git add .

echo.
echo Creating commit...
git commit -m "Initial commit: Professional portfolio website with green minimalist theme"

echo.
echo Setting main branch...
git branch -M main

echo.
echo Pushing to GitHub...
echo NOTE: You will be prompted for your GitHub credentials
git push -u origin main

echo.
echo ========================================
echo Done! Check your repository at:
echo https://github.com/AliWarraich33621013/personal_portfolio
echo ========================================
pause
