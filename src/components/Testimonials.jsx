import React from 'react';
import SectionMarker from './brand/SectionMarker';

const QUOTES = [
  {
    quote: 'I found my Engineering Graphics book within five minutes of joining.',
    name: 'Aditya R.',
    meta: 'IT · 2nd Year',
    initials: 'AR',
  },
  {
    quote: "I've stopped checking six WhatsApp groups every single day.",
    name: 'Priya M.',
    meta: 'CSE · 3rd Year',
    initials: 'PM',
  },
  {
    quote: 'All my semester notes are finally organized in one place.',
    name: 'Karan S.',
    meta: 'ME · 1st Year',
    initials: 'KS',
  },
];

const Testimonials = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-24 md:py-28 relative">
      <div className="max-w-2xl mb-16">
        <SectionMarker index="06" label="Student Voices" figure="FIG.06 / FIELD NOTES" tone="bronze" />
        <h2 className="font-serif-heading text-[34px] sm:text-[52px] md:text-[76px] text-[var(--color-text-primary)] leading-[0.9]">
          Heard around <span className="text-[var(--color-brand-green)] italic">campus.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {QUOTES.map((q) => (
          <figure
            key={q.name}
            className="group relative bg-[var(--color-surface)] border border-[var(--border-soft)] shape-organic p-8 md:p-9 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:[box-shadow:var(--shadow-3)]"
          >
            <span className="font-serif-heading text-[64px] leading-none text-[var(--color-brand-green)]/15 select-none mb-2">
              &ldquo;
            </span>
            <blockquote className="font-serif-heading text-[22px] md:text-[24px] leading-snug text-[var(--color-text-primary)] mb-8 -mt-6">
              {q.quote}
            </blockquote>
            <figcaption className="flex items-center gap-3 pt-5 border-t border-[var(--border-soft)]">
              <span className="w-10 h-10 rounded-full bg-[var(--color-accent-sand)] text-[var(--color-brand-green)] font-medium text-[13px] flex items-center justify-center">
                {q.initials}
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-[14px] font-medium text-[var(--color-text-primary)]">{q.name}</span>
                <span className="font-mono-tech text-[11px] text-[var(--color-text-secondary)] tracking-wide uppercase">{q.meta}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
