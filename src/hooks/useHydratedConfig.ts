'use client';

import { useEffect, useState } from 'react';
import { useConfigStore, defaultConfig } from '@/store/configStore';
import type { SiteConfig } from '@/store/configStore';

// Helper to deep merge config with defaults
const deepMergeConfig = (loaded: Partial<SiteConfig>): SiteConfig => {
  const merged = { ...defaultConfig, ...loaded };
  
  // Deep merge nested objects
  if (loaded.sectionLabels) {
    merged.sectionLabels = { ...defaultConfig.sectionLabels, ...loaded.sectionLabels };
  }
  
  if (loaded.sectionVisibility) {
    merged.sectionVisibility = { ...defaultConfig.sectionVisibility, ...loaded.sectionVisibility };
  }
  
  // Use loaded arrays if they exist (even if empty - user may have cleared them)
  // Otherwise keep defaults
  if (loaded.features !== undefined) {
    merged.features = loaded.features;
  }
  if (loaded.modules !== undefined) {
    merged.modules = loaded.modules;
  }
  if (loaded.stats !== undefined) {
    merged.stats = loaded.stats;
  }
  if (loaded.blogPosts !== undefined) {
    merged.blogPosts = loaded.blogPosts;
  }
  if (loaded.galleryItems !== undefined) {
    merged.galleryItems = loaded.galleryItems;
  }
  
  return merged;
};

// Load config synchronously on client (outside component to avoid re-runs)
const loadConfigFromStorage = (): SiteConfig => {
  if (typeof window === 'undefined') return defaultConfig;
  
  try {
    const stored = localStorage.getItem('site-config-storage');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.state?.config) {
        // Deep merge with defaultConfig to ensure all properties are included
        return deepMergeConfig(parsed.state.config);
      }
    }
  } catch (e) {
    console.error('Failed to load config from localStorage:', e);
  }
  
  // Return full default config if no localStorage data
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
    // Update store with loaded config (or full default if no localStorage)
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
      (state) => {
        setConfig(state.config);
      }
    );
    
    return unsubscribe;
  }, [storeConfig, isHydrated]);

  return { config, isHydrated };
}

