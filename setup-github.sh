#!/bin/bash

# AXD Immobilien - Simple GitHub Deployment Setup

echo "🚀 AXD Immobilien - GitHub + Vercel Deployment"
echo "=============================================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null
then
    echo "❌ Git is not installed. Please install Git first:"
    echo "   Download from: https://git-scm.com/downloads"
    exit 1
fi

echo "✅ Git is installed"
echo ""

# Initialize git if not already
if [ ! -d .git ]; then
    echo "📦 Initializing Git repository..."
    git init
    git branch -M main
    echo "✅ Git initialized"
else
    echo "✅ Git already initialized"
fi

echo ""
echo "📝 Next steps:"
echo ""
echo "1. Create a GitHub repository:"
echo "   Go to: https://github.com/new"
echo "   Name: axd-immobilien"
echo "   Private: Yes"
echo ""
echo "2. Run these commands:"
echo ""
echo "   git add ."
echo "   git commit -m \"Initial commit - AXD Immobilien\""
echo "   git remote add origin https://github.com/YOUR-USERNAME/axd-immobilien.git"
echo "   git push -u origin main"
echo ""
echo "3. Deploy on Vercel:"
echo "   Go to: https://vercel.com/new"
echo "   Click 'Import Git Repository'"
echo "   Select: axd-immobilien"
echo "   Click: Deploy"
echo ""
echo "🎉 Done! Your website will be live in 2 minutes!"
