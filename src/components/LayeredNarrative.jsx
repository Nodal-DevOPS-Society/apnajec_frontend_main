import React from 'react';
import SectionMarker from './brand/SectionMarker';
import CornerMarks from './brand/CornerMarks';

const LayeredNarrative = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center py-24 md:py-32 relative">
      
      {/* Background Engineering Line (Blueprint Margin) — kept in the gutter
          on mobile so it never cuts across the chat mock cards. */}
      <div className="absolute left-2 sm:left-8 md:left-24 top-0 bottom-0 w-[1px] bg-[var(--border-medium)] z-0"></div>

      <div className="relative w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24 px-6 sm:px-12 md:px-24 items-center justify-between">
         
         {/* Left Layer - The Problem (Chaos) */}
         <div className="w-full md:w-5/12 relative z-10 flex flex-col gap-6">
            <SectionMarker index="01" label="The Reality" tone="bronze" figure="FIG.01 / CHAOS" />

            <h2 className="font-serif-heading text-[36px] sm:text-[56px] md:text-[72px] text-[var(--color-text-primary)] leading-[0.9] mb-8">
               Campus shouldn't<br />
               live in <span className="text-[var(--color-muted-bronze)] italic">12</span> <br />
               WhatsApp groups.
            </h2>

            <div className="relative mt-8">
               {/* WhatsApp Mock */}
               <div className="bg-[var(--color-surface)] p-4 rounded-xl border border-[var(--border-medium)] shadow-md transform -rotate-3 relative z-10 w-4/5">
                  <div className="absolute -left-3 top-1/2 w-6 h-[1px] bg-[var(--border-medium)]"></div>
                  <div className="flex justify-between items-center mb-2">
                     <span className="font-semibold text-[14px] text-green-700">IT 3rd Yr Unofficial</span>
                     <span className="text-[11px] text-[var(--color-text-secondary)]">10:42 AM</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">127</div>
                     <p className="text-[13px] font-sans-body text-[var(--color-text-secondary)]">unread messages...</p>
                  </div>
               </div>
               
               {/* Telegram Mock */}
               <div className="bg-[var(--color-surface)] p-4 rounded-xl border border-[var(--border-medium)] shadow-lg transform translate-x-12 -translate-y-4 relative z-20 w-4/5">
                  <div className="flex justify-between items-center mb-2">
                     <span className="font-semibold text-[14px] text-blue-600">JEC Notes Dump</span>
                     <span className="text-[11px] text-[var(--color-text-secondary)]">11:15 AM</span>
                  </div>
                  <p className="text-[13px] text-[var(--color-text-primary)]">"Wait, which group has the mid-sem syllabus?"</p>
               </div>

               {/* Drive Mock */}
               <div className="bg-[var(--color-surface)] p-4 rounded-xl border border-red-200 shadow-xl transform translate-x-4 -translate-y-2 relative z-30 w-4/5 bg-red-50/30">
                  <div className="flex justify-between items-center mb-1">
                     <span className="font-semibold text-[14px] text-red-700">Google Drive</span>
                  </div>
                  <p className="text-[14px] font-serif-heading text-[var(--color-text-primary)] italic font-semibold">Access Denied.</p>
                  <p className="text-[11px] text-[var(--color-text-secondary)] mt-1">Request access to view "Unit_1_Notes_final_V2.pdf"</p>
               </div>
            </div>
         </div>

         {/* Right Layer - The Solution (Clarity) */}
         <div className="group w-full md:w-6/12 bg-[var(--color-surface)] p-7 sm:p-12 md:p-16 border border-[var(--border-medium)] shape-organic-lg shadow-[0_32px_64px_rgba(0,0,0,0.08)] relative z-20 transform md:-translate-x-8">
            <CornerMarks corners={['tl', 'bl', 'br']} />
            <SectionMarker index="02" label="The Solution" figure="FIG.02 / ORDER" className="mb-8" />
            <h2 className="font-serif-heading text-[38px] sm:text-[64px] md:text-[84px] text-[var(--color-text-primary)] leading-[0.9] mb-8">One verified <br/> ecosystem.</h2>
            <p className="font-sans-body text-[18px] text-[var(--color-text-secondary)] leading-relaxed mb-10">
              Only students with a valid Jabalpur Engineering College enrollment number can access APNAJEC. Everything is organized by Branch, Semester, and Subject. Zero spam.
            </p>
            
            <div className="flex items-center gap-4 bg-[var(--color-bg)] p-5 rounded-2xl border border-[var(--border-soft)]">
               <div className="w-12 h-12 bg-[var(--color-brand-green)] rounded-full flex items-center justify-center text-[var(--color-surface)]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
               </div>
               <div className="flex flex-col">
                  <span className="text-[15px] font-medium text-[var(--color-text-primary)]">Student Verified</span>
                  <span className="text-[13px] text-[var(--color-text-secondary)] font-mono">ENR: 0201CSXXXX</span>
               </div>
            </div>
         </div>

      </div>
    </div>
  );
};

export default LayeredNarrative;




