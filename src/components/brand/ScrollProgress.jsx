import React, { useEffect, useState } from 'react';

/**
 * ScrollProgress — a fixed right-rail chapter index (01…0N) that tracks the
 * section currently in view, like the chapters of a printed document. Each
 * item is an anchor to its section; the active chapter extends its tick and
 * reveals its label. Desktop only.
 */
const CHAPTERS = [
  { id: 'sec-reality', n: '01', label: 'The Reality' },
  { id: 'sec-platform', n: '02', label: 'The Platform' },
  { id: 'sec-trust', n: '03', label: 'Trust' },
  { id: 'sec-onboarding', n: '04', label: 'Onboarding' },
  { id: 'sec-voices', n: '05', label: 'Voices' },
  { id: 'sec-roadmap', n: '06', label: "What's Next" },
];

const ScrollProgress = () => {
  const [active, setActive] = useState(CHAPTERS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section progress"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-4"
    >
      {CHAPTERS.map(({ id, n, label }) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            className="group flex items-center justify-end gap-3"
          >
            <span
              className={`font-mono-tech text-[10px] tracking-widest transition-all duration-300 ${
                isActive
                  ? 'text-[var(--color-brand-green)] opacity-100'
                  : 'text-[var(--color-text-secondary)] opacity-0 group-hover:opacity-70'
              }`}
            >
              {label}
            </span>
            <span
              className={`font-mono-tech text-[10px] transition-colors duration-300 ${
                isActive ? 'text-[var(--color-brand-green)]' : 'text-[var(--color-text-secondary)]'
              }`}
            >
              {n}
            </span>
            <span
              className={`h-[1.5px] rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-[var(--color-brand-green)]'
                  : 'w-3 bg-[var(--border-medium)] group-hover:w-5'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
};

export default ScrollProgress;
