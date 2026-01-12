'use client';

import { useEffect, useState } from 'react';
import { useConfigStore } from '@/store/configStore';
import type { SiteConfig } from '@/store/configStore';

const defaultConfig: SiteConfig = {
  logo: '/logo.svg',
  siteName: 'BARON ERP',
  tagline: {
    en: 'Integrated Business Management System',
    ar: 'نظام متكامل لإدارة الأعمال',
  },
  primaryColor: '#2563eb',
  secondaryColor: '#16a34a',
  accentColor: '#f59e0b',
  backgroundColor: '#ffffff',
  textColor: '#1f2937',
  fontFamily: 'Inter, system-ui, sans-serif',
  headingFont: 'Inter, system-ui, sans-serif',
  fontSize: {
    base: '16px',
    heading: '36px',
  },
  email: '[email protected]',
  phone: '+20 123 456 7890',
  address: {
    en: 'Cairo, Egypt',
    ar: 'القاهرة، مصر',
  },
  social: {},
  features: [],
  modules: [],
  stats: [],
};

// Load config synchronously on client (outside component to avoid re-runs)
const loadConfigFromStorage = (): SiteConfig => {
  if (typeof window === 'undefined') return defaultConfig;
  
  try {
    const stored = localStorage.getItem('site-config-storage');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.state?.config) {
        // Merge with defaultConfig to ensure new properties (like sectionLabels) are included
        return { ...defaultConfig, ...parsed.state.config };
      }
    }
  } catch (e) {
    console.error('Failed to load config from localStorage:', e);
  }
  
  return defaultConfig;
};

export function useHydratedConfig() {
  // Always start with default to match server render
  const [config, setConfig] = useState<SiteConfig>(defaultConfig);
  const [isHydrated, setIsHydrated] = useState(false);
  const storeConfig = useConfigStore((state) => state.config);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Load from localStorage after mount (prevents hydration mismatch)
    const loadedConfig = loadConfigFromStorage();
    // Ensure sectionLabels exists (for backward compatibility)
    if (!loadedConfig.sectionLabels) {
      loadedConfig.sectionLabels = defaultConfig.sectionLabels;
    } else {
      // Deep merge sectionLabels to ensure all properties exist
      loadedConfig.sectionLabels = { ...defaultConfig.sectionLabels, ...loadedConfig.sectionLabels };
    }
    // Ensure galleryItems exists
    if (!loadedConfig.galleryItems) {
      loadedConfig.galleryItems = [];
    }
    // Ensure sectionVisibility exists
    if (!loadedConfig.sectionVisibility) {
      loadedConfig.sectionVisibility = defaultConfig.sectionVisibility;
    }
    useConfigStore.setState({ config: loadedConfig });
    setConfig(loadedConfig);
    setIsHydrated(true);
  }, []);

  // Subscribe to store changes for real-time updates
  useEffect(() => {
    if (!isHydrated) return;
    
    // Update immediately when store changes
    setConfig(storeConfig);
    
    const unsubscribe = useConfigStore.subscribe(
      (state) => state.config,
      (newConfig) => {
        setConfig(newConfig);
      }
    );
    
    return unsubscribe;
  }, [storeConfig, isHydrated]);

  return { config, isHydrated };
}

