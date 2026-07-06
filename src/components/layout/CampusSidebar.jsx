import React, { useLayoutEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Icon from '../ui/Icon';
import { NAV_ITEMS, NAV_SECONDARY } from '../../config/campus';

/**
 * CampusSidebar — the desktop navigation, designed as a floating architectural
 * card rather than a full-height edge dock. Each destination is a small
 * "ticket": an icon, the campus location name, and a quick stat. An
 * Arc-browser-style indicator glides between items as the route changes.
 *
 * Collapsed by default to a slim rail (logo + icons); expands smoothly on
 * hover to reveal labels and stats. It never collapses to bare icons on
 * mobile — mobile uses BottomNav instead.
 */
const ALL = [...NAV_ITEMS, ...NAV_SECONDARY];

const CampusSidebar = () => {
  const location = useLocation();
  const [expanded, setExpanded] = useState(false);
  const listRef = useRef(null);
  const itemRefs = useRef({});
  const [indicator, setIndicator] = useState({ top: 0, height: 0, show: false });

  // Which nav item owns the current route.
  const activeId =
    ALL.find((n) => location.pathname === n.to)?.id ||
    ALL.find((n) => n.to !== '/dashboard' && location.pathname.startsWith(n.to))?.id ||
    'home';

  // Glide the indicator to the active item whenever the route or size changes.
  useLayoutEffect(() => {
    const el = itemRefs.current[activeId];
    const container = listRef.current;
    if (!el || !container) return;
    const top = el.offsetTop;
    const height = el.offsetHeight;
    setIndicator({ top, height, show: true });
  }, [activeId, expanded]);

  return (
    <aside
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className={`hidden lg:flex fixed left-4 top-4 bottom-4 z-40 flex-col
        campus-blueprint rounded-[var(--radius-lg)] border border-[var(--border-medium)]
        shadow-[var(--shadow-2)] transition-[width] duration-300 ease-[var(--ease-premium)]
        ${expanded ? 'w-64' : 'w-[76px]'}`}
    >
      {/* Brand mark */}
      <div className="flex items-center gap-3 px-4 h-16 shrink-0 overflow-hidden">
        <div className="w-10 h-10 shrink-0 rounded-xl bg-[var(--color-brand-green)] grid place-items-center">
          <img
            src="/logo-mark.png"
            alt="APNAJEC logo"
            className="w-full h-full object-contain p-1.5"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
        </div>
        <div
          className={`min-w-0 transition-all duration-300 ${
            expanded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 pointer-events-none'
          }`}
        >
          <span className="block font-serif-heading text-[18px] leading-none text-[var(--color-text-primary)]">
            APNAJEC
          </span>
          <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
            Digital Campus
          </span>
        </div>
      </div>

      {/* Primary destinations */}
      <nav ref={listRef} aria-label="Campus" className="relative flex-1 px-3 mt-2 overflow-hidden">
        {/* Gliding active indicator (Arc style) */}
        <span
          aria-hidden="true"
          className="nav-indicator absolute left-3 right-3 rounded-2xl bg-[var(--color-brand-green)]/[0.10]
            border border-[var(--color-brand-green)]/15"
          style={{ top: indicator.top, height: indicator.height, opacity: indicator.show ? 1 : 0 }}
        />

        <ul className="relative flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} ref={(el) => (itemRefs.current[item.id] = el)}>
              <TicketLink item={item} expanded={expanded} />
            </li>
          ))}
        </ul>
      </nav>

      {/* Secondary / settings */}
      <div className="px-3 pb-4 pt-2 border-t border-[var(--border-soft)]">
        <ul className="flex flex-col gap-1.5">
          {NAV_SECONDARY.map((item) => (
            <li key={item.id} ref={(el) => (itemRefs.current[item.id] = el)}>
              <TicketLink item={item} expanded={expanded} />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

/** A single "ticket" navigation row. */
const TicketLink = ({ item, expanded }) => (
  <NavLink
    to={item.to}
    end={item.to === '/dashboard'}
    title={item.label}
    className="group relative z-10 flex items-center gap-3 h-12 px-3 rounded-2xl"
  >
    {({ isActive }) => (
      <>
        <span
          className={`shrink-0 transition-colors duration-200 ${
            isActive
              ? 'text-[var(--color-brand-green)]'
              : 'text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)]'
          }`}
        >
          <Icon name={item.icon} size={21} strokeWidth={isActive ? 1.9 : 1.6} />
        </span>

        <div
          className={`flex-1 min-w-0 flex items-center justify-between transition-all duration-300 ${
            expanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <span
            className={`text-[14px] font-medium truncate ${
              isActive ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'
            }`}
          >
            {item.label}
          </span>
          {item.stat && (
            <span className="font-mono-tech text-[9px] uppercase tracking-wide text-[var(--color-text-secondary)]
              whitespace-nowrap ml-2">
              {item.stat}
            </span>
          )}
        </div>
      </>
    )}
  </NavLink>
);

export default CampusSidebar;
