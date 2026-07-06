import React from 'react';
import SectionMarker from './brand/SectionMarker';
import CornerMarks from './brand/CornerMarks';

const PillarsStory = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center pt-24 pb-32">
      
      {/* Bento Grid Container */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative">
         
         {/* Title Section */}
         <div className="col-span-1 md:col-span-12 mb-8 md:mb-16">
            <SectionMarker index="03" label="The Platform" figure="FIG.03 / SYSTEM" className="max-w-2xl" />
            <h2 className="font-serif-heading text-[36px] sm:text-[56px] md:text-[84px] text-[var(--color-text-primary)] leading-[0.9] max-w-2xl mb-8">
               Everything JEC. <br />
               <span className="text-[var(--color-muted-bronze)] italic">One place.</span>
            </h2>
         </div>

         {/* Marketplace (Bento Block - Large Left) Grounded */}
         <div className="col-span-1 md:col-span-7 bg-[var(--color-surface)] border-2 border-[var(--color-brand-green)] rounded-[24px] p-6 sm:p-8 md:p-12 relative overflow-hidden group">
            {/* Background Engineering lines */}
            <div className="absolute right-0 bottom-0 opacity-[0.08] font-mono-tech text-[180px] leading-none pointer-events-none text-[var(--color-brand-green)] -mr-8 -mb-12 select-none">01</div>
            
            <h3 className="font-serif-heading text-[40px] text-[var(--color-text-primary)] mb-4 relative z-10">Marketplace</h3>
            <p className="font-sans-body text-[16px] text-[var(--color-text-secondary)] leading-relaxed max-w-sm mb-12 relative z-10">
              Buy and sell engineering books, drafters, calculators, and lab coats exclusively with verified JEC peers.
            </p>
            
            {/* UI Mockup for Marketplace — stacked on phones, fanned on larger screens */}
            <div className="w-full flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8 relative z-10">
               <div className="group/card bg-[var(--color-bg)] p-5 rounded-2xl border border-[var(--border-soft)] flex-1 transform transition-transform group-hover:-translate-y-2 group-hover:rotate-1 overflow-hidden">
                  <div className="aspect-[4/3] bg-[var(--color-muted-bronze)]/20 rounded-xl mb-4 flex items-center justify-center text-[var(--color-muted-bronze)]">
                     <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                  </div>
                  <div className="text-[15px] font-medium text-[var(--color-text-primary)]">M-1 B.S. Grewal</div>
                  <div className="flex items-center justify-between mt-1 mb-3">
                     <span className="text-[11px] font-medium bg-[var(--border-soft)] px-2 py-0.5 rounded text-[var(--color-text-secondary)]">Hostel 3</span>
                     <span className="text-[12px] text-[var(--color-text-secondary)]">EE 2nd Yr</span>
                  </div>
                  <div className="flex items-center justify-between">
                     <span className="text-[16px] font-semibold text-[var(--color-success)] transition-all duration-300 group-hover/card:text-[var(--color-brand-green)] group-hover/card:drop-shadow-[0_0_8px_rgba(59,125,79,0.4)]">₹450</span>
                     <span className="opacity-0 -translate-x-1 group-hover/card:opacity-100 group-hover/card:translate-x-0 transition-all duration-300 text-[11px] font-medium text-[var(--color-brand-green)] bg-[var(--color-brand-green)]/10 px-2.5 py-1 rounded-full">View →</span>
                  </div>
                  {/* Seller reveal — appears on card hover */}
                  <div className="max-h-0 opacity-0 group-hover/card:max-h-24 group-hover/card:opacity-100 group-hover/card:mt-3 transition-all duration-300 ease-out">
                     <div className="flex items-center gap-2 pt-3 border-t border-[var(--border-soft)]">
                        <span className="w-7 h-7 rounded-full bg-[var(--color-brand-green)] text-white text-[11px] font-medium flex items-center justify-center">RK</span>
                        <div className="flex flex-col leading-tight">
                           <span className="text-[12px] font-medium text-[var(--color-text-primary)]">Rohan K.</span>
                           <span className="font-mono-tech text-[10px] text-[var(--color-text-secondary)]">0201EE221 · Verified</span>
                        </div>
                     </div>
                  </div>
               </div>
               
               <div className="group/card bg-[var(--color-bg)] p-5 rounded-2xl border border-[var(--border-soft)] flex-1 transform transition-transform group-hover:-translate-y-4 group-hover:-rotate-2 sm:mt-8 overflow-hidden">
                  <div className="aspect-[4/3] bg-[var(--color-accent-sand)] rounded-xl mb-4 flex items-center justify-center text-[var(--color-text-primary)]">
                     <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>
                  </div>
                  <div className="text-[15px] font-medium text-[var(--color-text-primary)]">Mini Drafter</div>
                  <div className="flex items-center justify-between mt-1 mb-3">
                     <span className="text-[11px] font-medium bg-[var(--border-soft)] px-2 py-0.5 rounded text-[var(--color-text-secondary)]">Day Scholar</span>
                     <span className="text-[12px] text-[var(--color-text-secondary)]">ME 1st Yr</span>
                  </div>
                  <div className="flex items-center justify-between">
                     <span className="text-[16px] font-semibold text-[var(--color-success)] transition-all duration-300 group-hover/card:text-[var(--color-brand-green)] group-hover/card:drop-shadow-[0_0_8px_rgba(59,125,79,0.4)]">₹200</span>
                     <span className="opacity-0 -translate-x-1 group-hover/card:opacity-100 group-hover/card:translate-x-0 transition-all duration-300 text-[11px] font-medium text-[var(--color-brand-green)] bg-[var(--color-brand-green)]/10 px-2.5 py-1 rounded-full">View →</span>
                  </div>
                  {/* Seller reveal — appears on card hover */}
                  <div className="max-h-0 opacity-0 group-hover/card:max-h-24 group-hover/card:opacity-100 group-hover/card:mt-3 transition-all duration-300 ease-out">
                     <div className="flex items-center gap-2 pt-3 border-t border-[var(--border-soft)]">
                        <span className="w-7 h-7 rounded-full bg-[var(--color-muted-bronze)] text-white text-[11px] font-medium flex items-center justify-center">SP</span>
                        <div className="flex flex-col leading-tight">
                           <span className="text-[12px] font-medium text-[var(--color-text-primary)]">Sneha P.</span>
                           <span className="font-mono-tech text-[10px] text-[var(--color-text-secondary)]">0201ME245 · Verified</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* Notes (Bento Block - Tall Right) Floating & Folded Paper & Overlapping */}
         <div className="col-span-1 md:col-span-5 bg-[var(--color-brand-green)] rounded-[32px] shape-organic p-6 sm:p-8 md:p-12 shadow-[0_32px_64px_rgba(0,0,0,0.2)] flex flex-col justify-between group transform md:-translate-y-12 z-20 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-[0.07] font-mono-tech text-[180px] leading-none pointer-events-none text-white -mr-6 -mb-10 select-none">02</div>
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
                        <span className="text-[10px] font-mono-tech bg-white/20 px-2 py-0.5 rounded text-white">SEM 3</span>
                        <span className="text-[10px] font-mono-tech bg-white/20 px-2 py-0.5 rounded text-white">UNIT 1-5</span>
                     </div>
                  </div>
               </div>
               {/* PDF preview — pages fan out on hover */}
               <div className="max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 group-hover:mb-5 transition-all duration-500 ease-out overflow-hidden">
                  <div className="flex justify-center items-end gap-1 pt-3">
                     {[
                        { rot: '-rotate-[10deg]', tx: 'translate-x-2', z: 'z-10' },
                        { rot: 'rotate-0', tx: '-translate-y-1', z: 'z-20' },
                        { rot: 'rotate-[10deg]', tx: '-translate-x-2', z: 'z-10' },
                     ].map((f, p) => (
                        <div
                           key={p}
                           className={`w-[34%] aspect-[3/4] rounded-md bg-white/95 p-2 flex flex-col gap-1 shadow-md origin-bottom transition-transform duration-500 ${f.rot} ${f.tx} ${f.z}`}
                        >
                           <span className="h-1 w-3/4 rounded-full bg-[var(--color-brand-green)]/30" />
                           <span className="h-1 w-full rounded-full bg-[var(--color-text-secondary)]/20" />
                           <span className="h-1 w-full rounded-full bg-[var(--color-text-secondary)]/20" />
                           <span className="h-1 w-2/3 rounded-full bg-[var(--color-text-secondary)]/20" />
                           <span className="mt-auto font-mono-tech text-[7px] text-[var(--color-text-secondary)]">p.{p + 1}</span>
                        </div>
                     ))}
                  </div>
               </div>
               <button className="w-full flex items-center justify-center gap-2 py-3 bg-[var(--color-surface)] text-[var(--color-brand-green)] text-[14px] font-medium rounded-xl hover:bg-[var(--color-accent-sand)] transition-colors">
                  Download Archive
               </button>
            </div>
         </div>

         {/* Announcements (Bento Block - Wide Bottom) Ticket Style */}
         <div className="col-span-1 md:col-span-12 bg-[var(--color-panel-warm)] shape-ticket p-6 sm:p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row gap-8 md:gap-12 items-center group mt-8 md:mt-6 z-10">
            {/* Notebook Margin Line */}
            <div className="absolute left-8 md:left-12 top-0 bottom-0 w-[1px] bg-[var(--border-medium)] z-0"></div>
            <div className="absolute right-0 bottom-0 opacity-[0.06] font-mono-tech text-[180px] leading-none pointer-events-none text-[var(--color-brand-green)] -mr-6 -mb-12 select-none">03</div>
            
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
                        {/* Unread pulse */}
                        <span className="relative flex h-2 w-2">
                           <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-75"></span>
                           <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-success)]"></span>
                        </span>
                        <span className="bg-[#FFBD2E]/20 text-[#D99A1A] px-3 py-1.5 rounded-md text-[11px] font-semibold tracking-wide uppercase">Placement Drive</span>
                        <span className="text-[16px]">📌</span>
                     </div>
                     <span className="flex items-center gap-1.5 text-[11px] font-mono-tech uppercase tracking-wide text-[var(--color-success)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] animate-pulse"></span>
                        Live · Just now
                     </span>
                  </div>
                  
                  <h4 className="font-sans-body text-[20px] font-medium text-[var(--color-text-primary)] mb-2">TCS Campus Recruitment 2026</h4>
                  <p className="text-[15px] text-[var(--color-text-secondary)] mb-6 leading-relaxed">
                    Eligibility: 2026 Batch CS/IT/EC. Minimum 7.5 CGPA required. Registration closes on 8 July. Prepare well!
                  </p>

                  {/* Extra detail — slides in on hover */}
                  <div className="max-h-0 opacity-0 group-hover:max-h-28 group-hover:opacity-100 group-hover:mb-6 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 ease-out overflow-hidden">
                     <div className="flex flex-wrap gap-2">
                        {['CS', 'IT', 'EC'].map((b) => (
                           <span key={b} className="text-[10px] font-mono-tech tracking-wide bg-[var(--color-brand-green)]/10 text-[var(--color-brand-green)] px-2.5 py-1 rounded-full">{b} ELIGIBLE</span>
                        ))}
                        <span className="text-[10px] font-mono-tech tracking-wide bg-red-500/10 text-red-600 px-2.5 py-1 rounded-full">⏳ 8 DAYS LEFT</span>
                     </div>
                  </div>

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

