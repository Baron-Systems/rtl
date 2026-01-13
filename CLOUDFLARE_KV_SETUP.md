# Static Configuration Setup

This project uses a **static JSON file** for configuration, making it fully compatible with static hosting platforms.

## How It Works

- **Default Config**: Loaded from `/config.json` (in the `public` folder)
- **User Customizations**: Stored in browser's `localStorage` (per-device)
- **No Backend Required**: Fully static, works on any hosting platform

## Configuration File

The default configuration is stored in `public/config.json`. This file:
- Is served as a static asset
- Can be loaded via `fetch('/config.json')`
- Contains all default site settings (branding, content, sections, etc.)

## Updating Configuration

### For Default Config (All Users)
1. Edit `public/config.json` directly
2. Rebuild and redeploy: `npm run build:static`

### For User Customizations (Per-Device)
- Users can customize via the admin panel
- Changes are saved to `localStorage` in their browser
- These changes persist only on that device

## Static Hosting Compatibility

This setup works with:
- ✅ GitHub Pages
- ✅ Cloudflare Pages
- ✅ Netlify
- ✅ Vercel (static export)
- ✅ Any static file hosting

## No Setup Required!

Unlike KV-based solutions, this requires **zero setup**:
- No API endpoints needed
- No server-side storage
- No environment variables
- Just build and deploy!

## File Structure

```
public/
  └── config.json          # Default configuration (static file)
src/
  └── lib/
      └── configApi.ts      # Loads from /config.json
  └── store/
      └── configStore.ts    # Manages config state
```

## Migration from KV

If you previously used KV storage:
1. ✅ KV dependencies have been removed
2. ✅ All API calls replaced with static file loading
3. ✅ No Cloudflare Functions needed
4. ✅ Fully static and portable
