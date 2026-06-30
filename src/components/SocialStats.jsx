import React from 'react';

const SocialStats = () => {
  return (
    <div className="w-full max-w-6xl mx-auto py-12 border-y border-[var(--border-soft)] mb-24 flex flex-wrap justify-between items-center gap-8 px-4 relative z-10">
      
      <div className="flex flex-col gap-1 text-center md:text-left">
        <span className="font-serif-heading text-[42px] md:text-[56px] text-[var(--color-text-primary)] leading-none">1200+</span>
        <span className="font-sans-body text-[14px] text-[var(--color-text-secondary)] tracking-wide uppercase">Verified Students</span>
      </div>

      <div className="hidden md:block w-[1px] h-12 bg-[var(--border-medium)]"></div>

      <div className="flex flex-col gap-1 text-center md:text-left">
        <span className="font-serif-heading text-[42px] md:text-[56px] text-[var(--color-text-primary)] leading-none">8</span>
        <span className="font-sans-body text-[14px] text-[var(--color-text-secondary)] tracking-wide uppercase">Branches</span>
      </div>

      <div className="hidden md:block w-[1px] h-12 bg-[var(--border-medium)]"></div>

      <div className="flex flex-col gap-1 text-center md:text-left">
        <span className="font-serif-heading text-[42px] md:text-[56px] text-[var(--color-text-primary)] leading-none">4.5k+</span>
        <span className="font-sans-body text-[14px] text-[var(--color-text-secondary)] tracking-wide uppercase">Notes Shared</span>
      </div>

      <div className="hidden md:block w-[1px] h-12 bg-[var(--border-medium)]"></div>

      <div className="flex flex-col gap-1 text-center md:text-left">
        <span className="font-serif-heading text-[42px] md:text-[56px] text-[var(--color-brand-green)] leading-none">350+</span>
        <span className="font-sans-body text-[14px] text-[var(--color-text-secondary)] tracking-wide uppercase">Marketplace Listings</span>
      </div>

    </div>
  );
};

export default SocialStats;
