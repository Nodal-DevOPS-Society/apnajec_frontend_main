import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

/**
 * NoteCard — a "stacked documents" silhouette. The layered edges behind the
 * icon suggest a pile of papers; metadata reads like a library index card.
 */
const NoteCard = ({ item }) => {
  return (
    <Link
      to={`/notes/${item.id}`}
      className="group flex items-center gap-3.5 bg-[var(--color-surface)] border border-[var(--border-medium)]
        rounded-[var(--radius-card)] p-3.5 shadow-[var(--shadow-1)] hover:shadow-[var(--shadow-2)]
        hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Stacked-paper icon */}
      <span className="relative shrink-0 w-12 h-12">
        <span className="absolute inset-0 translate-x-1 translate-y-1 rounded-xl bg-[var(--color-accent-sand)]/50" />
        <span className="absolute inset-0 rounded-xl bg-[var(--color-brand-green)]/10 grid place-items-center text-[var(--color-brand-green)]">
          <Icon name="file" size={22} />
        </span>
      </span>

      <div className="flex-1 min-w-0">
        <h3 className="text-[14px] font-medium text-[var(--color-text-primary)] leading-snug line-clamp-2">
          {item.title}
        </h3>
        <div className="flex items-center gap-2 mt-1 text-[12px] text-[var(--color-text-secondary)]">
          <span className="font-mono-tech text-[10px] uppercase tracking-wide bg-[var(--color-bg)] border border-[var(--border-soft)] rounded px-1.5 py-0.5">
            {item.type}
          </span>
          <span className="truncate">{item.subject}</span>
          <span className="ml-auto flex items-center gap-1 shrink-0">
            <Icon name="download" size={13} />
            {item.downloads}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
