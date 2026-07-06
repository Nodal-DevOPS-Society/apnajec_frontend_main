import React from 'react';
import SectionMarker from './brand/SectionMarker';

const STEPS = [
  { n: '01', title: 'Register', body: 'Enter your JEC enrollment number and basic details.' },
  { n: '02', title: 'Admin Verification', body: 'Our team manually checks your record against college rolls.' },
  { n: '03', title: 'Approval', body: 'You get the green light — your verified badge is live.' },
  { n: '04', title: 'Campus Access', body: 'Marketplace, notes and announcements, all unlocked.' },
];

const OnboardingTimeline = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-24 md:py-28 relative">
      <div className="max-w-2xl mb-16">
        <SectionMarker index="05" label="Getting In" figure="FIG.05 / ONBOARDING" />
        <h2 className="font-serif-heading text-[34px] sm:text-[52px] md:text-[76px] text-[var(--color-text-primary)] leading-[0.9]">
          From enrollment <br className="hidden md:block" />
          to <span className="text-[var(--color-muted-bronze)] italic">access.</span>
        </h2>
      </div>

      <div className="relative">
        {/* Connecting blueprint line */}
        <div className="hidden md:block absolute top-[22px] left-0 right-0 h-[1px] bg-[var(--border-medium)]" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6">
          {STEPS.map((s, i) => (
            <div key={s.n} className="relative flex flex-col">
              {/* Node */}
              <div className="flex items-center gap-4 md:block mb-5">
                <div className="relative z-10 w-11 h-11 rounded-full bg-[var(--color-brand-green)] text-[var(--color-surface)] flex items-center justify-center font-mono-tech text-[13px] shadow-[0_4px_14px_rgba(24,74,61,0.3)]">
                  {s.n}
                </div>
                <div className="md:hidden font-serif-heading text-[26px] text-[var(--color-text-primary)]">
                  {s.title}
                </div>
              </div>

              <h3 className="hidden md:block font-serif-heading text-[28px] text-[var(--color-text-primary)] mb-2 md:mt-6">
                {s.title}
              </h3>
              <p className="font-sans-body text-[14px] text-[var(--color-text-secondary)] leading-relaxed max-w-[230px]">
                {s.body}
              </p>

              {i < STEPS.length - 1 && (
                <span className="md:hidden absolute left-[21px] top-12 bottom-[-48px] w-[1px] bg-[var(--border-medium)]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OnboardingTimeline;
