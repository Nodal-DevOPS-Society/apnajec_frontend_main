import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMediaQuery } from '../../hooks/useUI';

/* ─────────────────────────────────────────────
   Shared auth building blocks
   AuthShell · Icons · Field · PwdField · SelectField · styles
   Used by the Login and Register pages.
───────────────────────────────────────────── */

export const SEMESTERS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];

/* ─────────────────────────────────────────────
   AuthShell — page layout shared by Login/Register
   Layout: dark green left | light sage right
   Card: white/cream glass floating with 3-D tilt.
   `active` ('login' | 'register') controls the tab
   toggle, which navigates between the two routes.
───────────────────────────────────────────── */
export function AuthShell({ active, children }) {
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width: 1023px)');

  /* 3-D tilt — desktop pointer only */
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const onMove = e => {
    if (isMobile) return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((e.clientY - r.top) / r.height - 0.5) * 8,
      y: ((e.clientX - r.left) / r.width - 0.5) * -8,
    });
  };

  return (
    <div style={{ ...s.page, ...(isMobile ? s.pageMobile : {}) }}>
      {/* ── LEFT PANEL — dark green. On mobile it becomes a slim top banner. ── */}
      <div style={{ ...s.leftPanel, ...(isMobile ? s.leftPanelMobile : {}) }}>
        {/* header */}
        <div style={s.leftHeader}>
          <div style={s.logoWrap}>
            <img
              src="/logo-mark.png"
              alt="APNAJEC logo"
              style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 4, filter: 'brightness(0) invert(1)' }}
            />
          </div>
          <span style={s.secureLabel}>SECURE PORTAL ACCESS</span>
        </div>

        {/* hero text — hidden on mobile to keep the banner compact */}
        {!isMobile && (
          <>
            <div style={s.heroWrap}>
              <h1 style={s.heroH1}>Campus.<br />Reimagined.</h1>
              <p style={s.heroSub}>
                Built exclusively for verified JEC students. Access books,
                notes, and campus updates — one private space.
              </p>
              <div style={s.heroBadges}>
                <div style={s.heroBadge}>
                  <span style={{ ...s.dot, background: '#4ade80' }} />
                  <div>
                    <p style={s.bLabel}>PORTAL CORE</p>
                    <p style={s.bVal}>ONLINE</p>
                  </div>
                </div>
                <div style={s.heroBadge}>
                  <span style={{ ...s.dot, background: '#D8CCB8' }} />
                  <div>
                    <p style={s.bLabel}>ACCOUNT ACCESS</p>
                    <p style={s.bVal}>SHIELD LEVEL 3</p>
                  </div>
                </div>
              </div>
            </div>

            <p style={s.footNote}>JABALPUR ENGINEERING COLLEGE · EST. 1947</p>

            {/* decorative wave blob that bleeds into right */}
            <div style={s.waveBlob} />
          </>
        )}
      </div>

      {/* ── RIGHT PANEL — light sage ── */}
      <div style={{ ...s.rightPanel, ...(isMobile ? s.rightPanelMobile : {}) }}>
        {/* background grid texture */}
        <div style={s.gridOverlay} />

        {/* decorative circles behind the card — desktop only (they overflow phones) */}
        {!isMobile && (
          <>
            <div style={s.decorCircleOuter} />
            <div style={s.decorCircleInner} />
            <div style={s.bridgeCircle} />
          </>
        )}

        {/* Floating glass card */}
        <div
          style={{
            ...s.card,
            ...(isMobile ? s.cardMobile : {}),
            transform: isMobile
              ? 'none'
              : `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(0)`,
          }}
          onMouseMove={onMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* card shine */}
          <div style={s.cardShine} />

          {/* ── Tab toggle: Sign In | Create Account ── */}
          <div style={s.tabBar}>
            {[['login', 'Sign In', '/login'], ['register', 'Create Account', '/register']].map(([key, lbl, path]) => (
              <button key={key} type="button" onClick={() => navigate(path)}
                style={{ ...s.tabBtn, ...(active === key ? s.tabBtnActive : {}) }}>
                {lbl}
              </button>
            ))}
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}

/* ── icons ── */
export const PersonIcon = () => (
  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#8A9E97" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
export const LockIcon = () => (
  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#8A9E97" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
export const MailIcon = () => (
  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#8A9E97" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
);
export const UploadIcon = () => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#8A9E97" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
  </svg>
);

/* ── Input field ── */
export function Field({ label, id, type = 'text', placeholder, value, onChange, icon }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {label && <label htmlFor={id} style={s.label}>{label}</label>}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {icon && (
          <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', display: 'flex' }}>
            {icon}
          </span>
        )}
        <input
          id={id} type={type} placeholder={placeholder}
          value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          autoComplete="off"
          style={{
            ...s.input,
            paddingLeft: icon ? 38 : 14,
            border: focused ? '1.5px solid #184A3D' : '1.5px solid rgba(0,0,0,0.1)',
            boxShadow: focused ? '0 0 0 3px rgba(24,74,61,0.08)' : 'none',
          }}
        />
      </div>
    </div>
  );
}

/* ── Password field ── */
export function PwdField({ label, id, placeholder, value, onChange }) {
  const [show, setShow] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {label && <label htmlFor={id} style={s.label}>{label}</label>}
      <div style={{ position: 'relative' }}>
        <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', display: 'flex' }}>
          <LockIcon />
        </span>
        <input
          id={id} type={show ? 'text' : 'password'} placeholder={placeholder}
          value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{
            ...s.input, paddingLeft: 38, paddingRight: 42,
            border: focused ? '1.5px solid #184A3D' : '1.5px solid rgba(0,0,0,0.1)',
            boxShadow: focused ? '0 0 0 3px rgba(24,74,61,0.08)' : 'none',
          }}
        />
        <button type="button" onClick={() => setShow(p => !p)}
          style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#8A9E97' }}>
          {show
            ? <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            : <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22"/></svg>
          }
        </button>
      </div>
    </div>
  );
}

/* ── Select ── */
export function SelectField({ label, id, value, onChange }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      {label && <label htmlFor={id} style={s.label}>{label}</label>}
      <select id={id} value={value} onChange={onChange}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          ...s.input, appearance: 'none', cursor: 'pointer',
          border: focused ? '1.5px solid #184A3D' : '1.5px solid rgba(0,0,0,0.1)',
          boxShadow: focused ? '0 0 0 3px rgba(24,74,61,0.08)' : 'none',
        }}>
        <option value="">Select Semester</option>
        {SEMESTERS.map(sem => <option key={sem} value={sem}>{sem} Semester</option>)}
      </select>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Styles
───────────────────────────────────────────── */
export const s = {
  page: {
    display: 'flex',
    minHeight: '100vh',
    fontFamily: "'Inter', sans-serif",
    overflow: 'hidden',
  },
  /* mobile: stack the panels vertically, allow vertical scroll, clip any
     horizontal bleed (decorative elements, banners) so the page never
     scrolls sideways. */
  pageMobile: {
    flexDirection: 'column',
    minHeight: '100dvh',
    overflowY: 'visible',
    overflowX: 'clip',
  },

  /* ── LEFT — dark green ── */
  leftPanel: {
    flex: '0 0 42%',
    background: 'linear-gradient(160deg, #133A2F 0%, #184A3D 50%, #0A221B 100%)',
    display: 'flex',
    flexDirection: 'column',
    padding: '36px 40px',
    position: 'relative',
    overflow: 'hidden',
  },
  /* mobile: slim branded top banner instead of a full-height column */
  leftPanelMobile: {
    flex: '0 0 auto',
    padding: 'calc(env(safe-area-inset-top) + 20px) 24px 20px',
  },
  leftHeader: {
    display: 'flex', alignItems: 'center', gap: 12,
  },
  logoWrap: {
    width: 34, height: 34, borderRadius: '50%',
    background: 'rgba(255,255,255,0.1)',
    border: '1.5px solid rgba(255,255,255,0.2)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    backdropFilter: 'blur(8px)',
  },
  logoCircle: { color: '#fff', fontWeight: 700, fontSize: 14, letterSpacing: '0.02em' },
  secureLabel: { color: 'rgba(255,255,255,0.5)', fontSize: 11, letterSpacing: '0.12em', fontWeight: 600 },

  heroWrap: { marginTop: 'auto', marginBottom: 'auto', paddingTop: 40 },
  heroH1: {
    fontSize: 52, fontWeight: 700, margin: '0 0 16px',
    fontFamily: "'Cormorant Garamond', serif",
    color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em',
  },
  heroSub: {
    fontSize: 14, color: 'rgba(255,255,255,0.55)',
    lineHeight: 1.7, margin: '0 0 32px', maxWidth: 340,
  },
  heroBadges: { display: 'flex', gap: 12, flexWrap: 'wrap' },
  heroBadge: {
    display: 'flex', alignItems: 'center', gap: 10,
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 10, padding: '9px 14px',
    backdropFilter: 'blur(8px)',
  },
  dot: { width: 7, height: 7, borderRadius: '50%', flexShrink: 0 },
  bLabel: { margin: 0, fontSize: 8.5, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', fontWeight: 600 },
  bVal: { margin: 0, fontSize: 11.5, color: '#fff', fontWeight: 700, letterSpacing: '0.04em' },
  footNote: { color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: '0.08em', margin: 0 },

  /* wave blob bleeds from left into right */
  waveBlob: {
    position: 'absolute',
    bottom: -80, right: -120,
    width: 320, height: 320,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(24,74,61,0.9) 0%, rgba(19,58,47,0.6) 50%, transparent 75%)',
    zIndex: 1,
  },

  /* ── RIGHT — light sage ── */
  rightPanel: {
    flex: 1,
    background: '#E4EBE6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    padding: '40px 32px',
    overflow: 'hidden',
  },
  /* mobile: grow to fill remaining height, comfortable side padding */
  rightPanelMobile: {
    flex: '1 1 auto',
    alignItems: 'flex-start',
    padding: '28px 18px calc(env(safe-area-inset-bottom) + 32px)',
    overflow: 'visible',
  },

  /* subtle grid texture on right */
  gridOverlay: {
    position: 'absolute', inset: 0, pointerEvents: 'none',
    backgroundImage: `
      linear-gradient(rgba(0,0,0,0.018) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,0,0,0.018) 1px, transparent 1px)
    `,
    backgroundSize: '32px 32px',
  },

  /* small green circle bridging from left, sits below-behind the card */
  bridgeCircle: {
    position: 'absolute',
    width: 380, height: 380,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(24,74,61,0.92) 0%, rgba(10,34,27,0.6) 55%, transparent 100%)',
    bottom: '-8%',
    left: -80,
    zIndex: 1,
    pointerEvents: 'none',
  },

  /* ── decorative circles behind card ── */
  decorCircleOuter: {
    position: 'absolute',
    width: 520, height: 520,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(24,74,61,0.13) 0%, rgba(24,74,61,0.05) 55%, transparent 75%)',
    border: '1.5px solid rgba(255,255,255,0.22)',
    backdropFilter: 'blur(2px)',
    WebkitBackdropFilter: 'blur(2px)',
    top: '50%', left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 0,
    pointerEvents: 'none',
  },
  decorCircleInner: {
    position: 'absolute',
    width: 320, height: 320,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 60%, transparent 80%)',
    border: '1px solid rgba(255,255,255,0.3)',
    top: '50%', left: '50%',
    transform: 'translate(-50%, -50%)',
    zIndex: 0,
    pointerEvents: 'none',
  },

  /* ── floating glass card ── */
  card: {
    position: 'relative',
    width: '100%', maxWidth: 460,
    background: 'rgba(255,255,255,0.03)',
    backdropFilter: 'blur(60px) saturate(200%)',
    WebkitBackdropFilter: 'blur(60px) saturate(200%)',
    border: '1px solid rgba(255,255,255,0.18)',
    borderRadius: 24,
    padding: '32px 36px',
    boxShadow: '0 32px 72px rgba(0,0,0,0.1), 0 8px 24px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -1px 0 rgba(255,255,255,0.1)',
    transition: 'transform 0.1s ease',
    willChange: 'transform',
    overflowY: 'auto',
    maxHeight: '88vh',
    scrollbarWidth: 'none',
    zIndex: 2,
  },
  /* mobile: full-width card, tighter padding, let the page scroll instead
     of trapping content inside a fixed-height glass panel */
  cardMobile: {
    maxWidth: 460,
    margin: '0 auto',
    padding: '24px 20px',
    borderRadius: 20,
    maxHeight: 'none',
    overflowY: 'visible',
    willChange: 'auto',
  },
  cardShine: {
    position: 'absolute', inset: 0, pointerEvents: 'none', borderRadius: 'inherit',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 45%, rgba(255,255,255,0.06) 100%)',
  },

  /* ── Main tab toggle ── */
  tabBar: {
    display: 'flex',
    background: 'rgba(0,0,0,0.05)',
    borderRadius: 12, padding: 4, marginBottom: 22,
  },
  tabBtn: {
    flex: 1, padding: '9px 0', fontSize: 14, fontWeight: 500,
    border: 'none', cursor: 'pointer', borderRadius: 9,
    background: 'transparent', color: '#8A9E97',
    transition: 'all 0.22s ease',
  },
  tabBtnActive: {
    background: '#fff', color: '#184A3D', fontWeight: 600,
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },

  /* ── Sub toggle ── */
  subBar: {
    display: 'flex',
    borderRadius: 10, overflow: 'hidden',
    border: '1.5px solid rgba(0,0,0,0.08)',
    marginBottom: 20,
  },
  subBtn: {
    flex: 1, padding: '9px 8px', fontSize: 13, fontWeight: 500,
    border: 'none', cursor: 'pointer',
    background: 'transparent', color: '#8A9E97',
    transition: 'all 0.2s ease',
  },
  subBtnActive: {
    background: '#D8CCB8', color: '#184A3D', fontWeight: 700,
  },

  panel: { animation: 'fadeIn 0.28s ease both' },

  h2: {
    margin: '0 0 4px', fontSize: 22, fontWeight: 700,
    fontFamily: "'Cormorant Garamond', serif",
    color: '#1A1A1A', letterSpacing: '-0.02em',
  },
  sub: { margin: '0 0 18px', fontSize: 13, color: '#6B6B6B', lineHeight: 1.55 },

  form: { display: 'flex', flexDirection: 'column', gap: 14 },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },

  label: {
    fontSize: 10.5, fontWeight: 600, letterSpacing: '0.1em',
    color: '#6B6B6B', textTransform: 'uppercase',
  },
  input: {
    width: '100%', boxSizing: 'border-box',
    padding: '11px 14px', borderRadius: 10,
    border: '1.5px solid rgba(0,0,0,0.1)',
    background: 'rgba(255,255,255,0.08)',
    color: '#1A1A1A', fontSize: 14,
    outline: 'none',
    fontFamily: "'Inter', sans-serif",
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },

  forgotLink: { color: '#184A3D', fontWeight: 600, textDecoration: 'none', fontSize: 12 },

  cta: {
    width: '100%', padding: '13px',
    background: 'linear-gradient(135deg, #184A3D 0%, #2D6653 100%)',
    border: 'none', color: '#fff', fontWeight: 600, fontSize: 15,
    borderRadius: 12, cursor: 'pointer',
    boxShadow: '0 4px 18px rgba(24,74,61,0.35)',
    transition: 'transform 0.15s, box-shadow 0.15s',
    letterSpacing: '0.02em', marginTop: 4,
  },

  switchText: { textAlign: 'center', fontSize: 13, color: '#8A8A8A', margin: 0 },
  switchLink: { color: '#184A3D', fontWeight: 700, textDecoration: 'none', fontSize: 13 },
};
