#!/bin/bash

# AXD Immobilien - Vercel Deployment Script

echo "🚀 Deploying AXD Immobilien to Vercel..."
echo ""

# Check if vercel is installed
if ! command -v vercel &> /dev/null
then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

echo ""
echo "✅ Vercel CLI ready!"
echo ""
echo "🔐 Step 1: Login to Vercel"
echo "   (Browser will open - please login)"
echo ""

vercel login

echo ""
echo "🚀 Step 2: Deploying to production..."
echo ""

vercel --prod

echo ""
echo "✅ DEPLOYMENT COMPLETE!"
echo ""
echo "Your website is now live! 🎉"
echo "Check your Vercel dashboard: https://vercel.com/dashboard"
