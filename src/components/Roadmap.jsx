import React from 'react';
import SectionMarker from './brand/SectionMarker';

const ITEMS = [
  { title: 'AI Study Assistant', tag: 'In Design' },
  { title: 'Push Notifications', tag: 'Next Up' },
  { title: 'Mobile App', tag: 'Planned' },
  { title: 'Resource Ratings', tag: 'Planned' },
  { title: 'In-App Payments', tag: 'Exploring' },
];

const Roadmap = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-24 md:py-28 relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5">
          <SectionMarker index="07" label="What's Next" figure="FIG.07 / ROADMAP" />
          <h2 className="font-serif-heading text-[34px] sm:text-[52px] md:text-[72px] text-[var(--color-text-primary)] leading-[0.9] mb-6">
            Just getting <span className="text-[var(--color-muted-bronze)] italic">started.</span>
          </h2>
          <p className="font-sans-body text-[17px] text-[var(--color-text-secondary)] leading-relaxed max-w-sm">
            APNAJEC ships continuously. Here's a peek at what the team is building for
            the semesters ahead.
          </p>
        </div>

        <div className="md:col-span-7 flex flex-col">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              className="group flex items-center justify-between py-5 border-t border-[var(--border-medium)] last:border-b transition-colors hover:bg-[var(--color-surface)]/60 px-2 -mx-2 rounded-lg"
            >
              <div className="flex items-center gap-3 sm:gap-5 min-w-0">
                <span className="font-mono-tech text-[12px] text-[var(--color-text-secondary)] shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-serif-heading text-[22px] sm:text-[26px] md:text-[30px] text-[var(--color-text-primary)] group-hover:translate-x-1 transition-transform">
                  {item.title}
                </span>
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-brand-green)] bg-[var(--color-brand-green)]/8 px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 ml-3">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
