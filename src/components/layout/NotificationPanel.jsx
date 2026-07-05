import React from 'react';
import Icon from '../ui/Icon';
import NotificationItem from '../shared/NotificationItem';
import { useBodyScrollLock, useEscapeKey } from '../../hooks/useUI';
import { NOTIFICATIONS } from '../../config/campus';

/**
 * NotificationPanel — a slide-over notice board rather than a cramped
 * dropdown. On desktop it docks to the right edge; on mobile it becomes a
 * full-height sheet. Everything is chronological, unread items pinned up top.
 */
const NotificationPanel = ({ open, onClose }) => {
  useBodyScrollLock(open);
  useEscapeKey(open, onClose);

  if (!open) return null;

  const unread = NOTIFICATIONS.filter((n) => n.unread);
  const earlier = NOTIFICATIONS.filter((n) => !n.unread);

  return (
    <div className="fixed inset-0 z-[75]">
      <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px] animate-overlay-in" onClick={onClose} />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Notifications"
        className="absolute right-0 top-0 h-full w-full sm:max-w-sm campus-blueprint border-l border-[var(--border-medium)]
          shadow-[var(--shadow-3)] flex flex-col animate-slide-over"
      >
        {/* Header — like a pinned notice board banner */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-medium)] bg-[var(--color-surface)]/70">
          <div className="flex items-center gap-2">
            <Icon name="pin" size={18} className="text-[var(--color-muted-bronze)]" />
            <h2 className="font-serif-heading text-[22px] text-[var(--color-text-primary)]">Notice Board</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close notifications"
            className="w-9 h-9 rounded-full grid place-items-center text-[var(--color-text-secondary)]
              hover:bg-[var(--color-bg)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-4
          pb-[max(1rem,env(safe-area-inset-bottom))]">
          {unread.length > 0 && (
            <div>
              <div className="flex items-center gap-2 px-1 mb-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">
                  New
                </span>
                <span className="text-[10px] font-medium text-white bg-[var(--color-brand-green)] rounded-full px-1.5">
                  {unread.length}
                </span>
              </div>
              <div className="space-y-1">
                {unread.map((n) => (
                  <NotificationItem key={n.id} item={n} />
                ))}
              </div>
            </div>
          )}

          <div>
            <span className="block px-1 mb-2 font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">
              Earlier
            </span>
            <div className="space-y-1">
              {earlier.map((n) => (
                <NotificationItem key={n.id} item={n} />
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default NotificationPanel;
