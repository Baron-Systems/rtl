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

// Config is only loaded from JSON file, no localStorage

export function useHydratedConfig() {
  // Always start with default to match server render
  const [config, setConfig] = useState<SiteConfig>(defaultConfig);
  const [isHydrated, setIsHydrated] = useState(false);
  const storeConfig = useConfigStore((state) => state.config);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Load config from JSON file only
    const loadConfig = async () => {
      try {
        const loadFromFile = useConfigStore.getState().loadConfigFromFile;
        if (loadFromFile) {
          const fileConfig = await loadFromFile();
          if (fileConfig) {
            setConfig(fileConfig);
            setIsHydrated(true);
            return;
          }
        }
      } catch (error) {
        console.warn('Failed to load from file:', error);
      }
      
      // Fallback to default config if file loading fails
      useConfigStore.setState({ config: defaultConfig });
      setConfig(defaultConfig);
      setIsHydrated(true);
    };
    
    loadConfig();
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

