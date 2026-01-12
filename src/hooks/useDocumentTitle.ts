'use client';

import { useEffect } from 'react';
import { useConfigStore } from '@/store/configStore';

export function useDocumentTitle() {
  const config = useConfigStore((state) => state.config);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const title = `${config.siteName} - ${config.tagline.en}`;
      document.title = title;
    }
  }, [config.siteName, config.tagline.en]);

  useEffect(() => {
    // Subscribe to store changes for real-time updates
    const unsubscribe = useConfigStore.subscribe(
      (state) => state.config,
      (newConfig) => {
        if (typeof document !== 'undefined' && newConfig) {
          const title = `${newConfig.siteName} - ${newConfig.tagline.en}`;
          document.title = title;
        }
      }
    );

    return unsubscribe;
  }, []);
}

