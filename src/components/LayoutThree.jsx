import React from 'react';

const LayoutThree = () => {
  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-6 p-4">
      {/* Top Row */}
      <div className="w-full flex flex-col md:flex-row gap-6 h-auto md:h-[250px]">
        {/* Top Left: 70% width */}
        <div className="w-full md:w-[70%] p-8 bg-[var(--color-card-bg)] rounded-[var(--radius-card)] shadow-sm border border-[var(--color-lavender-wash)] group hover:shadow-md transition-all flex flex-col justify-center">
          <div className="w-12 h-12 rounded-xl bg-[var(--color-lavender-wash)] flex items-center justify-center text-[var(--color-primary)] font-bold mb-4 group-hover:scale-110 transition-transform">🛒</div>
          <h3 className="text-2xl font-bold text-[var(--color-ink)] mb-2">Campus Marketplace</h3>
          <p className="text-[var(--color-slate)]">Buy and sell books, calculators, and electronics with verified JEC students. Zero spam, built-in trust.</p>
        </div>
        {/* Top Right: 30% width */}
        <div className="w-full md:w-[30%] p-8 bg-[var(--color-card-bg)] rounded-[var(--radius-card)] shadow-sm border border-[var(--color-lavender-wash)] group hover:shadow-md transition-all flex flex-col justify-center">
          <div className="w-12 h-12 rounded-xl bg-[var(--color-lavender-wash)] flex items-center justify-center text-[var(--color-primary)] font-bold mb-4 group-hover:scale-110 transition-transform">📢</div>
          <h3 className="text-xl font-bold text-[var(--color-ink)] mb-2">Announcements</h3>
          <p className="text-[var(--color-slate)] text-sm">A single verified feed for exams, events, and placements.</p>
        </div>
      </div>
      
      {/* Bottom Row */}
      <div className="w-full flex flex-col md:flex-row gap-6 h-auto md:h-[250px]">
        {/* Bottom Left: 30% width */}
        <div className="w-full md:w-[30%] p-8 bg-[var(--color-card-bg)] rounded-[var(--radius-card)] shadow-sm border border-[var(--color-lavender-wash)] group hover:shadow-md transition-all flex flex-col justify-center">
          <div className="w-12 h-12 rounded-xl bg-[var(--color-lavender-wash)] flex items-center justify-center text-[var(--color-primary)] font-bold mb-4 group-hover:scale-110 transition-transform">👥</div>
          <h3 className="text-xl font-bold text-[var(--color-ink)] mb-2">Student Directory</h3>
          <p className="text-[var(--color-slate)] text-sm">Know who to contact in the college ecosystem instantly.</p>
        </div>
        {/* Bottom Right: 70% width */}
        <div className="w-full md:w-[70%] p-8 bg-[var(--color-card-bg)] rounded-[var(--radius-card)] shadow-sm border border-[var(--color-lavender-wash)] group hover:shadow-md transition-all flex flex-col justify-center">
          <div className="w-12 h-12 rounded-xl bg-[var(--color-lavender-wash)] flex items-center justify-center text-[var(--color-primary)] font-bold mb-4 group-hover:scale-110 transition-transform">📚</div>
          <h3 className="text-2xl font-bold text-[var(--color-ink)] mb-2">Notes & Resources</h3>
          <p className="text-[var(--color-slate)]">Academic resources perfectly organized by Branch → Semester → Subject. No more scattered Google Drives.</p>
        </div>
      </div>
    </div>
  );
};

export default LayoutThree;

