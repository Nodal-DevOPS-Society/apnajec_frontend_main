import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

/**
 * SectionHeader — the editorial header that opens every dashboard module.
 * Mirrors the landing page's "draughted document" feel: a title, an
 * optional index/figure coordinate, and an optional "View all" link.
 *
 * Not breadcrumbs — a calm editorial label + subtitle.
 */
const SectionHeader = ({ title, subtitle, index, to, actionLabel = 'View all', className = '' }) => {
  return (
    <div className={`flex items-end justify-between gap-4 mb-4 ${className}`}>
      <div className="min-w-0">
        {index && (
          <span className="font-mono-tech text-[10px] tracking-widest text-[var(--color-text-secondary)] block mb-1">
            [ {index} ]
          </span>
        )}
        <h2 className="font-serif-heading text-[22px] md:text-[26px] leading-tight text-[var(--color-text-primary)] truncate">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[13px] text-[var(--color-text-secondary)] mt-0.5 truncate">{subtitle}</p>
        )}
      </div>

      {to && (
        <Link
          to={to}
          className="group shrink-0 flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-brand-green)]
            hover:text-[var(--color-text-primary)] transition-colors"
        >
          <span>{actionLabel}</span>
          <Icon
            name="arrowRight"
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
};

export default SectionHeader;
