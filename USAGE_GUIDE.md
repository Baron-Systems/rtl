# Usage Guide - BARON ERP Landing Page

## 📖 Complete Guide to Using Your Landing Page

### Table of Contents
1. [Getting Started](#getting-started)
2. [Admin Dashboard Guide](#admin-dashboard-guide)
3. [Customization Tips](#customization-tips)
4. [Common Tasks](#common-tasks)
5. [Troubleshooting](#troubleshooting)

---

## Getting Started

### First Time Setup

1. **Install Dependencies**
```bash
npm install
```

2. **Start Development Server**
```bash
npm run dev
```

3. **Access Your Site**
- English: http://localhost:3000/en
- Arabic: http://localhost:3000/ar
- Admin: http://localhost:3000/en/admin

### Understanding the Structure

Your landing page has two main parts:
1. **Public Landing Page**: What visitors see
2. **Admin Dashboard**: Where you control everything

---

## Admin Dashboard Guide

### Accessing the Dashboard

Navigate to `/en/admin` or `/ar/admin` in your browser.

### Tab 1: Branding 🎨

**What You Can Do:**
- Change your site name
- Update tagline in English and Arabic
- Set logo URL
- Update contact information
- Add social media links

**Step-by-Step: Changing Site Name**
1. Go to Branding tab
2. Find "Site Name" field
3. Type your new name
4. Click "Save" button (top right)
5. Visit your landing page to see changes

**Step-by-Step: Adding Social Media**
1. Scroll to "Social Media" section
2. Paste your Facebook page URL
3. Add other social links
4. Click "Save"
5. Check footer for social icons

### Tab 2: Theme 🎭

**What You Can Do:**
- Change all colors
- Select fonts
- Use color presets

**Step-by-Step: Changing Colors**
1. Go to Theme tab
2. Click on a color picker (Primary, Secondary, etc.)
3. Choose your color OR
4. Type hex code directly (e.g., #2563eb)
5. Click "Save"
6. Your site updates instantly!

**Quick Color Change with Presets:**
1. Scroll to "Color Presets"
2. Click on any preset
3. Colors change immediately
4. Click "Save" to keep them

**Step-by-Step: Changing Fonts**
1. Find "Typography" section
2. Select font from dropdown
3. Choose base font size
4. Choose heading size
5. Click "Save"

### Tab 3: Content 📝

**What You Can Do:**
- Edit statistics numbers
- Update feature descriptions
- Manage module information
- All in English AND Arabic

**Step-by-Step: Editing Statistics**
1. Go to Content tab
2. Find "Statistics" section
3. Change values (e.g., "852" to "1,000")
4. Update labels in both languages
5. Change emoji icon if desired
6. Click "Save"

**Step-by-Step: Editing Features**
1. Find "Features" section
2. Click on a feature to expand it
3. Edit title, description, icon
4. Update for both English and Arabic
5. Click collapse (or click another)
6. Click "Save" when done

**Step-by-Step: Editing Modules**
1. Find "Modules" section
2. Click on a module to expand
3. Edit all fields
4. Update both languages
5. Click "Save"

### Tab 4: Preview 👁️

**What You Can Do:**
- See how your site looks
- View color palette
- Open full site in new tab

**How to Use Preview:**
1. Make changes in other tabs
2. Go to Preview tab
3. Scroll through the preview
4. Check colors at bottom
5. Click "Open Website" to see real site

---

## Customization Tips

### Creating a Cohesive Brand

**Color Selection Tips:**
1. **Primary Color**: Your main brand color (buttons, links)
2. **Secondary Color**: Complements primary (accents, highlights)
3. **Accent Color**: For special elements (badges, notifications)

**Good Color Combinations:**
- Blue + Green (Professional, Trustworthy)
- Purple + Pink (Creative, Modern)
- Red + Orange (Energetic, Bold)
- Teal + Cyan (Fresh, Clean)

### Font Pairing Tips

**For Professional Look:**
- Primary: Inter or Roboto
- Heading: Same as primary

**For Creative Look:**
- Primary: Open Sans
- Heading: Playfair Display

**For Modern Look:**
- Primary: Poppins
- Heading: Montserrat

### Writing Great Content

**Features (6 items):**
- Keep titles short (2-4 words)
- Descriptions: 1-2 sentences
- Focus on benefits, not features
- Use active voice

**Modules (6 items):**
- Title: Service/Product name
- Description: What it does
- Features list: Key capabilities

**Statistics (4 items):**
- Use impressive numbers
- Keep labels short
- Use emojis that match content

---

## Common Tasks

### Task 1: Complete Rebrand

**Time: 10-15 minutes**

1. **Branding Tab:**
   - Change site name
   - Update tagline (both languages)
   - Add your logo URL
   - Update contact info

2. **Theme Tab:**
   - Choose color preset OR
   - Select custom colors
   - Change fonts if desired

3. **Content Tab:**
   - Update statistics
   - Rewrite features
   - Customize modules

4. **Save Everything:**
   - Click Save in each tab
   - Check Preview tab
   - Visit live site

### Task 2: Update Contact Information

**Time: 2 minutes**

1. Go to Branding tab
2. Scroll to "Contact Information"
3. Update email, phone, address
4. Save
5. Check footer on website

### Task 3: Add New Feature

**Time: 5 minutes**

Currently, features are pre-configured. To add new:
1. Go to Content tab
2. Edit an existing feature
3. Change icon, title, description
4. Update both languages
5. Save

### Task 4: Change Language

**Time: 1 second**

On the landing page:
- Click "العربية" button for Arabic
- Click "English" button for English
- Layout automatically adjusts!

### Task 5: Export Your Design

**Time: 1 minute**

1. Open browser console (F12)
2. Type: `localStorage.getItem('site-config-storage')`
3. Copy the output
4. Save to a text file
5. This is your backup!

### Task 6: Import Your Design

**Time: 1 minute**

1. Open browser console (F12)
2. Type: `localStorage.setItem('site-config-storage', 'YOUR_BACKUP')`
3. Replace YOUR_BACKUP with saved config
4. Refresh page

---

## Troubleshooting

### Problem: Changes Don't Appear

**Solution:**
1. Make sure you clicked "Save"
2. Refresh the browser page (F5)
3. Clear browser cache (Ctrl+F5)
4. Try another browser

### Problem: Site Won't Load

**Solution:**
1. Check if dev server is running
2. Run: `npm run dev`
3. Check console for errors
4. Try: `npm install` then `npm run dev`

### Problem: Admin Dashboard Shows Errors

**Solution:**
1. Check browser console (F12)
2. Clear localStorage: `localStorage.clear()`
3. Refresh page
4. Settings will reset to default

### Problem: Colors Look Wrong

**Solution:**
1. Go to Theme tab
2. Check color values
3. Use color presets to reset
4. Or use Reset button (top right)

### Problem: Text Overflowing

**Solution:**
1. Keep titles under 50 characters
2. Descriptions under 150 characters
3. Use shorter words
4. Break into multiple lines

### Problem: Images Not Showing

**Solution:**
1. Use absolute URLs (https://...)
2. Check image exists at URL
3. Use common formats (jpg, png, svg)
4. Try different image URL

### Problem: RTL Not Working for Arabic

**Solution:**
1. Make sure you're on /ar page
2. Browser should auto-detect
3. Check if text is right-aligned
4. Refresh if needed

---

## Best Practices

### Content Writing

✅ **Do:**
- Use clear, simple language
- Keep it concise
- Focus on benefits
- Update regularly
- Test both languages

❌ **Don't:**
- Use jargon unnecessarily
- Write long paragraphs
- Forget to translate
- Use copyrighted content
- Leave placeholder text

### Design

✅ **Do:**
- Use consistent colors
- Maintain contrast ratios
- Test on mobile
- Keep it simple
- Use quality images

❌ **Don't:**
- Use too many colors
- Pick unreadable fonts
- Ignore mobile view
- Clutter the page
- Use low-quality images

### Performance

✅ **Do:**
- Optimize images before using
- Use SVG for logos
- Test load speed
- Keep animations smooth
- Monitor performance

❌ **Don't:**
- Use huge image files
- Add too many animations
- Ignore load times
- Skip optimization
- Overload with features

---

## Advanced Tips

### Keyboard Shortcuts

- `Ctrl/Cmd + S`: Save (when in admin)
- `Ctrl/Cmd + R`: Refresh
- `Ctrl/Cmd + Shift + R`: Hard refresh
- `F12`: Open developer tools

### Browser Support

**Fully Supported:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Partial Support:**
- Internet Explorer: ❌ Not supported

### Mobile Optimization

**Automatic Features:**
- Responsive layouts
- Touch-friendly buttons
- Mobile menu
- Optimized fonts
- Stacked sections

### SEO Tips

1. Keep site name descriptive
2. Write clear taglines
3. Use real contact info
4. Add relevant features
5. Keep content updated

---

## Quick Reference

### Color Codes Format
- Hex: `#2563eb`
- RGB: Not supported (use hex)
- Named: Not supported (use hex)

### Font Options
- Inter (Modern, Clean)
- Roboto (Professional)
- Open Sans (Friendly)
- Lato (Approachable)
- Montserrat (Bold)
- Poppins (Contemporary)

### Icon Options
Use emojis in these fields:
- Features: 🚀 📱 🔄 🔗 📊 🔒
- Stats: 📈 💵 👤 📦
- Modules: 💰 🛒 📦 🏭 💼 👥

### Recommended Sizes
- Logo: 200x50px
- Feature icons: Emoji (automatic)
- Images: 1200x630px minimum

---

## Getting Help

### Need More Features?

This is a customizable template. For advanced features:
1. Hire a developer
2. Learn React/Next.js
3. Check FEATURES.md for capabilities

### Common Questions

**Q: Can I add more pages?**
A: Yes, but requires coding knowledge.

**Q: Can I add a blog?**
A: Not built-in, but possible to add.

**Q: Is this free to use?**
A: Yes, it's open source!

**Q: Can I sell websites with this?**
A: Yes, it's MIT licensed.

**Q: Will my changes save?**
A: Yes, in browser localStorage.

**Q: What if I clear browser data?**
A: Export your config first!

---

## Next Steps

1. **Customize Your Brand**: Start with Branding tab
2. **Choose Colors**: Use Theme tab presets
3. **Update Content**: Edit in Content tab
4. **Preview**: Check everything in Preview
5. **Launch**: Deploy to production!

**Enjoy your new landing page! 🚀**

---

Need help? Check README.md for technical details or FEATURES.md for complete feature list.

