import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

const TONES = {
  green: { bg: 'var(--color-brand-green)', fg: '#fff', soft: 'rgba(24,74,61,0.10)' },
  bronze: { bg: 'var(--color-muted-bronze)', fg: '#fff', soft: 'rgba(200,121,65,0.12)' },
  sand: { bg: 'var(--color-accent-sand)', fg: 'var(--color-text-primary)', soft: 'rgba(216,204,184,0.35)' },
  muted: { bg: 'var(--color-text-secondary)', fg: '#fff', soft: 'rgba(107,107,107,0.12)' },
};

/**
 * QuickActionButton — large, thumb-friendly command card. Used in the
 * dashboard grid and the FAB action sheet. Icon sits in a tinted chip so
 * each action keeps a recognisable colour identity.
 */
const QuickActionButton = ({ action, onClick, layout = 'tile' }) => {
  const tone = TONES[action.tone] || TONES.green;

  const inner =
    layout === 'row' ? (
      <>
        <span
          className="w-11 h-11 shrink-0 rounded-2xl grid place-items-center"
          style={{ background: tone.soft, color: tone.bg }}
        >
          <Icon name={action.icon} size={20} />
        </span>
        <span className="flex-1 text-[15px] font-medium text-[var(--color-text-primary)]">{action.label}</span>
        {action.soon ? (
          <span className="font-mono-tech text-[9px] uppercase tracking-widest text-[var(--color-text-secondary)] border border-[var(--border-medium)] rounded-full px-2 py-0.5">
            Soon
          </span>
        ) : (
          <Icon name="chevronRight" size={16} className="text-[var(--color-text-secondary)]" />
        )}
      </>
    ) : (
      <>
        <span
          className="w-11 h-11 rounded-2xl grid place-items-center mb-3"
          style={{ background: tone.soft, color: tone.bg }}
        >
          <Icon name={action.icon} size={20} />
        </span>
        <span className="text-[14px] font-medium leading-tight text-[var(--color-text-primary)]">
          {action.label}
        </span>
        {action.soon && (
          <span className="font-mono-tech text-[9px] uppercase tracking-widest text-[var(--color-text-secondary)] mt-1">
            Coming soon
          </span>
        )}
      </>
    );

  const base =
    layout === 'row'
      ? 'flex items-center gap-3 w-full min-h-[56px] px-3 rounded-2xl'
      : 'flex flex-col items-start justify-between min-h-[112px] p-4 rounded-[var(--radius-card)]';

  const cls = `${base} bg-[var(--color-surface)] border border-[var(--border-medium)]
    shadow-[var(--shadow-1)] hover:shadow-[var(--shadow-2)] hover:-translate-y-0.5
    active:translate-y-0 transition-all duration-200 text-left`;

  if (action.soon) {
    return (
      <button type="button" onClick={onClick} className={`${cls} opacity-90`}>
        {inner}
      </button>
    );
  }

  return (
    <Link to={action.to} onClick={onClick} className={cls}>
      {inner}
    </Link>
  );
};

export default QuickActionButton;
