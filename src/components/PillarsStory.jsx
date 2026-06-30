import React from 'react';

const PillarsStory = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center pt-24 pb-32">
      
      {/* Bento Grid Container */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative">
         
         {/* Title Section */}
         <div className="col-span-1 md:col-span-12 mb-8 md:mb-16 text-center md:text-left">
            <h3 className="text-[12px] font-semibold tracking-[0.2em] text-[var(--color-brand-green)] uppercase mb-6">The Platform</h3>
            <h2 className="font-serif-heading text-[56px] md:text-[84px] text-[var(--color-text-primary)] leading-[0.9] max-w-2xl mb-8">
               Everything JEC. <br />
               <span className="text-[var(--color-muted-bronze)] italic">One place.</span>
            </h2>
         </div>

         {/* Marketplace (Bento Block - Large Left) Grounded */}
         <div className="col-span-1 md:col-span-7 bg-[var(--color-surface)] border-2 border-[var(--color-brand-green)] rounded-[24px] p-8 md:p-12 relative overflow-hidden group">
            {/* Background Engineering lines */}
            <div className="absolute right-0 bottom-0 opacity-10 font-mono text-[180px] leading-none pointer-events-none text-[var(--color-brand-green)] -mr-8 -mb-12">01</div>
            
            <h3 className="font-serif-heading text-[40px] text-[var(--color-text-primary)] mb-4 relative z-10">Marketplace</h3>
            <p className="font-sans-body text-[16px] text-[var(--color-text-secondary)] leading-relaxed max-w-sm mb-12 relative z-10">
              Buy and sell engineering books, drafters, calculators, and lab coats exclusively with verified JEC peers.
            </p>
            
            {/* UI Mockup for Marketplace */}
            <div className="w-full flex gap-6 mt-8 relative z-10">
               <div className="bg-[var(--color-bg)] p-5 rounded-2xl border border-[var(--border-soft)] flex-1 transform transition-transform group-hover:-translate-y-2 group-hover:rotate-1">
                  <div className="aspect-[4/3] bg-[var(--color-muted-bronze)]/20 rounded-xl mb-4 flex items-center justify-center text-[var(--color-muted-bronze)]">
                     <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                  </div>
                  <div className="text-[15px] font-medium text-[var(--color-text-primary)]">M-1 B.S. Grewal</div>
                  <div className="flex items-center justify-between mt-1 mb-3">
                     <span className="text-[11px] font-medium bg-[var(--border-soft)] px-2 py-0.5 rounded text-[var(--color-text-secondary)]">Hostel 3</span>
                     <span className="text-[12px] text-[var(--color-text-secondary)]">EE 2nd Yr</span>
                  </div>
                  <div className="text-[16px] font-semibold text-[var(--color-success)]">₹450</div>
               </div>
               
               <div className="bg-[var(--color-bg)] p-5 rounded-2xl border border-[var(--border-soft)] flex-1 transform transition-transform group-hover:-translate-y-4 group-hover:-rotate-2 mt-8">
                  <div className="aspect-[4/3] bg-[var(--color-accent-sand)] rounded-xl mb-4 flex items-center justify-center text-[var(--color-text-primary)]">
                     <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>
                  </div>
                  <div className="text-[15px] font-medium text-[var(--color-text-primary)]">Mini Drafter</div>
                  <div className="flex items-center justify-between mt-1 mb-3">
                     <span className="text-[11px] font-medium bg-[var(--border-soft)] px-2 py-0.5 rounded text-[var(--color-text-secondary)]">Day Scholar</span>
                     <span className="text-[12px] text-[var(--color-text-secondary)]">ME 1st Yr</span>
                  </div>
                  <div className="text-[16px] font-semibold text-[var(--color-success)]">₹200</div>
               </div>
            </div>
         </div>

         {/* Notes (Bento Block - Tall Right) Floating & Folded Paper & Overlapping */}
         <div className="col-span-1 md:col-span-5 bg-[var(--color-brand-green)] rounded-[32px] shape-organic p-8 md:p-12 shadow-[0_32px_64px_rgba(0,0,0,0.2)] flex flex-col justify-between group transform md:-translate-y-24 z-20">
            <div>
               <h3 className="font-serif-heading text-[40px] text-[var(--color-surface)] mb-4">Notes</h3>
               <p className="font-sans-body text-[16px] text-white/70 leading-relaxed mb-12">
                 The definitive academic repository. Every branch, every semester, organized perfectly.
               </p>
            </div>
            
            {/* UI Mockup for Notes */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl transform transition-transform group-hover:scale-105 group-hover:-rotate-1">
               <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold text-[18px]">PDF</div>
                  <div>
                     <h4 className="font-sans-body text-[16px] font-medium text-white">Data Structures (CS-303)</h4>
                     <div className="flex gap-2 mt-1">
                        <span className="text-[10px] font-mono bg-white/20 px-2 py-0.5 rounded text-white">SEM 3</span>
                        <span className="text-[10px] font-mono bg-white/20 px-2 py-0.5 rounded text-white">UNIT 1-5</span>
                     </div>
                  </div>
               </div>
               <button className="w-full flex items-center justify-center gap-2 py-3 bg-[var(--color-surface)] text-[var(--color-brand-green)] text-[14px] font-medium rounded-xl hover:bg-[var(--color-accent-sand)] transition-colors">
                  Download Archive
               </button>
            </div>
         </div>

         {/* Announcements (Bento Block - Wide Bottom) Ticket Style */}
         <div className="col-span-1 md:col-span-12 bg-[#F2F0EA] shape-ticket p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row gap-12 items-center group -mt-12 md:-mt-32 z-10">
            {/* Notebook Margin Line */}
            <div className="absolute left-8 md:left-12 top-0 bottom-0 w-[1px] bg-[var(--border-medium)] z-0"></div>
            
            <div className="w-full md:w-5/12 relative z-10 pl-6 md:pl-8">
               <h3 className="font-serif-heading text-[40px] text-[var(--color-text-primary)] mb-4">Announcements</h3>
               <p className="font-sans-body text-[16px] text-[var(--color-text-secondary)] leading-relaxed">
                 A single, verified feed for campus updates. Never miss a scholarship deadline, placement drive, or exam schedule again.
               </p>
            </div>
            
            {/* UI Mockup for Announcements - More Life/Urgency */}
            <div className="w-full md:w-7/12 relative z-10 pl-6 md:pl-0">
               {/* Floating Urgent Badge */}
               <div className="absolute -top-4 right-4 md:-right-4 bg-red-500 text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full shadow-lg z-20 animate-pulse">
                  Registration closes today
               </div>

               <div className="bg-[var(--color-surface)] p-6 rounded-2xl border-l-4 border-l-[#FFBD2E] shadow-lg transform transition-transform group-hover:-translate-x-2 relative">
                  
                  <div className="flex items-center justify-between mb-4">
                     <div className="flex items-center gap-2">
                        <span className="bg-[#FFBD2E]/20 text-[#D99A1A] px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-wide uppercase">Placement Drive</span>
                        <span className="text-[16px]">📌</span>
                     </div>
                     <span className="text-[13px] text-[var(--color-text-secondary)] font-mono">Just Now</span>
                  </div>
                  
                  <h4 className="font-sans-body text-[20px] font-medium text-[var(--color-text-primary)] mb-2">TCS Campus Recruitment 2026</h4>
                  <p className="text-[15px] text-[var(--color-text-secondary)] mb-6 leading-relaxed">
                    Eligibility: 2026 Batch CS/IT/EC. Minimum 7.5 CGPA required. Registration closes on 8 July. Prepare well!
                  </p>
                  
                  <div className="border-t border-[var(--border-soft)] pt-4 flex justify-between items-center">
                     <span className="text-[14px] font-medium text-[var(--color-brand-green)] hover:underline cursor-pointer">
                        View Application Link →
                     </span>
                     <span className="text-[12px] bg-[var(--color-bg)] px-3 py-1 rounded text-[var(--color-text-secondary)]">Dept. of T&P</span>
                  </div>
               </div>
            </div>
         </div>

      </div>
    </div>
  );
};

export default PillarsStory;

