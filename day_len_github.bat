@echo off
chcp 65001 >nul
echo ======================================================================
echo   TINH AM — DAY MA NGUON (~8 MB) LEN GITHUB REPO: dinhhoangphi-cloud/tinh-am-apk
echo ======================================================================
echo.
where git >nul 2>&1
if errorlevel 1 (
    echo [!] May chua cai Git. Co the dung GitHub Desktop hoac tai truc tiep len web GitHub.
    pause
    exit /b 1
)
if not exist ".git" (
    git init
    git branch -M main
    git remote add origin https://github.com/dinhhoangphi-cloud/tinh-am-apk.git
)
git add .
git commit -m "Cap nhat ma nguon dong goi Tinh Am APK"
git push -u origin main --force
echo.
echo [XONG] Da day ma nguon len https://github.com/dinhhoangphi-cloud/tinh-am-apk
pause
