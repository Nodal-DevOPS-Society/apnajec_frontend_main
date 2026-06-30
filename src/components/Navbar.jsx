import React from 'react';

const Navbar = () => {
  return (
    <div className="fixed top-6 left-0 w-full z-50 flex justify-center px-4 pointer-events-none">
      <nav className="pointer-events-auto bg-white/70 backdrop-blur-2xl border border-[var(--border-medium)] shadow-[0_12px_40px_rgba(0,0,0,0.08)] rounded-full px-2 py-2 flex items-center gap-12 transition-all hover:shadow-[0_16px_56px_rgba(0,0,0,0.12)]">
        
        {/* Logo */}
        <div className="flex items-center gap-3 pl-4">
          <div className="w-8 h-8 rounded-full bg-[var(--color-brand-green)] flex items-center justify-center text-[var(--color-surface)] font-serif-heading font-semibold text-xl leading-none shadow-sm">
            A
          </div>
          <span className="font-serif-heading font-semibold text-2xl text-[var(--color-text-primary)] tracking-tight pt-1">
            APNAJEC
          </span>
        </div>
        
        {/* Links */}
        <div className="hidden md:flex gap-8 items-center">
          <a href="#marketplace" className="text-[14px] font-sans-body font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">Marketplace</a>
          <a href="#announcements" className="text-[14px] font-sans-body font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">Announcements</a>
          <a href="#notes" className="text-[14px] font-sans-body font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">Notes</a>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-2">
          <a href="/login" className="hidden sm:block text-[14px] font-sans-body font-medium text-[var(--color-text-primary)] hover:text-[var(--color-text-secondary)] transition-colors px-4">Log in</a>
          <button className="group relative flex items-center gap-2 bg-[var(--color-text-primary)] text-[var(--color-surface)] px-6 py-2.5 rounded-full text-[14px] font-sans-body font-medium hover:bg-[var(--color-brand-green)] transition-all overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5">
            <span>Join Waitlist</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>
        
      </nav>
    </div>
  );
};

export default Navbar;





