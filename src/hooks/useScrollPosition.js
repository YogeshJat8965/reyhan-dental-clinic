import { useEffect, useState } from 'react';

/**
 * Custom hook to track scroll position.
 * Useful for navbar transparency/solid transition.
 *
 * @param {number} threshold - Scroll distance (px) to trigger "scrolled" state
 * @returns {{ scrollY: number, isScrolled: boolean, scrollDirection: 'up' | 'down' }}
 */
export function useScrollPosition(threshold = 50) {
  const [scrollState, setScrollState] = useState({
    scrollY: 0,
    isScrolled: false,
    scrollDirection: 'down',
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateScrollPosition = () => {
      const currentScrollY = window.scrollY;
      const direction = currentScrollY > lastScrollY ? 'down' : 'up';

      setScrollState({
        scrollY: currentScrollY,
        isScrolled: currentScrollY > threshold,
        scrollDirection: direction,
      });

      lastScrollY = currentScrollY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollPosition);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [threshold]);

  return scrollState;
}

export default useScrollPosition;
