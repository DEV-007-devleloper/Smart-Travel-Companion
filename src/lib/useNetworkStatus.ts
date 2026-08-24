import { useState, useEffect } from 'react';

export interface NetworkStatus {
  isOnline: boolean;
  since?: Date;
}

/**
 * Custom hook to detect real-time browser network online/offline state
 * Strictly utilizes navigator.onLine and window online/offline event listeners.
 */
export function useNetworkStatus(): NetworkStatus {
  const [isOnline, setIsOnline] = useState<boolean>(() => {
    return typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean'
      ? navigator.onLine
      : true;
  });
  const [since, setSince] = useState<Date>(() => new Date());

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setSince(new Date());
    };

    const handleOffline = () => {
      setIsOnline(false);
      setSince(new Date());
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initial check
    if (typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean') {
      setIsOnline(navigator.onLine);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return { isOnline, since };
}
