import React from 'react';
import SectionMarker from './brand/SectionMarker';
import CountUp from './brand/CountUp';

const STATS = [
  { target: 1800, suffix: '+', label: 'Verified Students', tone: 'primary' },
  { target: 6200, suffix: '+', label: 'Notes Shared', tone: 'primary' },
  { target: 420, suffix: '+', label: 'Marketplace Listings', tone: 'brand' },
  { target: 320, suffix: '+', label: 'Announcements Published', tone: 'primary' },
];

const SocialStats = () => {
  return (
    <div className="w-full max-w-6xl mx-auto mb-24 px-4 relative z-10">
      {/* Grounded panel — stats sit on a real surface instead of floating */}
      <div className="relative r-lg elev-2 bg-[var(--color-surface)]/70 border border-[var(--border-soft)] px-8 md:px-14 py-10 md:py-12 backdrop-blur-sm">
        <SectionMarker
          index="00"
          label="Trusted on Campus"
          figure="FIG.00 / LIVE METRICS"
          className="mb-10"
        />

        <div className="flex flex-wrap justify-between items-start gap-y-10 gap-x-8">
          {STATS.map((stat, i) => (
            <React.Fragment key={stat.label}>
              <div className="flex flex-col gap-2 min-w-[120px] flex-1 text-center md:text-left">
                <CountUp
                  target={stat.target}
                  decimals={stat.decimals || 0}
                  suffix={stat.suffix}
                  className="font-serif-heading text-[40px] sm:text-[48px] md:text-[64px] leading-none tracking-tight"
                  style={{
                    color:
                      stat.tone === 'brand'
                        ? 'var(--color-brand-green)'
                        : 'var(--color-text-primary)',
                  }}
                />
                <span className="font-mono-tech text-[11px] md:text-[12px] text-[var(--color-text-secondary)] tracking-[0.12em] uppercase">
                  {stat.label}
                </span>
              </div>
              {i < STATS.length - 1 && (
                <div className="hidden md:block w-[1px] h-14 bg-[var(--border-medium)] self-center" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialStats;
