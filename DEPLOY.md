# Deployment Guide

This guide covers all methods to deploy your site to Cloudflare Pages.

## 🚀 Quick Deploy

### Option 1: Using the Deployment Script (Easiest)

```bash
# Make script executable
chmod +x deploy.sh

# Run deployment script
./deploy.sh
```

The script will:
- ✅ Install dependencies
- ✅ Build the static site
- ✅ Optionally deploy with Wrangler (if installed)

### Option 2: Manual Build & Deploy

```bash
# Install dependencies
npm install

# Build static site
npm run build:static

# Deploy with Wrangler
wrangler pages deploy out --project-name=your-project-name
```

### Option 3: Using npm Scripts

```bash
# Build only
npm run build:static

# Or use the deploy script
npm run deploy
```

---

## 📋 Deployment Methods

### Method 1: Cloudflare Dashboard (Recommended for Beginners)

1. **Build the site locally:**
   ```bash
   npm run build:static
   ```

2. **Go to Cloudflare Dashboard:**
   - Visit [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Navigate to **Pages** → **Create a project**

3. **Upload the `out` folder:**
   - Choose **Upload assets**
   - Select the `out` folder
   - Click **Deploy site**

4. **Set up automatic deployments (optional):**
   - Go to **Settings** → **Builds & deployments**
   - Connect to Git (GitHub/GitLab/Bitbucket)
   - **Build command**: `npm run build:static`
   - **Build output directory**: `out`
   - **Root directory**: `/` (leave empty)

### Method 2: Wrangler CLI (Recommended for Developers)

1. **Install Wrangler:**
   ```bash
   npm install -g wrangler
   ```

2. **Login to Cloudflare:**
   ```bash
   wrangler login
   ```

3. **Build and deploy:**
   ```bash
   npm run build:static
   wrangler pages deploy out --project-name=your-project-name
   ```

### Method 3: GitHub Actions (CI/CD)

1. **Set up GitHub Secrets:**
   - Go to your GitHub repository → **Settings** → **Secrets and variables** → **Actions**
   - Add these secrets:
     - `CLOUDFLARE_API_TOKEN` - Get from [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
     - `CLOUDFLARE_ACCOUNT_ID` - Found in Cloudflare Dashboard → Right sidebar
     - `CLOUDFLARE_PROJECT_NAME` - Your Pages project name

2. **Push to main branch:**
   ```bash
   git push origin main
   ```

3. **Automatic deployment:**
   - GitHub Actions will automatically build and deploy on every push
   - Check the **Actions** tab in your GitHub repository

---

## 🔧 Pre-Deployment Checklist

Before deploying, make sure:

- [ ] ✅ Project builds successfully (`npm run build:static`)
- [ ] ✅ `out` folder is generated
- [ ] ✅ `public/config.json` exists (default configuration)
- [ ] ✅ Custom domain is configured (optional)

---

## 📝 Configuration

This project uses a **static JSON file** for configuration:

- **Default Config**: `public/config.json` (served as static asset)
- **User Customizations**: Stored in browser's `localStorage` (per-device)
- **No Backend Required**: Fully static, works on any hosting platform

The config file is automatically included in the build and served at `/config.json`.

---

## 🔐 Environment Variables

If you need environment variables:

1. Go to **Pages** → Your Project → **Settings** → **Environment variables**
2. Add variables for:
   - **Production**
   - **Preview**
   - **Branch previews**

**Note**: For client-side variables, prefix with `NEXT_PUBLIC_`

**Note**: This project uses static configuration from `/config.json`, so no environment variables are needed for config.

---

## 📝 Custom Domain Setup

1. Go to **Pages** → Your Project → **Custom domains**
2. Click **Set up a custom domain**
3. Enter your domain
4. Follow DNS instructions
5. Wait for SSL certificate (automatic, usually < 5 minutes)

---

## 🐛 Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf .next out node_modules
npm install
npm run build:static
```

### Deployment Fails

- Check Node.js version (should be 18+)
- Verify build output directory is `out`
- Check Cloudflare Pages build logs

### Config Not Loading

- Verify `public/config.json` exists and is valid JSON
- Check browser console for fetch errors
- Ensure the file is accessible at `/config.json` after deployment

### Images Not Loading

- Ensure `images.unoptimized: true` in `next.config.js` (already set)
- Use absolute URLs for images
- Check image paths are correct

---

## 📊 Deployment Status

Check deployment status:
- **Cloudflare Dashboard**: Pages → Your Project → **Deployments**
- **GitHub Actions**: Repository → **Actions** tab

---

## 🎯 Post-Deployment

After successful deployment:

1. ✅ Test the site: Visit your Cloudflare Pages URL
2. ✅ Test admin panel: `https://yourdomain.com/en/admin` (password: `65102984`)
3. ✅ Test config file: `https://yourdomain.com/config.json` (should return JSON)
4. ✅ Verify config loads correctly in the admin panel

---

## 📚 Additional Resources

- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Wrangler CLI Docs](https://developers.cloudflare.com/workers/wrangler/)
- [Next.js Static Export](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)

---

## 🆘 Need Help?

- Check `CLOUDFLARE_KV_SETUP.md` for configuration details
- Check `cloudflare-deployment.md` for general deployment info
- Review Cloudflare Pages build logs for errors

