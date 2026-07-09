import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook for animated number counting.
 * Counts from 0 to target number when element is visible.
 *
 * @param {number} end - Target number
 * @param {Object} options
 * @param {number} options.duration - Animation duration in ms
 * @param {number} options.start - Starting number (default 0)
 * @param {string} options.suffix - Text to append after number (e.g., '+', '%')
 * @param {string} options.prefix - Text to prepend before number (e.g., '€')
 * @param {boolean} options.decimals - Number of decimal places
 * @returns {[React.RefObject, string]} - ref to attach and formatted count value
 */
export function useCountUp(end, {
  duration = 2000,
  start = 0,
  suffix = '',
  prefix = '',
  decimals = 0,
} = {}) {
  const ref = useRef(null);
  const [count, setCount] = useState(start);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      // Ease-out cubic for smooth deceleration
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentCount = start + (end - start) * easedProgress;

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [hasStarted, end, start, duration]);

  const formattedCount = `${prefix}${count.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${suffix}`;

  return [ref, formattedCount];
}

export default useCountUp;
