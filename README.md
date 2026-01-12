# BARON ERP - Multi-Language Landing Page with Admin Dashboard

A modern, feature-rich landing page with complete admin dashboard for managing all content, branding, themes, and settings. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

### 🎨 Complete Admin Dashboard
- **Branding Management**: Update site name, logo, tagline, contact info, and social media links
- **Theme Customization**: Change colors, fonts, and typography with live preview
- **Content Editor**: Manage features, modules, statistics with full multi-language support
- **Live Preview**: See changes instantly before publishing
- **Persistent Storage**: All settings saved to browser localStorage

### 🌐 Multi-Language Support
- Full support for English (LTR) and Arabic (RTL)
- Dynamic text direction and layout adjustments
- All content fully translatable from admin panel

### 🎭 Beautiful Animations
- Smooth scroll animations with Framer Motion
- Interactive hover effects
- Floating elements and gradient backgrounds
- Animated statistics and charts
- Responsive micro-interactions

### 📱 Fully Responsive
- Mobile-first design
- Tablet and desktop optimized
- Touch-friendly navigation
- Responsive admin dashboard

### 🎯 Modern UI Components
- Hero section with animated dashboard preview
- Features grid with icon animations
- Interactive modules showcase
- Animated statistics section
- Dashboard preview section
- Mobile app showcase
- Contact form
- Comprehensive footer

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory:**
```bash
cd rtl
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

4. **Open your browser:**
- Landing page: [http://localhost:3000/en](http://localhost:3000/en)
- Arabic version: [http://localhost:3000/ar](http://localhost:3000/ar)
- Admin dashboard: [http://localhost:3000/en/admin](http://localhost:3000/en/admin)

## 📂 Project Structure

```
rtl/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── admin/
│   │   │   │   └── page.tsx          # Admin dashboard page
│   │   │   ├── layout.tsx            # Locale-specific layout
│   │   │   └── page.tsx              # Main landing page
│   │   ├── globals.css               # Global styles
│   │   └── layout.tsx                # Root layout
│   ├── components/
│   │   ├── admin/
│   │   │   ├── BrandingTab.tsx       # Branding settings
│   │   │   ├── ThemeTab.tsx          # Theme customization
│   │   │   ├── ContentTab.tsx        # Content management
│   │   │   └── PreviewTab.tsx        # Live preview
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx       # Hero with animations
│   │   │   ├── FeaturesSection.tsx   # Features grid
│   │   │   ├── ModulesSection.tsx    # Interactive modules
│   │   │   ├── StatsSection.tsx      # Animated statistics
│   │   │   ├── DashboardSection.tsx  # Dashboard preview
│   │   │   ├── MobileAppSection.tsx  # Mobile app showcase
│   │   │   ├── CTASection.tsx        # Call to action
│   │   │   └── ContactSection.tsx    # Contact form
│   │   ├── Navigation.tsx            # Main navigation
│   │   └── Footer.tsx                # Footer component
│   ├── store/
│   │   └── configStore.ts            # Zustand state management
│   ├── lib/
│   │   └── translations.ts           # Translation strings
│   └── middleware.ts                 # Next.js middleware
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🎨 Admin Dashboard Usage

### Accessing the Admin Dashboard
Navigate to `/en/admin` or `/ar/admin` to access the admin panel.

### Branding Tab
- Update site name and tagline (both languages)
- Add logo URL
- Set contact information (email, phone, address)
- Configure social media links (Facebook, Twitter, LinkedIn, Instagram)

### Theme Tab
- **Colors**: Customize primary, secondary, accent, background, and text colors
- **Typography**: Choose font families and sizes
- **Presets**: Quick color scheme templates
- Live color picker with hex input

### Content Tab
- **Statistics**: Edit values, icons, and labels
- **Features**: Update feature titles, descriptions, and icons
- **Modules**: Manage module information and features
- All content editable in both English and Arabic

### Preview Tab
- Live preview of your website
- Color palette overview
- Open full website in new tab

## 🛠️ Customization

### Adding New Features
```typescript
// In src/store/configStore.ts
features: [
  {
    id: 'unique-id',
    icon: '🎯',
    title: { en: 'Feature Name', ar: 'اسم الميزة' },
    description: { en: 'Description', ar: 'الوصف' },
  },
]
```

### Adding New Translations
```typescript
// In src/lib/translations.ts
export const translations = {
  en: {
    newKey: 'English Text',
  },
  ar: {
    newKey: 'النص العربي',
  },
}
```

### Changing Default Theme
Edit the `defaultConfig` object in `src/store/configStore.ts`:
```typescript
primaryColor: '#2563eb',
secondaryColor: '#16a34a',
accentColor: '#f59e0b',
```

## 🎭 Animation Customization

Animations are built with Framer Motion. To customize:
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Your content
</motion.div>
```

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large devices */
```

## 🌐 Adding More Languages

1. Add locale to `next.config.js`:
```javascript
i18n: {
  locales: ['en', 'ar', 'fr'], // Add 'fr'
  defaultLocale: 'en',
}
```

2. Add translations in `src/lib/translations.ts`
3. Update components to handle new locale

## 🔧 Build for Production

```bash
# Build the project
npm run build

# Start production server
npm start
```

## 📦 Dependencies

- **Next.js 14**: React framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS
- **Framer Motion**: Animation library
- **Zustand**: State management
- **React Hook Form**: Form handling
- **Lucide React**: Icon library

## 🎯 Key Features Explained

### State Persistence
All admin settings are saved to localStorage using Zustand's persist middleware. Changes survive browser refreshes.

### RTL Support
The layout automatically switches to RTL (Right-to-Left) for Arabic, adjusting:
- Text direction
- Flex/grid layouts
- Margins and paddings
- Navigation menus

### Theme System
Dynamic CSS variables allow instant theme updates without page refresh:
```css
--primary-color: #2563eb;
--secondary-color: #16a34a;
```

### Animation Performance
- Uses `will-change` CSS property
- GPU-accelerated transforms
- Intersection Observer for scroll animations
- Optimized re-renders

## 🚀 Performance Optimizations

- Next.js automatic code splitting
- Image optimization (when images added)
- Font optimization with next/font
- Lazy loading for animations
- Memoized components where needed

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support, email [email protected]

## 🎉 Acknowledgments

- Design inspiration from [BARON Multisys](https://BARONmultisys.com/)
- Icons from emoji and Lucide React
- Animations powered by Framer Motion

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

## Quick Start Commands

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Lint
npm run lint
```

Visit the admin dashboard at `/en/admin` or `/ar/admin` to start customizing your site! 🎨

