@echo off
REM Backend Deployment Script for Windows
REM This script deploys the backend application to production

echo =========================================
echo Personal Finance Manager - Backend Deploy
echo =========================================

REM Navigate to backend directory
cd backend

REM Check if .env.production exists
if not exist .env.production (
    echo ERROR: .env.production file not found!
    echo Please create .env.production with production configuration
    exit /b 1
)

REM Install dependencies
echo Installing dependencies...
call npm ci --production

REM Run database migrations
echo Running database migrations...
set NODE_ENV=production
node scripts/migrate-production.js

REM Start the server
echo Starting server...
set NODE_ENV=production
npm start

echo Backend deployment completed!
