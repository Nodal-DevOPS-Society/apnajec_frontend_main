import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

/**
 * EmptyState — never a dead end. Pairs a soft engineering illustration with
 * a guiding line and a single call to action.
 */
const EmptyState = ({ icon = 'book', title, hint, actionLabel, to, onAction }) => {
  return (
    <div className="flex flex-col items-center text-center py-12 px-6">
      {/* Blueprint medallion */}
      <div className="relative w-20 h-20 mb-5 flex items-center justify-center rounded-full campus-blueprint border border-[var(--border-medium)]">
        <span className="blueprint-cross absolute inset-3 rounded-full opacity-60" />
        <Icon name={icon} size={30} className="text-[var(--color-brand-green)] relative block" />
      </div>

      <h3 className="font-serif-heading text-[22px] text-[var(--color-text-primary)] mb-1">{title}</h3>
      {hint && <p className="text-[14px] text-[var(--color-text-secondary)] max-w-xs mb-5">{hint}</p>}

      {actionLabel &&
        (to ? (
          <Link
            to={to}
            className="inline-flex items-center gap-2 bg-[var(--color-brand-green)] text-white px-5 py-2.5
              rounded-full text-[14px] font-medium hover:bg-[var(--color-text-primary)] transition-colors"
          >
            <Icon name="plus" size={16} />
            {actionLabel}
          </Link>
        ) : (
          <button
            onClick={onAction}
            className="inline-flex items-center gap-2 bg-[var(--color-brand-green)] text-white px-5 py-2.5
              rounded-full text-[14px] font-medium hover:bg-[var(--color-text-primary)] transition-colors"
          >
            <Icon name="plus" size={16} />
            {actionLabel}
          </button>
        ))}
    </div>
  );
};

export default EmptyState;
