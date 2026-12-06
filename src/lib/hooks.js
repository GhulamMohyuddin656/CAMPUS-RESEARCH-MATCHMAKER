import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

// ?state=... forces a screen state for the demo video and for testing.
export const useForcedState = () => {
  const [params] = useSearchParams();
  return params.get('state');
};

export const useOffline = () => {
  const [offline, setOffline] = useState(typeof navigator !== 'undefined' && !navigator.onLine);
  useEffect(() => {
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  return offline;
};
