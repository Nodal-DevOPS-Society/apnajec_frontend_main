import React from 'react';
import Icon from '../ui/Icon';

/**
 * EventCard — a calendar-leaf silhouette. A tear-off date block on the left,
 * event details on the right. Reads like a pinned campus calendar card.
 */
const EventCard = ({ item }) => {
  return (
    <div
      className="group flex items-center gap-3.5 bg-[var(--color-surface)] border border-[var(--border-medium)]
        rounded-[var(--radius-card)] p-3 shadow-[var(--shadow-1)] hover:shadow-[var(--shadow-2)]
        hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Date leaf */}
      <div className="shrink-0 w-14 rounded-xl overflow-hidden border border-[var(--border-medium)] text-center">
        <div className="bg-[var(--color-brand-green)] text-white text-[10px] font-mono-tech tracking-widest py-0.5">
          {item.month}
        </div>
        <div className="py-1.5 font-serif-heading text-[22px] leading-none text-[var(--color-text-primary)]">
          {item.day}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-[14px] font-medium text-[var(--color-text-primary)] leading-snug line-clamp-1">
          {item.title}
        </h3>
        <div className="flex items-center gap-3 mt-1 text-[12px] text-[var(--color-text-secondary)]">
          <span className="flex items-center gap-1">
            <Icon name="clock" size={13} />
            {item.time}
          </span>
          <span className="flex items-center gap-1 truncate">
            <Icon name="pin" size={13} />
            {item.place}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
