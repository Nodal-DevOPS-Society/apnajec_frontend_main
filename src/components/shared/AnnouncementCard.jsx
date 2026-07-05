import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

// Category → accent colour. Keeps the notice board scannable at a glance.
const CATEGORY_TONE = {
  Placement: 'var(--color-brand-green)',
  Examination: 'var(--color-muted-bronze)',
  Clubs: 'var(--color-support-green)',
  Events: 'var(--color-amber)',
  Academic: 'var(--color-support-green)',
  Scholarships: 'var(--color-muted-bronze)',
  Circulars: 'var(--color-text-secondary)',
};

/**
 * AnnouncementCard — a pinned notice on the board. A thin coloured spine on
 * the left encodes the category; pinned notices get a pin glyph.
 */
const AnnouncementCard = ({ item, compact = false }) => {
  const tone = CATEGORY_TONE[item.category] || 'var(--color-brand-green)';

  return (
    <Link
      to={`/announcements/${item.id}`}
      className="group relative flex gap-3 bg-[var(--color-surface)] border border-[var(--border-medium)]
        rounded-[var(--radius-card)] p-4 shadow-[var(--shadow-1)] hover:shadow-[var(--shadow-2)]
        hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
    >
      {/* Category spine */}
      <span className="absolute left-0 top-0 bottom-0 w-1" style={{ background: tone }} />

      <div className="flex-1 min-w-0 pl-1.5">
        <div className="flex items-center gap-2 mb-1.5">
          <span
            className="font-mono-tech text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full"
            style={{ color: tone, background: `color-mix(in srgb, ${tone} 12%, transparent)` }}
          >
            {item.category}
          </span>
          {item.pinned && (
            <Icon name="pin" size={13} className="text-[var(--color-muted-bronze)]" />
          )}
          <span className="ml-auto text-[11px] text-[var(--color-text-secondary)] font-mono-tech">
            {item.time}
          </span>
        </div>

        <h3 className="text-[15px] md:text-[16px] font-medium text-[var(--color-text-primary)] leading-snug line-clamp-2">
          {item.title}
        </h3>

        {!compact && (
          <p className="text-[13px] text-[var(--color-text-secondary)] mt-1 line-clamp-2">{item.body}</p>
        )}
      </div>
    </Link>
  );
};

export default AnnouncementCard;
