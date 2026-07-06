import React from 'react';
import { Link } from 'react-router-dom';

const FooterDashboard = () => {
  return (
    <footer className="w-full bg-[var(--color-green-900)] pt-24 md:pt-32 px-4 md:px-12 flex flex-col items-center overflow-hidden border-t border-[var(--border-soft)] relative">
      
      {/* Background Graphic & Blueprint Line */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-brand-green)]/60 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="absolute inset-0 opacity-[0.02]" style={{
         backgroundImage: `linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)`,
         backgroundSize: '40px 40px'
      }}></div>

      {/* Footer Top Grid */}
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16 mb-24 relative z-10">
        
        <div className="flex flex-col gap-6 max-w-md">
           <h3 className="font-serif-heading text-[34px] sm:text-[48px] md:text-[64px] text-[var(--color-surface)] leading-[0.9] tracking-tight">Join 1800+ <br/><span className="text-[var(--color-accent-sand)] italic">verified students.</span></h3>
           <p className="font-sans-body text-[16px] text-white/70 leading-relaxed max-w-sm">
             The only digital platform built exclusively for Jabalpur Engineering College. Enter your enrollment number to get started.
           </p>
           
           <div className="flex bg-[var(--color-green-950)] rounded-full p-1.5 mt-4 border border-white/10 focus-within:border-white/30 transition-colors max-w-sm shadow-inner">
              <input
                 type="text"
                 aria-label="Enrollment number"
                 placeholder="Enrollment Number (e.g. 0201CS...)"
                 className="flex-1 bg-transparent px-4 py-2 font-sans-body text-[14px] outline-none placeholder:text-white/30 text-white"
              />
              {/* Enrollment CTA (was "Join Waitlist"). Routes to the dashboard for now.
                  TODO(auth): once auth lands, pass the entered enrollment number to
                  the registration flow (/register) instead of going straight to /dashboard. */}
              <Link
                 to="/dashboard"
                 className="flex items-center gap-1.5 px-6 py-2 bg-[var(--color-accent-sand)] text-[var(--color-text-primary)] font-sans-body font-medium text-[14px] rounded-full hover:bg-white transition-colors whitespace-nowrap"
              >
                 Get Started
              </Link>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:gap-16 md:gap-32 pt-4">
           <div className="flex flex-col gap-4">
              <h4 className="text-[12px] font-semibold tracking-[0.15em] uppercase text-[var(--color-accent-sand)] mb-2">Platform</h4>
              <a href="#" className="font-sans-body text-[15px] text-white/80 hover:text-white transition-all">Marketplace</a>
              <a href="#" className="font-sans-body text-[15px] text-white/80 hover:text-white transition-all">Announcements</a>
              <a href="#" className="font-sans-body text-[15px] text-white/80 hover:text-white transition-all">Notes & Resources</a>
           </div>
           <div className="flex flex-col gap-4">
              <h4 className="text-[12px] font-semibold tracking-[0.15em] uppercase text-[var(--color-accent-sand)] mb-2">Legal</h4>
              <a href="#" className="font-sans-body text-[15px] text-white/80 hover:text-white transition-all">Privacy Policy</a>
              <a href="#" className="font-sans-body text-[15px] text-white/80 hover:text-white transition-all">Terms of Service</a>
           </div>
        </div>
      </div>
      
      {/* Emotional closing statement */}
      <div className="w-full max-w-5xl mx-auto text-center mb-20 relative z-10">
         <span className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[var(--color-accent-sand)]/70 mb-6 block">A campus that finally fits in your pocket</span>
         <h2 className="font-serif-heading text-[32px] sm:text-[42px] md:text-[72px] leading-[0.95] text-[var(--color-surface)] tracking-tight">
            The future of campus <br className="hidden md:block" />
            <span className="text-[var(--color-accent-sand)] italic">starts here.</span>
         </h2>
      </div>

      {/* Bottom utility bar — version, credits, blueprint detail */}
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 pt-8 pb-2 border-t border-white/10 relative z-10">
         <div className="flex items-center gap-3 order-2 md:order-1">
            <span className="font-mono-tech text-[11px] text-white/40 tracking-widest">v0.9.0 — PUBLIC BETA</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className="font-mono-tech text-[11px] text-white/40 tracking-widest hidden sm:inline">23.1989°N 79.9515°E</span>
         </div>
         <div className="font-mono-tech text-[11px] text-white/40 tracking-widest order-1 md:order-2 text-center">
            Built by JEC students, for JEC students · © 2026 APNAJEC
         </div>
      </div>

      {/* Monumental Typography Logo */}
      <div className="w-full flex items-end justify-center -mb-[4vw] md:-mb-[6vw] pointer-events-none relative z-10">
         <h1 className="font-serif-heading text-[22vw] leading-[0.75] text-[var(--color-surface)] opacity-10 tracking-tighter">
            APNAJEC
         </h1>
      </div>

    </footer>
  );
};

export default FooterDashboard;






