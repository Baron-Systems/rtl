'use client';

import { useEffect } from 'react';
import { useConfigStore } from '@/store/configStore';
import type { SiteConfig } from '@/store/configStore';

// Helper to convert hex to RGB
const hexToRgb = (hex: string): string => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '37, 99, 235'; // Default blue
};

const applyThemeToDOM = (config: SiteConfig) => {
  if (typeof window === 'undefined' || !config) return;
  
  const root = document.documentElement;
  root.style.setProperty('--primary-color', config.primaryColor);
  root.style.setProperty('--secondary-color', config.secondaryColor);
  root.style.setProperty('--accent-color', config.accentColor);
  root.style.setProperty('--background', config.backgroundColor);
  root.style.setProperty('--foreground', config.textColor);
  
  // Set RGB values for opacity support (used in rgba())
  const primaryRgb = hexToRgb(config.primaryColor);
  const secondaryRgb = hexToRgb(config.secondaryColor);
  root.style.setProperty('--primary-color-rgb', primaryRgb);
  root.style.setProperty('--secondary-color-rgb', secondaryRgb);
  
  // Apply fonts
  document.body.style.fontFamily = config.fontFamily;
  if (config.headingFont) {
    document.documentElement.style.setProperty('--heading-font', config.headingFont);
  }
};

export function useThemeSync() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Apply initial theme
    try {
      const config = useConfigStore.getState().config;
      applyThemeToDOM(config);
    } catch (e) {
      // Store might not be ready yet, will retry in subscription
      console.warn('Store not ready, will apply theme on first update');
    }
    
    // Subscribe to store changes for real-time updates
    const unsubscribe = useConfigStore.subscribe(
      (state) => {
        if (state.config) {
          applyThemeToDOM(state.config);
        }
      }
    );
    
    return unsubscribe;
  }, []);
}

