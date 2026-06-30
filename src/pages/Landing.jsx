import React from 'react';
import Navbar from '../components/Navbar';
import LayeredNarrative from '../components/LayeredNarrative';
import PillarsStory from '../components/PillarsStory';
import FooterDashboard from '../components/FooterDashboard';
import SocialStats from '../components/SocialStats';

const Landing = () => {
  return (
    <div className="min-h-screen flex flex-col relative bg-transparent text-[var(--color-text-primary)] font-sans-body overflow-x-hidden">
      <Navbar />
      
      <main className="flex-1 flex flex-col w-full max-w-[1600px] mx-auto overflow-hidden px-4 md:px-12 pt-40 pb-0">
        
        {/* HERO SECTION - The Dramatic Product Reveal */}
        <section className="w-full min-h-[85vh] relative flex flex-col xl:flex-row items-center mb-12 z-10">
          
          {/* Foreground Text Block (Massive Scale) */}
          <div className="w-full xl:w-1/2 relative z-20 pt-16 xl:pt-0 pr-8">
            <h1 className="text-[100px] md:text-[140px] font-serif-heading tracking-tighter leading-[0.8] mb-12 text-[var(--color-text-primary)]">
              Campus.<br />
              <span className="text-[var(--color-brand-green)] italic">Reimagined.</span>
            </h1>
            
            <p className="text-[20px] md:text-[24px] max-w-lg text-[var(--color-text-secondary)] leading-relaxed mb-12 border-l-2 border-[var(--color-brand-green)] pl-6">
              A private ecosystem exclusively for verified JEC students. Buy books, find notes, and stay updated.
            </p>
            
            <div className="flex gap-4 items-center">
               <button className="group relative flex items-center gap-3 bg-[var(--color-brand-green)] text-[var(--color-surface)] px-10 py-4 rounded-full text-[16px] font-medium hover:bg-[var(--color-text-primary)] transition-all overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1">
                 <span>Join the Waitlist</span>
                 <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
               </button>
            </div>
          </div>

          {/* Background CSS Product Mockup (Vibrant & Real) */}
          <div className="w-full xl:w-1/2 relative mt-24 xl:mt-0 h-[500px] md:h-[600px]">
             
             {/* The Dashboard App Window */}
             <div className="absolute right-0 top-0 w-full max-w-2xl aspect-[16/10] bg-[#FAFAFA] rounded-[32px] border border-[var(--border-medium)] shadow-2xl overflow-hidden flex flex-col z-0 transition-transform duration-700 hover:scale-[1.02]">
                
                {/* App Header */}
                <div className="h-14 border-b border-[var(--border-medium)] flex items-center justify-between px-6 bg-[var(--color-surface)]">
                   <div className="flex items-center gap-3">
                     <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                     <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                     <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                   </div>
                   <div className="px-4 py-1.5 bg-[#F0F0F0] rounded-lg text-[11px] font-medium text-[var(--color-text-secondary)] uppercase tracking-widest">apnajec.com / dashboard</div>
                   <div className="w-6 h-6 rounded-full bg-[var(--color-brand-green)] text-[10px] text-white flex items-center justify-center font-serif-heading">A</div>
                </div>

                {/* App Body */}
                <div className="flex-1 flex bg-[#FAFAFA]">
                   {/* Sidebar */}
                   <div className="w-56 border-r border-[var(--border-medium)] p-6 flex flex-col gap-6 bg-[var(--color-surface)]">
                      <div className="text-[12px] font-semibold tracking-widest text-[var(--color-text-secondary)] uppercase mb-2">Platform</div>
                      <div className="flex items-center gap-3 text-[14px] text-[var(--color-text-primary)] font-medium bg-[var(--color-brand-green)]/10 text-[var(--color-brand-green)] p-2 rounded-lg">Marketplace</div>
                      <div className="flex items-center gap-3 text-[14px] text-[var(--color-text-secondary)] font-medium p-2">Announcements</div>
                      <div className="flex items-center gap-3 text-[14px] text-[var(--color-text-secondary)] font-medium p-2">Notes</div>
                   </div>

                   {/* Main Content Area */}
                   <div className="flex-1 p-8 overflow-hidden relative">
                      <div className="text-[24px] font-serif-heading mb-6">Marketplace</div>
                      
                      {/* Marketplace Cards */}
                      <div className="flex gap-4">
                         {/* Card 1 */}
                         <div className="bg-[var(--color-surface)] p-4 rounded-xl border border-[var(--border-soft)] shadow-sm flex-1">
                            <div className="aspect-video bg-[var(--color-muted-bronze)]/20 rounded-lg mb-3 flex items-center justify-center text-[var(--color-muted-bronze)]">
                               <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                            </div>
                            <div className="text-[14px] font-medium text-[var(--color-text-primary)]">Engineering Graphics</div>
                            <div className="text-[12px] text-[var(--color-text-secondary)] mb-2">IT 2nd Year</div>
                            <div className="text-[14px] font-semibold text-[var(--color-success)]">₹350</div>
                         </div>
                         
                         {/* Card 2 */}
                         <div className="bg-[var(--color-surface)] p-4 rounded-xl border border-[var(--border-soft)] shadow-sm flex-1">
                            <div className="aspect-video bg-[var(--color-accent-sand)] rounded-lg mb-3 flex items-center justify-center text-[var(--color-text-primary)]">
                               <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>
                            </div>
                            <div className="text-[14px] font-medium text-[var(--color-text-primary)]">Casio FX-991EX</div>
                            <div className="text-[12px] text-[var(--color-text-secondary)] mb-2">EE 3rd Year</div>
                            <div className="text-[14px] font-semibold text-[var(--color-success)]">₹700</div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>

             {/* Floating Engineering Detail (Blueprint Note) */}
             <div className="absolute -left-12 md:left-4 bottom-24 bg-[var(--color-surface)] border border-[var(--border-medium)] p-5 shape-organic shadow-2xl z-10 flex gap-4 items-center transform -rotate-3">
                <div className="w-14 h-14 rounded-full bg-[var(--color-brand-green)] text-[var(--color-accent-sand)] flex items-center justify-center font-serif-heading text-2xl">A</div>
                <div className="flex flex-col">
                   <span className="text-[15px] font-medium text-[var(--color-text-primary)]">New Note Uploaded</span>
                   <span className="text-[13px] text-[var(--color-text-secondary)] font-serif-heading italic">Data Structures - Unit 1</span>
                </div>
             </div>

          </div>
          
        </section>

        {/* Social Proof (Trust Section) */}
        <section className="w-full relative z-20">
          <SocialStats />
        </section>

        {/* Story Flow: Problem -> Solution */}
        <section className="w-full relative z-20">
          <LayeredNarrative />
        </section>

        {/* Wide Whitespace Rhythm */}
        <div className="h-[120px] md:h-[200px]"></div>

        {/* Story Flow: The Features (Bento Box) */}
        <section className="w-full relative z-20">
          <PillarsStory />
        </section>

      </main>
      
      <FooterDashboard />
    </div>
  );
};

export default Landing;





