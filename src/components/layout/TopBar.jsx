import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import SearchBar from '../ui/SearchBar';
import { STUDENT, NOTIFICATIONS } from '../../config/campus';

/**
 * TopBar — a floating navigation card that stays out of the way. Holds the
 * global search (which opens the command palette), the notice-board bell, and
 * the student's ID chip. On mobile it becomes a slim row: a compact search
 * pill plus bell, since primary navigation lives in the bottom bar.
 */
const TopBar = ({ onSearch, onNotifications }) => {
  const unread = NOTIFICATIONS.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-30 px-4 lg:px-8 pt-4 pb-3 lg:pt-5">
      <div className="flex items-center gap-3">
        {/* Search — grows to fill available space */}
        <div className="flex-1 max-w-2xl">
          <SearchBar onOpen={onSearch} />
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* Notifications */}
          <button
            onClick={onNotifications}
            aria-label="Open notice board"
            className="relative w-12 h-12 rounded-full grid place-items-center bg-[var(--color-surface)]
              border border-[var(--border-medium)] shadow-[var(--shadow-1)] text-[var(--color-text-primary)]
              hover:border-[var(--color-brand-green)] hover:text-[var(--color-brand-green)] transition-all"
          >
            <Icon name="bell" size={20} />
            {unread > 0 && (
              <span className="absolute top-2.5 right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[var(--color-muted-bronze)]
                text-white text-[10px] font-medium grid place-items-center leading-none">
                {unread}
              </span>
            )}
          </button>

          {/* Student ID chip */}
          <Link
            to="/profile"
            aria-label="Your profile"
            className="flex items-center gap-2.5 h-12 pl-1.5 pr-3 rounded-full bg-[var(--color-surface)]
              border border-[var(--border-medium)] shadow-[var(--shadow-1)] hover:border-[var(--color-brand-green)]
              transition-all"
          >
            <span className="w-9 h-9 rounded-full bg-[var(--color-brand-green)] text-white grid place-items-center
              font-serif-heading text-[15px]">
              {STUDENT.initials}
            </span>
            <span className="hidden sm:flex flex-col leading-tight min-w-0">
              <span className="text-[13px] font-medium text-[var(--color-text-primary)] truncate">
                {STUDENT.firstName}
              </span>
              <span className="font-mono-tech text-[9px] uppercase tracking-wide text-[var(--color-text-secondary)]">
                {STUDENT.branchShort} · Sem {STUDENT.semester}
              </span>
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
