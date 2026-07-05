import React from 'react';

/**
 * FilterChips — a horizontally-scrolling rail of pill filters. Filters never
 * occupy permanent vertical space; extra options live in a bottom sheet.
 *
 *   items    — array of string labels
 *   value    — currently selected label
 *   onChange — (label) => void
 */
const FilterChips = ({ items, value, onChange, className = '' }) => {
  return (
    <div className={`flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 py-1 ${className}`}>
      {items.map((item) => {
        const active = item === value;
        return (
          <button
            key={item}
            onClick={() => onChange(item)}
            aria-pressed={active}
            className={`shrink-0 min-h-[40px] px-4 rounded-full text-[13px] font-medium whitespace-nowrap
              transition-all duration-200 border
              ${
                active
                  ? 'bg-[var(--color-brand-green)] text-white border-[var(--color-brand-green)] shadow-sm'
                  : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border-[var(--border-medium)] hover:border-[var(--color-brand-green)] hover:text-[var(--color-text-primary)]'
              }`}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
};

export default FilterChips;
