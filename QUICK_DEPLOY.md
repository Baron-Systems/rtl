# 🚀 Quick Deploy Guide

## Fastest Way to Deploy

### 1. Build
```bash
npm run build:static
```

### 2. Deploy (Choose one)

**Option A: Using Script**
```bash
./deploy.sh
```

**Option B: Using Wrangler**
```bash
wrangler pages deploy out --project-name=your-project-name
```

**Option C: Upload to Dashboard**
- Go to [Cloudflare Pages](https://dash.cloudflare.com/)
- Upload the `out` folder

---

## First Time Setup

### 1. Install Wrangler (if not installed)
```bash
npm install -g wrangler
wrangler login
```

### 2. Deploy
```bash
npm run deploy
```

---

## Configuration

The default configuration is in `public/config.json`. This file is automatically included in the build and served as a static asset. No environment variables needed!

---

## Admin Access

- URL: `https://yourdomain.com/en/admin`
- Password: `65102984`

---

## Need More Details?

See `DEPLOY.md` for complete instructions.

