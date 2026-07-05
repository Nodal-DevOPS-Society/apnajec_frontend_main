import React, { useEffect, useRef, useState } from 'react';

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

/**
 * CountUp — animates a number from 0 to `target` the first time it scrolls
 * into view. Honours prefers-reduced-motion (renders the final value
 * immediately). Pure rAF + IntersectionObserver, no animation library.
 */
const CountUp = ({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1600,
  className = '',
  style,
}) => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reduced-motion users start at (and stay at) the final value.
  const [value, setValue] = useState(() => (prefersReduced ? target : 0));
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const step = (now) => {
              const progress = Math.min((now - start) / duration, 1);
              setValue(target * easeOutCubic(progress));
              if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration, prefersReduced]);

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export default CountUp;
