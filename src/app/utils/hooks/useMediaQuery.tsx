'use client';

import { useEffect, useRef, useState } from 'react';

const useMediaQuery = (mode: 'mobile' | 'desktop' | 'tablet' = 'mobile') => {
  const queries = {
    mobile: '(max-width: 640px)',
    desktop: '(min-width: 1280px)',
    tablet: '(min-width: 768px) and (max-width: 1279px)',
  };

  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(queries[mode]).matches;
  });

  const prevModeRef = useRef(mode);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Если mode сменился — обновляем вручную без лишнего setState в эффекте
    if (prevModeRef.current !== mode) {
      prevModeRef.current = mode;
      setMatches(window.matchMedia(queries[mode]).matches);
    }

    const media = window.matchMedia(queries[mode]);
    const listener = (event: MediaQueryListEvent) => setMatches(event.matches);

    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [mode]);

  return matches;
};

export default useMediaQuery;
