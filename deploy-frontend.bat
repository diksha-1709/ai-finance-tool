@echo off
REM Frontend Deployment Script for Windows
REM This script builds and deploys the frontend application

echo =========================================
echo Personal Finance Manager - Frontend Deploy
echo =========================================

REM Navigate to frontend directory
cd frontend

REM Check if .env.production exists
if not exist .env.production (
    echo ERROR: .env.production file not found!
    echo Please create .env.production with production configuration
    exit /b 1
)

REM Install dependencies
echo Installing dependencies...
call npm ci

REM Build for production
echo Building application...
call npm run build

echo Frontend build completed!
echo Deploy the 'dist' folder to your hosting provider
echo Recommended hosts: Vercel, Netlify, AWS S3 + CloudFront
