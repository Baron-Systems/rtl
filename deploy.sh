#!/bin/bash

# Deployment script for Cloudflare Pages
# This script builds and prepares the project for deployment

set -e  # Exit on error

echo "🚀 Starting deployment process..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check Node version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "⚠️  Warning: Node.js version should be 18 or higher. Current: $(node -v)"
fi

echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm install

echo -e "${BLUE}🔨 Building static site...${NC}"
npm run build:static

# Check if build was successful
if [ ! -d "out" ]; then
    echo "❌ Build failed! 'out' directory not found."
    exit 1
fi

echo -e "${GREEN}✅ Build completed successfully!${NC}"
echo -e "${YELLOW}📁 Output directory: ./out${NC}"
echo ""
echo -e "${BLUE}📋 Next steps:${NC}"
echo "1. If using Cloudflare Pages Dashboard:"
echo "   - Go to Cloudflare Dashboard → Pages → Your Project"
echo "   - Upload the 'out' folder or connect to Git"
echo ""
echo "2. If using Wrangler CLI:"
echo "   - Run: wrangler pages deploy out --project-name=your-project-name"
echo ""
echo "3. Configuration is stored in public/config.json (no setup needed!)"
echo ""

# Check if wrangler is installed
if command -v wrangler &> /dev/null; then
    echo -e "${YELLOW}💡 Wrangler is installed. Would you like to deploy now? (y/n)${NC}"
    read -r response
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        echo -e "${BLUE}🚀 Deploying to Cloudflare Pages...${NC}"
        wrangler pages deploy out
        echo -e "${GREEN}✅ Deployment completed!${NC}"
    fi
else
    echo -e "${YELLOW}💡 Install Wrangler CLI for easy deployment:${NC}"
    echo "   npm install -g wrangler"
    echo "   wrangler login"
    echo "   wrangler pages deploy out --project-name=your-project-name"
fi

