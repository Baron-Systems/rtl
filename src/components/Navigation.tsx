'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useHydratedConfig } from '@/hooks/useHydratedConfig';
import { translations } from '@/lib/translations';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation({ locale }: { locale: string }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { config, isHydrated } = useHydratedConfig();
  const router = useRouter();
  const t = translations[locale as keyof typeof translations];
  const isRTL = locale === 'ar';

  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Use default on server, custom after hydration to prevent mismatch
  const displayName = mounted && isHydrated ? config.siteName : 'BARON ERP';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLocale = locale === 'en' ? 'ar' : 'en';
    router.push(`/${newLocale}`);
  };

  // Get section visibility from config
  const visibility = config.sectionVisibility || {
    features: true,
    modules: true,
    stats: true,
    dashboard: true,
    mobileApp: true,
    blog: true,
    gallery: true,
    cta: true,
    contact: true,
  };

  // Build nav items based on visibility - only show items for visible sections
  const navItems = [
    { label: t.home, href: `#home`, key: 'home', alwaysShow: true },
    { label: t.features, href: `#features`, key: 'features', visible: visibility.features },
    { label: t.modules, href: `#modules`, key: 'modules', visible: visibility.modules },
    { label: t.dashboard, href: `#dashboard`, key: 'dashboard', visible: visibility.dashboard },
    { label: t.gallery, href: `#gallery`, key: 'gallery', visible: visibility.gallery },
    { label: t.blog, href: `#blog`, key: 'blog', visible: visibility.blog },
    { label: t.contact, href: `#contact`, key: 'contact', visible: visibility.contact },
  ].filter(item => item.alwaysShow || item.visible);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'shadow-lg py-3' : 'py-5'
      }`}
      style={{
        backgroundColor: isScrolled ? 'var(--background)' : 'rgba(255, 255, 255, 0.8)',
        backdropFilter: isScrolled ? 'blur(10px)' : 'blur(5px)',
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="text-3xl font-bold gradient-text">
              {displayName}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="font-medium transition-colors duration-200"
                style={{
                  color: isScrolled ? 'var(--foreground)' : 'var(--foreground)',
                  textShadow: isScrolled ? 'none' : '0 1px 2px rgba(255, 255, 255, 0.8)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--primary-color)';
                  e.currentTarget.style.textShadow = 'none';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = isScrolled ? 'var(--foreground)' : 'var(--foreground)';
                  e.currentTarget.style.textShadow = isScrolled ? 'none' : '0 1px 2px rgba(255, 255, 255, 0.8)';
                }}
                onClick={(e) => {
                  // Handle smooth scroll for hash links
                  e.preventDefault();
                  const hash = item.href.replace('#', '');
                  const element = document.getElementById(hash);
                  if (element) {
                    const offset = 80; // Account for fixed navbar
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth'
                    });
                  }
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg border-2 transition-all relative group flex items-center justify-center"
              style={{
                borderColor: isScrolled ? 'var(--primary-color)' : 'rgba(255, 255, 255, 0.5)',
                backgroundColor: isScrolled ? 'transparent' : 'rgba(255, 255, 255, 0.1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--primary-color)';
                e.currentTarget.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isScrolled ? 'var(--primary-color)' : 'rgba(255, 255, 255, 0.5)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
              title={locale === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
            >
              <img
                src={locale === 'en' 
                  ? 'https://flagcdn.com/w40/sa.png' 
                  : 'https://flagcdn.com/w40/gb.png'}
                alt={locale === 'en' ? 'Arabic' : 'English'}
                className="w-6 h-4 object-cover rounded-sm"
                style={{ imageRendering: 'crisp-edges' }}
              />
              {/* Tooltip */}
              <span
                className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{ zIndex: 1000 }}
              >
                {locale === 'en' ? 'العربية' : 'English'}
              </span>
            </button>

            {/* Admin Link */}
            <Link
              href={`/${locale}/admin`}
              className="hidden md:inline-flex px-4 py-2 rounded-lg text-white transition-all font-semibold"
              style={{
                backgroundColor: 'var(--secondary-color)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.9';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1';
              }}
            >
              {t.admin}
            </Link>

            {/* CTA Button */}
            <Link
              href={`/${locale}#contact`}
              className="hidden md:inline-flex px-6 py-2 rounded-lg text-white transition-all font-semibold shadow-lg"
              style={{
                backgroundColor: 'var(--primary-color)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.9';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {t.freeTrial}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg transition-colors"
              style={{
                color: isScrolled ? 'var(--foreground)' : 'white',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isScrolled ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pb-4"
            >
              <div className="flex flex-col space-y-3">
                {navItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={(e) => {
                      setIsMobileMenuOpen(false);
                      // Handle smooth scroll for hash links
                      e.preventDefault();
                      const hash = item.href.replace('#', '');
                      const element = document.getElementById(hash);
                      if (element) {
                        const offset = 80; // Account for fixed navbar
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - offset;
                        window.scrollTo({
                          top: offsetPosition,
                          behavior: 'smooth'
                        });
                      }
                    }}
                    className="px-4 py-2 rounded-lg transition-colors"
                    style={{
                      color: 'var(--foreground)',
                    }}
                    onMouseEnter={(e) => {
                      const rgb = getComputedStyle(document.documentElement)
                        .getPropertyValue('--primary-color-rgb') || '37, 99, 235';
                      e.currentTarget.style.backgroundColor = `rgba(${rgb}, 0.1)`;
                      e.currentTarget.style.color = 'var(--primary-color)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = 'var(--foreground)';
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href={`/${locale}/admin`}
                  className="px-4 py-2 rounded-lg text-white text-center font-semibold"
                  style={{
                    backgroundColor: 'var(--secondary-color)',
                  }}
                >
                  {t.admin}
                </Link>
                <Link
                  href={`/${locale}#contact`}
                  className="px-4 py-2 rounded-lg text-white text-center font-semibold"
                  style={{
                    backgroundColor: 'var(--primary-color)',
                  }}
                >
                  {t.freeTrial}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

