import React, { useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import LayeredNarrative from '../components/LayeredNarrative';
import PillarsStory from '../components/PillarsStory';
import FooterDashboard from '../components/FooterDashboard';
import SocialStats from '../components/SocialStats';
import TrustSection from '../components/TrustSection';
import OnboardingTimeline from '../components/OnboardingTimeline';
import Testimonials from '../components/Testimonials';
import Roadmap from '../components/Roadmap';
import ScrollProgress from '../components/brand/ScrollProgress';
import { Link } from 'react-router-dom';

const Landing = () => {
  const dashRef = useRef(null);
  const noteRef = useRef(null);
  const toastRef = useRef(null);

  // Layered hero parallax — each element drifts with the pointer (and slow
  // scroll) at a different depth, creating a sense of dimensionality.
  // Uses the CSS `translate` property so it composes with existing
  // transform-based hover/float animations. Honours reduced-motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Pointer parallax is meaningless on touch/small screens — skip the
    // listeners entirely below the desktop breakpoint to save work.
    if (!window.matchMedia('(min-width: 1024px)').matches) return;

    const layers = [
      { ref: dashRef, depth: 6 },
      { ref: noteRef, depth: 16 },
      { ref: toastRef, depth: 22 },
    ];
    let mx = 0;
    let my = 0;
    let scroll = 0;
    let raf = 0;

    const apply = () => {
      raf = 0;
      for (const { ref, depth } of layers) {
        const el = ref.current;
        if (el) el.style.translate = `${mx * depth}px ${my * depth + scroll * 0.03}px`;
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onMove = (e) => {
      mx = -(e.clientX / window.innerWidth - 0.5);
      my = -(e.clientY / window.innerHeight - 0.5);
      schedule();
    };
    const onScroll = () => {
      scroll = Math.min(window.scrollY, 600);
      schedule();
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative bg-transparent text-[var(--color-text-primary)] font-sans-body overflow-x-hidden">
      <Navbar />
      <ScrollProgress />
      
      <main className="flex-1 flex flex-col w-full max-w-[1600px] mx-auto overflow-hidden px-4 md:px-12 pt-28 sm:pt-40 pb-0">
        
        {/* HERO SECTION - The Dramatic Product Reveal */}
        <section className="w-full min-h-[85vh] relative flex flex-col xl:flex-row items-center mb-12 z-10">
          
          {/* Foreground Text Block (Massive Scale) */}
          <div className="w-full xl:w-1/2 relative z-20 pt-8 sm:pt-16 xl:pt-0 pr-0 sm:pr-8">
            <h1 className="text-[52px] sm:text-[80px] md:text-[110px] xl:text-[140px] font-serif-heading tracking-tighter leading-[0.85] sm:leading-[0.8] mb-8 sm:mb-12 text-[var(--color-text-primary)]">
              Campus.<br />
              <span className="text-[var(--color-brand-green)] italic">Reimagined.</span>
            </h1>
            
            <p className="text-[17px] sm:text-[20px] md:text-[24px] max-w-lg text-[var(--color-text-secondary)] leading-relaxed mb-8 sm:mb-12 border-l-2 border-[var(--color-brand-green)] pl-4 sm:pl-6">
              Built exclusively for verified JEC students. Books, notes, and campus updates — one private place.
            </p>
            
            <div className="flex gap-4 items-center">
               {/* Primary hero CTA — routes to the dashboard (was the waitlist button).
                   TODO(auth): once auth lands, redirect unauthenticated users to /login first. */}
               <Link
                 to="/dashboard"
                 className="group relative flex items-center gap-3 bg-[var(--color-brand-green)] text-[var(--color-surface)] px-10 py-4 rounded-full text-[16px] font-medium hover:bg-[var(--color-text-primary)] transition-all overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1"
               >
                 <span>Go to Dashboard</span>
                 <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
               </Link>
            </div>

            {/* Engineering identity line — blueprint coordinates ground the page to campus */}
            <div className="mt-14 flex items-center gap-4 text-[var(--color-text-secondary)]">
               <span className="h-[1px] w-10 bg-[var(--border-medium)]" />
               <span className="font-mono-tech text-[11px] tracking-[0.15em] uppercase">
                 Jabalpur Engineering College
               </span>
               <span className="hidden sm:inline font-mono-tech text-[11px] tracking-[0.15em] text-[var(--color-muted-bronze)]">
                 EST.1947 · 23.1910°N 79.9870°E
               </span>
            </div>
          </div>

          {/* Background CSS Product Mockup (Vibrant & Real) */}
          <div className="w-full xl:w-1/2 relative mt-16 sm:mt-24 xl:mt-0 h-[470px] sm:h-[500px] md:h-[600px]">
             
             {/* The Dashboard App Window — taller, non-locked ratio on phones so
                 the marketplace cards aren't clipped by the window edge. */}
             <div ref={dashRef} className="parallax-layer absolute right-0 top-0 w-full max-w-2xl h-[300px] aspect-auto sm:h-auto sm:aspect-[16/10] bg-[#FAFAFA] rounded-[32px] border border-[var(--border-medium)] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.25)] overflow-hidden flex flex-col z-0 transition-transform duration-700 hover:scale-[1.02]">
                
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
                   {/* Sidebar — hidden on phones so the marketplace preview has room */}
                   <div className="hidden sm:flex w-56 border-r border-[var(--border-medium)] p-6 flex-col gap-6 bg-[var(--color-surface)]">
                      <div className="text-[12px] font-semibold tracking-widest text-[var(--color-text-secondary)] uppercase mb-2">Platform</div>
                      <div className="flex items-center gap-3 text-[14px] text-[var(--color-text-primary)] font-medium bg-[var(--color-brand-green)]/10 text-[var(--color-brand-green)] p-2 rounded-lg">Marketplace</div>
                      <div className="flex items-center gap-3 text-[14px] text-[var(--color-text-secondary)] font-medium p-2">Announcements</div>
                      <div className="flex items-center gap-3 text-[14px] text-[var(--color-text-secondary)] font-medium p-2">Notes</div>
                   </div>

                   {/* Main Content Area */}
                   <div className="flex-1 p-4 sm:p-8 overflow-hidden relative">
                      <div className="text-[18px] sm:text-[24px] font-serif-heading mb-4 sm:mb-6">Marketplace</div>
                      
                      {/* Marketplace Cards */}
                      <div className="flex gap-3 sm:gap-4">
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

             {/* Floating Engineering Detail (Blueprint Note) — gently floats */}
             <div ref={noteRef} className="parallax-layer absolute left-2 md:left-4 bottom-4 sm:bottom-24 z-10 animate-float-soft max-w-[85%] sm:max-w-none">
                <div className="bg-[var(--color-surface)] border border-[var(--border-medium)] p-4 sm:p-5 shape-organic shadow-2xl flex gap-3 sm:gap-4 items-center transform -rotate-3">
                   <div className="w-14 h-14 rounded-full bg-[var(--color-brand-green)] text-[var(--color-accent-sand)] flex items-center justify-center font-serif-heading text-2xl">A</div>
                   <div className="flex flex-col">
                      <span className="text-[15px] font-medium text-[var(--color-text-primary)]">New Note Uploaded</span>
                      <span className="text-[13px] text-[var(--color-text-secondary)] font-serif-heading italic">Data Structures - Unit 1</span>
                   </div>
                </div>
             </div>

             {/* Ambient announcement toast — drifts in/out on a slow loop */}
             <div ref={toastRef} className="parallax-layer hidden md:flex absolute left-0 top-8 z-20 items-center gap-3 bg-[var(--color-surface)] border border-[var(--border-soft)] rounded-2xl shadow-xl px-4 py-3 opacity-0 animate-[drift-in_9s_ease-in-out_infinite]">
                <span className="w-9 h-9 rounded-xl bg-[#FFBD2E]/20 flex items-center justify-center text-[16px]">📣</span>
                <div className="flex flex-col leading-tight">
                   <span className="text-[13px] font-medium text-[var(--color-text-primary)]">New Announcement</span>
                   <span className="font-mono-tech text-[10px] text-[var(--color-text-secondary)] uppercase tracking-wide">Placement Drive · T&amp;P</span>
                </div>
             </div>

             {/* Blueprint dimension annotation on the dashboard's right edge */}
             <div className="hidden xl:flex absolute -right-10 top-0 bottom-[20%] flex-col items-center pointer-events-none">
                <div className="dim-line-v flex-1" />
                <span className="font-mono-tech text-[10px] tracking-widest text-[var(--color-text-secondary)] mt-3 -rotate-90 origin-center whitespace-nowrap">16 : 10</span>
             </div>

             {/* Live-preview figure tag */}
             <div className="absolute right-2 -top-9 flex items-center gap-2 pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] animate-pulse" />
                <span className="font-mono-tech text-[10px] tracking-widest uppercase text-[var(--color-text-secondary)]">FIG.00 / Live Preview</span>
             </div>

          </div>
          
        </section>

        {/* Social Proof (Trust Section) */}
        <section className="w-full relative z-20">
          <SocialStats />
        </section>

        {/* Story Flow: Problem -> Solution */}
        <section id="sec-reality" className="w-full relative z-20 scroll-mt-32">
          <LayeredNarrative />
        </section>

        {/* Whitespace Rhythm (tightened — adjacent sections already carry vertical padding) */}
        <div className="h-[40px] md:h-[72px]"></div>

        {/* Story Flow: The Features (Bento Box) */}
        <section id="sec-platform" className="w-full relative z-20 scroll-mt-32">
          <PillarsStory />
        </section>

        {/* Trust — why the platform is safe */}
        <section id="sec-trust" className="w-full relative z-20 scroll-mt-32">
          <TrustSection />
        </section>

        {/* Onboarding journey */}
        <section id="sec-onboarding" className="w-full relative z-20 scroll-mt-32">
          <OnboardingTimeline />
        </section>

        {/* Student testimonials */}
        <section id="sec-voices" className="w-full relative z-20 scroll-mt-32">
          <Testimonials />
        </section>

        {/* Future roadmap */}
        <section id="sec-roadmap" className="w-full relative z-20 scroll-mt-32">
          <Roadmap />
        </section>

      </main>
      
      <FooterDashboard />
    </div>
  );
};

export default Landing;





