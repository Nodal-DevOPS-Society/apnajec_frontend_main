import React from 'react';
import Icon from './Icon';
import { useBodyScrollLock, useEscapeKey } from '../../hooks/useUI';

/**
 * BottomSheet — the primary mobile overlay pattern. Slides up from the
 * bottom on phones and centres as a floating panel on desktop. Used for
 * filters, sort options, the FAB action menu, notification details, etc.
 *
 *   open      — controls visibility
 *   onClose   — called on backdrop click / Escape / handle drag-down
 *   title     — optional header label
 *   children  — sheet content
 */
const BottomSheet = ({ open, onClose, title, children, maxWidth = 'max-w-lg' }) => {
  useBodyScrollLock(open);
  useEscapeKey(open, onClose);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center sm:justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/35 backdrop-blur-[2px] animate-overlay-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title || 'Sheet'}
        className={`relative w-full ${maxWidth} bg-[var(--color-surface)] border border-[var(--border-medium)]
          rounded-t-[28px] sm:rounded-[24px] shadow-[var(--shadow-3)]
          max-h-[85vh] flex flex-col animate-sheet-up sm:animate-pop-in
          pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-0`}
      >
        {/* Drag handle (mobile affordance) */}
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <span className="h-1.5 w-11 rounded-full bg-[var(--border-medium)]" />
        </div>

        {/* Header */}
        {(title || onClose) && (
          <div className="flex items-center justify-between px-5 pt-3 sm:pt-5 pb-3">
            <h2 className="font-serif-heading text-[22px] text-[var(--color-text-primary)]">
              {title}
            </h2>
            <button
              onClick={onClose}
              aria-label="Close"
              className="w-9 h-9 -mr-1 rounded-full grid place-items-center text-[var(--color-text-secondary)]
                hover:bg-[var(--color-bg)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              <Icon name="close" size={18} />
            </button>
          </div>
        )}

        {/* Scrollable body */}
        <div className="px-5 pb-5 overflow-y-auto no-scrollbar">{children}</div>
      </div>
    </div>
  );
};

export default BottomSheet;
