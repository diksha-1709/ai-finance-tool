#!/bin/bash

# Backend Deployment Script
# This script deploys the backend application to production

set -e  # Exit on any error

echo "========================================="
echo "Personal Finance Manager - Backend Deploy"
echo "========================================="

# Navigate to backend directory
cd backend

# Check if .env.production exists
if [ ! -f .env.production ]; then
    echo "ERROR: .env.production file not found!"
    echo "Please create .env.production with production configuration"
    exit 1
fi

# Install dependencies
echo "Installing dependencies..."
npm ci --production

# Run database migrations
echo "Running database migrations..."
NODE_ENV=production node scripts/migrate-production.js

# Start the server (or use PM2 for process management)
echo "Starting server..."
NODE_ENV=production npm start

echo "Backend deployment completed!"
