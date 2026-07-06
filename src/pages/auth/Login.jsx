import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthShell, Field, PwdField, PersonIcon, MailIcon, s } from './authShared';

/* ─────────────────────────────────────────────
   Login — Sign In page
   Route: /login
   Renders the sign-in form inside the shared AuthShell.
───────────────────────────────────────────── */
export default function Login() {
  const [loginType, setLoginType] = useState('withId');
  const [loginId, setLoginId] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [keep, setKeep] = useState(false);
  const navigate = useNavigate();

  return (
    <AuthShell active="login">
    <div style={s.panel} key="login-panel">
      <h2 style={s.h2}>Welcome Back</h2>
      <p style={s.sub}>Please select your login method and enter your credentials.</p>

      {/* sub-toggle */}
      <div style={s.subBar}>
        <button type="button" onClick={() => setLoginType('withId')}
          style={{ ...s.subBtn, ...(loginType === 'withId' ? s.subBtnActive : {}) }}>
          Student ID Sign In
        </button>
        <button type="button" onClick={() => setLoginType('withoutId')}
          style={{ ...s.subBtn, ...(loginType === 'withoutId' ? s.subBtnActive : {}) }}>
          Email Sign In
        </button>
      </div>

      <form style={s.form} onSubmit={e => e.preventDefault()}>
        {loginType === 'withId' ? (
          <Field label="STUDENT ID" id="l-sid" placeholder="e.g. JS24018"
            value={loginId} onChange={e => setLoginId(e.target.value)} icon={<PersonIcon />} />
        ) : (
          <Field label="EMAIL ADDRESS" id="l-email" type="email" placeholder="john.doe@university.edu"
            value={loginEmail} onChange={e => setLoginEmail(e.target.value)} icon={<MailIcon />} />
        )}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
            <label htmlFor="l-pass" style={s.label}>PASSWORD</label>
            <a href="#" style={s.forgotLink}>Forgot Password?</a>
          </div>
          <PwdField id="l-pass" placeholder="Min. 8 characters"
            value={loginPass} onChange={e => setLoginPass(e.target.value)} />
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input type="checkbox" checked={keep} onChange={e => setKeep(e.target.checked)}
            style={{ accentColor: '#184A3D', width: 15, height: 15 }} />
          <span style={{ fontSize: 13, color: '#6B6B6B' }}>Keep me signed in</span>
        </label>

        <button type="submit" style={s.cta} onClick={() => navigate('/')}>Sign In &nbsp;→</button>

        <p style={s.switchText}>
          New student or faculty member?&nbsp;
          <a href="#" style={s.switchLink} onClick={e => { e.preventDefault(); navigate('/register'); }}>
            Request Portal Access
          </a>
        </p>
      </form>
    </div>
    </AuthShell>
  );
}
