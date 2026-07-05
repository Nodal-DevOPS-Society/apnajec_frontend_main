import React from 'react';
import { NavLink } from 'react-router-dom';
import Icon from '../ui/Icon';
import { NAV_ITEMS } from '../../config/campus';

/**
 * BottomNav — the mobile primary navigation. Always visible, five campus
 * destinations, each a large thumb target with an icon, a short label, and an
 * animated pill that glides in behind the active item. Independent from the
 * desktop sidebar by design — this is not a collapsed sidebar.
 */
const BottomNav = () => {
  return (
    <nav
      aria-label="Primary"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-[60] campus-glass border-t border-[var(--border-medium)]
        px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_28px_rgba(0,0,0,0.06)]"
    >
      <ul className="flex items-stretch justify-around">
        {NAV_ITEMS.map((item) => (
          <li key={item.id} className="flex-1">
            <NavLink
              to={item.to}
              end={item.to === '/dashboard'}
              className="group relative flex flex-col items-center gap-0.5 min-h-[52px] pt-2 pb-1 rounded-2xl"
            >
              {({ isActive }) => (
                <>
                  {/* Gliding active pill */}
                  {isActive && (
                    <span className="absolute inset-x-2 top-1 bottom-0 rounded-2xl bg-[var(--color-brand-green)]/[0.10] animate-pop-in" />
                  )}
                  <span
                    className={`relative transition-colors duration-200 ${
                      isActive ? 'text-[var(--color-brand-green)]' : 'text-[var(--color-text-secondary)]'
                    }`}
                  >
                    <Icon name={item.icon} size={22} strokeWidth={isActive ? 1.9 : 1.6} />
                  </span>
                  <span
                    className={`relative text-[10px] font-medium tracking-tight transition-colors duration-200 ${
                      isActive ? 'text-[var(--color-brand-green)]' : 'text-[var(--color-text-secondary)]'
                    }`}
                  >
                    {item.short}
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default BottomNav;
