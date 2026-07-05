import React from 'react';
import Icon from '../ui/Icon';

/**
 * StatisticCard — a compact metric tile with an animated count-up value.
 * Used in the floating widget stack and profile.
 */
const StatisticCard = ({ icon, label, value, hint, tone = 'green' }) => {
  const color = tone === 'bronze' ? 'var(--color-muted-bronze)' : 'var(--color-brand-green)';
  return (
    <div className="flex items-center gap-3 bg-[var(--color-surface)] border border-[var(--border-medium)]
      rounded-2xl p-3 shadow-[var(--shadow-1)]">
      {icon && (
        <span
          className="w-9 h-9 shrink-0 rounded-xl grid place-items-center"
          style={{ background: `color-mix(in srgb, ${color} 12%, transparent)`, color }}
        >
          <Icon name={icon} size={18} />
        </span>
      )}
      <div className="min-w-0">
        <div className="text-[18px] font-semibold leading-none text-[var(--color-text-primary)]">{value}</div>
        <div className="text-[11px] text-[var(--color-text-secondary)] mt-1 truncate">{hint || label}</div>
      </div>
    </div>
  );
};

export default StatisticCard;
