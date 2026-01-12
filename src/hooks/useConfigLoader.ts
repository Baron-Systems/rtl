'use client';

import { useEffect } from 'react';
import { useConfigStore } from '@/store/configStore';

export function useConfigLoader() {
  useEffect(() => {
    // Load config from localStorage immediately on client mount
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('site-config-storage');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.state?.config) {
            // Update the store with saved config - this will trigger all subscribers
            useConfigStore.setState({ config: parsed.state.config });
          }
        } catch (e) {
          console.error('Failed to load config from localStorage:', e);
        }
      }
    }
  }, []);
}

