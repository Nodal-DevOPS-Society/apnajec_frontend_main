import React from 'react';
import Icon from './Icon';

/**
 * SearchBar — the front door to the platform. On desktop it hints at the
 * ⌘/Ctrl+K command palette; on mobile a tap opens the same palette. It is
 * intentionally presentational: tapping anywhere triggers `onOpen`.
 */
const SearchBar = ({ onOpen, placeholder = 'Search notes, marketplace, notices…', className = '' }) => {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group w-full flex items-center gap-3 min-h-[48px] px-4 rounded-full
        bg-[var(--color-surface)] border border-[var(--border-medium)] text-left
        hover:border-[var(--color-brand-green)] transition-all duration-200 shadow-[var(--shadow-1)] ${className}`}
    >
      <Icon
        name="search"
        size={18}
        className="text-[var(--color-text-secondary)] group-hover:text-[var(--color-brand-green)] transition-colors shrink-0"
      />
      <span className="flex-1 truncate text-[14px] text-[var(--color-text-secondary)]">{placeholder}</span>
      <kbd className="hidden md:inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-wide
        text-[var(--color-text-secondary)] bg-[var(--color-bg)] border border-[var(--border-soft)]
        rounded-md px-1.5 py-0.5">
        Ctrl K
      </kbd>
    </button>
  );
};

export default SearchBar;
