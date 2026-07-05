import React from 'react';
import SectionMarker from './brand/SectionMarker';

const PILLARS = [
  {
    title: 'Verified Students Only',
    body: 'Every account is tied to a valid JEC enrollment number. No outsiders, ever.',
    icon: (
      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
  },
  {
    title: 'Manual Admin Approval',
    body: 'A human reviews each registration before access is granted. No bots slip through.',
    icon: (
      <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    ),
  },
  {
    title: 'Zero Anonymous Users',
    body: 'Real names, real branches, real roll numbers. Accountability by design.',
    icon: (
      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    ),
  },
  {
    title: 'Secure Marketplace',
    body: 'Buy and sell with peers you can actually find on campus. No spam, no scams.',
    icon: (
      <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    ),
  },
];

const TrustSection = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-24 md:py-32 relative">
      <div className="max-w-2xl mb-16">
        <SectionMarker index="04" label="Why It's Safe" figure="FIG.04 / TRUST" tone="bronze" />
        <h2 className="font-serif-heading text-[52px] md:text-[76px] text-[var(--color-text-primary)] leading-[0.9] mb-6">
          A campus you can <span className="text-[var(--color-brand-green)] italic">trust.</span>
        </h2>
        <p className="font-sans-body text-[18px] text-[var(--color-text-secondary)] leading-relaxed">
          APNAJEC is invite-by-enrollment. Every person you meet here is a verified
          Jabalpur Engineering College student — nothing anonymous, nothing public.
        </p>
      </div>

      {/* Verification as a process — turns trust into visible steps */}
      <div className="relative r-lg elev-1 bg-[var(--color-surface)] border border-[var(--border-soft)] px-6 md:px-10 py-8 mb-8 overflow-hidden">
        <span className="font-mono-tech text-[10px] tracking-widest text-[var(--color-text-secondary)] uppercase mb-7 block">
          Verification Pipeline
        </span>
        <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-0">
          {['Registered', 'Enrollment Checked', 'Branch Confirmed', 'Admin Approved', 'Access Granted'].map(
            (step, i, arr) => {
              const isLast = i === arr.length - 1;
              return (
                <React.Fragment key={step}>
                  <div className="flex items-center gap-3 md:flex-col md:gap-2 md:text-center md:flex-1">
                    <span
                      className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center ${
                        isLast
                          ? 'bg-[var(--color-brand-green)] text-white'
                          : 'bg-[var(--color-brand-green)]/10 text-[var(--color-brand-green)]'
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span
                      className={`text-[13px] font-medium ${
                        isLast ? 'text-[var(--color-brand-green)]' : 'text-[var(--color-text-primary)]'
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                  {!isLast && (
                    <div className="hidden md:block flex-1 h-[1px] bg-[var(--border-medium)] relative top-[-10px]">
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)] text-[10px]">›</span>
                    </div>
                  )}
                </React.Fragment>
              );
            }
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PILLARS.map((p, i) => (
          <div
            key={p.title}
            className="group relative r-card elev-1 bg-[var(--color-surface)] border border-[var(--border-soft)] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:[box-shadow:var(--shadow-3)]"
          >
            <span className="absolute top-5 right-6 font-mono-tech text-[11px] text-[var(--border-medium)] group-hover:text-[var(--color-brand-green)] transition-colors">
              0{i + 1}
            </span>
            <div className="w-11 h-11 rounded-xl bg-[var(--color-brand-green)]/10 flex items-center justify-center text-[var(--color-brand-green)] mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                {p.icon}
              </svg>
            </div>
            <h3 className="font-sans-body text-[17px] font-semibold text-[var(--color-text-primary)] mb-2">
              {p.title}
            </h3>
            <p className="font-sans-body text-[14px] text-[var(--color-text-secondary)] leading-relaxed">
              {p.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustSection;
