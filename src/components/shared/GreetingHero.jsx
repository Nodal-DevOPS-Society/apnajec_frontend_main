import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';

/**
 * Time-aware greeting. A small personality touch — late-night studiers get a
 * different line than the morning crowd.
 */
function getGreeting(date = new Date()) {
  const h = date.getHours();
  if (h < 5) return 'Burning the midnight oil';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  if (h < 21) return 'Good evening';
  return 'Winding down';
}

/**
 * GreetingHero — opens the dashboard with the student's day, not statistics.
 * A time-aware greeting, then a compact stack of "what needs you today".
 */
const GreetingHero = ({ student, summary }) => {
  const greeting = getGreeting();

  return (
    <section className="animate-fade-up">
      <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-2">
        {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
      </p>

      <h1 className="font-serif-heading text-[32px] md:text-[40px] leading-[1.05] text-[var(--color-text-primary)]">
        {greeting},{' '}
        <span className="text-[var(--color-brand-green)] italic">{student.firstName}.</span>
      </h1>

      {/* Your day, as a tappable stack */}
      <div className="mt-4 flex flex-col gap-1.5">
        {summary.map((s, i) => (
          <Link
            key={s.id}
            to={s.to}
            className="group flex items-center gap-3 -mx-2 px-2 py-1.5 rounded-xl hover:bg-[var(--color-surface)]
              transition-colors animate-fade-up"
            style={{ animationDelay: `${80 + i * 60}ms` }}
          >
            <Icon name={s.icon} size={17} className="text-[var(--color-brand-green)] shrink-0" />
            <span className="text-[15px] text-[var(--color-text-primary)]">{s.text}</span>
            <Icon
              name="chevronRight"
              size={15}
              className="ml-auto text-[var(--color-text-secondary)] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
            />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default GreetingHero;
