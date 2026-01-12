'use client';

import { useEffect } from 'react';
import { useThemeSync } from '@/hooks/useThemeSync';
import { useConfigLoader } from '@/hooks/useConfigLoader';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const isRTL = params.locale === 'ar';
  
  // Load config from localStorage
  useConfigLoader();
  
  // Sync theme with CSS variables
  useThemeSync();
  
  // Update document title dynamically
  useDocumentTitle();

  useEffect(() => {
    // Apply direction and language
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = params.locale;
  }, [isRTL, params.locale]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation locale={params.locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={params.locale} />
    </div>
  );
}

