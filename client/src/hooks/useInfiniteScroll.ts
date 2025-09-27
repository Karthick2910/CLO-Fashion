import { useEffect, useCallback } from 'react';

export const useInfiniteScroll = (callback: () => void, shouldLoad: boolean): void => {
  const handleScroll = useCallback(() => {
    if (!shouldLoad) return;

    const scrollTop = window.pageYOffset;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    
    // Trigger when user is 300px from bottom
    const isNearBottom = scrollTop + windowHeight >= documentHeight - 300;
    
    if (isNearBottom) {
      console.log('Near bottom, triggering callback');
      callback();
    }
  }, [callback, shouldLoad]);

  useEffect(() => {
    if (!shouldLoad) return;

    // Simple throttling using requestAnimationFrame
    let ticking = false;
    
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    
    // Check on mount
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [handleScroll, shouldLoad]);
};