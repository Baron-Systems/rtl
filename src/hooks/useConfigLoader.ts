'use client';

import { useEffect } from 'react';
import { useConfigStore } from '@/store/configStore';

export function useConfigLoader() {
  useEffect(() => {
    // Load config from JSON file on client mount
    if (typeof window !== 'undefined') {
      const loadFromFile = useConfigStore.getState().loadConfigFromFile;
      if (loadFromFile) {
        loadFromFile().catch((error) => {
          console.error('Failed to load config from file:', error);
        });
      }
    }
  }, []);
}

