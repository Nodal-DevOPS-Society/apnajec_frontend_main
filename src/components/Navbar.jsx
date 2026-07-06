import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed left-0 w-full z-50 flex justify-center px-4 pointer-events-none transition-all duration-300 ${
        scrolled ? 'top-3' : 'top-6'
      }`}
    >
      <nav
        className={`pointer-events-auto bg-white/70 backdrop-blur-2xl border border-[var(--border-medium)] rounded-full px-2 flex items-center gap-12 transition-all duration-300 hover:shadow-[0_16px_56px_rgba(0,0,0,0.12)] ${
          scrolled
            ? 'py-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.10)]'
            : 'py-2 shadow-[0_12px_40px_rgba(0,0,0,0.08)]'
        }`}
      >

        {/* Logo */}
        <div className="flex items-center gap-3 pl-4">
          <div
            className={`rounded-full bg-[var(--color-brand-green)] flex items-center justify-center text-[var(--color-surface)] font-serif-heading font-semibold leading-none shadow-sm transition-all duration-300 ${
              scrolled ? 'w-7 h-7 text-lg' : 'w-8 h-8 text-xl'
            }`}
          >
            A
          </div>
          <span
            className={`font-serif-heading font-semibold text-[var(--color-text-primary)] tracking-tight pt-1 transition-all duration-300 ${
              scrolled ? 'text-xl' : 'text-2xl'
            }`}
          >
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
          {/* TODO(auth): gate this behind login — show "Log in" when signed out
              and route authenticated users to the dashboard. Left as-is for now. */}
          <a href="/login" className="hidden sm:block text-[14px] font-sans-body font-medium text-[var(--color-text-primary)] hover:text-[var(--color-text-secondary)] transition-colors px-4">Log in</a>
          {/* Dashboard entry point (was "Join Waitlist"). */}
          <Link to="/dashboard" className="group relative flex items-center gap-2 bg-[var(--color-text-primary)] text-[var(--color-surface)] px-6 py-2.5 rounded-full text-[14px] font-sans-body font-medium hover:bg-[var(--color-brand-green)] transition-all overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5">
            <span>Dashboard</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
        
      </nav>
    </div>
  );
};

export default Navbar;





