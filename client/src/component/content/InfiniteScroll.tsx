import { useEffect, useCallback } from 'react';

export const useInfiniteScroll = (callback: () => void, hasMore: boolean): void => {
  const handleScroll = useCallback(() => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
    const clientHeight = document.documentElement.clientHeight || window.innerHeight;
    
    const scrolledToBottom = scrollTop + clientHeight >= scrollHeight - 200; // 200px threshold
    
    if (scrolledToBottom && hasMore) {
      callback();
    }
  }, [callback, hasMore]);

  useEffect(() => {
    let ticking = false;
    
    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledHandleScroll, { passive: true });
    return () => window.removeEventListener('scroll', throttledHandleScroll);
  }, [handleScroll]);
};