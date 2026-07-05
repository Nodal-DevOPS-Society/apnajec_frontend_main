import React from 'react';

/**
 * SectionMarker — the recurring "technical drawing" section header.
 *
 * Renders a consistent eyebrow across every section so the page reads as
 * one draughted document: a mono index ([ 02 ]), the section label, a thin
 * dimension rule, and an optional figure coordinate on the right.
 *
 *   index  — section number string, e.g. "02"
 *   label  — short uppercase eyebrow, e.g. "The Platform"
 *   figure — optional right-aligned coordinate, e.g. "FIG.02 / XY"
 *   tone   — "green" (default) | "bronze" — accent color of the label
 */
const SectionMarker = ({ index, label, figure, tone = 'green', className = '' }) => {
  const accent =
    tone === 'bronze' ? 'var(--color-muted-bronze)' : 'var(--color-brand-green)';

  return (
    <div className={`flex items-center gap-4 mb-6 ${className}`}>
      {index && (
        <span
          className="font-mono-tech text-[11px] tracking-widest"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          [ {index} ]
        </span>
      )}
      <span
        className="text-[12px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap"
        style={{ color: accent }}
      >
        {label}
      </span>
      <span className="h-[1px] flex-1 min-w-[24px] max-w-[160px] bg-[var(--border-medium)]" />
      {figure && (
        <span className="font-mono-tech text-[10px] tracking-widest text-[var(--color-text-secondary)] hidden md:inline">
          {figure}
        </span>
      )}
    </div>
  );
};

export default SectionMarker;
