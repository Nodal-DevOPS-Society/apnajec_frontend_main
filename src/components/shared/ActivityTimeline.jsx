import React from 'react';
import Icon from '../ui/Icon';

const DOT_TONE = {
  green: 'var(--color-brand-green)',
  bronze: 'var(--color-muted-bronze)',
  amber: 'var(--color-amber)',
};

/**
 * ActivityTimeline — the "living campus" feed. A vertical thread with timed
 * nodes, GitHub-contribution style, so the dashboard always feels alive.
 */
const ActivityTimeline = ({ items }) => {
  return (
    <ol className="relative pl-1">
      {items.map((ev, i) => {
        const tone = DOT_TONE[ev.tone] || DOT_TONE.green;
        const last = i === items.length - 1;
        return (
          <li key={ev.id} className="relative flex gap-3.5 pb-4 last:pb-0 animate-fade-up"
            style={{ animationDelay: `${i * 60}ms` }}>
            {/* Thread + node */}
            <div className="relative flex flex-col items-center">
              <span
                className="w-8 h-8 shrink-0 rounded-full grid place-items-center border border-[var(--border-medium)] bg-[var(--color-surface)]"
                style={{ color: tone }}
              >
                <Icon name={ev.icon} size={15} />
              </span>
              {!last && <span className="flex-1 w-px my-1 bg-[var(--border-medium)]" />}
            </div>

            <div className="pt-1 min-w-0">
              <span className="font-mono-tech text-[10px] tracking-widest text-[var(--color-text-secondary)]">
                {ev.time}
              </span>
              <p className="text-[14px] text-[var(--color-text-primary)] leading-snug">{ev.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default ActivityTimeline;
