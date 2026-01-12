# Cloudflare Pages Deployment Guide

## ✅ Your Project is Ready for Cloudflare Pages!

The project has been configured for static export. Follow these steps:

### Step 1: Build the Project

```bash
npm run build:static
```

This will create an `out` folder with all static files.

### Step 2: Deploy to Cloudflare Pages

**Option A: Via Cloudflare Dashboard (Recommended)**

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **Pages** → **Create a project**
3. Choose one:
   - **Connect to Git** (GitHub/GitLab/Bitbucket) - Recommended for auto-deploy
   - **Upload assets** - Manual upload
4. If using Git:
   - **Build command**: `npm run build:static`
   - **Build output directory**: `out`
   - **Root directory**: `/` (leave empty)
   - **Node version**: 18 (or latest)
5. Click **Save and Deploy**

**Option B: Via Wrangler CLI**

```bash
# Install Wrangler globally
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
wrangler pages deploy out --project-name=your-project-name
```

---

## Option 2: Cloudflare Pages with Next.js Runtime (Advanced)

For full Next.js features including middleware support:

### Step 1: Install Cloudflare Adapter

```bash
npm install --save-dev @cloudflare/next-on-pages
```

### Step 2: Update next.config.js

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
  },
}

// For Cloudflare Pages
if (process.env.CF_PAGES === '1') {
  nextConfig.output = 'export'
  nextConfig.images.unoptimized = true
}

module.exports = nextConfig
```

### Step 3: Add Build Script

Update `package.json`:
```json
{
  "scripts": {
    "build": "next build",
    "build:cf": "next build && @cloudflare/next-on-pages"
  }
}
```

### Step 4: Deploy

Use the same Cloudflare Pages deployment steps as Option 1.

---

## Important Notes

### localStorage Limitation
- **Important**: Cloudflare Pages serves static files, so `localStorage` will work per-user in their browser
- Each visitor will have their own configuration stored locally
- If you need shared configuration, consider:
  - Using Cloudflare Workers for API endpoints
  - Using Cloudflare KV for shared storage
  - Using a database service

### Middleware Consideration
- Static export doesn't support Next.js middleware
- For i18n routing, you may need to:
  - Use client-side routing
  - Or use Cloudflare Workers for routing logic

### Custom Domain
1. In Cloudflare Pages dashboard
2. Go to your project → **Custom domains**
3. Add your domain
4. Update DNS records as instructed

---

## Quick Deploy Commands

```bash
# Install dependencies
npm install

# Build static site
npm run build

# Deploy (if using Wrangler)
wrangler pages deploy out --project-name=your-project-name
```

---

## Environment Variables (if needed)

If you add environment variables later:
1. Go to Cloudflare Pages → Your Project → **Settings** → **Environment variables**
2. Add variables for Production, Preview, etc.

---

## Recommended: Static Export

For this project, **Option 1 (Static Export)** is recommended because:
- ✅ Simpler setup
- ✅ Faster builds
- ✅ Lower costs (free tier)
- ✅ All features work (client-side only)
- ✅ No server runtime needed

---

## Troubleshooting

### Build Fails
- Check Node.js version (should be 18+)
- Clear `.next` folder: `rm -rf .next`
- Clear `node_modules`: `rm -rf node_modules && npm install`

### Routing Issues
- Ensure `trailingSlash: true` in next.config.js
- Check that all routes are client-side rendered

### Images Not Loading
- Set `images.unoptimized: true` for static export
- Or use external image URLs

---

## Support

For Cloudflare Pages documentation:
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Next.js on Cloudflare](https://developers.cloudflare.com/pages/framework-guides/nextjs/)

