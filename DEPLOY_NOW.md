# 🚀 Deploy Now - Quick Instructions

## ✅ Build Complete!

Your site has been built successfully! The `out` folder is ready for deployment.

## Choose Your Deployment Method:

### Option 1: Cloudflare Dashboard (Easiest - No CLI needed)

1. **Go to Cloudflare Dashboard:**
   - Visit: https://dash.cloudflare.com/
   - Navigate to **Pages** → **Create a project**

2. **Upload the `out` folder:**
   - Choose **Upload assets**
   - Select the `out` folder from your project
   - Click **Deploy site**

3. **Done!** Your site will be live in a few minutes.

---

### Option 2: Install Wrangler CLI (For Command Line)

```bash
# Install Wrangler globally
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
npm run deploy:wrangler
# Or manually:
wrangler pages deploy out --project-name=your-project-name
```

---

### Option 3: Connect to Git (Automatic Deployments)

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **In Cloudflare Pages:**
   - Create a new project
   - Connect to your Git repository
   - **Build settings:**
     - Build command: `npm run build:static`
     - Build output directory: `out`
     - Root directory: `/` (leave empty)
   - Click **Save and Deploy**

3. **Future updates:** Just push to your main branch and it will auto-deploy!

---

## 📋 After Deployment

1. **Test your site:** Visit your Cloudflare Pages URL
2. **Test admin:** `https://yourdomain.com/en/admin` (password: `65102984`)
3. **Verify config:** Check that `/config.json` loads correctly

---

## 🎯 Recommended: Use Option 1 (Dashboard Upload)

It's the fastest way to get your site live right now!

