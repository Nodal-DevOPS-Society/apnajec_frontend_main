import React from 'react';
import SectionMarker from './brand/SectionMarker';
import CornerMarks from './brand/CornerMarks';

/* ─────────────────────────────────────────────
   Icon set — stroke icons drawn on a 24 viewBox.
   Rendered inside a shared <svg> so each entry is
   just the path geometry.
───────────────────────────────────────────── */
const Icons = {
  userPlus: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" y1="8" x2="19" y2="14" />
      <line x1="22" y1="11" x2="16" y2="11" />
    </>
  ),
  idCard: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <path d="M6.5 16a2.6 2.6 0 0 1 5 0M14 10h3M14 14h3" />
    </>
  ),
  branch: (
    <>
      <path d="M4 21h16M6 21V8l6-4 6 4v13" />
      <path d="M10 12h4M10 16h4" />
    </>
  ),
  shieldCheck: (
    <>
      <path d="M12 3l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V6l7-3z" />
      <path d="M9.2 12l1.9 1.9L15 10.2" />
    </>
  ),
  unlock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 7.5-1.9" />
    </>
  ),
  userCheck: (
    <>
      <path d="M16 21v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1" />
      <circle cx="9.5" cy="7" r="4" />
      <path d="m16.5 11 2 2 4-4" />
    </>
  ),
  badge: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M10 3h4v2h-4z" />
      <circle cx="12" cy="11" r="2.4" />
      <path d="M8.2 17.5a4 4 0 0 1 7.6 0" />
    </>
  ),
  bag: (
    <>
      <path d="M6 8h12l-1 12.2a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.8L6 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      <path d="M10 12a2 2 0 0 0 4 0" />
    </>
  ),
};

/* Verification track — each hop in the credential flow, with a plain-language
   note so the pipeline reads like a real security process, not a row of ticks. */
const STEPS = [
  { label: 'Registered', note: 'Account created', icon: Icons.userPlus },
  { label: 'Enrollment Checked', note: 'ID matched to records', icon: Icons.idCard },
  { label: 'Branch Confirmed', note: 'Dept & semester set', icon: Icons.branch },
  { label: 'Admin Approved', note: 'Human review passed', icon: Icons.shieldCheck },
  { label: 'Access Granted', note: 'Welcome to campus', icon: Icons.unlock, seal: true },
];

const PILLARS = [
  {
    tag: 'Identity',
    title: 'Verified Students Only',
    body: 'Every account is tied to a valid JEC enrollment number. No outsiders, ever.',
    meta: 'Enrollment-linked',
    icon: Icons.shieldCheck,
    accent: '#184A3D',
    soft: 'rgba(24,74,61,0.09)',
  },
  {
    tag: 'Review',
    title: 'Manual Admin Approval',
    body: 'A human reviews each registration before access is granted. No bots slip through.',
    meta: 'Human-verified',
    icon: Icons.userCheck,
    accent: '#C87941',
    soft: 'rgba(200,121,65,0.11)',
  },
  {
    tag: 'Accountability',
    title: 'Zero Anonymous Users',
    body: 'Real names, real branches, real roll numbers. Accountability by design.',
    meta: 'Real-name policy',
    icon: Icons.badge,
    accent: '#2D6653',
    soft: 'rgba(45,102,83,0.11)',
  },
  {
    tag: 'Commerce',
    title: 'Secure Marketplace',
    body: 'Buy and sell with peers you can actually find on campus. No spam, no scams.',
    meta: 'Peer-to-peer',
    icon: Icons.bag,
    accent: '#184A3D',
    soft: 'rgba(24,74,61,0.09)',
  },
];

const TrustSection = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-24 md:py-32 relative">
      <div className="max-w-2xl mb-14 md:mb-16">
        <SectionMarker index="04" label="Why It's Safe" figure="FIG.04 / TRUST" tone="bronze" />
        <h2 className="font-serif-heading text-[34px] sm:text-[52px] md:text-[76px] text-[var(--color-text-primary)] leading-[0.9] mb-6">
          A campus you can <span className="text-[var(--color-brand-green)] italic">trust.</span>
        </h2>
        <p className="font-sans-body text-[18px] text-[var(--color-text-secondary)] leading-relaxed">
          APNAJEC is invite-by-enrollment. Every person you meet here is a verified
          Jabalpur Engineering College student — nothing anonymous, nothing public.
        </p>
      </div>

      {/* ── VERIFICATION TRACK ─────────────────────────────────────
          A credential pipeline styled like a technical readout: numbered
          nodes, per-step icons + notes, a completed green track, and a
          glowing "granted" seal at the end. */}
      <div className="group campus-blueprint relative r-lg elev-1 border border-[var(--border-soft)] px-6 sm:px-8 md:px-12 py-8 md:py-10 mb-6 md:mb-8 overflow-hidden corner-marks">
        <CornerMarks corners={['tl', 'tr', 'bl', 'br']} />

        {/* panel header */}
        <div className="flex items-center justify-between mb-8 md:mb-10 relative z-10">
          <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--color-text-secondary)] uppercase">
            Verification Pipeline
          </span>
          <span className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--color-brand-green)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-70" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-success)]" />
            </span>
            5 checks · human-reviewed
          </span>
        </div>

        {/* the track */}
        <ol className="relative flex flex-col md:flex-row md:items-start z-10">
          {STEPS.map((step, i) => {
            const isLast = i === STEPS.length - 1;
            return (
              <li
                key={step.label}
                className="relative flex md:flex-col md:items-center md:text-center md:flex-1 gap-4 md:gap-0 pb-9 last:pb-0 md:pb-0"
              >
                {/* mobile vertical connector (skips last) */}
                {!isLast && (
                  <span className="md:hidden absolute left-[19px] top-10 bottom-0 w-[2px] bg-gradient-to-b from-[var(--color-brand-green)]/45 to-[var(--color-brand-green)]/15" />
                )}
                {/* desktop horizontal connector (skips last) */}
                {!isLast && (
                  <span className="hidden md:block absolute top-[19px] left-1/2 w-full h-[2px] bg-gradient-to-r from-[var(--color-brand-green)]/45 to-[var(--color-brand-green)]/18" />
                )}

                {/* node */}
                <span
                  className={`relative z-10 shrink-0 w-10 h-10 rounded-full flex items-center justify-center md:mb-4 transition-transform duration-300 group-hover:scale-105 ${
                    step.seal
                      ? 'bg-[var(--color-brand-green)] text-white shadow-[0_8px_20px_-6px_rgba(24,74,61,0.6)]'
                      : 'bg-[var(--color-surface)] text-[var(--color-brand-green)] border border-[var(--color-brand-green)]/25'
                  }`}
                >
                  {step.seal && (
                    <span className="absolute inset-0 rounded-full bg-[var(--color-brand-green)]/25 animate-ping" />
                  )}
                  <svg className="w-[18px] h-[18px] relative" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    {step.icon}
                  </svg>
                </span>

                {/* label block */}
                <span className="flex flex-col md:items-center">
                  <span className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[var(--color-text-secondary)] uppercase mb-1">
                    Step {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-[13.5px] font-semibold leading-tight ${
                      step.seal ? 'text-[var(--color-brand-green)]' : 'text-[var(--color-text-primary)]'
                    }`}
                  >
                    {step.label}
                  </span>
                  <span className="text-[12px] text-[var(--color-text-secondary)] leading-snug mt-0.5 md:max-w-[130px]">
                    {step.note}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* ── TRUST PILLARS ──────────────────────────────────────────
          Four cards, each with its own accent, category tag, watermark
          index, and a spec footer — so they read as distinct credentials
          rather than a repeated template. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {PILLARS.map((p, i) => (
          <div
            key={p.title}
            style={{ '--accent': p.accent, '--accent-soft': p.soft }}
            className="group/card relative r-card bg-[var(--color-surface)] border border-[var(--border-soft)] p-6 md:p-7 pb-5 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[color:var(--accent)]/35 hover:[box-shadow:var(--shadow-3)]"
          >
            {/* top accent bar reveals on hover */}
            <span
              className="absolute top-0 left-0 h-[3px] w-0 group-hover/card:w-full transition-all duration-500"
              style={{ background: 'var(--accent)' }}
            />

            {/* watermark index */}
            <span
              className="absolute -bottom-4 -right-1 font-serif-heading text-[100px] leading-none select-none pointer-events-none opacity-[0.06]"
              style={{ color: 'var(--accent)' }}
            >
              {i + 1}
            </span>

            {/* category tag */}
            <span
              className="inline-block font-mono-tech text-[9.5px] tracking-[0.16em] uppercase mb-5 px-2.5 py-1 rounded-full"
              style={{ color: 'var(--accent)', background: 'var(--accent-soft)' }}
            >
              {p.tag}
            </span>

            {/* icon tile */}
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover/card:-rotate-6"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                {p.icon}
              </svg>
            </div>

            <h3 className="font-sans-body text-[17px] font-semibold text-[var(--color-text-primary)] mb-2 relative z-10">
              {p.title}
            </h3>
            <p className="font-sans-body text-[14px] text-[var(--color-text-secondary)] leading-relaxed relative z-10 mb-5">
              {p.body}
            </p>

            {/* spec footer */}
            <div className="flex items-center gap-2 pt-4 border-t border-[var(--border-soft)] relative z-10">
              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--accent)' }} />
              <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[var(--color-text-secondary)]">
                {p.meta}
              </span>
              <svg className="w-3.5 h-3.5 ml-auto text-[var(--color-text-secondary)] opacity-0 -translate-x-1 group-hover/card:opacity-100 group-hover/card:translate-x-0 transition-all duration-300" style={{ color: 'var(--accent)' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustSection;
