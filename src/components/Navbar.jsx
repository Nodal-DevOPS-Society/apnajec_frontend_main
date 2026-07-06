import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu when the viewport grows to desktop.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)');
    const onChange = () => mql.matches && setMenuOpen(false);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return (
    <div
      className={`fixed left-0 w-full z-50 flex flex-col items-center px-4 pointer-events-none transition-all duration-300 ${
        scrolled ? 'top-3' : 'top-6'
      }`}
    >
      <nav
        className={`pointer-events-auto w-full max-w-[calc(100vw-2rem)] md:w-auto bg-white/70 backdrop-blur-2xl border border-[var(--border-medium)] rounded-full px-2 flex items-center justify-between md:justify-start gap-4 md:gap-12 transition-all duration-300 hover:shadow-[0_16px_56px_rgba(0,0,0,0.12)] ${
          scrolled
            ? 'py-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.10)]'
            : 'py-2 shadow-[0_12px_40px_rgba(0,0,0,0.08)]'
        }`}
      >

        {/* Logo */}
        <div className="flex items-center gap-3 pl-4">
          <div
            className={`rounded-full bg-[var(--color-brand-green)] flex items-center justify-center shadow-sm transition-all duration-300 ${
              scrolled ? 'w-7 h-7' : 'w-8 h-8'
            }`}
          >
            <img
              src="/logo-mark.png"
              alt="APNAJEC logo"
              className="w-full h-full object-contain p-1"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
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
          <Link to="/dashboard" className="group relative flex items-center gap-2 bg-[var(--color-text-primary)] text-[var(--color-surface)] px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-[13px] sm:text-[14px] font-sans-body font-medium hover:bg-[var(--color-brand-green)] transition-all overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5">
            <span>Dashboard</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>

          {/* Hamburger — mobile only */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(o => !o)}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full text-[var(--color-text-primary)] hover:bg-black/5 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
              ) : (
                <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
              )}
            </svg>
          </button>
        </div>
        
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden pointer-events-auto w-full max-w-[calc(100vw-2rem)] mt-2 bg-white/90 backdrop-blur-2xl border border-[var(--border-medium)] rounded-3xl shadow-[0_16px_56px_rgba(0,0,0,0.12)] p-3 flex flex-col animate-[fade-up_0.25s_ease] origin-top">
          <a href="#marketplace" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-2xl text-[15px] font-sans-body font-medium text-[var(--color-text-primary)] hover:bg-black/5 transition-colors">Marketplace</a>
          <a href="#announcements" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-2xl text-[15px] font-sans-body font-medium text-[var(--color-text-primary)] hover:bg-black/5 transition-colors">Announcements</a>
          <a href="#notes" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-2xl text-[15px] font-sans-body font-medium text-[var(--color-text-primary)] hover:bg-black/5 transition-colors">Notes</a>
          <div className="h-px bg-[var(--border-soft)] my-1.5 mx-4" />
          <a href="/login" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-2xl text-[15px] font-sans-body font-medium text-[var(--color-text-secondary)] hover:bg-black/5 transition-colors">Log in</a>
        </div>
      )}
    </div>
  );
};

export default Navbar;





