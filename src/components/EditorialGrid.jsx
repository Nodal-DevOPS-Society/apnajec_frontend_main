import React from 'react';

const EditorialGrid = () => {
  return (
    <div className="w-full relative flex flex-col pt-12 md:pt-24 pb-32">
      
      {/* 1. Marketplace (Top Left) */}
      <div className="w-full md:w-5/12 ml-0 md:ml-[10%] relative z-10 group">
         <div className="aspect-[4/3] bg-[var(--color-surface)] border-premium clip-signature p-12 flex flex-col shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
            <h3 className="font-serif-heading text-4xl md:text-5xl mb-6 text-[var(--color-primary)]">Marketplace.</h3>
            <p className="font-sans-body text-lg text-[var(--color-text)]/70">Buy and sell books, calculators, and electronics with verified JEC students. Zero spam, built-in trust.</p>
         </div>
      </div>
      
      {/* Rhythm Gap */}
      <div className="h-[64px] md:h-0"></div>

      {/* 2. Announcements (Right, Offset Down) */}
      <div className="w-full md:w-4/12 self-end mr-0 md:mr-[5%] md:-mt-[15%] relative z-20 group">
         <div className="aspect-square bg-[var(--color-primary)] text-[var(--color-surface)] clip-signature p-12 flex flex-col justify-between shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
            <div>
               <h3 className="font-serif-heading text-4xl mb-4 text-[var(--color-accent)]">Announcements</h3>
               <p className="font-sans-body text-lg opacity-90">A single verified feed for exams, events, and placements.</p>
            </div>
            <div className="text-sm font-medium tracking-widest uppercase opacity-50">Live Feed</div>
         </div>
      </div>

      {/* Rhythm Gap */}
      <div className="h-[120px] md:h-0"></div>

      {/* 3. Directory (Center, Massive) */}
      <div className="w-full md:w-1/2 self-center md:mt-[10%] relative z-10 group">
         <div className="w-full min-h-[400px] border border-[var(--color-accent)]/30 p-12 md:p-16 flex flex-col justify-center items-center text-center shadow-sm transition-all duration-500 hover:shadow-xl hover:border-[var(--color-accent)] bg-white/50 backdrop-blur-sm">
            <h3 className="font-serif-heading text-5xl md:text-6xl mb-6 text-[var(--color-text)]">Student Directory</h3>
            <p className="font-sans-body text-xl max-w-sm text-[var(--color-muted)]">Know who to contact in the college ecosystem instantly.</p>
         </div>
      </div>

      {/* Rhythm Gap */}
      <div className="h-[80px] md:h-0"></div>

      {/* 4. Notes (Bottom Left, Overlapping) */}
      <div className="w-full md:w-5/12 ml-0 md:ml-[15%] md:-mt-[5%] relative z-30 group">
         <div className="aspect-[3/4] bg-[var(--color-secondary)] clip-signature text-[var(--color-surface)] p-12 flex flex-col shadow-2xl transition-all duration-500 hover:-translate-y-4">
            <h3 className="font-serif-heading text-5xl md:text-6xl mb-8">Notes &<br/>Resources.</h3>
            <p className="font-sans-body text-lg opacity-80 border-t border-[var(--color-surface)]/20 pt-8 mt-auto">Perfectly organized by Branch → Semester → Subject. No more scattered Google Drives.</p>
         </div>
      </div>

    </div>
  );
};

export default EditorialGrid;

