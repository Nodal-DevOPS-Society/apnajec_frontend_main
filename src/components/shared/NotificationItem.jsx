import React from 'react';
import Icon from '../ui/Icon';

/**
 * NotificationItem — a single line on the notice-board slide-over. Unread
 * items carry a green dot and a slightly warmer background.
 */
const NotificationItem = ({ item }) => {
  return (
    <div
      className={`flex items-start gap-3 p-3 rounded-2xl transition-colors ${
        item.unread ? 'bg-[var(--color-brand-green)]/[0.05]' : 'hover:bg-[var(--color-bg)]'
      }`}
    >
      <span className="w-9 h-9 shrink-0 rounded-xl grid place-items-center bg-[var(--color-bg)] text-[var(--color-brand-green)] border border-[var(--border-soft)]">
        <Icon name={item.icon} size={17} />
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-[14px] text-[var(--color-text-primary)] leading-snug">{item.title}</p>
        <span className="text-[11px] text-[var(--color-text-secondary)] font-mono-tech tracking-wide">
          {item.meta}
        </span>
      </div>
      {item.unread && <span className="mt-1.5 w-2 h-2 shrink-0 rounded-full bg-[var(--color-brand-green)]" />}
    </div>
  );
};

export default NotificationItem;
