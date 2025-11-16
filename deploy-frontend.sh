#!/bin/bash

# Frontend Deployment Script
# This script builds and deploys the frontend application

set -e  # Exit on any error

echo "========================================="
echo "Personal Finance Manager - Frontend Deploy"
echo "========================================="

# Navigate to frontend directory
cd frontend

# Check if .env.production exists
if [ ! -f .env.production ]; then
    echo "ERROR: .env.production file not found!"
    echo "Please create .env.production with production configuration"
    exit 1
fi

# Install dependencies
echo "Installing dependencies..."
npm ci

# Build for production
echo "Building application..."
npm run build

echo "Frontend build completed!"
echo "Deploy the 'dist' folder to your hosting provider"
echo "Recommended hosts: Vercel, Netlify, AWS S3 + CloudFront"
