import React from 'react';
import Icon from '../ui/Icon';
import { WIDGETS, STUDENT } from '../../config/campus';

/**
 * FloatingWidgets — tiny, useful glanceable info: local weather, the current
 * semester, pending uploads, and a subtle contributor-level progress bar that
 * gently encourages sharing notes.
 */
const FloatingWidgets = () => {
  const { weather, pendingUploads } = WIDGETS;
  // Demo progress toward the next contributor level.
  const progress = Math.min((STUDENT.notesUploaded % 20) / 20, 1);

  return (
    <div className="space-y-3">
      {/* Weather + semester strip */}
      <div className="flex gap-3">
        <div className="flex-1 bg-[var(--color-surface)] border border-[var(--border-medium)] rounded-2xl p-3 shadow-[var(--shadow-1)]">
          <span className="font-mono-tech text-[9px] uppercase tracking-widest text-[var(--color-text-secondary)]">
            {weather.city}
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-serif-heading text-[26px] leading-none text-[var(--color-text-primary)]">
              {weather.temp}°
            </span>
            <span className="text-[12px] text-[var(--color-text-secondary)]">{weather.condition}</span>
          </div>
        </div>
        <div className="flex-1 bg-[var(--color-surface)] border border-[var(--border-medium)] rounded-2xl p-3 shadow-[var(--shadow-1)]">
          <span className="font-mono-tech text-[9px] uppercase tracking-widest text-[var(--color-text-secondary)]">
            Semester
          </span>
          <div className="font-serif-heading text-[26px] leading-none mt-1 text-[var(--color-text-primary)]">
            {WIDGETS.semester}
          </div>
        </div>
      </div>

      {/* Contributor achievement */}
      <div className="bg-[var(--color-surface)] border border-[var(--border-medium)] rounded-2xl p-4 shadow-[var(--shadow-1)]">
        <div className="flex items-center gap-2 mb-2">
          <Icon name="spark" size={16} className="text-[var(--color-muted-bronze)]" />
          <span className="text-[13px] font-medium text-[var(--color-text-primary)]">
            {STUDENT.contributorTitle} · Level {STUDENT.level}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-[var(--color-bg)] overflow-hidden">
          <span
            className="block h-full rounded-full bg-[var(--color-brand-green)] transition-[width] duration-700"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <p className="text-[11px] text-[var(--color-text-secondary)] mt-2">
          {STUDENT.notesUploaded} notes shared · {pendingUploads} pending review
        </p>
      </div>
    </div>
  );
};

export default FloatingWidgets;
